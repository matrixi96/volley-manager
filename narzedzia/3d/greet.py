import sys,os,subprocess;sys.path.insert(0,'/tmp');from h import *
with G() as g:
    pre=CAPS[0]['pre']
    g.pg.evaluate("d=>{window.st=0;Promise.resolve(M.greet({pre:d,done:()=>{}})).then(()=>{window.st=1})}",pre);g.pg.wait_for_function('window.st===1');g.t=0
    d='/tmp/f_greet';os.makedirs(d,exist_ok=True);k=0;t=0.5;log=[]
    while t<16:
        g.to(t)
        r=g.pg.evaluate("()=>M.debugInfo().pl.map(q=>{const b=M.debugInfo(q[0]).b;return [q[0],+q[2].toFixed(2),b?+(b.ha[1][1]-b.head[1]).toFixed(2):null,(M.debugInfo(q[0]).pn||'')]})")
        if k%4==0:log.append((round(t,1),[(x[0],x[1],x[3]) for x in r if x[3]=='shakeR']))
        g.pg.evaluate("c=>M.debugCam(c)",[[9,5.5,15.5],[9,0.9,4.5],0.66]);g.pg.evaluate("M.tick(1)")
        g.pg.screenshot(path=f'{d}/f{k:03d}.jpg',type='jpeg',quality=80);k+=1;t+=0.1
    for l in log:print('G',l)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','20','-i',f'{d}/f%03d.jpg','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','/mnt/user-data/outputs/powitanie.mp4'])
