import sys,os,subprocess;sys.path.insert(0,'/tmp');from h import *
jobs=[(1,'t0p4',5.0125,'atak'),(0,'t0p0',1.6,'zagrywka_wyskok'),(3,'t0p4',1.3,'zagrywka_flot')]
with G() as g:
    for ci,pid,tc,nm in jobs:
        d=f'/tmp/f_{nm}';os.makedirs(d,exist_ok=True);g.play(ci);k=0;t=tc-0.7
        while t<tc+0.45:
            g.to(t);b=g.info(pid)['b'];q=g.pl(pid);fx,fz=math.cos(q[3]),-math.sin(q[3]);sx,sz=-fz,fx;h=b['head']
            g.pg.evaluate("c=>M.debugCam(c)",[[h[0]-fx*1.6+sx*2.2,h[1]+0.4,h[2]-fz*1.6+sz*2.2],[h[0]+fx*0.5,h[1]+0.3,h[2]+fz*0.5],0.6]);g.pg.evaluate("M.tick(1)")
            g.pg.screenshot(path=f'{d}/f{k:03d}.jpg',type='jpeg',quality=85);k+=1;t+=0.025
        subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','12','-i',f'{d}/f%03d.jpg','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p',f'/mnt/user-data/outputs/{nm}.mp4'])
