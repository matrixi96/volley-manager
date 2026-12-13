from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':400,'height':300});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8800/index.html');pg.wait_for_function('window.vmReady',timeout=60000)
    caps=pg.evaluate("""()=>{ui.start=false;let a=777;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
      pickTeam(3);SAVE.coach={first:'J',last:'T',exp:'zaw',rep:40,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};
      const ids=lgIds(0);const m=newMatch(participant(ids[0],true),participant(ids[3],false));
      const out=[];ui.v3d=true;ui.mview='3d';V3D.mod={play:d=>out.push(JSON.parse(JSON.stringify(Object.assign({},d,{done:null,onPh:null})))),bench(){},sub(o){o.done&&o.done()},crowd(){},idle(){},busy(){return false},mount(){}};
      v3dCan=()=>true;const _st=window.setTimeout;window.setTimeout=(f,ms)=>{try{f()}catch(e){out.push({err:String(e)})}return 0};
      const cv=document.createElement('canvas');cv.id='mcv';document.body.appendChild(cv);
      let n=0;while(!m.over&&n<60){const pre=formation(m);const ev=stepRally(m);n++;if(!ev||!ev.seq)continue;try{hallAnim(m,pre,ev,()=>{});}catch(e){out.push({err:String(e)})}}
      window.setTimeout=_st;return [out.length,n,v3dOn(),!!V3D.mod,typeof hallAnim,m.over].concat(out);}""")
    print(caps[:6],errs[:3]);json.dump(caps[6:],open('/tmp/caps.json','w'))
    b.close()
