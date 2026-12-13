import sys;sys.path.insert(0,'/tmp');from h import *
from PIL import Image,ImageDraw
jobs=[(1,'t0p4',5.0125,'atak'),(0,'t0p0',1.6,'wyskok'),(3,'t0p4',1.3,'flot')]
T=[-0.05,-0.025,0.0,0.025,0.05]
S=Image.new('RGB',(5*260,6*260))
with G() as g:
    for r,(ci,pid,tc,nm) in enumerate(jobs):
        g.play(ci)
        for i,dt in enumerate(T):
            g.to(tc+dt);b=g.info(pid)['b'];q=g.pl(pid);fx,fz=math.cos(q[3]),-math.sin(q[3]);sx,sz=-fz,fx
            bl=b['ball']
            for j,(a,u,s) in enumerate([(0.9,0.0,1.3),(-1.0,0.2,0.8)]):
                g.pg.evaluate("c=>M.debugCam(c)",[[bl[0]+fx*a+sx*s,bl[1]+u,bl[2]+fz*a+sz*s],bl,0.6]);g.pg.evaluate("M.tick(1)")
                g.pg.screenshot(path='/tmp/s.png');im=Image.open('/tmp/s.png').convert('RGB').crop((80,0,560,480)).resize((260,260))
                ImageDraw.Draw(im).text((5,5),f'{nm} {dt:+.3f}',fill=(255,255,0));S.paste(im,(i*260,(r*2+j)*260))
S.save('/tmp/uderzenie.png')
