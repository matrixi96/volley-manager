// Wersja demo: cały pierwszy sezon, potem ekran końca demo; zapis przechodzi do pełnej wersji
const {chromium}=require(process.env.PW||'/opt/npm-tools/node_modules/playwright');const path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html');let ok=true;const T=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)ok=false;};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const ctx=await b.newContext();
  let pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE+'?demo=1');await pg.waitForFunction(()=>window.vmReady);
  T(await pg.evaluate(()=>DEMO),'tryb demo włączony (?demo=1)');
  const r=await pg.evaluate(()=>{window.BLK_OFF=true;ui.start=false;pickTeam(lgTeams(0)[3].idx);SAVE.coach={first:'D',last:'Demo',exp:'zaw',rep:60,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};initBoard(true);SAVE.tut={done:1};SAVE.tips='off';try{dpSetMode('off');}catch(e){}
    let g=0;while(g++<3000){const s=S();if(s.phase==='end'&&today()>='2027-05-31')break;const e=nextEvent();if(e&&e.d<=today()&&myNext()){simNext();ui.match=null;ui.view=null;ui.pm=null;continue;}nextDay();if(SAVE.fired){SAVE.fired=null;}}
    const d0=today();for(let i=0;i<3;i++)nextDay();return {d0,d1:today(),ph:S().phase,n:S().n,end:SAVE.demoEnd,modal:!!document.getElementById('demoend'),title:(document.querySelector('.sbrand .tx')||{}).textContent};});
  T(r.ph==='end'&&r.d1<='2027-05-31','sezon nie przechodzi dalej w demo (faza '+r.ph+', data '+r.d1+')');
  T(r.end===1&&r.modal,'pokazuje się ekran końca demo');
  T(/DEMO/.test(r.title||''),'oznaczenie DEMO w menu');
  // w aplikacji demo i pełna wersja dzielą folder zapisów; tutaj przenosimy ten sam zapis ręcznie (file:// nie dzieli bazy między stronami)
  const js=await pg.evaluate(()=>JSON.stringify(SAVE));await pg.close();
  // pełna wersja na tym samym zapisie: gra toczy się dalej
  pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady);
  const f=await pg.evaluate(js=>{loadObj(JSON.parse(js));ui.start=false;try{dpSetMode('off');}catch(e){}const n0=S().n;for(let i=0;i<3;i++)nextDay();return {demo:DEMO,n0,n1:S().n,ph:S().phase,d:today()};},js);
  T(!f.demo&&f.n1===f.n0+1&&f.ph==='off','pełna wersja wczytuje zapis z demo i zaczyna nowy sezon ('+f.d+', faza '+f.ph+')');
  T(!errs.length,'bez błędów JS'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  await b.close();console.log(ok?'Wszystko zaliczone':'SĄ BŁĘDY');process.exit(ok?0:1);})();
