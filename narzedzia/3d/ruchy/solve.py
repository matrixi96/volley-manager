import numpy as np,json
from scipy.interpolate import PchipInterpolator as PI
FPS=30
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from szkielet import *
def nz(v):return v/(np.linalg.norm(v)+1e-12)
# szkielet zawodnika z gry (b0.glb) przeskalowany do 1,98 m; ruch liczymy wprost na nim
_j,_B=glb(R3+'b0.glb');_W,_P=world(_j)
def _box(n):
    m=[m for m in _j['meshes'] if m['name']==n][0];return acc(_j,_B,m['primitives'][0]['attributes']['POSITION'])
_lo=_box('garment_shoes06')[:,1].min();_hi=_box('body')[:,1].max();SCALE=1.98/(_hi-_lo);_z0=_W['pelvis'][2,3]
raw=lambda n:(_W[n][:3,3]-[0,_lo,_z0])*SCALE
MAP={'Hips':'pelvis','Spine':'spine_01','Spine1':'spine_02','Spine2':'spine_03','Neck':'neck_01','Head':'Head'}
for S_,q in(('Left','l'),('Right','r')):
    MAP.update({S_+'Shoulder':'clavicle_'+q,S_+'Arm':'upperarm_'+q,S_+'ForeArm':'lowerarm_'+q,S_+'Hand':'hand_'+q,S_+'UpLeg':'thigh_'+q,S_+'Leg':'calf_'+q,S_+'Foot':'foot_'+q,S_+'ToeBase':'ball_'+q})
    for f in('Thumb','Index','Middle','Ring','Pinky'):
        for k in(1,2,3):MAP[f'{S_}Hand{f}{k}']=f'{f.lower()}_0{k}_{q}'
INV={v:k for k,v in MAP.items()};RP={k:raw(v) for k,v in MAP.items()};PAR={k:INV.get(_P[v],'Root') for k,v in MAP.items()};TL={}
for k,v in MAP.items():
    ch=[c for c in MAP if PAR[c]==k]
    if k=='Head':TL[k]=RP[k]+[0,.2,0]
    elif k.endswith('3') and 'Hand' in k:TL[k]=raw(v.replace('_03_','_04_leaf_'))
    elif k.endswith('ToeBase'):TL[k]=raw(v.replace('ball_','ball_leaf_'))
    elif k.endswith('Hand'):TL[k]=RP[k+'Middle1']
    elif k=='Spine2':TL[k]=RP['Neck']
    else:TL[k]=RP[ch[0]] if ch else RP[k]+[0,.1,0]
for k in list(RP):
    if k.startswith('Left'):
        m=k.replace('Left','Right')
        for D in(RP,TL):a=(D[k]+D[m]*[-1,1,1])/2;D[k]=a;D[m]=a*[-1,1,1]
RESTW={k:_W[v][:3,:3]/np.linalg.norm(_W[v][:3,:3],axis=0) for k,v in MAP.items()}
order=[];
def add(p):
    for k in RP:
        if PAR[k]==p:order.append(k);add(k)
add('Root')
def nz(v):return v/(np.linalg.norm(v)+1e-12)
def fr(y,z):
    y=nz(y);x=nz(np.cross(y,z));z=np.cross(x,y);return np.stack([x,y,z],1)
def rot(ax,a):
    a=np.radians(a);c,s=np.cos(a),np.sin(a);x,y,z=nz(np.array(ax,float));C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
X,Y,Z=(1,0,0),(0,1,0),(0,0,1)
def ypr(v):return rot(Y,v[0])@rot(X,v[1])@rot(Z,v[2])
def quat(m):
    t=np.trace(m)
    if t>0:s=np.sqrt(t+1)*2;q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
    else:
        i=np.argmax(np.diag(m));j,k=(i+1)%3,(i+2)%3;s=np.sqrt(max(1e-12,1+m[i,i]-m[j,j]-m[k,k]))*2;q=[0]*4;q[i]=s/4;q[3]=(m[k,j]-m[j,k])/s;q[j]=(m[j,i]+m[i,j])/s;q[k]=(m[k,i]+m[i,k])/s
    return nz(np.array(q))
def between(a,b):
    a,b=nz(a),nz(b);c=np.cross(a,b);d=a@b
    if np.linalg.norm(c)<1e-7:return np.eye(3)
    return rot(c,np.degrees(np.arctan2(np.linalg.norm(c),d)))
REST=RESTW
S0='LeftArm LeftForeArm LeftHand'.split()
HC=(RP['LeftUpLeg']+RP['RightUpLeg'])/2
BALL={s:RP[s+'ToeBase']*[1,0,1] for s in('Left','Right')}
SC={'L':'Left','R':'Right'}
SYM=dict(a=3,e=3,f=3,n=3,w=1,c=1,s=1,F=5)
def mir(ch,v):
    v=list(v)
    if ch in'aefn':v[0]*=-1
    if ch=='F':v[0]*=-1;v[2]*=-1
    return v
class Clip:
    def __init__(s,name,dur,loop=False,label='',grp=''):
        s.name,s.dur,s.loop,s.label,s.grp=name,dur,loop,label,grp;s.K={};s.J=[];s.ev=[];s.ball=[];s.travel=False
    def k(me,t,/,**kw):
        for ch,v in kw.items():
            v=list(np.atleast_1d(v).astype(float))
            if ch in SYM:
                me.K.setdefault(ch+'L',{})[t]=v;me.K.setdefault(ch+'R',{})[t]=mir(ch,v)
            else:me.K.setdefault(ch,{})[t]=v
        return me
    def jump(s,t0,t1):s.J.append((t0,t1))
    def sample(s):
        n=int(round(s.dur*FPS))+1;t=np.arange(n)/FPS;P={}
        for ch,d in s.K.items():
            ts=sorted(d);v=np.array([d[x] for x in ts])
            if len(ts)==1:P[ch]=np.repeat(v,n,0);continue
            if s.loop and ch!='_':
                ts2=[x-s.dur for x in ts[:-1]]+ts+[x+s.dur for x in ts[1:]];v2=np.concatenate([v[:-1],v,v[1:]]);
                P[ch]=PI(ts2,v2)(t)
            else:P[ch]=PI(ts,v)(np.clip(t,ts[0],ts[-1]))
        o=np.zeros(n)
        for a,b in s.J:
            m=(t>a)&(t<b);o[m]+=.5*9.81*(t[m]-a)*(b-t[m])
        P['jy']=o;P['t']=t;return P
def leg_limits():
    return np.linalg.norm(RP['LeftLeg']-RP['LeftUpLeg']),np.linalg.norm(RP['LeftFoot']-RP['LeftLeg'])
L1,L2=leg_limits();A1=np.linalg.norm(RP['LeftForeArm']-RP['LeftArm']);A2=np.linalg.norm(RP['LeftHand']-RP['LeftForeArm'])
print('nogi',L1,L2,'rece',A1,A2,'biodro',HC,'staw',BALL['Left'],'kostka',RP['LeftFoot'])
def ik(p,t,l1,l2,pole,lim=.998):
    d=t-p;D=np.linalg.norm(d);u=d/(D+1e-9);D=np.clip(D,abs(l1-l2)+.02,(l1+l2)*lim)
    a=(l1*l1+D*D-l2*l2)/(2*D);h=np.sqrt(max(0,l1*l1-a*a));q=nz(pole-u*(pole@u))
    m=p+u*a+q*h;return m,p+u*D,np.cross(q,u)   # os zawiasu
def limb(rA,rB,rC,axr,a,b,c,ax):
    """obroty swiatowe gornego i dolnego segmentu"""
    f=lambda y,x:np.stack([nz(np.cross(nz(y),nz(np.cross(x,y)))),nz(y),nz(np.cross(x,y))],1)
    return f(b-a,ax)@f(rB-rA,axr).T,f(c-b,ax)@f(rC-rB,axr).T
def footpose(sd,v):
    x,z,yaw,pit,h=v;R=rot(Y,yaw)@rot(X,pit);b=BALL[sd];pv=RP[sd+'ToeBase']*[1,0,1]
    if pit<0: pv=(RP[sd+'Foot']*[1,0,1])-np.array([0,0,.05])
    ank=RP[sd+'Foot'];base=np.array([x,h,z]);off=rot(Y,yaw)@(pv-b)
    return base+off+R@(ank-pv),R
def hands_rest(sd):
    f=nz((RP[sd+'HandMiddle1']+RP[sd+'HandRing1'])/2-RP[sd+'Hand']);n=np.array([0,-1.,0]);return f,nz(n-f*(n@f))
HR={s:hands_rest(s) for s in('Left','Right')}
AXA={'Left':np.array([0,-1.,0]),'Right':np.array([0,1.,0])}
DV=[-1.3,.45]
def solve(c):
    P=c.sample();n=len(P['t']);hy=P['hy'][:,0].copy()
    get=lambda ch,i,d:P[ch][i] if ch in P else np.array(d,float)
    hipP=np.zeros((n,3));low=np.zeros(n)
    for i in range(n):
        HRt=ypr(P['hr'][i]);hc=np.array([P['hx'][i,0],hy[i],P['hz'][i,0]]);hipP[i]=hc
        for s,sd in SC.items():
            F=P['F'+s][i]
            j=hc+HRt@(RP[sd+'UpLeg']-HC);an,_=footpose(sd,F);d=an-j;mx=(L1+L2)*.992;hor=np.hypot(d[0],d[2])
            if F[4]<.04:
                lim=np.sqrt(max(0,mx*mx-hor*hor));low[i]=max(low[i],-d[1]-lim)
    if low.max()>0:
        k=np.array([1,2,3,2,1.])/9;l2=low.copy()
        ext=np.concatenate([low[-6:-1],low,low[1:6]]) if c.loop else np.pad(low,5,'edge')
        mxf=np.array([ext[i+3:i+8].max() for i in range(n)]);e2=np.concatenate([mxf[-3:-1],mxf,mxf[1:3]]) if c.loop else np.pad(mxf,2,'edge')
        hy-=np.convolve(e2,k,'valid')
        if low.max()>.03:print('  ',c.name,'obnizenie bioder max',round(low.max(),3),'@',round(P['t'][low.argmax()],2))
    loc={k:np.zeros((n,4)) for k in ['Root']+order};hipT=np.zeros((n,3));rootT=np.zeros((n,3));JW=[];DW=[];TW={}
    for i in range(n):
        D={};J={};up=np.array([0,P['jy'][i]+(c.lift[i] if hasattr(c,'lift') else 0),0])
        rt=np.array([P['hx'][i,0],0,P['hz'][i,0]])*(1 if c.travel else 0);rootT[i]=rt
        R=ypr(P['hr'][i]);hc=np.array([P['hx'][i,0],hy[i],P['hz'][i,0]])+up
        D['Hips']=R;J['Hips']=hc+R@(RP['Hips']-HC)
        sp=P['sp'][i];cur=R
        for b,w in(('Spine',.3),('Spine1',.35),('Spine2',.35)):
            J[b]=J[PAR[b]]+D[PAR[b]]@(RP[b]-RP[PAR[b]]);cur=cur@ypr(sp*w);D[b]=cur
        ch=D['Spine2'];cj=lambda b:J['Spine2']+ch@(RP[b]-RP['Spine2'])
        yaw=P['hr'][i][0]+sp[0];YR=rot(Y,yaw)
        hd=P['hd'][i];H=rot(Y,hd[0])@rot(X,hd[1])@rot(Z,hd[2] if len(hd)>2 else 0)
        J['Neck']=cj('Neck');q=quat(ch.T@H);
        ang=2*np.degrees(np.arccos(np.clip(q[3],-1,1)));axx=q[:3] if np.linalg.norm(q[:3])>1e-6 else np.array([1.,0,0])
        if ang>180:ang-=360
        ang=np.clip(ang,-88,88);D['Neck']=ch@rot(axx,ang*.45);D['Head']=ch@rot(axx,ang);J['Head']=J['Neck']+D['Neck']@(RP['Head']-RP['Neck'])
        th=get('th',i,[0])[0];pr=get('pr',i,[0])[0];mid=(cj('LeftArm')+cj('RightArm'))/2
        for s,sd in SC.items():
            sg=1 if s=='L' else -1
            J[sd+'Shoulder']=cj(sd+'Shoulder');tg=mid+YR@P['a'+s][i];sh=cj(sd+'Arm')
            dl=ch.T@nz(tg-sh);rs=np.clip((dl[1]+.25)/1.25,0,1);rs=rs*rs*(3-2*rs)
            fw=np.clip(dl[2],-1,1)*np.clip(np.linalg.norm(tg-sh)/(A1+A2),0,1)
            Cl=ch@rot(Z,sg*(38*rs-7*np.clip(-dl[1]-.2,0,1)))@rot(Y,-sg*(fw*16*(1-.6*rs)+32*pr));D[sd+'Shoulder']=Cl
            J[sd+'Arm']=J[sd+'Shoulder']+Cl@(RP[sd+'Arm']-RP[sd+'Shoulder']);a=J[sd+'Arm']
            pol=YR@nz(P['e'+s][i])
            if th>0:  # ramiona proste: odleglosc nadgarstka = pelny zasieg
                o_=P['a'+s][i];w0=mid+YR@np.array([o_[0],0,0]);dr=YR@nz(np.array([0,o_[1],o_[2]]));q_=w0-a;R_=(A1+A2)*.9994
                b_=q_@dr;s_=-b_+np.sqrt(max(0,b_*b_-(q_@q_-R_*R_)));tg=tg*(1-th)+(w0+dr*s_)*th
            e,h,ax=ik(a,tg,A1,A2,pol,.998+.0014*th)
            U,Fo=limb(RP[sd+'Arm'],RP[sd+'ForeArm'],RP[sd+'Hand'],AXA[sd],a,e,h,ax)
            J[sd+'ForeArm']=e;J[sd+'Hand']=h;D[sd+'Arm']=U
            w=get('w'+s,i,[0])[0];fd=nz(h-e);f=nz(fd*(1-w)+YR@nz(P['f'+s][i])*w);nn=YR@P['n'+s][i];nn=nz(nn-f*(nn@f))
            f0,n0=HR[sd];M=lambda f,n:np.stack([f,n,np.cross(f,n)],1);Hd=M(f,nn)@M(f0,n0).T
            # rozlozenie skretu przedramienia
            rel=Fo.T@Hd;q=quat(rel);ux=nz(RP[sd+'Hand']-RP[sd+'ForeArm']);tw=np.degrees(2*np.arctan2(q[:3]@ux,q[3]));tw=(tw+180)%360-180;pv_=TW.get(sd,0);tw+=360*round((pv_-tw)/360);tw=tw-360*np.sign(tw) if abs(tw)>215 else tw;TW[sd]=tw
            c.maxtw=max(getattr(c,'maxtw',0),abs(tw))
            D[sd+'ForeArm']=Fo@rot(ux,np.clip(tw,-200,200)*.55);D[sd+'Hand']=Hd
            # skret ramienia w strone przedramienia
            cv=get('c'+s,i,[.3])[0];spd=get('s'+s,i,[0])[0]
            axf=nz(np.cross(f0,n0))  # zginanie: f -> n
            pk='x'
            for fi,fn in enumerate(('Index','Middle','Ring','Pinky')):
                pk=sd+'Hand';off=(1.5-fi)
                side=np.cross(n0,f0);sgn=np.sign((RP[sd+'HandIndex1']-RP[sd+'HandPinky1'])@side)
                Q=rot(n0,-spd*off*9*sgn*np.sign(1))
                for m_,am in((1,62),(2,85),(3,55)):
                    b=f'{sd}Hand{fn}{m_}';J[b]=J[pk]+D[pk]@(RP[b]-RP[pk]);an_=cv*am-(10 if m_>1 else 4)*(1-max(0,cv))*.6;an_=an_*(1-th)+th*{1:46,2:74,3:30}[m_]+{1:10,2:17,3:12}[m_];D[b]=D[pk]@((Q@rot(n0,DV[0]*sg*th*(16,9,3,-4)[fi])) if m_==1 else np.eye(3))@rot(axf+f0*(DV[1]*sg*th*(1,.65,.15,-.3)[fi]),an_);pk=b
            pk=sd+'Hand'
            for m_,am in((1,18),(2,30),(3,38)):
                b=f'{sd}HandThumb{m_}';J[b]=J[pk]+D[pk]@(RP[b]-RP[pk]);base_=D[pk]@rot(axf*.6-f0*(.5*sg),max(0,cv)*am)
                if th>0:  # kciuk rownolegle do dloni, do przodu
                    ff=D[sd+'Hand']@f0;ni=D[sd+'Hand']@n0;hu=np.cross(ff,ni);hu=hu if hu[1]>0 else -hu
                    tgd=nz(ff+ni*{1:.40,2:.02,3:-.02}[m_]+hu*{1:.52 if sg>0 else .78,2:.10,3:-.04}[m_]);rd=nz(TL[b]-RP[b]);tgt_=between(D[sd+'Hand']@rd,tgd)@D[sd+'Hand']
                    rl=base_.T@tgt_;q_=quat(rl);q_=q_ if q_[3]>0 else -q_;a_=2*np.degrees(np.arccos(min(1,q_[3])));base_=base_@rot(q_[:3]+np.array([1e-9,0,0]),a_*th)
                D[b]=base_;pk=b
            # noga
            F_=P['F'+s][i];an,Rf=footpose(sd,F_);an=an+up
            j=J[sd+'UpLeg']=J['Hips']+R@(RP[sd+'UpLeg']-RP['Hips'])
            pole=R@np.array([0,.25,1.])*.6+rot(Y,F_[2])@np.array([0,0,1.])*.7+R@np.array([sg*.10,0,0])
            if 'kp'+s in P:pole=P['kp'+s][i]
            k,an2,ax=ik(j,an,L1,L2,nz(pole));U,Lw=limb(RP[sd+'UpLeg'],RP[sd+'Leg'],RP[sd+'Foot'],np.array([1.,0,0]),j,k,an2,ax if ax@R[:,0]>0 else -ax)
            D[sd+'UpLeg']=U;D[sd+'Leg']=Lw;J[sd+'Leg']=k;J[sd+'Foot']=an2;D[sd+'Foot']=Rf
            J[sd+'ToeBase']=an2+Rf@(RP[sd+'ToeBase']-RP[sd+'Foot'])
            pt=F_[3];con=1-np.clip(F_[4]/.06,0,1);D[sd+'ToeBase']=Rf@rot(X,-np.clip(pt,0,60)*con*(1 if P['jy'][i]<.03 else 0))
        W={b:D[b]@REST[b] for b in order}
        for b in order:
            p=PAR[b];loc[b][i]=quat((W[p].T if p!='Root' else np.eye(3))@W[b])
        loc['Root'][i]=[0,0,0,1];hipT[i]=J['Hips']-rt;JW.append({k:v.copy() for k,v in J.items()});DW.append(D)
    for b in loc:
        q=loc[b]
        for i in range(1,n):
            if q[i]@q[i-1]<0:q[i]*=-1
    c.loc,c.hipT,c.rootT,c.JW,c.DW,c.n=loc,hipT,rootT,JW,DW,n
    return c
