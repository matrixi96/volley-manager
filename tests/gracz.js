// BOT-GRACZ: gra w aplikacji na komputer tak jak człowiek — rusza myszą, klika to, co widać, czyta ekran — i zgłasza wszystko, co jest nie tak.
// Od menu startowego: nowa kariera → codzienne „Dalej” → poczta i decyzje → ekran przed meczem → mecze oglądane i symulowane → zwiedzanie wszystkich zakładek.
// Uruchom: xvfb-run -a -s "-screen 0 1920x1080x24" node tests/gracz.js <pl|en> <data końca, np. 2027-07-15> <ziarno> [szer] [wys]
// Raport: tests/out/gracz_<jezyk>_<ziarno>/raport.md + zrzuty. Nie używa funkcji gry do grania — tylko do odczytu stanu.
const path=require('path'),fs=require('fs');const G0=require('./pcpage');
const [LG='pl',END='2027-07-15',SEED='1',W0='1600',H0='900']=process.argv.slice(2);
const OUT=path.join(__dirname,'out',`gracz_${LG}_${SEED}`);fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
let rs=(+SEED||1)*7919;const rnd=()=>{rs|=0;rs=rs+0x6D2B79F5|0;let t=Math.imul(rs^rs>>>15,1|rs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const pick=a=>a[Math.floor(rnd()*a.length)];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const T0=Date.now();const LIM=(+process.env.MIN||55)*60000;
// czego bot nie klika: wyjście z gry, kasowanie zapisów, zmiana języka, strony w internecie, powrót do menu, porzucenie klubu
const ZAKAZ=/quit|smDel|delSlot|langSet|bugSend|window\.open|importCode|smImport|loadSlot|smTop|smLoad|newGame|changeClub|foundClub|jobAccept|location\.|exportCode|navReset|demote|setBlk|ntQuit/i;
const RZADKO={releasePlayer:1,releaseJunior:2,fireStaff:1,fireScout:1,breakSponsor:1,guideAllOff:0,tutSkip:0,declineOffers:2,themeSet:3,sparCancel:1,jobApply:1,endSpar:0,skipSpar:0,simToEnd:99,navReset:1};
const IS={};let clicks=0,dni=0;const stat={mecze_ogladane:0,mecze_symulowane:0,decyzje:0,rozmowy:0,konferencje:0,klikniecia:0,martwe:0};const used=new Map(),fnUsed=new Set(),hist=[],slow=[];
(async()=>{
 const G=await G0.open();const pg=G.pg;const VW=+W0,VH=+H0;await pg.setViewportSize({width:VW,height:VH});
 const jsErr=[];pg.on('pageerror',e=>jsErr.push((e.stack||e.message).slice(0,500)));pg.on('console',m=>{if(m.type()==='error'&&!/WebGL|ERR_|Failed to load/.test(m.text()))jsErr.push(m.text().slice(0,500));});
 pg.on('dialog',async d=>{await zglos('okno-systemowe','Wyskoczyło systemowe okno: '+d.message());d.dismiss().catch(()=>{});});
 const info=()=>pg.evaluate(()=>{const s=SAVE&&SAVE.team!=null&&typeof S==='function'?S():null;return {d:s?today():'',ph:s?s.phase:'',n:s?s.n:0,tab:ui.start?'menu':ui.tab,live:!!(s&&liveMatch()),post:!!(ui.match&&ui.match.over),pm:!!(s&&typeof pmOk==='function'&&pmOk()&&ui.tab==='mecz'),dp:!!document.getElementById('dpov'),dprun:typeof DP!=='undefined'&&DP.run,md:!!(s&&typeof pmDay==='function'&&pmDay()),fired:!!(SAVE&&SAVE.fired),msg:(document.querySelector('.card.msg,.tmsg')||{}).innerText||''};}).catch(()=>({}));
 let nshot=0;
 async function zglos(typ,opis,klucz){const k=typ+'|'+(klucz||opis).slice(0,160);if(IS[k]){IS[k].n++;return;}const i=await info();IS[k]={typ,opis,n:1,d:i.d,tab:i.tab,kroki:hist.slice(-5)};
  if(nshot<140){nshot++;const f=`${String(nshot).padStart(3,'0')}_${typ}.jpg`;try{await pg.screenshot({path:path.join(OUT,f),type:'jpeg',quality:70});IS[k].img=f;}catch(e){}}console.log(`[${i.d||'start'}] ${typ}: ${opis.replace(/\s+/g,' ').slice(0,220)}`);}
 // --- widoczne rzeczy do kliknięcia (tak jak widzi je gracz: w oknie na wierzchu albo na ekranie)
 const list=scope=>pg.evaluate(scope=>{const tops=[...document.querySelectorAll('#dpov,.modal,.popov,.blkov')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed');const root=scope?document.querySelector(scope):tops.length?tops[tops.length-1]:document.body;if(!root)return [];
   let i=0;document.querySelectorAll('[data-bot]').forEach(e=>e.removeAttribute('data-bot'));const out=[];
   for(const e of root.querySelectorAll('button,[onclick],select,input,textarea,summary')){const r=e.getBoundingClientRect();if(r.width<4||r.height<4||e.disabled||e.type==='file')continue;const cs=getComputedStyle(e);if(e.checkVisibility&&!e.checkVisibility()||cs.visibility==='hidden'||cs.pointerEvents==='none'||+cs.opacity===0)continue;
    const oc=e.getAttribute('onclick')||e.getAttribute('onchange')||e.getAttribute('oninput')||'';e.setAttribute('data-bot',++i);const tg=e.tagName;const nav=!!e.closest('.side'),top=!!e.closest('.topbar');
    out.push({i,tg,ty:e.type||'',oc,tx:(e.innerText||e.title||e.placeholder||'').trim().replace(/\s+/g,' ').slice(0,60),on:/\b(on|act|active|sel|cur)\b/.test(e.className)||/\bbtn\b/.test(e.className)&&!!e.parentElement&&[...e.parentElement.children].filter(x=>x.tagName==='BUTTON'&&/\bghost\b/.test(x.className)&&(x.getAttribute('onclick')||'').replace(/'[^']*'/g,'').split('(')[0]===(e.getAttribute('onclick')||'').replace(/'[^']*'/g,'').split('(')[0]).length>1||e.getAttribute('aria-selected')==='true',nav,top,w:r.width,h:r.height});}
   return out;},scope||null);
 const sig=(b,tab)=>tab+'|'+(b.oc||b.tx).replace(/'[^']*\d[^']*'/g,'#').replace(/\d+/g,'#').slice(0,90);const fns=b=>(b.oc.match(/[A-Za-z_]\w*(?=\()/g)||[]).filter(x=>!/^(stopPropagation|render|getElementById|setTimeout|if|String)$/.test(x));
 const hash=()=>pg.evaluate(()=>{const s=document.body.innerHTML.replace(/ data-bot="\d+"/g,'');let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;let l='';try{l=JSON.stringify(localStorage.getItem('vm_nav')||'')+Object.keys(localStorage).length+['vm_dp','vm_theme','vm_calm','vm_snd'].map(k=>localStorage.getItem(k)).join();}catch(e){}const f=[...document.querySelectorAll('input,select,textarea')].map(x=>x.type==='checkbox'?x.checked:x.value).join('|');return h+'/'+s.length+'/'+l+'/'+f+'/'+Math.round(scrollY);}).catch(()=>Math.random()+'');
 // --- prawdziwe kliknięcie myszą: przewiń, najedź, sprawdź czy nic nie zasłania, kliknij, zmierz czas reakcji, sprawdź czy cokolwiek się stało
 async function klik(b,opt){opt=opt||{};const tab=(await info()).tab;const pos=await pg.evaluate(i=>{const e=document.querySelector(`[data-bot="${i}"]`);if(!e)return null;let r=e.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-10)e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();
    const P=[[.5,.5],[.25,.5],[.75,.5],[.5,.25],[.5,.75]].map(([a,c])=>[r.left+r.width*a,r.top+r.height*c]);let cov=null;for(const [x,y] of P){const t=document.elementFromPoint(x,y);if(t&&(t===e||e.contains(t)||t.contains(e)&&t.closest('label')))return {x,y,cov:null};if(t&&!cov){const c=t.closest('[class]');cov=(c?c.tagName.toLowerCase()+'.'+String(c.className).split(' ')[0]:t.tagName)+' „'+(t.innerText||'').trim().slice(0,40)+'”';}}
    return {x:P[0][0],y:P[0][1],cov:cov||(P[0][0]>innerWidth||P[0][0]<0?'poza ekranem':'?')};},b.i);if(!pos)return false;
  if(pos.cov){// osiągnięcia/podpowiedzi w rogu znikają same — gracz odczeka i spróbuje raz jeszcze
   if(!opt.again){await pg.evaluate(i=>{const e=document.querySelector(`[data-bot="${i}"]`);if(e)e.scrollIntoView({block:'center',inline:'center'});},b.i);await sleep(300);return klik(b,{...opt,again:1});}
   if(/tipbox|achtoast|modal|mcard/.test(pos.cov)&&opt.again<2){if(/tipbox/.test(pos.cov))await tip();await sleep(5200);return klik(b,{...opt,again:2});}
   await zglos('zaslonięty',`Przycisk „${b.tx||b.tg+' '+b.ty+' '+b.oc.slice(0,50)}” zasłania ${pos.cov}`,tab+b.oc.slice(0,30)+pos.cov.slice(0,20));return false;}
  const st0=opt.nodead||b.tg!=='BUTTON'?null:await hash();const e0=jsErr.length;hist.push(`${tab}: „${b.tx||b.oc.slice(0,40)}”`);
  await pg.mouse.move(pos.x,pos.y);const t0=Date.now();await pg.mouse.click(pos.x,pos.y);await pg.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)))).catch(()=>{});const ms=Date.now()-t0;clicks++;stat.klikniecia++;fns(b).forEach(f=>fnUsed.add(f));const sg=sig(b,tab);used.set(sg,(used.get(sg)||0)+1);
  if(ms>1200){slow.push([ms,tab,b.tx]);if(ms>2500)await zglos('wolno',`„${b.tx}” reaguje po ${(ms/1000).toFixed(1)} s`,tab+b.oc.slice(0,25));}
  if(st0&&!b.on){let st1=await hash();if(st1===st0){await sleep(450);st1=await hash();}if(st1===st0&&!/snd|toggleFull/.test(b.oc)&&!await pg.evaluate(()=>!!document.getElementById('gstoast'))){stat.martwe++;await zglos('martwy',`Kliknięcie „${b.tx}” nic nie zmienia na ekranie (${b.oc.slice(0,70)}) · okna: ${await pg.evaluate(()=>['neg','roleP','talk','card','pop','teamPop'].filter(k=>ui[k]).map(k=>k+'='+(typeof ui[k]==='object'?'{}':ui[k])).join())}`,sg);}}
  if(jsErr.length>e0)for(const e of jsErr.slice(e0))await zglos('blad-js',e,e.replace(/:\d+:\d+/g,'').slice(0,140));
  if(!opt.noscan)await skan();return true;}
 const znajdz=async(re,scope)=>(await list(scope)).find(b=>re.test(b.tx)||re.test(b.oc));
 async function klikRe(re,scope,opt){const b=await znajdz(re,scope);return b?klik(b,opt):false;}
 // --- czytanie ekranu: śmieci w tekście, uciekający układ, ucięte napisy, zepsute obrazki, polski w wersji angielskiej, sprzeczne komunikaty
 async function skan(){const r=await pg.evaluate(LG=>{const o=[];const tops=[...document.querySelectorAll('#dpov,.modal')];const root=tops.length?tops[tops.length-1]:document.body;const tx=root.innerText||'';
   const bad=tx.replace(/null and void/g,'').match(/.{0,40}(undefined|NaN|\[object|Infinity|\bnull\b|\$\{).{0,40}/);if(bad)o.push(['smiec',bad[0]]);
   if(document.documentElement.scrollWidth>innerWidth+3)o.push(['uklad',`Strona szersza od okna o ${document.documentElement.scrollWidth-innerWidth} px`]);
   for(const e of root.querySelectorAll('button,h1,h2,h3,b,small,span,td,th')){if(!e.firstChild||e.childElementCount>3)continue;const r=e.getBoundingClientRect();if(r.width<8||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);
     if(e.scrollWidth>e.clientWidth+4&&e.clientWidth>0&&cs.overflowX==='hidden'&&cs.textOverflow!=='ellipsis'&&e.innerText.trim()){o.push(['uciete',`Ucięty napis „${e.innerText.trim().slice(0,50)}”`]);break;}
     if(r.right>innerWidth+6&&r.left<innerWidth&&!e.closest('[style*=overflow],.scx,.tabscr,table')){o.push(['uklad',`Element wychodzi za okno: „${e.innerText.trim().slice(0,50)}”`]);break;}}
   for(const im of root.querySelectorAll('img'))if(im.complete&&im.naturalWidth===0&&im.getAttribute('src')&&im.offsetParent){o.push(['obrazek','Nie wczytał się obrazek '+im.getAttribute('src').slice(0,60)]);break;}
   if(LG==='en'){const c=tx.replace(/\n\s*i\s*(?=\n)/g,'\n').replace(/i\.e\./g,'').replace(/@\S+/g,'').match(/.{0,30}(?:^|[\s(„“\"])(?:na|w|z|po|od|się|jest|nie|dla|oraz|został|przez|będzie|który|zawodnik|mecz|klub|sezon|dni|mln zł|tys\.|cel|innych|i|[a-ząćęłńóśźż]*[ąćęłńśźż][a-ząćęłńóśźż]*)(?=[\s.,!?:;)])(?:.{0,30})/m);if(c)o.push(['po-polsku',c[0].trim()]);}
   const main=document.querySelector('main');if(main&&!ui.start&&main.innerText.trim().length<30)o.push(['pusty','Pusty ekran: '+ui.tab]);
   const msg=(document.querySelector('.card.msg,.tmsg')||{}).innerText||'';if(/rozegraj mecz|play (the|your) match first/i.test(msg)&&typeof pmDay==='function'&&!pmDay())o.push(['sprzeczne','Komunikat „'+msg.trim().slice(0,90)+'” w dniu bez meczu']);
   return o;},LG).catch(()=>[]);for(const [t,x] of r)await zglos(t,x,t==='uciete'||t==='uklad'?((await info()).tab+x).slice(0,60):x.replace(/\d+/g,'#'));}
 // --- kontrola rozsądku w danych, których gracz by się czepił
 let last={d:'',bal:null};
 async function kontrola(){const r=await pg.evaluate(()=>{const o=[];if(!SAVE||SAVE.team==null||!S())return o;const t=today();const seen=new Set();let bad=0;const walk=(x,p,k)=>{if(bad>3||k>9||!x||typeof x!=='object'||seen.has(x))return;seen.add(x);for(const q in x){const v=x[q];if(typeof v==='number'&&!Number.isFinite(v)){bad++;o.push(['dane',`Zła liczba (${v}) w zapisie: ${p}.${q}`.replace(/\.\d+/g,'.#')]);}else if(v&&typeof v==='object')walk(v,p+'.'+q,k+1);}};walk(SAVE,'SAVE',0);
    const me=W().players.filter(p=>p.tm===SAVE.team&&!p.jr);if(me.length<10)o.push(['dane',`W kadrze zostało ${me.length} zawodników`]);const nums=me.map(p=>p.num).filter(Boolean);if(new Set(nums).size<nums.length)o.push(['dane','Dwóch zawodników z tym samym numerem w kadrze']);
    for(const p of me)if(!(rating(p)>0&&rating(p)<100))o.push(['dane',`Ocena zawodnika poza skalą: ${p.last} ${rating(p)}`]);
    const e=nextEvent();const c=myNext();if(c&&e&&e.d<t)o.push(['terminarz',`Następny mecz ma datę z przeszłości: ${e.d}, a dziś ${t}`]);
    for(const m of mailBox())if(m.d>t)o.push(['dane',`Wiadomość z przyszłości: ${m.t} (${m.d})`]);
    return o;}).catch(e=>[['dane',e.message]]);for(const [t,x] of r)await zglos(t,x);}
 // --- poczta: czytam sprawę i wybieram odpowiedź
 async function poczta(){const id=await pg.evaluate(()=>{const L=mailBox().filter(m=>m.act);const m=L.find(x=>x.id===ui.mailSel)||L[0];return m?{id:m.id,t:m.t,sel:ui.mailSel===m.id&&ui.tab==='poczta'}:null;});if(!id)return false;
  if(!id.sel){await klikRe(/go\('poczta'\)/,'.side');const b=(await list()).find(x=>x.oc.includes(`'${id.id}'`)&&/mailOpen/.test(x.oc));if(b)await klik(b,{nodead:1});else{await klikRe(/mailF='act'|Do decyzji|Wymaga|To do/i);const c=(await list()).find(x=>x.oc.includes(`'${id.id}'`)&&/mailOpen/.test(x.oc));if(c)await klik(c,{nodead:1});else{await zglos('poczta',`Nie widać na liście sprawy do decyzji: „${id.t}”`,id.t.replace(/\d+/g,'#'));return false;}}}
  poczta.k=poczta.k||{};const k=poczta.k[id.id]=(poczta.k[id.id]||0)+1;
  const body=await pg.evaluate(()=>{const e=document.querySelector('.mbody,.mailbody,.mview,.mread');return e?e.innerText.trim().length:-1;});if(body>=0&&body<25)await zglos('poczta',`Prawie pusta wiadomość: „${id.t}”`);
  const mb=await pg.evaluate(id=>{const m=mailBox().find(x=>x.id===id);const d=document.createElement('div');d.innerHTML=mailBodyHtml(m);return [...d.querySelectorAll('[onclick]')].map(x=>x.getAttribute('onclick'));},id.id).catch(()=>[]);
  let bs=(await list()).filter(b=>(mb.includes(b.oc)||/mailDone/.test(b.oc))&&!ZAKAZ.test(b.oc));if(!bs.length){if(k===1)return true;await zglos('poczta',`Sprawa do decyzji bez żadnego przycisku: „${id.t}”`,id.t.replace(/\d+/g,'#'));return false;}
  const real=bs.filter(b=>!/^go\(|openCard|openPop|openTeam/.test(b.oc)&&!/mailDone/.test(b.oc));const b=k>5?(bs.find(x=>/mailDone/.test(x.oc))||pick(bs)):pick(real.length&&rnd()<.85?real:bs);
  if(k===8)await zglos('poczta',`Tej sprawy nie da się załatwić (8 prób): „${id.t}” — przyciski: ${bs.map(x=>x.tx).join(' | ')}`,id.t.replace(/\d+/g,'#'));if(k>8)return false;
  stat.decyzje++;await klik(b);await okna();await rozmowy();return true;}
 // --- zakładka Rozmowy: odpowiadam zawodnikom, agentom i zarządowi
 async function rozmowy(){for(let k=0;k<4;k++){const i=await info();if(i.tab!=='rozmowy'&&i.tab!=='juniorzy')return;const bs=(await list('main')).filter(b=>/ixAnswer|agAnswer|bmAnswer|agCallDo|zebDo|chDecide|nabDec|nabObserve/.test(b.oc)&&!ZAKAZ.test(b.oc));if(!bs.length)return;stat.rozmowy++;await klik(pick(bs));await okna();}}
 async function tip(){const b=(await list('body')).find(b=>/tipSeen/.test(b.oc));if(b){await klik(b,{nodead:1});return true;}return false;}
 // --- wyskakujące okna: klikam coś sensownego, potem zamykam
 async function okna(){for(let k=0;k<5;k++){const on=await pg.evaluate(()=>{const L=[...document.querySelectorAll('.modal')].filter(e=>getComputedStyle(e).display!=='none');return L.length;});if(!on)return;const bs=(await list()).filter(b=>!ZAKAZ.test(b.oc)&&!b.nav&&!b.top);if(!bs.length){await zglos('okno',`Okno bez przycisków`);await pg.keyboard.press('Escape');continue;}
   const zam=bs.find(b=>/^(✕|×|x)$/i.test(b.tx)||/close|=null/i.test(b.oc)&&/zamknij|close|anuluj|cancel|wróć|back|ok|✕/i.test(b.tx));
   const neg=await pg.evaluate(()=>!!ui.neg);/* negocjacje prowadzę do końca */if(neg&&!okna.neg){okna.neg=1;try{for(let j=0;j<9&&await pg.evaluate(()=>!!ui.neg);j++){const N=(await list()).filter(b=>/^neg|negClubOffer|negAgentOffer|negSign/.test(b.oc));const s=N.find(b=>/negSign/.test(b.oc))||pick(N);if(!s)break;if(!await klik(s))break;}}finally{okna.neg=0;}if(await pg.evaluate(()=>!!ui.neg)){const z=(await list()).find(b=>/^✕|zamknij|close|zakończ/i.test(b.tx));if(z)await klik(z);}continue;}
   if(k<3&&rnd()<.6){const c=wybierz(bs,'okno');if(c){await dotknij(c);continue;}}
   if(zam)await klik(zam);else{await pg.keyboard.press('Escape');await sleep(120);if(await pg.evaluate(()=>!!document.querySelector('.modal')))await klik(pick(bs));}}
  if(await pg.evaluate(()=>!!document.querySelector('.modal'))){await pg.keyboard.press('Escape');await sleep(100);const z=(await list()).find(b=>/✕|×|zamknij|close/i.test(b.tx));if(z)await klik(z);}}
 // --- wybór rzeczy do wypróbowania: najpierw to, czego jeszcze nie dotykałem
 function wybierz(bs,tab){const L=bs.filter(b=>{if(ZAKAZ.test(b.oc)||/https?:|acceptJob/.test(b.oc))return false;for(const f of fns(b))if(f in RZADKO&&[...used].filter(([k])=>k.includes(f)).reduce((a,x)=>a+x[1],0)>=RZADKO[f])return false;return true;}).map(b=>({b,w:(used.get(sig(b,tab))||0)+rnd()*.9}));L.sort((a,b)=>a.w-b.w);return L.length?L[0].b:null;}
 async function dotknij(b){if(b.tg==='SELECT'){const v=await pg.evaluate(i=>{const e=document.querySelector(`[data-bot="${i}"]`);const o=[...e.options].filter(x=>!x.disabled&&x.value!==e.value);return o.length?o[Math.floor(Math.random()*o.length)].value:null;},b.i);used.set(sig(b,(await info()).tab),(used.get(sig(b,(await info()).tab))||0)+1);if(v!=null){hist.push('lista: '+b.oc.slice(0,40));const e0=jsErr.length;await pg.selectOption(`[data-bot="${b.i}"]`,v,{timeout:1500}).catch(()=>{});clicks++;fns(b).forEach(f=>fnUsed.add(f));if(jsErr.length>e0)await zglos('blad-js',jsErr[e0]);await skan();}return;}
  if(b.tg==='INPUT'&&/text|number|search/.test(b.ty)||b.tg==='TEXTAREA'){used.set(sig(b,(await info()).tab),(used.get(sig(b,(await info()).tab))||0)+1);const v=b.ty==='number'?String(Math.floor(rnd()*200000)):pick(['Kowalski','test','ż','Nowak']);hist.push('pole: '+v);const e0=jsErr.length;await pg.fill(`[data-bot="${b.i}"]`,v,{timeout:1500}).catch(()=>{});await sleep(80);fns(b).forEach(f=>fnUsed.add(f));if(jsErr.length>e0)await zglos('blad-js',jsErr[e0]);await skan();if(b.ty!=='number'){const e=await pg.$(`[data-bot="${b.i}"]`);if(e)await e.fill('').catch(()=>{});await pg.keyboard.press('Escape');}return;}
  if(b.tg==='INPUT'&&b.ty==='range'){const pos=await pg.evaluate(i=>{const e=document.querySelector(`[data-bot="${i}"]`);if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.left,r.top+r.height/2,r.width];},b.i);used.set(sig(b,(await info()).tab),(used.get(sig(b,(await info()).tab))||0)+1);if(pos){await pg.mouse.click(pos[0]+pos[2]*(.1+rnd()*.8),pos[1]);clicks++;fns(b).forEach(f=>fnUsed.add(f));hist.push('suwak');await skan();}return;}
  await klik(b);}
 // --- zwiedzanie: otwieram zakładkę z menu i próbuję, co się da
 async function zwiedzaj(ile){const nav=(await list('.side')).filter(b=>/go\('/.test(b.oc));if(!nav.length)return;const t=wybierz(nav,'menu');if(!t)return;await klik(t,{});await okna();const tab=(await info()).tab;
  if(rnd()<.35){await pg.mouse.move(VW/2,VH/2);await pg.mouse.wheel(0,1200);await sleep(80);await skan();await pg.mouse.wheel(0,-3000);await sleep(400);/* poczekaj, aż płynne przewijanie się skończy */}
  for(let k=0;k<ile;k++){const i=await info();if(i.live||i.pm)return;const bs=(await list()).filter(b=>!b.nav&&!b.top);const c=wybierz(bs,i.tab);if(!c)break;await dotknij(c);if(/talk/i.test(c.oc))stat.rozmowy++;await okna();if((await info()).tab!==tab&&rnd()<.7)break;}}
 // --- przegląd: raz latem i raz w sezonie wchodzę w każdą zakładkę i wypróbowuję każdy rodzaj przycisku, którego jeszcze nie dotknąłem
 async function przeglad(){const nav=(await list('.side')).filter(b=>/go\('/.test(b.oc)).map(b=>b.oc);const t0=Date.now();console.log('  przegląd wszystkich zakładek…');
  for(const oc of nav){let b=(await list('.side')).find(x=>x.oc===oc);if(!b){await okna();b=(await list('.side')).find(x=>x.oc===oc);}if(!b)continue;await klik(b,{});await okna();const tab=(await info()).tab;let wroc=0;
   for(let k=0;k<45&&Date.now()-t0<8*60000;k++){const i=await info();if(i.live||i.post||i.dp)break;if(i.tab!==tab){if(++wroc>12)break;const c=(await list('.side')).find(x=>x.oc===oc);if(!c||!await klik(c,{nodead:1}))break;}
    const L=(await list()).filter(b=>!b.nav&&!b.top&&!used.has(sig(b,tab)));const c=wybierz(L,tab);if(!c)break;await dotknij(c);if(await pg.evaluate(()=>!!document.querySelector('.modal'))){for(let j=0;j<8;j++){const M=(await list()).filter(b=>!used.has(sig(b,(tab))));if(!await pg.evaluate(()=>!!document.querySelector('.modal')))break;const m=wybierz(M,tab);if(!m)break;await dotknij(m);}await okna();}}}
  console.log(`  przegląd: ${((Date.now()-t0)/60000).toFixed(1)} min, zgłoszenia ${Object.keys(IS).length}`);}
 // --- transfery: w otwartym oknie wchodzę na rynek i próbuję kogoś kupić
 async function transfer(){await klikRe(/go\('transfery'\)/,'.side');await okna();const L=(await list('main')).filter(b=>/negOpen|openCard/.test(b.oc)&&/Oferta|Offer/i.test(b.tx));if(!L.length)return;await klik(pick(L));for(let k=0;k<3;k++){const n=(await list()).find(b=>/negOpen/.test(b.oc));if(n&&await pg.evaluate(()=>!ui.neg))await klik(n);await okna();if(!await pg.evaluate(()=>!!document.querySelector('.modal')))break;}}
 // --- dzień meczowy
 async function przedMeczem(){const n=(await info()).n;const ile=rnd()<.35?4:rnd()<.5?1:0;const zk=(await list('.pmtabs')).filter(b=>/pmTab/.test(b.oc));if(zk.length<3&&await pg.evaluate(()=>myNext().kind!=='nt'))await zglos('mecz','Na ekranie przed meczem brakuje zakładek');
  for(let k=0;k<ile&&k<zk.length;k++){await klikRe(new RegExp(`pmTab\\('${/'(\w+)'/.exec(zk[(k+1)%zk.length].oc)[1]}'`),'.pmtabs');for(let j=0;j<2;j++){const b=wybierz((await list('main')).filter(b=>!/playNext|simNext|pmCancel|pmTab/.test(b.oc)),'przedmecz');if(b){await dotknij(b);await okna();}if(!(await info()).pm)return;}}
  if(rnd()<.05){await klikRe(/pmCancel/,'main');return;}
  const ogl=stat.mecze_ogladane<3||rnd()<.12;const d0=(await info()).d;
  if(ogl){const przez=rnd()<.5;const ok=przez?await klikRe(/nextAction/,'.topbar'):await klikRe(/playNext/,'main');await sleep(400);const i=await info();if(ok&&!i.live&&!await pg.evaluate(()=>!!document.querySelector('.modal')))await zglos('mecz',`„Graj mecz” nie zaczyna meczu. Komunikat: „${i.msg.trim().slice(0,120)}”`);if(i.live)await mecz();}
  else{const ok=await klikRe(/simNext/,'main');await sleep(200);const i=await info();if(ok&&!i.post)await zglos('mecz',`„Symuluj mecz” nie daje wyniku. Komunikat: „${i.msg.trim().slice(0,120)}”`);else stat.mecze_symulowane++;}}
 async function mecz(){stat.mecze_ogladane++;const t0=Date.now();let k=0,sc='',scT=Date.now();const pelny=stat.mecze_ogladane===1;
  while(Date.now()-t0<(pelny?150000:60000)){const i=await info();if(!i.live)break;const s=await pg.evaluate(()=>ui.match?ui.match.score.join(':')+'/'+(ui.match.sets||[]).join()+(ui.match.paused?'p':''):'').catch(()=>'');if(s!==sc){sc=s;scT=Date.now();}
   if(Date.now()-scT>45000&&!/p$/.test(sc)){await zglos('mecz','Mecz stoi: od 45 s nie zmienił się wynik '+sc);break;}
   const m=await pg.evaluate(()=>!!document.querySelector('.modal'));if(m){await okna();continue;}
   const b=wybierz((await list('main')).filter(b=>!/simToEnd|v3dToggle/.test(b.oc)),'naZywo');if(b)await klik(b,{nodead:1});k++;if(await pg.evaluate(()=>!!document.querySelector('.modal'))){await okna();continue;}if(/p$/.test(sc)&&k%3===0)await klikRe(/togglePause/,'main',{nodead:1});await sleep(pelny?900:500);}
  // reszta: „do końca”
  for(let j=0;j<6&&(await info()).live;j++){if(!await klikRe(/simToEnd/,'main',{nodead:1})){const w=(await list('main')).find(b=>/⋯|\.\.\.|…/.test(b.tx));if(w)await klik(w,{nodead:1});}await sleep(400);await okna();}
  if((await info()).live)await zglos('mecz','Nie da się dokończyć meczu przyciskiem symulacji do końca');}
 async function poMeczu(){if(rnd()<.4){const b=wybierz((await list('main')).filter(b=>!/ui\.match=null/.test(b.oc)),'pomeczu');if(b){await dotknij(b);await okna();}}const r=await pg.evaluate(()=>{const m=ui.match;return m&&m.over?(document.querySelector('main')||{}).innerText.slice(0,200):'';});if(r!=null&&(await info()).post){const ok=rnd()<.5?await klikRe(/nextAction/,'.topbar'):await klikRe(/ui\.match=null/,'main')||await klikRe(/nextAction/,'.topbar');const i=await info();if(ok&&i.post)await zglos('mecz','Po meczu „Dalej” nie zamyka podsumowania');}}
 // strażnik: gdy przez 3 min gry data stoi (poza meczem i przeglądem), bot mówi, gdzie utknął
 let wd={d:'',t:Date.now()};setInterval(async()=>{const i=await info();if(i.d!==wd.d||i.live){wd={d:i.d,t:Date.now()};return;}if(Date.now()-wd.t>180000&&!wd.off){wd.t=Date.now();console.log('  …stoi',JSON.stringify(i),hist.slice(-8).join(' → '));}},20000);
 // ================= START: menu → nowa kariera =================
 try{
 if(LG==='en'){await pg.evaluate(()=>localStorage.setItem('vm_lang','en'));await pg.reload();await pg.waitForFunction(()=>window.vmReady,null,{timeout:60000});}
 await sleep(600);await skan();await klikRe(/ROZPOCZNIJ NOW|START NEW|NEW GAME|NOWA GRA/i);await pg.waitForSelector('#ccf',{timeout:40000});await sleep(300);await skan();
 // najpierw próba bez imienia — gra ma jasno powiedzieć, czego brakuje
 await klikRe(/ccNext/);await sleep(200);await pg.fill('#ccf',LG==='en'?'John':'Marek');await pg.fill('#ccl',LG==='en'?'Tester':'Gracz');for(let k=0;k<6;k++){const b=wybierz((await list()).filter(b=>/cc(Adj|Exp|Random)|ui\.cc/.test(b.oc)),'trener');if(b)await klik(b);}
 await klikRe(/ccRandom/);await klikRe(/ccNext/);await sleep(400);await skan();for(let k=0;k<3;k++){const b=wybierz((await list('main')||[]).filter(b=>!/stWorldNext|stGo1|step=|ccBack/.test(b.oc)&&b.tg!=='INPUT'),'swiat');if(b)await dotknij(b);}
 await klikRe(/stWorldNext/);await pg.waitForSelector('.teamcard',{timeout:40000});await sleep(300);await skan();
 {const L=(await list()).filter(b=>/pickTeam/.test(b.oc));const c=L[Math.floor(L.length*(.2+.5*rnd()))]||L[0];if(!c)throw new Error('brak klubów do wyboru');await klik(c,{nodead:1,noscan:1});}
 await pg.waitForFunction(()=>SAVE&&SAVE.team!=null&&S(),null,{timeout:40000});await sleep(1200);await skan();await klikRe(/Tak, podpowiadaj|Yes/);await sleep(200);await okna();
 console.log('KLUB:',await pg.evaluate(()=>myTeam().name+' · '+LG_N[myLg()]),'·',((Date.now()-T0)/1000).toFixed(0)+' s od startu,',clicks,'kliknięć');
 // ================= GRA =================
 let prz=0,zwol=0,menuT=0,stoi=0,pd='',sesja=0,lastK='',reload=false,mies='';
 while(Date.now()-T0<LIM){const i=await info();if(!i.d&&i.tab!=='menu'){await sleep(500);if(!(await info()).d)break;continue;}if(i.d>=END)break;
  if(i.fired){await zglos('info','Zarząd zwolnił bota — szukam nowej pracy',i.d);console.log('  zwolniony '+i.d);const c=await klikRe(/nextAction/,'.topbar',{nodead:1});const o=await znajdz(/acceptJob/,'main');if(!c||!o){await zglos('praca','Po zwolnieniu nie ma żadnej oferty pracy — nie da się grać dalej');break;}await klik(o,{nodead:1});await sleep(500);if((await info()).fired){await zglos('praca','Przyjęcie oferty pracy nie działa');break;}zwol++;if(zwol>3)break;continue;}
  if(i.d.slice(0,7)!==mies){mies=i.d.slice(0,7);await kontrola();console.log(`  ${i.d} ${i.ph} · kliknięcia ${clicks} · mecze ${stat.mecze_ogladane}+${stat.mecze_symulowane} · zgłoszenia ${Object.keys(IS).length} · ${((Date.now()-T0)/60000).toFixed(1)} min`);if(mies==='2026-09')await pg.evaluate(()=>0);}
  if(i.dprun){const r=rnd();if(r<.04)await klikRe(/dpStop/,'#dpov',{nodead:1});else if(r<.06)await klikRe(/dpGoMail/,'#dpov',{nodead:1});else if(r<.07)await klikRe(/dpGoMecz/,'#dpov',{nodead:1});await sleep(350);await skan();continue;}
  if(i.dp){await klikRe(rnd()<.7?/dpResume/:/dpClose/,'#dpov',{nodead:1});continue;}
  if(await pg.evaluate(()=>!!document.querySelector('.modal'))){await okna();continue;}
  if(rnd()<.5&&await pg.evaluate(()=>!!document.getElementById('tipbox')))await tip();
  if((i.tab==='rozmowy'||i.tab==='juniorzy')&&!i.live)await rozmowy();
  if(i.tab==='menu'){const c=await znajdz(/Kontynuuj|Continue|OSTATNIA|LAST/i);if(c)await klik(c,{nodead:1});await sleep(1500);if((await info()).tab!=='menu'){menuT=0;continue;}if(++menuT>8){await zglos('menu','Z menu głównego nie da się wrócić do gry');break;}continue;}
  if(i.live){await klikRe(/nextAction/,'.topbar');await mecz();continue;}
  if(i.post){await poMeczu();continue;}
  if(i.pm){await przedMeczem();continue;}
  const act=await pg.evaluate(()=>mailBox().filter(m=>m.act).length);const spr=await pg.evaluate(()=>typeof blkPending==='function'?blkPending().length:0);
  if((spr||act&&rnd()<.6)&&await poczta())continue;
  if(!i.md&&(prz===0&&i.d>'2026-06-08'||prz===1&&i.d>'2026-11-10')){prz++;await przeglad();continue;}
  sesja++;if(sesja%6===0&&await pg.evaluate(()=>windowOpen())&&!i.md){stat.transfery=(stat.transfery||0)+1;await transfer();}
  if(sesja%3===0)await zwiedzaj(2+Math.floor(rnd()*4));
  // zapis i powrót do gry raz w sezonie: zamykam i uruchamiam ponownie
  if(!reload&&i.d>'2026-11-05'){reload=true;const a=await pg.evaluate(()=>[today(),SAVE.team,ECO().bal!=null?Math.round(ECO().bal):0].join());await pg.evaluate(()=>{try{save();}catch(e){}});await sleep(800);await pg.reload();await pg.waitForFunction(()=>window.vmReady,null,{timeout:60000});await sleep(600);await skan();const c=await znajdz(/Kontynuuj|KONTYNUUJ|Continue|CONTINUE/);if(!c){await zglos('zapis','Po ponownym uruchomieniu nie ma przycisku „Kontynuuj”');break;}await klik(c,{nodead:1});await pg.waitForFunction(()=>SAVE&&SAVE.team!=null&&!ui.start,null,{timeout:60000}).catch(()=>{});await sleep(600);const b=await pg.evaluate(()=>[today(),SAVE.team,ECO().bal!=null?Math.round(ECO().bal):0].join());if(a!==b)await zglos('zapis',`Po wczytaniu gra jest inna: przed ${a}, po ${b}`);else console.log('  zapis i wczytanie: OK');continue;}
  // żółty przycisk
  const d0=i.d,t0=i.tab;const klucz=i.d+i.tab+i.ph;const ok=await klikRe(rnd()<.8||i.md?/nextAction/:/nextDay/,'.topbar',{nodead:1});await sleep(150);await okna();
  const j=await info();if(j.d===d0&&!j.dp&&!j.pm&&!j.live&&!j.post){stoi++;if(stoi===5){await zglos('utkniecie',`„Dalej” nie działa od 5 kliknięć (${j.d}, faza ${j.ph}, zakładka ${j.tab}). Komunikat: „${j.msg.trim().slice(0,160)}”`,j.ph+j.msg.slice(0,40));}if(stoi>14){await zglos('utkniecie','Gra stoi mimo 15 prób — bot przerywa',j.d);break;}if(stoi>2)await poczta();}else stoi=0;
 }}catch(e){await zglos('bot','Bot się wywrócił: '+(e.stack||e.message).slice(0,400));}
 // ================= RAPORT =================
 const i=await info();const wszystkie=await pg.evaluate(()=>{const s=document.documentElement.outerHTML;const m=new Set();for(const x of s.matchAll(/on(?:click|change|input)=\\?"([^"]*)"/g))for(const f of x[1].match(/[A-Za-z_]\w*(?=\()/g)||[])if(typeof window[f]==='function'||(()=>{try{return typeof eval(f)==='function';}catch(e){return false;}})())m.add(f);return [...m];}).catch(()=>[]);
 const nie=wszystkie.filter(f=>!fnUsed.has(f)&&!/^(String|Object|parse|render|save|today|addDays|RegExp|esc|S|SC|SF|SX|NTX|DL|srt|_t)/.test(f));
 const kol=['blad-js','utkniecie','menu','praca','mecz','zapis','terminarz','dane','sprzeczne','poczta','martwy','zaslonięty','smiec','po-polsku','uklad','uciete','obrazek','okno','pusty','wolno','okno-systemowe','info','bot'];
 const L=Object.values(IS).sort((a,b)=>kol.indexOf(a.typ)-kol.indexOf(b.typ)||b.n-a.n);
 const md=[`# Raport bota-gracza (${LG}, ziarno ${SEED}, okno ${VW}×${VH})`,'',`Zagrał do ${i.d} w ${((Date.now()-T0)/60000).toFixed(1)} min · kliknięcia: ${clicks} · mecze oglądane ${stat.mecze_ogladane}, symulowane ${stat.mecze_symulowane} · decyzje ${stat.decyzje}`,`Wypróbowane działania przycisków: ${wszystkie.length-nie.length} z ${wszystkie.length}. Niewypróbowane: ${nie.join(', ')}`,'',`Zgłoszenia: ${L.length}`,''];
 for(const x of L)md.push(`## ${x.typ} ×${x.n} — ${x.opis.replace(/\s+/g,' ')}`,`${x.d} · ${x.tab} · ${x.img||''}`,`Kroki: ${x.kroki.join(' → ')}`,'');
 if(slow.length)md.push('## Najwolniejsze',...slow.sort((a,b)=>b[0]-a[0]).slice(0,12).map(x=>`- ${x[0]} ms · ${x[1]} · ${x[2]}`));
 fs.writeFileSync(path.join(OUT,'raport.md'),md.join('\n'));fs.writeFileSync(path.join(OUT,'raport.json'),JSON.stringify({stat,clicks,L,slow,nie}));console.log('KONIEC',i.d,'zgłoszenia',L.length,'· działania',wszystkie.length-nie.length+'/'+wszystkie.length,'·',clicks,'kliknięć');
 await G.close();process.exit(0);})();
