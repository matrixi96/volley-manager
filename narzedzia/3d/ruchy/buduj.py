"""Buduje 3d/vbanim.glb: ruchy siatkarskie zawodnikow meczu 3D.
Uruchomienie z katalogu gry:  python3 narzedzia/3d/ruchy/buduj.py
clips.py - pozy kluczowe, solve.py - kinematyka odwrotna na szkielecie z gry (b0.glb).
Skrypt wypisuje stale (tor rozbiegu, miejsce pilki), ktore sa wpisane w tools/m3d/ruchy.js.
"""
from clips import *
import struct
z0=-3.0
def by(n):return [c for c in C if c.name==n][0]
# --- zagrywka z wyskoku w wersji na mecz: krotki rozbieg, bo zawodnik startuje 1,3 m za linia ---
D=1.9-1.7333
sv=spike('zagrywka_mecz','','',D=D,serve=True);T72=D+.72
for ch,d in list(sv.K.items()):
    e={}
    for t,v in sorted(d.items()):
        if ch in('FL','FR'):
            lo=D+(.49 if ch=='FL' else .61)
            if t>=lo:e[t]=list(v)
        elif t>=T72-1e-6:
            if not(ch=='hd' and abs(t-1.0)<1e-6):e[t]=list(v)
        elif t in(0,.30,.55):e[{0:0,.30:.24,.55:.47}[t]]=list(v)
    sv.K[ch]=e
sv.K['hz'].update({0:[z0+.55],.24:[z0+.55],.47:[z0+.57]})
s0=[z0+.72,0,0,0]
sv.K['FL'].update({0:[.14]+s0,D+.36:[.14,z0+.72,2,18,0]});sv.K['FR'].update({0:[-.14]+s0,.45:[-.14]+s0})
sv.K['hz'].pop(T72,None);sv.K['hz'][T72]=[z0+1.10]
K=.52;c0=z0+.55
for ch,i in(('FL',1),('FR',1),('hz',0)):
    for t,v in sv.K[ch].items():v[i]=(v[i]-c0-(.17 if i else 0))*K+(.17 if i else 0)
sv.toss=(.4667,'obie')
#        nazwa w grze      klip              poczatek  koniec  fps  tor
OUT=[('VB_Pass','przyjecie_dolem',.05,1.55,30,0),('VB_Dig','obrona_niska',.5333-.75,1.50,30,0),
 ('VB_Set','odbicie_palcami',.0167,1.60,30,0),('VB_SetB','wystawa_za_glowe',.0167,1.60,30,0),
 ('VB_Attack','atak',1.7333-1.2,1.7333+.95,60,1),('VB_Tip','kiwka',1.7667-1.2,1.7667+.92,60,1),
 ('VB_FloatServe','zagrywka_szybujaca',1.4667-1.3,2.45,60,1),('VB_JumpServe','zagrywka_mecz',0,1.9+.98,60,1)]
def slerp(a,b,u):
    d=a@b
    if d<0:b=-b;d=-d
    if d>.9995:return nz(a+(b-a)*u)
    w=np.arccos(d);return (np.sin((1-u)*w)*a+np.sin(u*w)*b)/np.sin(w)
j0,B0=glb(R3+'vbanim.glb');names=[n.get('name') for n in j0['nodes']]
Wr=_W['root'] if '_W' in globals() else world(glb(R3+'b0.glb')[0])[0]['root'];legDy=[n['extras']['legDy'] for n in glb(R3+'b0.glb')[0]['nodes'] if n.get('name')=='skeleton'][0]
iR=np.linalg.inv(Wr);import solve as _s
_W=_s._W
INFO={}
buf=bytearray();J=dict(asset=dict(version='2.0',generator='Golden Set ruchy',copyright='Ruchy: wlasne. Szkielet: MakeHuman (CC0).'),scene=0,scenes=j0['scenes'],nodes=j0['nodes'],accessors=[],bufferViews=[],animations=[])
for n in J['nodes']:n.pop('mesh',None);n.pop('skin',None)
def acc_(a,t):
    a=np.asarray(a,'f4')
    while len(buf)%4:buf.append(0)
    J['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes));buf.extend(a.tobytes())
    d=dict(bufferView=len(J['bufferViews'])-1,componentType=5126,count=len(a),type=t)
    if t=='SCALAR':d.update(min=[float(a.min())],max=[float(a.max())])
    J['accessors'].append(d);return len(J['accessors'])-1
import solve,clips
for gn,cn,t0,t1,fps,trav in OUT:
    c=by(cn);solve.FPS=60;c.sample.__globals__['FPS']=60;solve.solve(c);clips.FPS=60
    P=c.sample();n=int(round((t1-t0)*fps))+1;ts=np.arange(n)/fps+t0
    f=np.clip(ts*60,0,c.n-1);i0=np.floor(f).astype(int);i1=np.minimum(i0+1,c.n-1);u=f-i0
    path=np.stack([P['hx'][:,0],P['hz'][:,0]],1) if trav else np.zeros((c.n,2))
    lin=lambda a:a[i0]*(1-u[:,None])+a[i1]*u[:,None]
    q={}
    for b in order:
        L=np.array([quat((RESTW['Hips']*0+ (c.DW[i][PAR[b]]@RESTW[PAR[b]]).T@(c.DW[i][b]@RESTW[b])) if PAR[b]!='Root' else Wr[:3,:3].T@(c.DW[i][b]@RESTW[b])) for i in range(c.n)])
        q[b]=np.array([slerp(L[a],L[z],w) for a,z,w in zip(i0,i1,u)])
        for k in range(1,n):
            if q[b][k]@q[b][k-1]<0:q[b][k]*=-1
    H=np.array([J_['Hips']-[p[0],y,p[1]] for J_,p,y in zip(c.JW,path,P['jy'][:,None][:,0])]);H=lin(H)
    raw_=H/SCALE+np.array([0,_s._lo,_s._z0]);loc=(iR@np.c_[raw_,np.ones(n)].T).T[:,:3]-np.array([0,legDy,0])@Wr[:3,:3]/np.linalg.norm(Wr[:3,1])
    A=dict(name=gn,samplers=[],channels=[]);tt=acc_(np.arange(n)/fps,'SCALAR')
    def ch(node,pth,a,ty):
        A['samplers'].append(dict(input=tt,output=acc_(a,ty),interpolation='LINEAR'));A['channels'].append(dict(sampler=len(A['samplers'])-1,target=dict(node=names.index(node),path=pth)))
    for b in order:ch(MAP[b],'rotation',q[b],'VEC4')
    ch('pelvis','translation',loc,'VEC3');J['animations'].append(A)
    tc,kind,_,_=c.ball[0];ic=int(round(tc*60));p=ballpos(c,ic,kind);p=p-[path[ic,0],P['jy'][ic],path[ic,1]]
    I=dict(kontakt=round(ic/60-t0,3),dl=round((n-1)/fps,3),przod=round(p[2]/1.98,3),prawo=round(-p[0]/1.98,3),wys=round(p[1]/1.98,3),skret=round(c.maxtw))
    if trav:
        I['tor']=[[round(t,2),round(float(np.interp((t+t0)*60,np.arange(c.n),path[:,1])-path[ic,1] if 'Serve' not in gn else np.interp((t+t0)*60,np.arange(c.n),path[:,1])-np.interp(t0*60,np.arange(c.n),path[:,1])),3)] for t in np.arange(0,(n-1)/fps+.001,.1)]
    if getattr(c,'toss',None):
        k=int(round(c.toss[0]*60));h=ballpos(c,k,c.toss[1]);b0=np.interp(t0*60,np.arange(c.n),path[:,1]);I['podrzut']=dict(t=round(k/60-t0,3),przod=round((h[2]-b0)/1.98,3),prawo=round(-h[0]/1.98,3),wys=round(h[1]/1.98,3))
        I['start_do_kontaktu']=round(path[ic,1]-b0,3)
    INFO[gn]=I;print(gn,json.dumps(I))
J['buffers']=[dict(byteLength=len(buf))]
while len(buf)%4:buf.append(0)
s=json.dumps(J,separators=(',',':')).encode();s+=b' '*(-len(s)%4)
open(R3+'vbanim.glb','wb').write(struct.pack('<III',0x46546C67,2,20+len(s)+8+len(buf))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(buf),0x004E4942)+bytes(buf))
print('vbanim.glb',round((20+len(s)+8+len(buf))/1e6,2),'MB')
