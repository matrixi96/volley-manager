// Bezpieczeństwo: spreparowany kod zapisu (od kogoś innego) nie może uruchomić skryptu w grze.
// Wstrzykujemy kod w nazwy klubu, zawodnika, trenera, treść wiadomości i aktualności, importujemy przez „kod zapisu”,
// a potem otwieramy wszystkie zakładki i sprawdzamy, czy nic się nie wykonało i czy w DOM nie ma wstrzykniętych elementów.
const {chromium}=require(process.env.PW||'/opt/npm-tools/node_modules/playwright');const path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html');let ok=true;const T=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)ok=false;};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const pg=await b.newPage({viewport:{width:1440,height:900}});
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));let dialogs=0;pg.on('dialog',d=>{dialogs++;d.dismiss();});
  await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady);
  const r=await pg.evaluate(async()=>{window.__pwned=0;ui.start=false;pickTeam(lgTeams(0)[3].idx);SAVE.coach={first:'J',last:'T',exp:'zaw',rep:60,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};initBoard(true);SAVE.tut={done:1};SAVE.tips='off';
    const P1='<img src=x onerror="window.__pwned=1">',P2='"><svg onload=window.__pwned=2>',P3="');window.__pwned=3;('",P4='`;window.__pwned=4;`';
    const o=JSON.parse(JSON.stringify(SAVE));
    // nazwy w danych świata i zapisie
    const t=o.world&&o.world.teams?o.world.teams:null;
    o.coach.first=P1;o.coach.last=P2;
    if(o.world&&o.world.players){const pl=o.world.players.filter(p=>p.tm===o.team).slice(0,3);if(pl[0])pl[0].last=P1;if(pl[1])pl[1].first=P2;if(pl[2]){pl[2].last=P3;pl[2].id=P3;}}
    o.mail=(o.mail||[]).concat([{id:'x1',cat:'klub',from:P1,t:P2,s:P3,b:{type:'text',x:P1+P4},act:1,d:today()}]);
    o.news=[P1,P2,P3].concat(o.news||[]);o['__proto__']={polluted:1};o.ownClub={name:P1,short:P2,city:P3};
    ui.code=null;const code=btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    let inp=document.getElementById('imp');if(!inp){inp=document.createElement('textarea');inp.id='imp';document.body.appendChild(inp);}inp.value=code;importCode();
    const bad=[];for(const [k] of NAV){try{ui.tab=k;render();await new Promise(r=>setTimeout(r,30));const app=document.getElementById('app');
        if(app.querySelector('img[src="x"],svg[onload]'))bad.push(k);}catch(e){}}
    for(const m of mailBox().slice(0,5)){try{const d=document.createElement('div');d.innerHTML=mailBodyHtml(m);if(d.querySelector('img[src="x"],svg[onload]'))bad.push('mail');}catch(e){}}
    await new Promise(r=>setTimeout(r,300));
    return {pwned:window.__pwned,bad,proto:({}).polluted===1,name:SAVE.coach.first+' '+SAVE.coach.last,imported:SAVE.team!=null};});
  T(r.imported,'kod zapisu zaimportowany ('+r.name+')');
  T(r.pwned===0,'żaden wstrzyknięty skrypt się nie wykonał');
  T(!r.bad.length,'brak wstrzykniętych elementów w zakładkach i poczcie'+(r.bad.length?': '+r.bad.join(', '):''));
  T(!r.proto,'brak zanieczyszczenia prototypu (__proto__)');
  T(!dialogs,'żadne okienko (alert) się nie pojawiło');
  await b.close();console.log(ok?'Wszystko zaliczone':'SĄ BŁĘDY');process.exit(ok?0:1);})();
