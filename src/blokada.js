// Decyzje dotyczące drużyny blokują przejście dalej, dopóki gracz nie odpowie.
// Liczą się wiadomości „Wymaga działania” o kadrze, rozmowach, sparingach, obozie, juniorach i od zarządu (nie: sponsorzy, media, agenci).
const BLK_CAT=['trans','klub','mecz','trening','zarz','druz'];
function blkPending(){if(window.BLK_OFF||SAVE.team==null||SAVE.fired)return [];const t=today();// BLK_OFF ustawiają tylko testy automatyczne
  return mailBox().filter(m=>m.act&&!m.ar&&BLK_CAT.includes(m.cat)&&m.lab!=='Agenci'&&(!m.d||daysBetween(m.d,t)<=14)&&blkLive(m));}
// wiadomość blokuje tylko, gdy wciąż jest w niej decyzja do podjęcia (przycisk); nieaktualna oferta, zakończona sprawa itp. — przestaje blokować
function blkLive(m){let h='';try{h=typeof mailBodyHtml==='function'?mailBodyHtml(m):'';}catch(e){return true;}if(!h)return true;const live=/<button(?![^>]*class="(?:link|ghost scnx)")/.test(h)||/<select|<input/.test(h);return live;}
function blkStop(){const L=blkPending();if(!L.length)return false;ui.blk=L.map(m=>m.id);if(typeof DP!=='undefined'&&DP.run&&typeof dpStop==='function')dpStop();
  ui.tab='poczta';ui.mailF='act';ui.mailQ='';mailOpen(L[0].id);return true;}
function blkCard(){const L=blkPending();if(!L.length||!ui.blk)return '';
  return `<div class="card blkc"><b>⛔ ${LANG==='en'?'Answer first':'Najpierw odpowiedz'}</b> — ${LANG==='en'?'these decisions concern your team. You cannot move on until you answer them:':'te decyzje dotyczą drużyny. Dalej przejdziesz dopiero po odpowiedzi:'}
   <div class="blkl">${L.map(m=>`<button class="ghost sm ${ui.mailSel===m.id?'on':''}" onclick="mailOpen(${typeof m.id==='number'?m.id:`'${m.id}'`})">${esc(m.lab||'')}: ${esc(String(m.t).slice(0,60))}</button>`).join('')}</div></div>`;}
for(const fn of ['nextDay','nextAction','playNext','simNext']){const f0=window[fn];if(typeof f0!=='function')continue;
  window[fn]=function(){if(typeof liveMatch==='function'&&liveMatch())return f0.apply(this,arguments);if(blkStop())return;ui.blk=null;return f0.apply(this,arguments);};}
// ciągłe przetwarzanie dni też staje na takiej decyzji
if(typeof _dpNd!=='undefined'){const _o=_dpNd;_dpNd=function(){if(blkPending().length){blkStop();return;}return _o.apply(this,arguments);};}
{const _mv=mailView;mailView=function(){return blkCard()+_mv.apply(this,arguments);};}
// jedno kliknięcie nie przeskakuje już wielu dni naraz (np. od razu do sparingu) — „Dalej” idzie dzień po dniu albo przez przetwarzanie dni z zatrzymaniami
{const _na=nextAction;nextAction=function(){try{const s=S();if(s&&!SAVE.fired&&!(typeof liveMatch==='function'&&liveMatch())&&typeof dpMode==='function'&&dpMode()==='off'){const e=nextEvent();if(e&&e.d>today())return nextDay();}}catch(e){console.error(e);}return _na.apply(this,arguments);};}
// obóz: można świadomie zrezygnować (decyzja też jest odpowiedzią)
function campSkip(){const M=mailBox().find(m=>m.b&&m.b.type==='camp'&&m.act);if(M){M.act=0;finLog('Rezygnacja z obozu przygotowawczego',0);}save();render();}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){const h=_mb.apply(this,arguments);if(m&&m.b&&m.b.type==='camp'&&m.act)return h+`<div style="margin-top:10px"><button class="ghost sm" onclick="campSkip()">${LANG==='en'?'No camp this season':'Bez obozu w tym sezonie'}</button></div>`;return h;};}

// rekomendacje skautów: zawodnicy od razu w wiadomości, z działaniami
function recMailHtml(m){const ids=(m.b.ids||[]).filter(id=>PLAYERS[id]);if(!ids.length)return '';
  const rows=ids.map(id=>{const p=PLAYERS[id].p;return {p,g:gradeOf(p)};}).sort((a,b)=>a.g.g.localeCompare(b.g.g)||rMid(b.p)-rMid(a.p));
  return `<div class="tw" style="margin-top:8px"><table class="mkt"><thead><tr><th>Ocena</th><th class="l">Zawodnik</th><th class="l">Poziom / potencjał</th><th>Wartość</th><th></th></tr></thead><tbody>
   ${rows.map(({p,g})=>{const mine=p.tm===SAVE.team;return `<tr><td title="${esc(g.v+': '+g.why)}">${gradeChip(g)}</td><td class="l"><span class="fcell">${pFace(p,26)}<span><button class="link pn" onclick="openCard('${p.id}')">${esc(p.first)} <b>${esc(p.last)}</b></button><div class="small mut">${pTag(p.pos)} ${p.age} l. · ${p.tm>=0?tDot(p.tm)+esc(TEAMS[p.tm].short):'<span class="good">wolny</span>'}</div></span></span></td>
    <td class="l stars" style="line-height:1.25">${typeof abStars==='function'?abStars(p):rTxt(p)}<br>${potStars(p)}</td><td>${p.tm>=0?fmtShort2(pValue(p)):'—'}</td>
    <td class="nw">${mine?'<span class="small mut">już u nas</span>':`<button class="star ${isShort(p.id)?'on':''}" onclick="toggleShort('${p.id}')" title="Na celownik">${isShort(p.id)?'★':'☆'}</button> ${SC().tasks.some(t=>t.pid===p.id)?'<small class="mut">👁…</small>':`<button class="ghost sm" onclick="observe('${p.id}')" title="Obserwuj — skaut zbierze więcej wiedzy">👁</button>`} <button class="btn sm" onclick="negOpen('${p.id}','${p.tm<0?'fa':'buy'}')">Oferta</button>`}</td></tr>`;}).join('')}</tbody></table></div>`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){const h=_mb.apply(this,arguments);if(m&&m.b&&m.b.type==='recs'){try{const x=recMailHtml(m);if(x){const i=h.indexOf('<div class="mact">');return i>=0?h.slice(0,i)+x+h.slice(i):h+x;}}catch(e){console.error(e);}}return h;};}
// zaproszenie na sparing: terminarz wokół proponowanej daty i ostrzeżenie przed meczami dzień po dniu
function sparNear(d){const s=S();const L=[];const add=(dd,t,cls)=>{if(dd&&Math.abs(daysBetween(d,dd))<=4)L.push({d:dd,t,cls});};
  try{s.sdates.slice(s.spar.res.length,nSpar()).forEach((x,k)=>{const o=s.spar.opps[s.spar.res.length+k];add(x,`Sparing${o!=null&&TEAMS[o]?': '+TEAMS[o].short:''}`,'sp');});}catch(e){}
  try{(s.spar.inv||[]).filter(x=>x.st==='wait').forEach(x=>add(x.d,`Zaproszenie wysłane: ${TEAMS[x.op].short}`,'inv'));}catch(e){}
  try{if(s.rdates)s.rdates.forEach((x,r)=>add(x,`Liga — kolejka ${r+1}`,'lg'));}catch(e){}
  try{if(typeof extraNext==='function'){const e=extraNext(addDays(d,5));if(e)add(e.d,'Puchar','lg');}}catch(e){}
  try{const c=campOf&&campOf();if(c&&c.start&&c.until)for(let x=c.start;x<=c.until;x=addDays(x,1))add(x,'Obóz','camp');}catch(e){}
  return L.sort((a,b)=>a.d.localeCompare(b.d));}
function sparNearHtml(d){const L=sparNear(d);const days=[];for(let k=-4;k<=4;k++){const dd=addDays(d,k);days.push({dd,ev:L.filter(x=>x.d===dd)});}
  const adj=L.filter(x=>x.cls!=='camp'&&Math.abs(daysBetween(d,x.d))<=1&&x.d!==d);const same=L.filter(x=>x.d===d&&x.cls!=='camp');
  return `<div class="spnear"><div class="am-h">Terminarz wokół ${fmtShort(d)}</div><div class="spnr">${days.map(({dd,ev})=>`<div class="spnd ${dd===d?'on':''}"><small>${fmtShort(dd)}</small>${dd===d?'<b class="spnx">ten sparing</b>':''}${ev.map(e=>`<span class="spne ${e.cls}">${esc(e.t)}</span>`).join('')}</div>`).join('')}</div>
   ${same.length?`<div class="small bad">⛔ Tego dnia jest już mecz — nie da się przyjąć.</div>`:adj.length?`<div class="small tkw">⚠ Mecz dzień wcześniej lub dzień później (${adj.map(x=>fmtShort(x.d)).join(', ')}) — zawodnicy nie zdążą odpocząć.</div>`:''}</div>`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){const h=_mb.apply(this,arguments);if(m&&m.b&&m.b.type==='sparinv'&&!m.b.done){try{const x=sparNearHtml(m.b.d);const i=h.indexOf('<div class="mact">');return i>=0?h.slice(0,i)+x+h.slice(i):h+x;}catch(e){console.error(e);}}return h;};}
// ---- koniec sparingów → liga startuje sama (bez klikania „Rozpocznij ligę”); dni nie przeskoczą już 1. kolejki ----
function autoLiga(){const s=typeof S==='function'?S():null;if(!s||s.phase!=='spar'||SAVE.team==null||!s.spar)return false;
  const k=s.spar.res.length;const done=k>=nSpar();let d1=null;
  try{const f=(s.rounds[0]||[]).find(f=>f[0]===SAVE.team||f[1]===SAVE.team);if(f)d1=fixtureWhen(s,0,f).d;}catch(e){}
  if(!done&&!(d1&&today()>=d1))return false;
  if(!done&&s.spar.opps)s.spar.opps.length=k;// zaległe sparingi po terminie ligi przepadają
  s.phase='liga';news(`🏐 Koniec przygotowań — rusza liga${d1?`, 1. kolejka ${fmtShort(d1)}`:''}.`);save();return true;}
{const _ne=nextEvent;nextEvent=function(){try{autoLiga();}catch(e){console.error(e);}return _ne.apply(this,arguments);};}
{const _mn=myNext;myNext=function(){try{autoLiga();}catch(e){console.error(e);}return _mn.apply(this,arguments);};}
// ---- play-off bez Twojej drużyny: „Następny dzień”/„Dalej” rozgrywa dzień play-off innych drużyn zamiast stać w miejscu ----
{const _nd=nextDay;nextDay=function(){try{const s=S();if(s&&s.phase==='po'&&!SAVE.fired&&!liveMatch()&&!myNext()){const e=nextEvent();if(e&&e.d<=today()){simPoDay();return;}}}catch(er){console.error(er);}return _nd.apply(this,arguments);};}
{const _na=nextAction;nextAction=function(){try{const s=S();if(s&&s.phase==='po'&&!SAVE.fired&&!liveMatch()&&!myNext()){const e=nextEvent();if(e&&e.d<=today()){simPoDay();return;}}}catch(er){console.error(er);}return _na.apply(this,arguments);};}
// ---- przerwa między sezonami bez meczu: „Dalej” przesuwa dni (do decyzji, maila albo startu przygotowań 1 sierpnia), zamiast pokazywać „Brak meczu” ----
{const _na=nextAction;nextAction=function(){try{const s=S();if(s&&s.phase==='off'&&!SAVE.fired&&!liveMatch()&&!myNext())return nextDay();}catch(er){console.error(er);}return _na.apply(this,arguments);};}
// ---- cel zarządu rośnie: po sezonie „budowy zespołu” zakończonym na dnie tabeli zarząd oczekuje postępu (miejsce ponad strefą dwóch ostatnich) ----
{const _gf=goalFor;goalFor=function(ti){const g=_gf.apply(this,arguments);try{if(ti!==SAVE.team||!SAVE.coach)return g;const n=lgIds(lgOf(ti)).length;if(g<n)return g;
  const h=(SAVE.coach.hist||[]).filter(x=>x.team===ti);const last=h[h.length-1];if(last&&last.place>=n-1)return n-2;}catch(e){console.error(e);}return g;};}
// ---- po podpisaniu/przedłużeniu kontraktu: data umowy (spokój na pół roku) i od razu sprawdzenie obietnic (np. „podwyżka min. 10%”) ----
{const _ns=negSign;negSign=function(){const n=typeof NG==='function'?NG():null;const P=n&&PLAYERS[n.pid];const w0=P?P.p.wage:null,c0=P?P.p.ce:null,t0=P?P.p.tm:null;const r=_ns.apply(this,arguments);
  try{if(P){const p=P.p;if(p.tm===SAVE.team&&(p.wage!==w0||p.ce!==c0||t0!==p.tm))p.extD=today();if(typeof ixCheckPromises==='function')ixCheckPromises(today());}}catch(e){console.error(e);}return r;};}
