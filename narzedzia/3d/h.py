# wspólny harness: odtwarza zarejestrowaną akcję w prawdziwym module 3D
from playwright.sync_api import sync_playwright
import json,math
CAPS=json.load(open('/tmp/caps.json'))
class G:
    def __enter__(self):
        self.p=sync_playwright().start()
        self.b=self.p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        self.pg=self.b.new_page(viewport={'width':640,'height':480})
        self.pg.goto('http://localhost:8800/t3d_test.html');self.pg.wait_for_function('window.ok===1',timeout=300000);self.pg.evaluate('M.manual(1)');return self
    def __exit__(self,*a):self.b.close();self.p.stop()
    def play(self,ci):
        self.pg.evaluate("d=>{window.st=0;M.stop();Promise.resolve(M.play(Object.assign({},d,{done:()=>{},onPh:()=>{}}))).then(()=>{window.st=1})}",CAPS[ci]);self.pg.wait_for_function('window.st===1');self.t=0
    def to(self,t,dt=0.0125):
        # krok zegara akcji (vn) aż do czasu t
        self.t=self.pg.evaluate("([t,dt])=>{let g=0;while(M.debugInfo().vn<t-1e-6&&g++<4000)M.tick(dt*1000,1);return M.debugInfo().vn}",[t,dt])
    def info(self,k=None):return self.pg.evaluate("k=>M.debugInfo(k)",k)
    def pl(self,pid):return [x for x in self.info()['pl'] if x[0]==pid][0]
