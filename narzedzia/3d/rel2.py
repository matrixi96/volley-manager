import sys;sys.path.insert(0,'/tmp');from h import *
import numpy as np
V=np.array
jobs=[(1,'t0p4',5.0125,'atak'),(0,'t0p0',1.6,'wyskok'),(3,'t0p4',1.3,'flot')]
with G() as g:
    for ci,pid,tc,nm in jobs:
        g.play(ci)
        for dt in (-0.05,-0.025,0.0,0.025,0.05):
            g.to(tc+dt);b=g.info(pid)['b'];q=g.pl(pid);fx,fz=math.cos(q[3]),-math.sin(q[3])
            ha,mi,ix,pk,bl=[V(x) for x in (b['ha'][1],b['mi'][1],b['ix'][1],b['pk'][1],b['ball'])]
            f=mi-ha;a=ix-pk;pn=np.cross(a,f);pn/=np.linalg.norm(pn);pc=ha+(mi-ha)*0.75;d=bl-pc
            print('REL',nm,round(g.t-tc,3),'odl',round(float(np.linalg.norm(d)),3),'wnetrze',round(float(pn@d/np.linalg.norm(d)),2),flush=True)
