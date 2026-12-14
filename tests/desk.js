// Wersja na komputer: udawany most window.vmDesk (jak desktop/preload.js) — zapisy w plikach, plik wygrywa przy starcie, osiągnięcia Steam
const {chromium}=require(process.env.PW||'/opt/npm-tools/node_modules/playwright');const path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html');
const files={};const ach=[];let ok=true;const T=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)ok=false;};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const ctx=await b.newContext();
  await ctx.exposeFunction('__fw',(n,v)=>{files[n]=v;return true;});await ctx.exposeFunction('__fr',n=>files[n]==null?null:files[n]);
  await ctx.exposeFunction('__fd',n=>{delete files[n];return true;});await ctx.exposeFunction('__ach',n=>{ach.push(n);return true;});
  await ctx.addInitScript(()=>{window.vmDesk={saveWrite:(n,v)=>window.__fw(n,v),saveRead:n=>window.__fr(n),saveDelete:n=>window.__fd(n),achieve:n=>window.__ach(n),steam:()=>Promise.resolve({on:false})};});
  let pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady);
  const miss=await pg.evaluate(()=>{const ids=new Set(achDefs().map(a=>a.id));return STEAM_ACH.filter(([s,g])=>!ids.has(g)).map(x=>x.join('→'));});
  T(!miss.length,'wszystkie '+50+' osiągnięcia Steam istnieją w grze'+(miss.length?': brak '+miss.join(', '):''));
  await pg.evaluate(()=>{ui.start=false;pickTeam(lgIds(0)[3]);SAVE.coach={first:'J',last:'T',exp:'zaw',rep:40,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};initBoard(true);SAVE.tut={done:1};
    SAVE.marker='A';save();saveSlot(2);});
  await pg.evaluate(()=>vmFlush());
  T(files['vm_save_v2.json']&&JSON.parse(files['vm_save_v2.json']).marker==='A','autozapis trafia do pliku vm_save_v2.json');
  T(!!files['vm_save_v2_slot2.json'],'slot 2 trafia do pliku vm_save_v2_slot2.json');
  await pg.evaluate(()=>{ACHS().got.win_1=today();ACHS().got.champ0_1=today();achCheck();});await new Promise(r=>setTimeout(r,300));
  T(ach.includes('FIRST_WIN')&&ach.includes('CHAMPION'),'osiągnięcia z gry trafiają na Steam ('+ach.join(', ')+')');
  // plik „z chmury” (inny komputer) wygrywa z bazą przeglądarki
  const o=JSON.parse(files['vm_save_v2.json']);o.marker='Z_CHMURY';files['vm_save_v2.json']=JSON.stringify(o);
  await pg.close();pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady);
  T(await pg.evaluate(()=>SAVE.marker)==='Z_CHMURY','po starcie gra wczytuje zapis z pliku (Steam Cloud)');
  await pg.evaluate(()=>{delSlot(2);delSlot(2);});await pg.evaluate(()=>vmFlush());
  T(!files['vm_save_v2_slot2.json'],'usunięcie slotu usuwa plik');
  T(!errs.length,'bez błędów JS'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  await b.close();console.log(ok?'Wszystko zaliczone':'SĄ BŁĘDY');process.exit(ok?0:1);})();
