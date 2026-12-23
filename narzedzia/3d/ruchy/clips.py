from solve import *
C=[]
def S(c,t,**o):
    "postawa siatkarska"
    d=dict(hy=.90,hx=0,hz=-.10,hr=(0,20,0),sp=(0,20,0),hd=(0,-4,0),a=(.24,-.36,.34),e=(.7,-.55,-.35),f=(-.25,.15,1),n=(-.75,.6,.1),w=.55,c=.3,s=.4,th=0,pr=0,F=(.30,.17,10,9,0));d.update(o);c.k(t,**d)
def new(*a,**k):c=Clip(*a,**k);C.append(c);return c
# ================= POSTAWY
c=new('stanie',3.2,True,'Stanie','Ruch')
for t in(0,1.6,3.2):
    u=t==1.6;c.k(t,hy=1.128 if not u else 1.124,hx=.012 if not u else -.012,hz=-.005,hr=(0,2,0),sp=(0,3 if not u else 1.5,0),hd=(0 if not u else 6,0,0),a=(.285,-.565 if not u else -.56,.055),e=(.35,0,-1),f=(0,-1,.25),n=(-1,0,.1),w=.5,c=.35,s=0,F=(.17,.13,9,0,0))
c=new('gotowosc',1.4,True,'Postawa gotowości','Ruch')
for i in range(5):
    t=i*.35;u=i%2;S(c,t,hy=.90-.028*u,hx=.022*(1 if i%4==1 else -1 if i%4==3 else 0),a=(.24,-.36-.012*u,.34),F=(.30,.17,10,9+5*(1-u),0))
# ================= CHODY
def gait(c,T,v,duty,hy,bob,lift,lean,sw,wid,elb,yawh,heel,dirx=0,hz=0,sidelift=None):
    n=int(round(T*FPS));amp=v*duty*T
    for i in range(n+1):
        ph=i/n;t=i/FPS
        for s,off,sg in(('L',0,1),('R',.5,-1)):
            p=(ph+off)%1
            if p<duty:
                q=p/duty;x=amp*(.5-q);h=0;pit=(-heel[0]*(1-min(1,q/.18)) if heel[0] else 0)+heel[1]*max(0,(q-.55)/.45)**1.6
            else:
                q=(p-duty)/(1-duty);e=q*q*(3-2*q);x=amp*(-.5+e);h=lift*np.sin(np.pi*q)**1.0*(1.25-.5*q)
                pit=heel[1]+(heel[2]-heel[1])*min(1,q/.35) if q<.35 else heel[2]+(-heel[0]-heel[2])*((q-.35)/.65)
            z=.17+x*(1 if v>=0 else 1);c.k(t,**{'F'+s:(sg*wid,z,sg*6,pit,h)})
        w=2*np.pi*ph
        c.k(t,hy=hy+bob*np.cos(2*w+bobph),hx=.018*np.cos(w-2*np.pi*duty/2),hz=hz,hr=(yawh*np.cos(w)*-1,lean*.45,2*np.cos(w-1)),sp=(yawh*2.1*np.cos(w),lean*.55,-2*np.cos(w-1)),hd=(0,0,0))
        for s,sg,k in(('L',1,-1),('R',-1,1)):
            a=np.radians(sw*np.cos(w)*k+swoff);el=np.radians(elb+elv*np.cos(w)*k)
            U=np.array([0,-np.cos(a),np.sin(a)])*A1;Fv=np.array([0,-np.cos(a+el),np.sin(a+el)])*A2;p=U+Fv
            c.k(t,**{'a'+s:(sg*(.255-.07*max(0,p[2]/.5)),p[1],p[2]),'e'+s:(sg*.25,-.25+0,-1),'f'+s:(0,0,1),'n'+s:(-sg,0,0),'w'+s:0,'c'+s:cur})
bobph=np.pi*.9;swoff=2;elv=8;cur=.35
c=new('chod',1.0667,True,'Chód','Ruch');c.speed=1.45;gait(c,c.dur,1.45,.60,1.105,.016,.055,4,24,.105,18,4,(16,30,46))
bobph=np.pi*1.25;swoff=8;elv=14;cur=.45
c=new('bieg',.7,True,'Bieg','Ruch');c.speed=3.9;gait(c,c.dur,3.9,.36,1.045,.035,.24,17,42,.09,82,7,(4,38,72),hz=-.02)
bobph=np.pi*1.25;swoff=0;elv=6
c=new('bieg_tylem',.6667,True,'Bieg tyłem','Ruch');c.speed=-2.1;gait(c,c.dur,-2.1,.48,.985,.022,.10,14,18,.14,78,4,(0,8,26),hz=-.06)
def shuffle(sd):
    c=new('krok_dostawny_'+('lewo' if sd>0 else 'prawo'),.5333,True,'Krok dostawny w '+('lewo' if sd>0 else 'prawo'),'Ruch');c.speed=2.0*1;v=2.0;T=c.dur;n=16
    for i in range(n+1):
        ph=i/n;t=i/FPS
        for s,sg,off in(('L',1,0),('R',-1,.42)):
            p=(ph+ (off if sg==sd else (0 if sd<0 else .42)))%1 if 0 else (ph+(0 if sg==sd else .40))%1
            du=.56;A=v*T*du
            if p<du:x=A*(.5-p/du);h=0;pit=9+8*max(0,p/du-.6)
            else:
                q=(p-du)/(1-du);x=A*(-.5+q*q*(3-2*q));h=.055*np.sin(np.pi*q);pit=12
            c.k(t,**{'F'+s:(sg*.33+sd*x*.98,.17,sg*10,pit,h)})
        w=2*np.pi*ph;c.k(t,hy=.90+.018*np.cos(w+.6),hx=0,hz=-.10,hr=(0,20,sd*-2),sp=(0,18,sd*2),hd=(0,-3,0),a=(.27,-.33+.012*np.cos(w+1),.33),e=(.8,-.5,-.3),f=(-.2,.15,1),n=(-.75,.6,.1),w=.5,c=.3,s=.4)
shuffle(1);shuffle(-1)
# ================= DOL
PL=dict(e=(-.25,-1,-.1),f=(0,-.5,.87),n=(-1,.0,0),w=.92,c=.5,s=0,th=1,pr=1)
def plat(x,y,z,o=.027):return dict(aL=(x+o,y,z),aR=(x-o,y,z))  # dlugosc ustala solver (proste rece)
def con(c,t,kind,inn,out,**k):c.ev.append(dict(t=round(t,3),typ=kind));c.ball.append((t,kind,inn,out))
def dol(name,label,grp,low=.80,hi=.93,drive=.07,follow=-.20,out=((0,3.2,2.2),1.15),inn=((0,3.0,8.5),.95),ct=.8,step=True,fw=.5):
    c=new(name,1.7,False,label,grp);S(c,0)
    fr1=(-.31,.30,-8,12,0) if step else (-.30,.17,-10,9,0)
    c.k(.10,FR=(-.30,.17,-10,9,0)).k(.24,FR=(-.31,.25,-8,8,.05)).k(.38,FR=fr1)
    c.k(1.15,FR=fr1).k(1.32,FR=(-.30,.23,-9,9,.045)).k(1.5,FR=(-.30,.17,-10,9,0))
    c.k(0,FL=(.30,.17,10,9,0)).k(ct-.1,FL=(.31,.17,8,10,0)).k(ct+.2,FL=(.31,.17,8,22,0)).k(1.5,FL=(.30,.17,10,9,0))
    c.k(.45,hy=low,hz=-.10,hr=(0,24,0),sp=(0,20,0),hd=(0,4,0),**plat(0,-.42,.36),**PL)
    c.k(ct-.12,hy=low-.015,hz=-.09,hr=(0,25,0),sp=(0,21,0),hd=(0,10,0),**plat(0,-.40,.40),**PL)
    c.k(ct,hy=low+drive*.55,hz=-.04,hr=(0,20,0),sp=(0,18,0),hd=(0,10,0),**plat(0,-.33,.47),**PL)
    c.k(ct+.16,hy=hi,hz=.03,hr=(0,13,0),sp=(0,12,0),hd=(0,-8,0),**plat(0,follow,.54),**PL)
    c.k(ct+.32,hy=hi-.01,hz=.02,hr=(0,14,0),sp=(0,13,0),hd=(0,-16,0),**plat(0,follow-.06,.52),**PL)
    c.k(1.32,hd=(0,-12,0));S(c,1.5);S(c,1.7);con(c,ct,'przedramiona',inn,out);return c
c=dol('przyjecie_dolem','Przyjęcie zagrywki dołem','Przyjęcie')
def bok(sd):
    c=new('przyjecie_bok_'+('lewo' if sd>0 else 'prawo'),1.8,False,'Przyjęcie z boku ('+('lewa' if sd>0 else 'prawa')+')','Przyjęcie');S(c,0)
    M=(lambda v:v) if sd>0 else (lambda v:[-v[0]]+list(v[1:]))
    a,b=('L','R') if sd>0 else('R','L')
    def K(t,x=None,hr=None,sp=None,hd=None,arm=None,near=None,far=None,**k):
        if x is not None:k['hx']=x*sd
        for n_,v in(('hr',hr),('sp',sp),('hd',hd)):
            if v:k[n_]=(v[0]*sd,v[1],v[2]*sd)
        if near:k['F'+a]=(near[0]*sd,near[1],near[2]*sd,near[3],near[4])
        if far:k['F'+b]=(far[0]*sd,far[1],far[2]*sd,far[3],far[4])
        if arm:k.update(plat(arm[0]*sd,arm[1],arm[2]));k.update(PL)
        c.k(t,**k)
    K(.10,near=(.30,.17,10,9,0));K(.26,near=(.52,.20,18,4,.07));K(.42,near=(.70,.22,24,4,0));K(.95,near=(.70,.22,24,6,0),far=(-.30,.17,-10,16,0));K(.42,far=(-.30,.17,-10,14,0));K(.75,far=(-.30,.17,-4,34,0))
    K(1.12,near=(.68,.21,20,6,0));K(1.34,near=(.48,.18,14,8,.06));K(1.55,near=(.30,.17,10,9,0));K(1.55,far=(-.30,.17,-10,9,0))
    K(.45,x=.30,hy=.80,hz=-.08,hr=(10,22,-4),sp=(24,18,-6),hd=(12,4,0),arm=(0,-.38,.38))
    K(.68,x=.38,hy=.775,hz=-.06,hr=(15,22,-5),sp=(42,18,-10),hd=(20,8,0),arm=(0,-.30,.42))
    K(.80,x=.39,hy=.80,hz=-.04,hr=(13,20,-5),sp=(39,16,-11),hd=(18,8,0),arm=(0,-.24,.45))
    K(.98,x=.36,hy=.85,hz=-.02,hr=(6,16,-3),sp=(18,14,-8),hd=(4,-4,0),arm=(0,-.18,.49))
    K(1.15,x=.30,hy=.88,hz=-.04,hr=(0,17,0),sp=(8,15,-3),hd=(0,-10,0),arm=(0,-.26,.46))
    S(c,1.6);S(c,1.8);con(c,.80,'przedramiona',((sd*1.6,2.6,8.5),.9),((-sd*.6,3.2,2.4),1.2))
bok(1);bok(-1)
# ================= PALCE
def palce(name,label,grp,back=False,jump=False,low=.86,out=((0,3.1,3.6),1.15),inn=((3.6,2.6,1.6),1.15),high=1.11):
    D=.62 if jump else 0;c=new(name,(1.6 if not jump else 2.15),False,label,grp);ct=.78+(D-.05 if jump else 0);S(c,0);E=c.dur
    G=dict(f=(-.42,.80,-.42),n=(-.55,.42,.72),w=1,c=.26,s=1.25,e=(.85,-.62,.6))
    F0=(.24,.19,8,6,0);R1=(-.22,.27,-6,6,0)
    c.k(0,FL=(.30,.17,10,9,0),FR=(-.30,.17,-10,9,0));c.k(.14,FR=(-.28,.23,-8,6,.05));c.k(.30,FR=R1);c.k(.22,FL=(.30,.17,10,9,0));c.k(.34,FL=(.27,.17,9,6,.035));c.k(.46,FL=F0)
    if not jump:
        c.k(.46,hy=low,hz=-.02,hr=(0,8,0),sp=(0,6,0),hd=(0,-26,0),a=(.150,.325,.225),**G)
        c.k(ct-.14,hy=low+.02,hz=0,hr=(0,5,0),sp=(0,2,0),hd=(0,-32,0),a=(.140,.325,.215),**G)
        z=-.04 if back else .24
        c.k(ct,hy=low+.13,hz=.01,hr=(0,3,0),sp=(0,-3 if not back else -10,0),hd=(0,-36 if not back else -46,0),a=(.135,.340,.225 if not back else .17),**G)
        c.k(ct+.12,hy=high,hz=.05 if not back else .02,hr=(0,2 if not back else -6,0),sp=(0,-4 if not back else -22,0),hd=(0,-34 if not back else -56,0),a=(.16,.65,.20 if not back else -.06),f=(-.05,.95,.30 if not back else -.35),n=(-.35,-.1,.9 if not back else .2),w=1,c=.12,s=.9,e=(1,-.1,.55))
        c.k(ct+.30,hy=high,hz=.05 if not back else .02,hr=(0,2 if not back else -5,0),sp=(0,-3 if not back else -18,0),hd=(0,-30 if not back else -50,0),a=(.17,.55,.21 if not back else -.03),f=(-.05,.95,.32 if not back else -.3),n=(-.35,-.1,.9 if not back else .2),w=1,c=.15,s=.8,e=(1,-.1,.55))
        for s,f in(('L',F0),('R',R1)):
            c.k(ct-.1,**{'F'+s:f});c.k(ct+.12,**{'F'+s:f[:3]+(34,0)});c.k(ct+.34,**{'F'+s:f[:3]+(20,0)})
        c.k(1.36,FL=(.30,.17,10,9,0),FR=(-.30,.17,-10,9,0));S(c,1.42);S(c,E)
    else:
        t0,t1=.80,1.38;ct=1.12;c.jump(t0,t1)
        c.k(.52,hy=.80,hz=-.05,hr=(0,20,0),sp=(0,12,0),hd=(0,-24,0),a=(.18,.22,.28),e=(.85,-.6,.4),f=(-.35,.7,.3),n=(-.6,.45,.6),w=.8,c=.3,s=.8)
        c.k(t0,hy=1.13,hz=0,hr=(0,3,0),sp=(0,0,0),hd=(0,-32,0),a=(.150,.330,.225),**G)
        c.k(ct-.08,hy=1.12,hr=(0,2,0),sp=(0,-2,0),hd=(0,-36,0),a=(.140,.330,.215),**G)
        c.k(ct,hy=1.12,hz=.02,hr=(0,1,0),sp=(0,-5,0),hd=(0,-36,0),a=(.135,.340,.225),**G)
        c.k(ct+.1,hy=1.12,hr=(0,0,0),sp=(0,-5,0),hd=(0,-32,0),a=(.16,.65,.20),f=(-.05,.95,.3),n=(-.35,-.1,.9),w=1,c=.12,s=.9,e=(1,-.1,.55))
        c.k(t1,hy=1.09,hz=.03,hr=(0,5,0),sp=(0,3,0),hd=(0,-20,0),a=(.19,.40,.30),f=(-.05,.8,.5),n=(-.35,-.1,.9),w=1,c=.2,s=.6,e=(1,-.3,.4))
        c.k(t1+.17,hy=.88,hz=-.05,hr=(0,18,0),sp=(0,14,0),hd=(0,-10,0),a=(.26,-.05,.34),e=(.9,-.5,0),f=(-.1,.5,.9),w=.7)
        for s,f in(('L',(.24,.19,8)),('R',(-.22,.27,-6))):
            c.k(.50,**{'F'+s:f+(8,0)});c.k(.66,**{'F'+s:f+(12,0)});c.k(t0,**{'F'+s:f+(48,0)});c.k(t0+.12,**{'F'+s:(f[0],f[1]-.05,f[2],58,.0)});c.k(t1-.08,**{'F'+s:f+(30,.0)});c.k(t1,**{'F'+s:f+(24,0)});c.k(t1+.09,**{'F'+s:f+(4,0)});c.k(t1+.24,**{'F'+s:f+(6,0)})
        c.k(1.72,FL=(.24,.17,9,8,.04)).k(1.84,FL=(.30,.17,10,9,0)).k(1.78,FR=(-.22,.27,-6,8,0)).k(1.88,FR=(-.25,.18,-9,8,.035)).k(1.99,FR=(-.30,.17,-10,9,0))
        S(c,2.0);S(c,E)
    con(c,ct,'dlonie',inn,out);return c
palce('przyjecie_palcami','Przyjęcie palcami','Przyjęcie',low=.80,inn=((0,2.7,8.5),.95),out=((.4,3.4,2.4),1.2),high=1.06)
# ================= OBRONA
c=new('obrona_niska',1.7,False,'Obrona niska','Obrona');S(c,0)
c.k(.08,FL=(.30,.17,10,9,0),FR=(-.30,.17,-10,9,0)).k(.20,FL=(.37,.28,14,4,.06)).k(.33,FL=(.43,.38,16,2,0)).k(.24,FR=(-.31,.16,-14,14,0)).k(.42,FR=(-.36,.10,-20,38,0)).k(.95,FL=(.43,.38,16,2,0),FR=(-.36,.10,-20,38,0)).k(1.2,FL=(.36,.28,12,6,.05)).k(1.4,FL=(.30,.17,10,9,0),FR=(-.30,.17,-10,9,0))
c.k(.18,hy=.80,hr=(0,28,0),sp=(0,22,0),hd=(0,-6,0),**plat(0,-.42,.32),**PL)
c.k(.42,hy=.56,hz=.08,hr=(0,34,0),sp=(0,20,0),hd=(0,-2,0),**plat(0,-.36,.44),**PL)
c.k(.55,hy=.545,hz=.10,hr=(0,33,0),sp=(0,18,0),hd=(0,0,0),**plat(0,-.32,.46),**PL)
c.k(.72,hy=.60,hz=.11,hr=(0,26,0),sp=(0,14,0),hd=(0,-14,0),**plat(0,-.20,.54),**PL)
c.k(.92,hy=.64,hz=.08,hr=(0,24,0),sp=(0,14,0),hd=(0,-18,0),**plat(0,-.26,.50),**PL)
S(c,1.45);S(c,1.7);con(c,.55,'przedramiona',((.5,2.6,7.0),.42),((0,3.6,1.5),1.3))
c=new('obrona_padem',2.7,False,'Obrona padem','Obrona');S(c,0)
kf=dict
c.k(.06,FR=(-.30,.17,-10,9,0)).k(.20,FR=(-.24,.50,-6,4,.07)).k(.34,FR=(-.18,.80,-4,2,0)).k(.52,FR=(-.18,.80,-4,48,0)).k(.68,FR=(-.18,.66,-4,82,.20)).k(.86,FR=(-.17,.62,-2,96,.24)).k(1.06,FR=(-.16,.72,0,92,.06)).k(1.35,FR=(-.16,.74,0,88,.03))
c.k(.24,FL=(.30,.17,10,24,0)).k(.40,FL=(.26,.10,6,58,.08)).k(.50,FL=(.24,.06,5,80,.30)).k(.62,FL=(.20,.20,4,96,.42)).k(.86,FL=(.18,.46,2,104,.40)).k(1.08,FL=(.17,.68,0,94,.08)).k(1.35,FL=(.17,.72,0,88,.03))
c.k(.24,hy=.72,hz=.18,hr=(0,42,0),sp=(0,16,0),hd=(0,-2,0),aL=(.26,-.30,.40),aR=(-.24,-.34,.40),n=(-.3,.9,.1),f=(0,.0,1),w=.6,c=.2,s=.4)
c.k(.46,hy=.60,hz=.82,hr=(0,62,0),sp=(0,6,0),hd=(0,-2,0),aL=(.27,-.28,.42),aR=(-.16,-.20,.55),e=(.7,.5,-.2),n=(-.1,-1,.1),f=(0,.1,1),w=.8,c=.05,s=.4)
c.k(.66,hy=.31,hz=1.30,hr=(0,88,0),sp=(0,-10,0),hd=(0,8,0),aL=(.30,-.22,.34),aR=(-.12,-.20,.56),n=(-.1,-1,.1),f=(0,.0,1),w=1,c=0,s=.4)
c.k(.86,hy=.155,hz=1.52,hr=(0,96,0),sp=(0,-26,0),hd=(0,2,0),aL=(.36,-.20,.20),aR=(-.14,-.20,.55),w=1)
c.k(1.10,hy=.135,hz=1.66,hr=(0,91,0),sp=(0,-14,0),hd=(0,6,0),aL=(.36,-.145,.12),aR=(-.20,-.145,.50),w=1)
c.k(1.35,hy=.135,hz=1.68,hr=(0,90,0),sp=(0,-14,0),hd=(0,2,0),aL=(.33,-.15,.06),aR=(-.33,-.15,.08),e=(.6,.6,-.7),n=(0,-1,0),f=(0,0,1),w=1,c=0)
c.k(1.62,hy=.36,hz=1.52,hr=(0,72,0),sp=(0,2,0),hd=(0,2,0),aL=(.27,-.47,.10),aR=(-.27,-.47,.10),w=1)
c.k(1.52,FL=(.18,.74,0,80,.02)).k(1.70,FL=(.24,1.20,4,60,.10)).k(1.88,FL=(.26,1.72,8,6,0)).k(1.72,FR=(-.18,.78,-2,66,0)).k(1.98,FR=(-.18,.86,-4,58,0)).k(2.16,FR=(-.26,1.42,-8,20,.09)).k(2.34,FR=(-.30,1.75,-10,9,0)).k(2.4,FL=(.30,1.75,10,9,0))
c.k(1.92,hy=.56,hz=1.48,hr=(0,42,0),sp=(0,14,0),hd=(0,-2,0),aL=(.25,-.42,.26),aR=(-.26,-.42,.24),e=(.7,-.4,-.4),n=(-.6,-.5,.1),f=(0,-.2,1),w=.6,c=.25)
S(c,2.42,hz=1.48);S(c,2.7,hz=1.48);c.k(2.34,FR=(-.30,1.75,-10,9,0)).k(2.42,FL=(.30,1.75,10,9,0),FR=(-.30,1.75,-10,9,0)).k(2.7,FL=(.30,1.75,10,9,0),FR=(-.30,1.75,-10,9,0))
c.travel=True;con(c,.70,'dlon_grzbiet',((.6,2.8,8.5),.55),((-.1,2.6,2.6),1.1))
# ================= ODBICIA
palce('odbicie_palcami','Odbicie palcami','Odbicie palcami')
palce('wystawa_za_glowe','Wystawa za głowę','Odbicie palcami',back=True,out=((0,3.0,-3.0),1.15))
palce('wystawa_w_wyskoku','Wystawa w wyskoku','Odbicie palcami',jump=True,out=((0,3.1,3.6),.75))
dol('odbicie_dolem','Odbicie dołem','Odbicie dołem',low=.76,hi=1.04,drive=.14,follow=-.04,inn=((.2,3.6,3.2),1.2),out=((0,3.4,3.0),1.45))
# ================= ATAK / ZAGRYWKA Z WYSKOKU
def spike(name,label,grp,D=0,tip=False,serve=False):
    c=new(name,D+3.0,False,label,grp);c.travel=True;z0=-3.0;t=lambda x:D+x
    def FS(s,x,*v):c.k(t(x),**{'F'+s:v})
    S(c,0,hz=z0-.10) if not serve else None
    lf=(.30,z0+.17,10);rf=(-.30,z0+.17,-10)
    if not serve:
        for s,f in(('L',lf),('R',rf)):c.k(0,**{'F'+s:f+(9,0)})
        FS('L',.38,*lf,16,0);FS('R',.10,*rf,14,0)
    # kroki: P, L, P(dlugi), L
    FS('R',.24,-.18,z0+.42,-3,14,.08);FS('R',.40,-.14,z0+.72,0,-8,0);FS('R',.47,-.14,z0+.72,0,0,0);FS('R',.62,-.14,z0+.72,0,34,0)
    FS('L',.50,.18,z0+.62,4,46,.12);FS('L',.62,.14,z0+1.18,2,10,.13);FS('L',.72,.12,z0+1.48,0,-9,0);FS('L',.78,.12,z0+1.48,0,0,0);FS('L',.92,.12,z0+1.48,0,40,0)
    FS('R',.78,-.15,z0+1.25,-4,44,.14);FS('R',.90,-.17,z0+2.05,-14,4,.12);FS('R',1.00,-.18,z0+2.42,-24,-16,0);FS('R',1.07,-.18,z0+2.42,-24,0,0)
    FS('L',1.03,.17,z0+2.30,-10,26,.10);FS('L',1.14,.24,z0+2.74,-34,6,0);FS('L',1.22,.24,z0+2.74,-34,10,0)
    T0,T1=1.36,2.16;c.jump(t(T0),t(T1));cz=z0+2.62
    FS('R',1.20,-.18,z0+2.42,-24,10,0);FS('R',T0,-.18,z0+2.42,-22,52,0);FS('L',T0,.24,z0+2.74,-30,50,0)
    FS('R',1.56,-.17,cz-.24,-10,74,.16);FS('L',1.56,.20,cz-.14,-12,70,.12);FS('R',1.76,-.15,cz+.12,-4,48,.03);FS('L',1.76,.17,cz+.16,4,46,.02)
    FS('R',2.0,-.18,cz+.46,-4,34,.0);FS('L',2.0,.18,cz+.50,6,32,0);FS('R',T1,-.20,cz+.56,-5,24,0);FS('L',T1,.20,cz+.56,8,24,0)
    ez=cz+.56
    for s,x in(('L',.20),('R',-.20)):FS(s,T1+.08,x,ez,8*np.sign(x),3,0);FS(s,2.42,x,ez,8*np.sign(x),5,0)
    FS('R',2.52,-.26,ez,-9,8,.045);FS('R',2.64,-.30,ez,-10,9,0);FS('L',2.62,.20,ez,8,8,0);FS('L',2.72,.25,ez,9,9,.04);FS('L',2.84,.30,ez,10,9,0)
    H=lambda x,**k:c.k(t(x),**k)
    if not serve:H(.15,hz=z0,hy=.93,hx=0)
    H(.40,hz=z0+.38,hy=1.02,hx=0,hr=(0,12,0),sp=(0,12,0),hd=(0,-8,0),aL=(.25,-.42,.28),aR=(-.25,-.50,-.05),e=(.4,-.3,-1),f=(0,-.4,1),n=(-1,0,0),w=.3,c=.35,s=.2)
    H(.72,hz=z0+1.05,hy=1.02,hr=(-4,14,0),sp=(0,12,0),hd=(0,-14,0),aL=(.24,-.38,.34),aR=(-.24,-.38,.34),c=.3)
    H(.98,hz=z0+1.92,hy=.92,hr=(-14,20,0),sp=(-6,16,0),hd=(0,-20,0),aL=(.27,-.27,-.47),aR=(-.27,-.27,-.47),e=(.3,.4,-1),f=(0,-.5,-1),n=(-.6,.6,-.3),w=.3,c=.25)
    H(1.12,hz=z0+2.24,hy=.80,hx=.02,hr=(-26,24,0),sp=(-10,18,0),hd=(0,-24,0),aL=(.29,-.42,-.32),aR=(-.29,-.42,-.34),e=(.3,.4,-1))
    H(1.23,hz=z0+2.46,hy=.86,hr=(-26,16,0),sp=(-10,12,0),hd=(0,-28,0),aL=(.27,-.40,.30),aR=(-.28,-.44,.24),e=(.5,-.5,-.6),f=(0,.3,1),n=(-1,0,0),w=.3)
    H(T0,hz=cz,hy=1.13,hx=.02,hr=(-22,2,0),sp=(-14,-6,0),hd=(0,-32,0),aL=(.20,.42,.34),aR=(-.30,.18,.34),e=(.8,-.3,.1),f=(-.1,1,.3),n=(-.6,0,.8),w=.5,c=.15,s=.3)
    H(1.54,hz=cz+.18,hr=(-24,-8,0),sp=(-30,-20,0),hd=(-4,-34,0),aL=(.17,.54,.18),aR=(-.44,.17,-.12),eL=(.8,-.1,.3),eR=(-.95,.15,-.45),fR=(.15,.75,-.65),nR=(.1,.65,.75),wR=.8,cL=.15,cR=.08)
    if not tip:
        H(1.66,hr=(-10,-2,0),sp=(-4,-10,-4),hd=(-2,-30,0),aL=(.24,.10,.34),aR=(-.34,.40,-.02),eL=(.8,-.6,-.2),eR=(-.8,.35,.65),fR=(.05,.8,-.6),nR=(.05,.6,.8),wR=.8)
        H(1.745,hr=(0,6,0),sp=(14,2,-10),hd=(0,-26,0),aL=(.23,-.18,.26),aR=(-.22,.70,.13),eR=(-.7,.1,.7),fR=(0,.95,.3),nR=(0,-.32,.95),wR=.9)
        H(1.82,hr=(6,14,0),sp=(20,14,-8),hd=(0,-14,0),aL=(.24,-.30,.16),aR=(-.15,.40,.52),eR=(-.9,.2,.1),fR=(0,.1,1),nR=(0,-1,.1),wR=.9,cR=.1)
        H(1.95,hr=(8,18,0),sp=(22,20,-4),hd=(0,-6,0),aL=(.27,-.32,.08),aR=(.02,-.18,.52),eR=(-.9,.1,-.2),fR=(.1,-.7,.8),nR=(.2,-.7,-.6),wR=.5)
        ct=1.745
    else:
        H(1.68,hr=(-10,-2,0),sp=(-8,-10,-4),hd=(-2,-30,0),aL=(.24,.16,.34),aR=(-.32,.42,.06),eL=(.8,-.6,-.2),eR=(-.8,.25,.6),fR=(.05,.95,-.3),nR=(.05,.3,.95),wR=.9,cR=.2)
        H(1.77,hr=(-2,4,0),sp=(8,0,-10),hd=(0,-26,0),aL=(.23,-.14,.28),aR=(-.20,.66,.22),eR=(-.7,.1,.7),fR=(0,.95,.25),nR=(.05,-.1,.99),wR=1,cR=.22)
        H(1.88,hr=(0,8,0),sp=(12,6,-8),hd=(0,-20,0),aL=(.25,-.26,.2),aR=(-.17,.48,.36),eR=(-.8,.1,.4),fR=(0,.75,.65),nR=(.05,-.6,.75),wR=1,cR=.15)
        H(2.0,hr=(2,12,0),sp=(8,12,-4),hd=(0,-10,0),aL=(.27,-.30,.12),aR=(-.22,.1,.5),eR=(-.8,-.3,.1),fR=(0,.4,.9),nR=(.2,-.8,.4),wR=.6)
        ct=1.77
    H(T1,hz=ez-.20,hx=0,hy=1.08,hr=(2,14,0),sp=(12,16,0),hd=(0,-4,0),aL=(.33,-.30,.20),aR=(-.10,-.36,.40),e=(.7,-.4,-.4),f=(0,-.2,1),n=(-.7,-.6,0),w=.4,c=.3)
    H(T1+.19,hz=ez-.29,hy=.80,hr=(0,30,0),sp=(4,24,0),hd=(0,-10,0),aL=(.36,-.28,.30),aR=(-.28,-.34,.34),c=.3)
    H(2.62,hy=.90,hz=ez-.27);S(c,t(2.86),hz=ez-.27);S(c,t(3.0),hz=ez-.27)
    c.k(t(2.86),FL=(.30,ez,10,9,0),FR=(-.30,ez,-10,9,0)).k(t(3.0),FL=(.30,ez,10,9,0),FR=(-.30,ez,-10,9,0))
    if serve:
        st=dict(hy=1.10,hx=0,hr=(0,4,0),sp=(0,6,0),F=(.15,0,8,0,0))
        L0=dict(aL=(.12,-.24,.42),aR=(-.12,-.24,.42),e=(.6,-.8,-.2),f=(-.3,.1,1),n=(-.95,.25,.1),w=.8,c=.12,s=.9)
        for tt,hy_ in((0,1.115),(.30,1.05),(.55,1.12),(.8,1.11)):c.k(tt,hy=hy_,hx=0,hz=z0,hr=(0,4 if tt!=.3 else 12,0),sp=(0,6 if tt!=.3 else 12,0),hd=(0,2 if tt<.4 else -38,0),**(dict(FL=(.15,z0+.17,8,0 if tt!=.55 else 10,0),FR=(-.15,z0+.17,-8,0 if tt!=.55 else 10,0)) if tt<.56 else {}))
        c.k(0,**L0);c.k(.30,**{**L0,'aL':(.12,-.44,.34),'aR':(-.12,-.44,.34)});c.k(.55,**{**L0,'aL':(.14,.16,.50),'aR':(-.14,.16,.50),'f':(-.1,.8,.6),'n':(-.8,-.1,.6),'c':.0});c.k(.75,**{**L0,'aL':(.18,.16,.44),'aR':(-.18,.16,.44),'f':(-.1,.8,.6),'n':(-.8,-.1,.6)});c.k(1.0,hd=(0,-36,0))
        FS('L',.38,.15,z0+.17,8,12,0) if t(.38)>.8 else None;FS('R',.10,-.15,z0+.17,-8,12,0)
        c.toss=(.55,'obie')
    c.con_t=t(ct)
    if serve:con(c,t(ct),'dlon_prawa',None,((-.5,.12,13.5),.85))
    elif tip:con(c,t(ct),'palce_prawa',((2.6,2.3,.1),1.25),((-.5,.12,2.2),1.0))
    else:con(c,t(ct),'dlon_prawa',((2.6,2.3,.1),1.25),((-1.2,.12,6.2),.36))
    return c
spike('atak','Atak z rozbiegu','Atak');spike('kiwka','Kiwka','Atak',tip=True)
# ================= ZAGRYWKA STACJONARNA
c=new('zagrywka_szybujaca',2.5,False,'Zagrywka szybująca','Zagrywka')
c.k(0,hy=1.115,hx=0,hz=-.05,hr=(-12,3,0),sp=(-6,4,0),hd=(0,2,0),aL=(.06,-.16,.46),aR=(-.24,-.10,.34),eL=(.6,-.9,-.1),eR=(-.8,-.5,-.2),fL=(-.1,.15,1),nL=(-.05,1,-.1),fR=(.3,.3,.9),nR=(.7,-.7,.1),w=.9,c=.12,s=.6,FL=(.13,.32,4,0,0),FR=(-.15,.02,-28,0,0))
c.k(.45,hy=1.09,hz=-.09,hr=(-14,4,0),sp=(-8,4,0),aL=(.07,-.26,.44),aR=(-.32,-.02,.22))
c.k(.80,hy=1.105,hz=-.10,hr=(-20,0,0),sp=(-14,-3,0),hd=(0,-22,0),aL=(.10,.14,.55),aR=(-.42,.13,-.06),eR=(-.95,.05,-.4),fL=(-.05,.6,.8),nL=(-.05,.8,-.6),fR=(.1,.9,-.4),nR=(.1,.4,.9),cL=.02,cR=.02)
c.k(1.02,hz=-.08,hr=(-24,-3,0),sp=(-20,-8,0),hd=(0,-32,0),aL=(.13,.34,.44),aR=(-.45,.17,-.14),FL=(.13,.32,4,8,0),FR=(-.15,.02,-28,0,0))
c.k(1.16,hz=.04,hy=1.09,hr=(-18,-3,0),sp=(-22,-10,0),hd=(0,-32,0),aL=(.20,.24,.42),aR=(-.44,.20,-.13),eR=(-.95,.2,-.3),FL=(.13,.50,3,4,.06))
c.k(1.27,FL=(.13,.68,2,-6,0)).k(1.34,FL=(.13,.68,2,0,0))
c.k(1.36,hz=.26,hr=(-4,1,0),sp=(-2,-4,-4),hd=(0,-28,0),aL=(.25,-.05,.36),aR=(-.32,.42,.02),eR=(-.85,.3,.6),fR=(.02,.95,-.25),nR=(.02,.25,.97),wR=1,cR=.02)
c.k(1.4667,hz=.36,hy=1.09,hr=(6,4,0),sp=(10,2,-8),hd=(0,-24,0),aL=(.25,-.18,.28),aR=(-.22,.67,.22),eR=(-.8,.1,.6),fR=(0,1,.05),nR=(0,-.05,1),wR=1,cR=.0,FR=(-.15,.02,-26,34,0))
c.k(1.62,hz=.42,hr=(8,7,0),sp=(12,7,-5),hd=(0,-12,0),aL=(.27,-.28,.2),aR=(-.18,.34,.48),fR=(0,.75,.65),nR=(0,-.65,.75),wR=1)
c.k(1.74,FR=(-.15,.06,-20,50,.02)).k(1.92,FR=(-.18,.50,-14,24,.07)).k(2.06,FR=(-.26,.78,-10,4,0)).k(2.08,FL=(.13,.68,2,4,0)).k(2.20,FL=(.22,.74,6,8,.04)).k(2.32,FL=(.30,.77,10,9,0))
c.k(1.95,hz=.50,hy=1.04,hr=(4,12,0),sp=(6,12,0),hd=(0,-6,0),aL=(.27,-.38,.24),aR=(-.24,-.25,.42),e=(.6,-.5,-.4),f=(0,0,1),n=(-.7,.2,0),w=.5,c=.25)
S(c,2.36,hz=.50);S(c,2.5,hz=.50);c.k(2.32,FL=(.30,.77,10,9,0)).k(2.36,FL=(.30,.77,10,9,0),FR=(-.30,.77,-10,9,0)).k(2.5,FL=(.30,.77,10,9,0),FR=(-.30,.77,-10,9,0))
c.travel=True;c.toss=(.80,'lewa');con(c,1.4667,'dlon_prawa',None,((.3,.12,14.5),1.1))
spike('zagrywka_z_wyskoku','Zagrywka z wyskoku','Zagrywka',D=.5,serve=True)
# ================= BLOK
def blok(name,label,sd=0):
    c=new(name,1.75 if not sd else 2.15,False,label,'Blok');W=.0 if not sd else .42;X_=1.15*sd
    R0=dict(a=(.27,.02,.21),e=(.7,-.8,-.1),f=(-.05,1,.12),n=(-.25,-.1,1),w=.9,c=.12,s=.9)
    def B0(t,x=0,**o):
        d=dict(hy=.99,hx=x,hz=-.05,hr=(0,9,0),sp=(0,7,0),hd=(0,-10,0),**R0);d.update(o);c.k(t,**d)
    def FF(t,x,pit=5,h=0,s=None,w=.21,yaw=6,z=.17):
        for q,sg in(('L',1),('R',-1)):
            if s in(None,q):c.k(t,**{'F'+q:(x+sg*w,z,sg*yaw,pit,h)})
    B0(0);FF(0,0)
    if sd:
        a,b=('L','R') if sd>0 else('R','L');sg=sd
        P=lambda q,t,x,yaw,pit,h,z=.17:c.k(t,**{'F'+q:(x*sd,z,yaw*sd,pit,h)})
        # odstaw - krzyzak - dostaw
        P(a,.06,.21,6,8,0);P(a,.17,.42,28,4,.05);P(a,.28,.58,40,2,0);P(a,.52,.58,40,30,0)
        P(b,.24,-.21,-6,24,0);P(b,.40,.40,20,20,.09,.24);P(b,.54,.94,14,2,0,.20);P(a,.62,.98,26,18,.08);P(a,.72,1.36,6,3,0);P(b,.62,.94,10,2,0,.19);P(b,.82,.94,-4,8,0,.17);P(a,.82,1.36,6,8,0)
        c.k(.28,hx=.30*sd,hy=.92,hr=(14*sd,14,0),sp=(4*sd,10,0),hd=(0,-10,0),a=(.27,-.10,.28))
        c.k(.52,hx=.80*sd,hy=.88,hr=(12*sd,17,-3*sd),sp=(-4*sd,12,0),a=(.29,-.24,.26),e=(.7,-.6,-.4))
        t0=.98
    else:t0=.56;c.k(.10,F=(.21,.17,6,5,0))
    T=.66;t1=t0+T;c.jump(t0,t1);cx=X_
    c.k(t0-.20,hx=cx-.05*sd,hy=.80,hz=-.10,hr=(0,22,0),sp=(0,14,0),hd=(0,-16,0),a=(.30,-.12,.24),e=(.8,-.7,-.3),f=(0,.8,.5),n=(-.4,-.2,1),w=.8,c=.15,s=.9)
    c.k(t0,hx=cx,hy=1.13,hz=-.02,hr=(0,2,0),sp=(0,0,0),hd=(0,-18,0),a=(.24,.30,.28),e=(.8,-.4,.2),f=(0,1,.15),n=(-.15,-.1,1),w=1,c=.06,s=1.1)
    pk=dict(e=(1,0,.3),f=(.0,.93,.36),n=(-.12,-.36,.93),w=1,c=.0,s=1.35)
    c.k(t0+.20,hy=1.13,hz=0,hr=(0,-3,0),sp=(0,6,0),hd=(0,-16,0),a=(.175,.70,.16),**pk)
    c.k(t0+T/2+.02,hy=1.13,hz=0,hr=(0,-8,0),sp=(0,14,0),hd=(0,-12,0),a=(.165,.68,.30),**pk)
    c.k(t0+.48,hy=1.13,hr=(0,-4,0),sp=(0,10,0),a=(.175,.66,.24),**pk)
    c.k(t1,hx=cx,hy=1.09,hz=-.02,hr=(0,5,0),sp=(0,5,0),hd=(0,-8,0),a=(.25,.24,.28),e=(.8,-.6,.0),f=(0,1,.2),n=(-.2,-.1,1),w=1,c=.12,s=.8)
    c.k(t1+.17,hy=.86,hz=-.10,hr=(0,20,0),sp=(0,12,0),a=(.28,-.08,.28),e=(.8,-.7,-.2))
    for q,sg in(('L',1),('R',-1)):
        f=lambda t,p,h,z=.17,w=.21:c.k(t,**{'F'+q:(cx+sg*w,z,sg*6,p,h)})
        f(t0-.16,7,0);f(t0,50,0);f(t0+.15,58,.02,.13,.18);f(t0+T/2,50,0,.24,.17);f(t1-.08,30,0,.19,.2);f(t1,24,0);f(t1+.09,3,0);f(t1+.25,5,0)
    e=c.dur;B0(e-.12,cx);B0(e,cx);FF(e-.12,cx);FF(e,cx);c.travel=bool(sd)
    con(c,t0+T/2+.02,'dlonie_blok',((cx*.6-.5*(1 if not sd else sd),3.05,4.0),.24),((cx+.3,.12,3.4),.42));return c
blok('blok','Blok w miejscu');blok('blok_lewo','Blok po kroku w lewo',1);blok('blok_prawo','Blok po kroku w prawo',-1)
# ================= PILKA
G=9.81;RB=.105
def ballpos(c,i,kind):
    J,D=c.JW[i],c.DW[i]
    pal=lambda s:(J[s+'Hand']*.35+J[s+'HandMiddle1']*.65)
    nn=lambda s:D[s+'Hand']@HR[s][1]
    if kind=='przedramiona':
        a=(J['LeftForeArm']*.35+J['LeftHand']*.65+J['RightForeArm']*.35+J['RightHand']*.65)/2;u=(J['LeftHand']+J['RightHand']-J['LeftForeArm']-J['RightForeArm']);u=nz(u);k=np.cross(u,np.cross([0,1,0],u));return a+nz(k)*(RB+.035)
    if kind=='dlonie':
        t=(J['LeftHandMiddle3']+J['RightHandMiddle3']+J['LeftHandIndex3']+J['RightHandIndex3'])/4;n=nz(nn('Left')+nn('Right'));return t+n*.075+np.array([0,.02,0])
    if kind in('dlon_prawa','palce_prawa'):
        p=pal('Right') if kind=='dlon_prawa' else J['RightHandMiddle2'];return p+nn('Right')*(RB+.02)
    if kind=='dlon_grzbiet':return J['RightHandMiddle1']-nn('Right')*(RB+.02)
    if kind=='dlonie_blok':return (pal('Left')+pal('Right'))/2*np.array([1,1,1])+nz(nn('Left')+nn('Right'))*(RB+.03)
    if kind=='lewa':return pal('Left')+nn('Left')*(RB+.02)
    if kind=='obie':return (pal('Left')+pal('Right'))/2+nz(D['LeftHand']@HR['Left'][0]+D['RightHand']@HR['Right'][0])*.02
def par(p0,p1,T,t):p0,p1=np.array(p0,float),np.array(p1,float);return p0+(p1-p0)*t/T+np.array([0,.5*G*t*(T-t),0])
def track(c):
    if not c.ball:return None
    t,k,inn,out=c.ball[0];ic=int(round(t*FPS));pc=ballpos(c,ic,k);c.pc=pc;c.ev[0]['t']=round(ic/FPS,4);tr=[]
    for i in range(c.n):
        x=i/FPS
        if x<ic/FPS:
            if inn:
                T=inn[1];q=ic/FPS-x;tr.append(par(inn[0],pc,T,T-q) if q<=T else None)
            else:
                tt,h=c.toss;it=int(round(tt*FPS))
                tr.append(ballpos(c,i,h) if i<=it else par(ballpos(c,it,h),pc,(ic-it)/FPS,(i-it)/FPS))
        else:
            q=x-ic/FPS;p=par(pc,out[0],out[1],q) if q<=out[1] else None
            if p is None and out[0][1]<.3:
                r=q-out[1];d=(np.array(out[0])-pc)/out[1]*.55;p=np.array(out[0])+d*r;vy=3.2;p[1]=max(.105,.12+vy*r-.5*G*r*r)
            tr.append(p)
    return [None if p is None else [round(float(v),3) for v in p] for p in tr]
