// ================= KALENDARZ =================
const MON_GEN=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const MON_NOM=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
const DOW=['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'];
const DOW_S=['nd.','pn.','wt.','śr.','czw.','pt.','sob.'];
const GAME_START='2026-06-01';
function dP(s){const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d);}
function dS(t){const x=new Date(t);return x.getUTCFullYear()+'-'+String(x.getUTCMonth()+1).padStart(2,'0')+'-'+String(x.getUTCDate()).padStart(2,'0');}
function addDays(s,n){return dS(dP(s)+n*86400000);}
function daysBetween(a,b){return Math.round((dP(b)-dP(a))/86400000);}
function dow(s){return new Date(dP(s)).getUTCDay();}
function nextDow(s,w){let d=s;while(dow(d)!==w)d=addDays(d,1);return d;}
function fmtLong(s){const [y,m,d]=s.split('-').map(Number);return `${DOW[dow(s)]}, ${d} ${MON_GEN[m-1]} ${y}`;}
function fmtMid(s){const [y,m,d]=s.split('-').map(Number);return `${DOW_S[dow(s)]} ${d} ${MON_GEN[m-1]}`;}
function fmtShort(s){const [y,m,d]=s.split('-');return `${DOW_S[dow(s)]} ${d}.${m}`;}
function fmtDMY(s){const [y,m,d]=s.split('-');return `${d}.${m}.${y}`;}
function seasonYear(n){return 2025+n;}
function sLabel(n){const y=seasonYear(n);return y+'/'+String(y+1).slice(2);}
function ceDate(ce){return '30.06.'+(2026+ce);}
function today(){return SAVE.date||GAME_START;}
// ---- daty sezonu ----
const SLOTS=[[-1,'20:30'],[0,'14:45'],[0,'17:30'],[0,'20:30'],[1,'14:45'],[1,'17:30']];
function ensureDates(s){
  const Y=seasonYear(s.n);
  if(!s.sdates){let d=nextDow(`${Y}-08-15`,6);s.sdates=[];for(let k=0;k<N_SPAR;k++){s.sdates.push(d);d=addDays(d,k%2?3:4);}}
  if(!s.rdates){let d=nextDow(`${Y}-09-26`,6);s.rdates=[];const ex=Math.max(0,s.rounds.length-22);let k=0;while(s.rdates.length<s.rounds.length){const md=d.slice(5);const brk=(d.slice(0,4)==String(Y)&&md>='12-20')||(d.slice(0,4)==String(Y+1)&&md<='01-06');if(!brk){s.rdates.push(d);k++;const mid=addDays(d,4);if(k%2===0&&s.rdates.length<s.rounds.length&&s.rdates.length-k<ex)s.rdates.push(mid);}d=addDays(d,7);}}
  if(!s.podates){const st=addDays(s.rdates[s.rdates.length-1],14);s.podates=[0,4,7,11,14,18,21,25,28,32,35,39,42,46,49].map(o=>addDays(st,o));}
  if(!s.offDate)s.offDate=`${Y}-06-01`;
  if(s.rdates&&s.rdates.length)s.winEnd=addDays(s.rdates[0],-1);
  if(s.po&&s.po.day==null){let day=0;for(const st of ['QF','SF','F']){const g=s.po.series.filter(x=>x.st===st).map(x=>x.games.length);if(g.length)day+=Math.max(...g);}s.po.day=day;}
}
function fixtureWhen(s,r,f){const i=s.rounds[r].findIndex(x=>x[0]===f[0]&&x[1]===f[1]);const sl=SLOTS[Math.max(0,i)%SLOTS.length];return {d:addDays(s.rdates[r],sl[0]),t:sl[1]};}
function poTime(d){return dow(d)===6?'17:30':'20:30';}
function nextEvent(){const s=S();if(!s)return null;ensureDates(s);
  if(s.phase==='off'){if(typeof ntInit==='function')ntInit();const ex=typeof extraNext==='function'?extraNext(offLimit(s)):null;if(ex)return {d:ex.d<today()?today():ex.d,t:'20:00'};return {d:s.offDate<today()?today():s.offDate};}
  if(s.phase==='spar'){const k=s.spar.res.length;return k<nSpar()?{d:s.sdates[k],t:'18:00'}:null;}
  if(s.phase==='liga'){const f=(s.rounds[s.round]||[]).find(f=>f[0]===SAVE.team||f[1]===SAVE.team);if(!f)return null;const w=fixtureWhen(s,s.round,f);const ex=typeof extraNext==='function'?extraNext(w.d):null;return ex?{d:ex.d,t:'20:30'}:w;}
  if(s.phase==='po'){const d=s.podates[Math.min(s.po.day,s.podates.length-1)];const ex=typeof extraNext==='function'?extraNext(d):null;return ex?{d:ex.d,t:'20:30'}:{d,t:poTime(d)};}
  if(s.phase==='end'){const ex=typeof extraNext==='function'?extraNext(null):null;if(ex)return {d:ex.d,t:'20:30'};return {d:s.endDate||addDays(s.podates[Math.max(0,(s.po?s.po.day:1)-1)],3)};}
  return null;}
function syncDate(){const e=nextEvent();if(e&&e.d>today())advanceTo(e.d);}
// ---- upływ czasu ----
function ageAt(dob,d){let a=+d.slice(0,4)-+dob.slice(0,4);if(d.slice(5)<dob.slice(5))a--;return a;}
function setDob(p,ref){ref=ref||today();const mm=1+Math.floor(R()*12),dd=1+Math.floor(R()*28);let y=+ref.slice(0,4)-p.age;let dob=`${y}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`;if(ageAt(dob,ref)!==p.age){y--;dob=`${y}`+dob.slice(4);}p.dob=dob;}
function updateAges(){if(!SAVE.world)return;const d=today();for(const p of W().players){if(!p.dob)setDob(p,d);p.age=ageAt(p.dob,d);}}
function updateInjuries(){if(!SAVE.world)return;const d=today();
  for(const p of W().players){if(!p.injUntil){if(p.inj>0){p.injUntil=addDays(d,p.inj*7);p.inj=daysBetween(d,p.injUntil);}continue;}
    const rem=daysBetween(d,p.injUntil);if(rem<=0){p.inj=0;delete p.injUntil;p.injLast={n:p.injN||'Uraz',days:p.injD||'?',back:d};delete p.injN;delete p.injD;if(p.tm===SAVE.team)news(`✅ ${p.first} ${p.last} wrócił do zdrowia.${(p.injLast.days|0)>=7?' Przez ok. 3 tygodnie ryzyko odnowienia urazu jest większe — nie przeciążaj go.':''}`);}else p.inj=rem;}}
function monthly(d){if(!SAVE.fin||SAVE.team==null)return;try{if(typeof mdMonthly==='function')mdMonthly();}catch(e){}const m=+d.slice(5,7);const pay=payroll()/12,sp=sponsorAmt()/12;
  const stp=staffPay()/12,mnt=maintenance();const shm=shopMonth(myInfra().sklep,false);const shp=shm.tot;SAVE.eco.shopLast={m:(m+10)%12+1,rows:shm.rows,tot:shm.tot,rev:shm.rev};
  const spd=typeof sponsorsMonth==='function'?sponsorsMonth(d):null;const spm=spd?spd.inc:sp;
  money(-pay,'Pensje');money(spm,'Sponsor');money(-stp,'Sztab');money(-mnt,'Utrzymanie');money(shp,'Sklep');const f=SAVE.fin;f.log.unshift({d,t:`${MON_NOM[m-1]}: pensje zawodników (−${fmt(pay)}) i sztabu (−${fmt(stp)}), utrzymanie (−${fmt(mnt)}), sponsorzy (+${fmt(spm)}), sklep (+${fmt(shp)})`,a:spm+shp-pay-stp-mnt});f.log=f.log.slice(0,80);
  try{debtCheck(d);}catch(e){console.error(e);}
  try{if(typeof budMonthly==='function')budMonthly();}catch(e){console.error(e);}
  try{if(typeof socMonthly==='function')socMonthly();if(typeof aiSocMonthly==='function')aiSocMonthly();}catch(e){console.error(e);}
  if(typeof sendMail==='function'){const pm=MON_NOM[(m+10)%12];const rows=[['Sponsorzy',spm],['Sklep kibica',shp],['Pensje zawodników',-pay],['Pensje sztabu',-stp],['Utrzymanie obiektów',-mnt]];sendMail({cat:'fin',from:'Księgowość klubu',t:`Rozliczenie miesiąca: ${MON_NOM[m-1]}`,s:`Bilans: ${fmt(spm+shp-pay-stp-mnt)} · saldo ${fmt(f.bal)}`,b:{type:'fin',rows,tot:spm+shp-pay-stp-mnt,bal:f.bal},lab:'Miesięczne zestawienie'});}}
// zarząd reaguje na dług: poniżej −1 mln zł przymusowa sprzedaż najdroższego zawodnika (raz w miesiącu)
function debtCheck(d){if(SAVE.fin&&SAVE.fin.bal>-1000000){SAVE.debtNote=null;if(SAVE.fin.bal>-500000)SAVE.trBan=false;}if(!BAL2||!SAVE.fin||SAVE.fin.bal>-500000)return;
  if(SAVE.fin.bal>-1000000){if(typeof sendMail==='function')sendMail({cat:'fin',from:'Zarząd klubu',t:'Ostrzeżenie: dług klubu',s:`Saldo ${fmt(SAVE.fin.bal)}. Poniżej −1 mln zł zarząd zacznie sprzedawać zawodników.`,lab:'Finanse'});return;}
  if(BAL3){const dn=SAVE.debtNote;if(!dn){SAVE.debtNote=addDays(d,30);const top=myTeam().players.filter(x=>!x.jr).sort((a,b)=>pValue(b)-pValue(a)).slice(0,3);
      if(typeof sendMail==='function')sendMail({cat:'fin',from:'Zarząd klubu',t:'Dług ponad 1 mln zł: 30 dni na reakcję',s:`Sprzedaj zawodnika albo ogranicz koszty do ${fmtShort(SAVE.debtNote)}. Propozycje: ${top.map(x=>`${x.first} ${x.last} (${fmt(pValue(x))})`).join(', ')}. Potem zarząd sprzeda sam i zablokuje zakupy.`,lab:'Finanse'});return;}
    if(d<dn)return;SAVE.trBan=true;}
  const t=myTeam();if(!t)return;
  const p=t.players.filter(x=>!x.jr).sort((a,b)=>pValue(b)-pValue(a))[0];if(!p)return;const bs=findBuyers(p.id);const b=bs[0]||null;
  const fee=round5k(b?Math.max(b.fee*0.85,pValue(p)*0.7):pValue(p)*0.6);const dest=b?TEAMS[b.tm].name:'klubu zagranicznego';
  if(b){SAVE.ai[b.tm].bud-=Math.min(SAVE.ai[b.tm].bud,fee);movePlayer(p,b.tm);p.wage=wageDemand(p);}else{W().players=W().players.filter(x=>x.id!==p.id);syncTeams();}
  if(myTeam().players.length<SQUAD_MIN)aiSign(myTeam(),p.pos);syncTeams();
  money(fee,'Transfery');finLog(`Przymusowa sprzedaż (dług klubu): ${p.first} ${p.last} do ${dest}`,fee);
  SAVE.debtSales=(SAVE.debtSales||0)+1;news(`🏦 Zarząd sprzedał ${p.first} ${p.last} do ${dest} za ${fmt(fee)}, żeby ratować finanse klubu.`);
  if(typeof sendMail==='function')sendMail({cat:'fin',from:'Zarząd klubu',t:'Przymusowa sprzedaż zawodnika',s:`Dług przekroczył 1 mln zł. Sprzedaliśmy ${p.first} ${p.last} do ${dest} za ${fmt(fee)}.`,lab:'Finanse'});}
function advanceTo(t){
  let d=today();const born=[];const mine=SAVE.team!=null&&SAVE.world?myTeam().players:[];const tdays=[];
  while(d<t){d=addDays(d,1);tdays.push(d);SAVE._now=d;if(d.endsWith('-01'))try{monthly(d);}catch(e){console.error(e);}try{checkBuild(d);}catch(e){console.error(e);}try{if(typeof cupTick==='function')cupTick(d);if(typeof euroTick==='function')euroTick(d);if(typeof ntTick==='function')ntTick(d);}catch(e){console.error(e);}const md=d.slice(5);for(const p of mine)if(p.dob&&p.dob.slice(5)===md)born.push(p);}
  try{if(mine.length)for(const x of tdays){SAVE._now=x;if(typeof trainDays==='function')trainDays([x]);if(typeof mailDaily==='function')mailDaily(x);if(typeof scoutDay==='function')scoutDay(x);if(typeof karDay==='function')karDay(x);if(typeof tlDay==='function')tlDay(x);if(typeof campDay==='function')campDay(x);}}catch(e){console.error(e);}
  delete SAVE._now;
  SAVE.date=d;updateAges();updateInjuries();
}
function migrateDates(){fixNaNBal();
  if(!SAVE.season)return;ensureDates(SAVE.season);
  if(!SAVE.date){const e=nextEvent();SAVE.date=e?e.d:`${seasonYear(SAVE.season.n)}-08-01`;}
  if(SAVE.world)for(const p of W().players){if(!p.dob)setDob(p,SAVE.date);}
  updateInjuries();
}
// ---- widok kalendarza ----
function myEvents(){
  const s=S();ensureDates(s);const ev={};const add=(d,o)=>(ev[d]=ev[d]||[]).push(o);
  s.spar.opps.forEach((o,k)=>{const home=sparHome(k);const r=s.spar.res[k];if(s.phase!=='spar'&&s.phase!=='off'&&!r)return;add(s.sdates[k],{kind:'spar',op:o,home,t:'18:00',r,k});});
  s.rounds.forEach((rd,r)=>{const f=rd.find(x=>x[0]===SAVE.team||x[1]===SAVE.team);if(!f)return;const w=fixtureWhen(s,r,f);const res=s.results[r]&&s.results[r].find(x=>x.me);add(w.d,{kind:'liga',op:f[0]===SAVE.team?f[1]:f[0],home:f[0]===SAVE.team,t:w.t,r:res,k:r+1});});
  if(s.po)for(const sr of s.po.series)for(const g of sr.games)if(g.me&&g.d)add(g.d,{kind:'po',op:g.h===SAVE.team?g.a:g.h,home:g.h===SAVE.team,r:g,st:sr.st});
  if(s.cups&&s.cups[myCountry()]){const C=s.cups[myCountry()];C.rounds.forEach((rd,i)=>{const t=rd.ties.find(x=>x.h===SAVE.team||x.a===SAVE.team);if(t)add(C.dates[i],{kind:'cup',op:t.h===SAVE.team?t.a:t.h,home:t.h===SAVE.team&&!t.neutral,t:'20:30',r:t.res?Object.assign({me:1},t.res):null});});}
  if(s.euro&&typeof euroMine==='function')for(const x of euroMine())add(x.d,{kind:'euro',op:x.ctx.h===SAVE.team?x.ctx.a:x.ctx.h,home:x.ctx.h===SAVE.team&&!x.ctx.neutral,t:'20:30',r:null});
  if(s.phase==='po'){const c=myNext();if(c&&c.kind==='po')add(s.podates[s.po.day],{kind:'po',op:c.h===SAVE.team?c.a:c.h,home:c.h===SAVE.team,t:poTime(s.podates[s.po.day]),st:s.po.series.find(x=>x.id===c.sid).st});}
  return ev;}
function calView(){
  const s=S();ensureDates(s);
  const cur=ui.calM||today().slice(0,7);const [Y,M]=cur.split('-').map(Number);
  const first=`${cur}-01`;const startOff=(dow(first)+6)%7;const dim=new Date(Date.UTC(Y,M,0)).getUTCDate();
  const ev=myEvents();const td=today();
  const bd={};for(const p of myTeam().players)if(p.dob)(bd[p.dob.slice(5)]=bd[p.dob.slice(5)]||[]).push(p);
  const winOpen=d=>(d>=s.offDate&&d<=(s.winEnd||s.sdates[N_SPAR-1]));
  const brk=d=>{const y=seasonYear(s.n);return (d>`${y}-12-19`&&d<`${y+1}-01-07`);};
  const shift=n=>{const t=new Date(Date.UTC(Y,M-1+n,1));return t.getUTCFullYear()+'-'+String(t.getUTCMonth()+1).padStart(2,'0');};
  let cells='';for(let i=0;i<startOff;i++)cells+='<div class="cd empty"></div>';
  for(let dd=1;dd<=dim;dd++){const d=`${cur}-${String(dd).padStart(2,'0')}`;const es=ev[d]||[];const b=bd[d.slice(5)]||[];
    cells+=`<div class="cd ${d===td?'today':''} ${d<td?'past':''} ${winOpen(d)?'win':''} ${brk(d)?'brk':''}"><div class="dn">${dd}${d.endsWith('-01')?' <span title="Wypłata pensji i rata sponsora">💰</span>':''}</div>
    ${es.map(e=>{let res='';if(e.r){const my=e.r.h===SAVE.team?e.r.sw[0]:e.r.sw[1],op=e.r.h===SAVE.team?e.r.sw[1]:e.r.sw[0];res=`<b class="${my>op?'good':'bad'}">${my}:${op}</b>`;}
      return `<div class="ce ${e.kind}" style="--c:${TEAMS[e.op].color}"><span>${e.home?'🏠':'✈️'} ${esc(TEAMS[e.op].short)}</span>${res||`<small>${e.t||''}</small>`}<div class="ck">${e.kind==='spar'?'sparing'+(!e.r&&e.k!=null&&typeof sparCanCancel==='function'&&sparCanCancel(e.k)?` <button class="link small bad" title="Odwołaj sparing" onclick="event.stopPropagation();sparCancel(${e.k})">✕ odwołaj</button>`:''):e.kind==='po'?STAGE[e.st]:e.kind==='cup'?esc(cupName(myCountry())):e.kind==='euro'?(LANG==='en'?'European cup':'puchar Europy'):'liga · K'+e.k}</div></div>`;}).join('')}
    ${BLD().some(b=>b.until===d)?`<div class="cb" style="color:#facc15">🏗️ koniec budowy</div>`:''}</div>`;}
  return `<div class="card"><div class="row wrap"><button class="ghost" onclick="ui.calM='${shift(-1)}';render()">◀</button><h2 style="margin:0;min-width:200px;text-align:center">${MON_NOM[M-1]} ${Y}</h2><button class="ghost" onclick="ui.calM='${shift(1)}';render()">▶</button><span class="sp"></span><button class="ghost" onclick="ui.calM=null;render()">Dziś</button></div>
  <p class="small mut">Dziś: <b style="color:var(--txt)">${fmtLong(td)}</b> · Sezon ${sLabel(s.n)}</p>
  <div class="cal"><div class="ch">pn.</div><div class="ch">wt.</div><div class="ch">śr.</div><div class="ch">czw.</div><div class="ch">pt.</div><div class="ch">sob.</div><div class="ch">nd.</div>${cells}</div>
  <div class="legend2 small mut"><span><i class="lg win"></i> okno transferowe</span><span><i class="lg brk"></i> przerwa świąteczna</span><span>🏠 u siebie · ✈️ na wyjeździe</span><span>💰 wypłaty (1. dnia miesiąca)</span></div></div>
  ${keyDates()}`;
}
function keyDates(){const s=S();ensureDates(s);const Y=seasonYear(s.n);
  const rows=[['Okno transferowe',`${fmtDMY(s.offDate)} – ${fmtDMY(s.winEnd||s.sdates[N_SPAR-1])}`],['Sparingi',s.sdates.length?`${fmtDMY(s.sdates[0])} – ${fmtDMY(s.sdates[s.sdates.length-1])}`:'brak'],[`Faza zasadnicza (${s.rounds.length} kolejek)`,`${fmtDMY(addDays(s.rdates[0],-1))} – ${fmtDMY(addDays(s.rdates[s.rdates.length-1],1))}`],['Przerwa świąteczna',`20.12.${Y} – 06.01.${Y+1}`],['Play-off',`od ${fmtDMY(s.podates[0])}`],['Koniec sezonu i kontraktów','30.06.'+(Y+1)]];
  return `<div class="card"><h2>Najważniejsze daty sezonu ${sLabel(s.n)}</h2><table class="cmp"><tbody>${rows.map(r=>`<tr><td class="l">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`;}

// naprawa salda zepsutego przez brak nagrody za miejsca poniżej 12. (błąd do v129)
function fixNaNBal(){const f=SAVE.fin;if(!f||!isNaN(f.bal))return;for(const k in f.sea)if(isNaN(f.sea[k]))f.sea[k]=0;if(f.prev)for(const k in f.prev)if(isNaN(f.prev[k]))f.prev[k]=0;f.bal=500000;(f.log=f.log||[]).unshift({d:SAVE.date||GAME_START,t:'Korekta salda po błędzie gry (saldo ustawione na 500 tys. zł)',a:0});if(typeof news==='function')news('🔧 Naprawiono błąd salda klubu (było nieprawidłowe po końcu sezonu). Saldo ustawiono na 500 tys. zł.');}
