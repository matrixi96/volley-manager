// ================= TRENING (plan sezonu), SKAUTING (opinia asystenta, zapisane wyszukiwania), TRENER (licencje, oferty w trakcie sezonu, wakaty),
// SZTAB (kursy), WYPOŻYCZENIA Z OPCJĄ WYKUPU, OSIĄGNIĘCIA W SERIACH =================
const K6=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function k6Mon(d){return addDays(d,-((dow(d)+6)%7));}
// jeden dzienny punkt zaczepienia dla wszystkich mechanik z tego pliku
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);if(SAVE.team!=null&&SAVE.world&&!SAVE.fired){for(const f of [spDaily,licDaily,jobDaily,crsDaily])try{f(d);}catch(e){console.error(e);}}return r;};}

// ---------- TRENING → PLAN SEZONU ----------
TRV_TABS.push(['plan','Plan sezonu']);
function SP(){const t=ensTrn();return t.sp||(t.sp={});}
function spWeeks(){const ev=myEvents();const ds=Object.keys(ev).sort();const d0=k6Mon(today());const last=ds.length?ds[ds.length-1]:null;if(!last||last<d0)return [];
  const c=typeof campOf==='function'?campOf():null;const W=[];for(let m=d0;m<=last&&W.length<52;m=addDays(m,7)){const e=addDays(m,6);const list=ds.filter(x=>x>=m&&x<=e).flatMap(x=>ev[x].map(o=>Object.assign({d:x},o)));
    const camp=c&&c.start&&c.until&&!(c.until<m||c.start>e);W.push({m,e,list,camp});}return W;}
function spRec(w){const n=w.list.length;const big=w.list.some(o=>o.kind==='po'||o.kind==='cup'||o.kind==='euro');if(n>=2)return 0;if(n===1)return big?0:1;return 2;}
function spSet(m,v){const P=SP();if(v==='')delete P[m];else P[m]=+v;save();render();}
function spFill(){const P=SP();for(const w of spWeeks())P[w.m]=spRec(w);save();render();}
function spClear(){ensTrn().sp={};save();render();}
function spDaily(d){if(dow(d)!==1)return;const v=SP()[d];if(v==null||!SAVE.training||SAVE.training.int===v)return;SAVE.training.int=v;news(`🏋️ ${K6('Plan sezonu: asystent ustawił intensywność treningu na','Season plan: your assistant set training intensity to')} „${TRAIN_INT[v][0]}”.`);}
function spView(){const W=spWeeks();const P=SP();const cur=SAVE.training?SAVE.training.int:1;const KN={liga:K6('liga','league'),po:'play-off',cup:K6('puchar','cup'),euro:K6('puchary eur.','Europe'),spar:K6('sparing','friendly')};
  if(!W.length)return `<div class="card"><h2>${K6('Plan sezonu','Season plan')}</h2><p class="mut">${K6('Brak zaplanowanych meczów — plan pojawi się, gdy znany będzie terminarz.','No scheduled matches — the plan appears once the fixtures are known.')}</p></div>`;
  let mon='';const rows=W.map(w=>{const mo=w.m.slice(0,7);const hd=mo!==mon?(mon=mo,`<tr class="sphd"><td colspan="5">${fmtDMY(w.m).slice(3)}</td></tr>`):'';const rec=spRec(w);const v=P[w.m];const nowW=w.m===k6Mon(today());
    return hd+`<tr class="${nowW?'starter':''}"><td class="l">${fmtShort(w.m)} – ${fmtShort(w.e)}${nowW?` <span class="tag">${K6('ten tydzień','this week')}</span>`:''}</td>
     <td class="l">${w.list.length?w.list.map(o=>`<span class="spm sp-${o.kind}" title="${esc(fmtDMY(o.d))}">${KN[o.kind]||o.kind}${o.op!=null&&TEAMS[o.op]?' · '+esc(TEAMS[o.op].short):''}</span>`).join(' '):`<span class="mut">${K6('bez meczów','no matches')}</span>`}${w.camp?` <span class="spm sp-camp">⛺ ${K6('obóz','camp')}</span>`:''}</td>
     <td><span class="sprec r${rec}">${TRAIN_INT[rec][0]}</span></td>
     <td><select onchange="spSet('${w.m}',this.value)"><option value="" ${v==null?'selected':''}>${K6('bez zmiany','unchanged')}</option>${TRAIN_INT.map((x,i)=>`<option value="${i}" ${v===i?'selected':''}>${x[0]}</option>`).join('')}</select></td>
     <td class="small ${v!=null&&v!==rec?'z6warn':'mut'}">${v!=null&&v!==rec?(v>rec?K6('mocniej niż zaleca sztab','harder than staff advise'):K6('lżej niż zaleca sztab','lighter than staff advise')):''}</td></tr>`;}).join('');
  const nM=W.reduce((s,w)=>s+w.list.length,0),heavy=W.filter(w=>w.list.length>=2).length;
  return `<div class="card"><div class="row wrap"><h2 style="margin:0">${K6('Plan sezonu','Season plan')}</h2><span class="sp"></span><button class="ghost sm" onclick="spFill()">${K6('Wypełnij zaleceniami sztabu','Fill with staff advice')}</button>${Object.keys(P).length?`<button class="link small" onclick="spClear()">${K6('Wyczyść plan','Clear plan')}</button>`:''}</div>
   <div class="kstrip" style="margin-top:8px"><div><span>${K6('Tygodni do końca sezonu','Weeks left')}</span><b>${W.length}</b></div><div><span>${K6('Meczów','Matches')}</span><b>${nM}</b></div><div><span>${K6('Tygodnie z 2+ meczami','Weeks with 2+ matches')}</span><b>${heavy}</b></div><div><span>${K6('Intensywność teraz','Current intensity')}</span><b>${TRAIN_INT[cur][0]}</b></div></div>
   <p class="small mut">${K6('Ustal intensywność treningu na każdy tydzień. W poniedziałek asystent przestawi ją według planu. Zalecenie sztabu: ciężko w tygodniach bez meczów, normalnie przy jednym meczu, lekko przy dwóch meczach albo meczu o stawkę (play-off, puchary).','Set training intensity for each week. On Monday your assistant switches it according to the plan. Staff advice: hard in weeks without matches, normal with one match, light with two matches or a big match (play-off, cups).')}</p>
   <div class="tw"><table class="sptab"><thead><tr><th class="l">${K6('Tydzień','Week')}</th><th class="l">${K6('Mecze','Matches')}</th><th>${K6('Zalecenie','Advice')}</th><th>${K6('Plan','Plan')}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>`;}
{const _tv=trainingView;trainingView=function(){if((ui.trT||'ov')!=='plan')return _tv.apply(this,arguments);
  const bar=`<div class="subtabs trtabs">${TRV_TABS.map(([k,l])=>`<button class="${k==='plan'?'on':''}" onclick="ui.trT='${k}';render()">${l}</button>`).join('')}</div>`;return bar+spView();};}

// ---------- SKAUTING: opinia asystenta (bez skauta) ----------
function ASOP(){const w=k6Mon(today());const A=SAVE.asOp||(SAVE.asOp={w,n:0,t:{}});if(A.w!==w){A.w=w;A.n=0;}if(!A.t)A.t={};return A;}
const ASOP_MAX=3;
function asOpinion(id){const P=PLAYERS[id];if(!P)return;const p=P.p;const A=ASOP();if(A.n>=ASOP_MAX){ui.asMsg=K6('Asystent ma już pełny tydzień — kolejne opinie od poniedziałku.','Your assistant is fully booked this week — more opinions from Monday.');render();return;}
  const k=knowOf(p);SC().know[id]=Math.max(k,Math.min(45,k+15));A.n++;
  const lu=myLineup();const t=myTeam();const st=t.players.filter(x=>Object.values(lu).includes(x.id)&&x.pos===p.pos);const base=st.length?Math.max(...st.map(x=>rating(x))):rating(t.players[0]);
  const r=rating(p)+Math.round((hId(id+'as')-0.5)*6);const d=r-base;const age=p.age<=21?K6(' Młody — może jeszcze sporo urosnąć.',' Young — could still improve a lot.'):p.age>=32?K6(' Doświadczony, ale lata świetności raczej za nim.',' Experienced, but his best years are probably behind him.'):'';
  A.t[id]=(d>=4?K6('Wzmocniłby naszą podstawową szóstkę.','Would strengthen our starting six.'):d>=-3?K6('Poziom naszej podstawowej szóstki.','Level of our starting six.'):d>=-10?K6('Solidny zmiennik dla nas.','A solid back-up for us.'):K6('Słabszy od naszych zawodników na tej pozycji.','Weaker than our players in this position.'))+age;
  ui.asMsg=null;save();render();}
{const _pm=popModal;popModal=function(){const h=_pm.apply(this,arguments);try{if(!h||!ui.pop)return h;const P=PLAYERS[ui.pop];if(!P)return h;const p=P.p;if(p.tm===SAVE.team||p.cand)return h;const A=ASOP();const op=A.t[p.id];
  const M='>Pełna karta zawodnika</button>';const i=h.indexOf(M);if(i<0)return h;
  const btn=knowOf(p)<45&&!op?`<button class="ghost" onclick="asOpinion('${p.id}')" title="${esc(K6(`Szybka opinia bez wysyłania skauta: trochę więcej wiedzy o zawodniku (do 45%). Zostało ${ASOP_MAX-A.n} z ${ASOP_MAX} w tym tygodniu.`,`Quick opinion without sending a scout: a bit more knowledge (up to 45%). ${ASOP_MAX-A.n} of ${ASOP_MAX} left this week.`))}">🗒 ${K6('Opinia asystenta','Assistant’s opinion')} <small class="mut">${ASOP_MAX-A.n}/${ASOP_MAX}</small></button>`:'';
  const note=op?`<div class="small asop">🗒 <b>${K6('Asystent','Assistant')}:</b> ${esc(op)}</div>`:ui.asMsg?`<div class="small bad asop">${esc(ui.asMsg)}</div>`:'';
  let out=h.slice(0,i+M.length)+btn+h.slice(i+M.length);if(note){const j=out.lastIndexOf('<div class="row wrap" style="gap:8px;margin-top:10px">');if(j>=0)out=out.slice(0,j)+note+out.slice(j);}return out;}catch(e){console.error(e);return h;}};}

// ---------- SKAUTING: zapisane kryteria wyszukiwania ----------
function sfSaved(){return SAVE.sfSaved||(SAVE.sfSaved=[]);}
function sfSave(){const el=document.getElementById('sfName');const n=sanStr((el&&el.value)||'').trim().slice(0,30)||K6('Wyszukiwanie','Search')+' '+(sfSaved().length+1);const L=sfSaved();const f=Object.assign({},SF());f.pg=0;
  const i=L.findIndex(x=>x.n===n);if(i>=0)L[i].f=f;else{if(L.length>=8)L.shift();L.push({n,f});}ui.sfCur=n;save();render();}
function sfLoad(i){const x=sfSaved()[i];if(!x)return;ui.sf=Object.assign({},x.f,{pg:0});ui.sfCur=x.n;render();}
function sfDel(i){const L=sfSaved();const x=L[i];if(!x)return;L.splice(i,1);if(ui.sfCur===x.n)ui.sfCur=null;save();render();}
{const _sd=scoutDb;scoutDb=function(){const h=_sd.apply(this,arguments);try{const M='>Wyczyść</button></div>';const i=h.indexOf(M);if(i<0)return h;const L=sfSaved();
  const bar=`<div class="sfsave"><span class="small mut">${K6('Zapisane wyszukiwania','Saved searches')}:</span>${L.length?L.map((x,i)=>`<span class="sfchip ${ui.sfCur===x.n?'on':''}"><button class="link" onclick="sfLoad(${i})">${esc(x.n)}</button><button class="link mut" title="${K6('Usuń','Delete')}" onclick="sfDel(${i})">✕</button></span>`).join(''):`<span class="small mut">${K6('brak','none')}</span>`}<span class="sp"></span>
    <input id="sfName" placeholder="${K6('Nazwa, np. Młodzi środkowi','Name, e.g. Young middles')}" maxlength="30" value="${esc(ui.sfCur||'')}"><button class="ghost sm" onclick="sfSave()">💾 ${K6('Zapisz kryteria','Save criteria')}</button></div>`;
  return h.slice(0,i+M.length)+bar+h.slice(i+M.length);}catch(e){console.error(e);return h;}};}

// ---------- TRENER: licencje trenerskie ----------
const LIC=[['C','Licencja C','Licence C'],['B','Licencja B','Licence B'],['A','Licencja A','Licence A'],['Pro','Licencja Pro','Pro Licence']];
const LIC_REQ=[null,{rep:15,sez:0,fee:15000,dni:14},{rep:30,sez:1,fee:35000,dni:21},{rep:45,sez:2,fee:70000,dni:28}];
function licOf(c){c=c||coach();if(!c)return 0;if(c.lic==null){const byExp={deb:0,zaw:1,mlo:1,rep:1,dos:2}[c.exp]||0;const byRep=c.rep>=60?3:c.rep>=40?2:c.rep>=25?1:0;c.lic=Math.max(byExp,byRep);}return c.lic;}
function licNeed(ti){const t=TEAMS[ti];if(!t)return 0;const r=initRep(t);return r>=75?3:r>=55?2:r>=35?1:0;}
function licCourse(){const c=coach();return c&&c.crs&&c.crs.u>today()?c.crs:null;}
function licCan(){const c=coach();const l=licOf(c);if(l>=3)return {no:K6('Masz najwyższą licencję.','You hold the highest licence.')};if(licCourse())return {no:K6('Kurs w toku.','Course in progress.')};const q=LIC_REQ[l+1];
  if(c.rep<q.rep)return {no:K6(`Potrzebna reputacja ${q.rep} (masz ${c.rep}).`,`Reputation ${q.rep} required (you have ${c.rep}).`)};if((c.seasons||0)<q.sez)return {no:K6(`Potrzebne ${q.sez} ${q.sez===1?'pełny sezon':'pełne sezony'} w karierze.`,`${q.sez} full season${q.sez===1?'':'s'} in your career required.`)};
  if(SAVE.fin&&SAVE.fin.bal<q.fee)return {no:K6('Klub nie ma pieniędzy na kurs.','The club cannot afford the course.')};return {q};}
function licStart(){const c=coach();const r=licCan();if(r.no)return;const q=r.q;if(ui.confirm!=='lic'){ui.confirm='lic';render();return;}ui.confirm=null;
  money(-q.fee,'Sztab');finLog(K6(`Kurs trenerski: ${LIC[licOf(c)+1][1]}`,`Coaching course: ${LIC[licOf(c)+1][2]}`),-q.fee);c.crs={u:addDays(today(),q.dni),to:licOf(c)+1,d:today()};
  news(`🎓 ${K6(`Rozpoczynasz kurs na ${LIC[c.crs.to][1].toLowerCase()} (${q.dni} dni). W tym czasie część treningów prowadzi asystent.`,`You start the ${LIC[c.crs.to][2]} course (${q.dni} days). Your assistant runs part of the training meanwhile.`)}`);save();render();}
function licDaily(d){const c=coach();if(!c||!c.crs)return;if(d<c.crs.u)return;const to=c.crs.to;delete c.crs;c.lic=Math.max(licOf(c),to);c.rep=Math.min(100,c.rep+2);
  sendMail({cat:'klub',from:K6('Federacja — wydział szkolenia','Federation — coaching department'),t:K6(`Zdobyłeś ${LIC[to][1].toLowerCase()}`,`You earned the ${LIC[to][2]}`),s:K6('Kurs ukończony z wynikiem pozytywnym.','Course completed successfully.'),b:{type:'text',x:K6(`Gratulacje! Ukończyłeś kurs i masz teraz ${LIC[to][1].toLowerCase()}. Możesz prowadzić kluby, które jej wymagają, a Twoja reputacja wzrosła o 2 punkty.`,`Congratulations! You completed the course and now hold the ${LIC[to][2]}. You can coach clubs that require it, and your reputation rose by 2 points.`),go:'trener'},lab:K6('Kariera','Career')});}
// licencja: lepsze przygotowanie taktyczne i treningowe; w trakcie kursu trochę słabiej (asystent prowadzi część zajęć)
{const _ca=cA;cA=function(k){const v=_ca.apply(this,arguments);try{if(SAVE.team==null||!SAVE.coach)return v;let b=0;if(k==='tak'||k==='tre'||k==='mlo')b+=licOf()*0.5;if(licCourse()&&(k==='tak'||k==='tre'))b-=1.5;return v+b;}catch(e){return v;}};}
// oferty pracy tylko z klubów, na które pozwala licencja (dotyczy kariery, nie wyboru pierwszego klubu)
{const _ct=canTake;canTake=function(ti,rep){const ok=_ct.apply(this,arguments);try{if(!ok||SAVE.team==null||!SAVE.coach)return ok;return licOf()>=licNeed(ti);}catch(e){return ok;}};}
function licCard(){const c=coach();const l=licOf(c);const cr=licCourse();const r=licCan();const nx=l<3?LIC[l+1]:null;const q=nx?LIC_REQ[l+1]:null;
  const need=licNeed(SAVE.team);
  return `<div class="card"><h2>${K6('Licencja trenerska','Coaching licence')}</h2><div class="licrow">${LIC.map((x,i)=>`<div class="licb ${i<=l?'on':''} ${cr&&cr.to===i?'go':''}"><b>${x[0]}</b><small>${esc(K6(x[1],x[2]))}</small></div>`).join('<i class="licarr">›</i>')}</div>
   <p class="small">${K6('Masz','You hold')}: <b>${esc(K6(LIC[l][1],LIC[l][2]))}</b>. ${K6('Twój klub wymaga','Your club requires')}: <b>${esc(K6(LIC[need][1],LIC[need][2]))}</b>. ${K6('Każdy poziom licencji to trochę lepsza praca taktyczna, treningowa i z młodzieżą, a mocniejsze kluby zatrudniają tylko trenerów z wyższą licencją (C: każdy klub, B: średnie, A: czołowe, Pro: najlepsze w najmocniejszych ligach).','Each licence level slightly improves tactical, training and youth work, and stronger clubs only hire coaches with higher licences (C: any club, B: mid-table, A: top clubs, Pro: the best in the strongest leagues).')}</p>
   ${cr?`<p class="good">🎓 ${K6(`Kurs na ${LIC[cr.to][1].toLowerCase()} trwa do ${fmtDMY(cr.u)}.`,`${LIC[cr.to][2]} course runs until ${fmtDMY(cr.u)}.`)}</p>`:nx?`<div class="row wrap" style="gap:10px"><span class="small">${K6('Następny poziom','Next level')}: <b>${esc(K6(nx[1],nx[2]))}</b> · ${K6('koszt','cost')} ${fmt(q.fee)} · ${q.dni} ${K6('dni','days')} · ${K6('wymaga reputacji','requires reputation')} ${q.rep}${q.sez?` ${K6('i','and')} ${q.sez} ${K6('sez. w karierze','seasons in career')}`:''}</span><span class="sp"></span>${r.no?`<span class="small mut">${esc(r.no)}</span>`:`<button class="${ui.confirm==='lic'?'btn':'ghost'} sm" onclick="licStart()">${ui.confirm==='lic'?K6(`Potwierdź: klub zapłaci ${fmt(q.fee)}`,`Confirm: club pays ${fmt(q.fee)}`):K6('Zapisz się na kurs','Enrol on the course')}</button>`}</div>`:''}</div>`;}

// ---------- TRENER: oferty w trakcie sezonu i wakaty ----------
function JOBS(){return SAVE.jobs||(SAVE.jobs={vac:[],last:null});}
function midSeason(){const s=S();return s&&['spar','liga','po'].includes(s.phase);}
function jobPool(){const L=myLg();return midSeason()?lgIds(L).filter(i=>i!==SAVE.team):TEAMS.filter(t=>t&&!isYT(t.idx)&&t.idx!==SAVE.team).map(t=>t.idx);}
function jobDaily(d){const c=coach();if(!c)return;const J=JOBS();const s=S();
  // wygasanie ofert z trakcie sezonu i wakatów
  if(SAVE.offers&&SAVE.offers.some(o=>o.until&&o.until<d)){SAVE.offers=SAVE.offers.filter(o=>!o.until||o.until>=d);if(!SAVE.offers.length)SAVE.offers=null;}
  J.vac=J.vac.filter(v=>v.until>=d||(v.ap&&!v.res));
  // odpowiedzi na aplikacje
  for(const v of J.vac)if(v.ap&&!v.res&&d>=v.ap.r){const ok=canTake(v.tm,c.rep)&&R()<clamp(0.35+(c.rep-(initRep(TEAMS[v.tm])-10))/60,0.1,0.85);v.res=ok?'ok':'no';v.until=addDays(d,ok?10:3);
    if(ok){SAVE.offers=(SAVE.offers||[]).filter(o=>o.tm!==v.tm).concat([{tm:v.tm,goal:goalFor(v.tm),until:addDays(d,10),vac:1}]);}
    sendMail({cat:'klub',from:TEAMS[v.tm].name,t:ok?K6('Zapraszamy do współpracy','We would like to hire you'):K6('Odpowiedź na Twoją aplikację','Reply to your application'),s:ok?K6('Rozmowa poszła dobrze — mamy dla Ciebie ofertę.','The interview went well — we have an offer for you.'):K6('Postawiliśmy na innego kandydata.','We chose another candidate.'),
      b:{type:'text',x:ok?K6(`Zarząd ${TEAMS[v.tm].name} chce Cię zatrudnić. Cel: ${goalTxt(goalFor(v.tm),lgOf(v.tm))}. Oferta jest ważna 10 dni (Trener → Rynek pracy).`,`The board of ${TEAMS[v.tm].name} wants to hire you. Goal: ${goalTxt(goalFor(v.tm),lgOf(v.tm))}. The offer is valid for 10 days (Coach → Job market).`):K6(`Dziękujemy za zgłoszenie. Tym razem wybraliśmy innego trenera.${!canTake(v.tm,c.rep)?' Zarząd oczekiwał większego doświadczenia albo wyższej licencji.':''}`,`Thank you for applying. This time we chose another coach.${!canTake(v.tm,c.rep)?' The board expected more experience or a higher licence.':''}`),go:'trener'},lab:K6('Kariera','Career')});}
  if(!s)return;
  // wakaty: w trakcie sezonu kluby z naszej ligi, które grają poniżej oczekiwań, zwalniają trenerów (sprawdzane w poniedziałki)
  if(dow(d)===1&&s.phase==='liga'){const tb=leagueTable();const str=lgIds(myLg()).map(i=>({i,s:teamStrength(TEAMS[i])})).sort((a,b)=>b.s-a.s);
    for(const row of tb){if(row.i===SAVE.team||row.m<5||J.vac.some(v=>v.tm===row.i))continue;const exp=str.findIndex(x=>x.i===row.i)+1;const pl=tb.indexOf(row)+1;if(pl-exp>=3&&pl>tb.length/2&&R()<0.05){
      J.vac.push({tm:row.i,d,until:addDays(d,12+Math.floor(R()*14)),why:'res'});news(`🗞️ ${K6(`${TEAMS[row.i].name} zwolnił trenera po słabych wynikach. Klub szuka następcy.`,`${TEAMS[row.i].name} sacked their coach after poor results. The club is looking for a successor.`)}`);}}}
  // po sezonie: kilka wakatów w całym świecie
  if(s.phase==='off'&&J.offN!==s.n){J.offN=s.n;const pool=TEAMS.filter(t=>t&&!isYT(t.idx)&&t.idx!==SAVE.team&&!J.vac.some(v=>v.tm===t.idx)).sort(()=>R()-0.5).slice(0,4+Math.floor(R()*3));
    for(const t of pool)J.vac.push({tm:t.idx,d,until:addDays(d,20+Math.floor(R()*20)),why:'off'});}
  // oferta w trakcie sezonu: dobrze prowadzisz drużynę, a mocniejszy klub z ligi ma kryzys
  if(s.phase==='liga'&&(d.slice(8)==='01'||d.slice(8)==='15')&&!(SAVE.offers&&SAVE.offers.length)&&c.rep>=25&&(!J.last||daysBetween(J.last,d)>=60)){
    const tb=leagueTable();const me=tb.findIndex(x=>x.i===SAVE.team)+1;const g=s.goal||goalFor(SAVE.team);if(me&&me<=g&&R()<0.12){
      const cur=initRep(myTeam());const cand=tb.filter(x=>x.i!==SAVE.team&&initRep(TEAMS[x.i])>cur+4&&canTake(x.i,c.rep)&&tb.indexOf(x)+1>me).map(x=>x.i);
      if(cand.length){const ti=cand[Math.floor(R()*cand.length)];J.last=d;SAVE.offers=[{tm:ti,goal:goalFor(ti),until:addDays(d,10),mid:1}];
        sendMail({cat:'klub',from:TEAMS[ti].name,t:K6('Propozycja pracy','Job offer'),s:K6(`${TEAMS[ti].name} chce, żebyś poprowadził ich jeszcze w tym sezonie.`,`${TEAMS[ti].name} wants you to take over this season.`),
          b:{type:'text',x:K6(`Twoja praca robi wrażenie. ${TEAMS[ti].name} jest rozczarowany wynikami i chce zmienić trenera od zaraz. Cel na ten sezon: ${goalTxt(goalFor(ti),lgOf(ti))}. Oferta jest ważna 10 dni (Trener → Rynek pracy). Przejście w trakcie sezonu oznacza pożegnanie z obecnym klubem.`,`Your work is impressive. ${TEAMS[ti].name} are disappointed with their results and want a new coach now. Goal this season: ${goalTxt(goalFor(ti),lgOf(ti))}. The offer is valid for 10 days (Coach → Job market). Moving mid-season means leaving your current club.`),go:'trener'},lab:K6('Kariera','Career')});}}}}
function jobApply(ti){const J=JOBS();const v=J.vac.find(x=>x.tm===ti);if(!v||v.ap)return;if(midSeason()&&lgOf(ti)!==myLg())return;v.ap={d:today(),r:addDays(today(),3+Math.floor(R()*5))};v.until=addDays(v.ap.r,1);save();render();}
function jobDecline(ti){SAVE.offers=(SAVE.offers||[]).filter(o=>o.tm!==ti);if(!SAVE.offers.length)SAVE.offers=null;save();render();}
function jobAccept(ti){if(ui.confirm!=='job'+ti){ui.confirm='job'+ti;render();return;}ui.confirm=null;const J=JOBS();J.vac=J.vac.filter(v=>v.tm!==ti);acceptJob(ti);}
function jobCard(){const c=coach();const J=JOBS();const O=(SAVE.offers||[]).filter(o=>TEAMS[o.tm]);const mid=midSeason();
  const vac=J.vac.filter(v=>TEAMS[v.tm]&&(!mid||lgOf(v.tm)===myLg())).sort((a,b)=>initRep(TEAMS[b.tm])-initRep(TEAMS[a.tm]));
  const lic=t=>{const n=licNeed(t);return `<span class="small ${licOf()>=n?'mut':'bad'}" title="${K6('Wymagana licencja','Required licence')}">🎓 ${LIC[n][0]}</span>`;};
  return `<div class="card"><h2>${K6('Rynek pracy','Job market')}</h2>
   ${O.length?`<h3>${K6('Oferty dla Ciebie','Offers for you')}</h3>${O.map(o=>`<div class="res row wrap" style="gap:8px">${tDot(o.tm)}<b>${tName(o.tm)}</b><small class="mut">${esc(LG_N[lgOf(o.tm)])} · ${K6('cel','goal')}: ${esc(goalTxt(o.goal,lgOf(o.tm)))}${o.until?` · ${K6('ważna do','valid until')} ${fmtDMY(o.until)}`:''}</small><span class="sp"></span><button class="${ui.confirm==='job'+o.tm?'btn':'ghost'} sm" onclick="jobAccept(${o.tm})">${ui.confirm==='job'+o.tm?K6('Potwierdź przejście','Confirm the move'):K6('Przyjmij','Accept')}</button><button class="link small" onclick="jobDecline(${o.tm})">${K6('Odrzuć','Decline')}</button></div>`).join('')}${ui.confirm&&String(ui.confirm).startsWith('job')?`<p class="small z6warn">${K6('Przejście oznacza pożegnanie z obecnym klubem. Budżety, sztab i cele zaczynasz od nowa w nowym klubie.','Moving means leaving your current club. Budgets, staff and goals start afresh at the new club.')}</p>`:''}`:''}
   <h3>${K6('Wolne posady','Vacancies')}</h3>${vac.length?`<div class="tw"><table><thead><tr><th class="l">${K6('Klub','Club')}</th><th class="l">${K6('Liga','League')}</th><th>${K6('Licencja','Licence')}</th><th>${K6('Szanse','Chances')}</th><th></th></tr></thead><tbody>${vac.map(v=>{const ok=canTake(v.tm,c.rep);const ch=ok?clamp(0.35+(c.rep-(initRep(TEAMS[v.tm])-10))/60,0.1,0.85):0;
     return `<tr><td class="l">${tDot(v.tm)}<b>${tName(v.tm)}</b>${v.why==='res'?` <small class="mut">${K6('po zwolnieniu trenera','after sacking the coach')}</small>`:''}</td><td class="l small">${esc(LG_N[lgOf(v.tm)])}</td><td>${lic(v.tm)}</td><td class="small ${ch>=0.55?'good':ch>=0.3?'':'bad'}">${ok?(ch>=0.55?K6('duże','good'):ch>=0.3?K6('średnie','fair'):K6('małe','slim')):K6('brak','none')}</td>
      <td>${v.res==='ok'?`<span class="good small">${K6('oferta ✓','offer ✓')}</span>`:v.res==='no'?`<span class="bad small">${K6('odmowa','rejected')}</span>`:v.ap?`<span class="small mut">${K6('czekasz na odpowiedź','awaiting reply')}</span>`:`<button class="ghost sm" onclick="jobApply(${v.tm})">${K6('Aplikuj','Apply')}</button>`}</td></tr>`;}).join('')}</tbody></table></div>`:`<p class="small mut">${mid?K6('W Twojej lidze nikt teraz nie szuka trenera. W trakcie sezonu możesz zmienić klub tylko w obrębie swojej ligi.','No club in your league is looking for a coach right now. Mid-season you can only move within your league.'):K6('Teraz żaden klub nie szuka trenera.','No club is looking for a coach right now.')}</p>`}
   <p class="small mut">${K6('Szanse zależą od Twojej reputacji i renomy klubu, a licencja musi spełniać wymagania klubu. Odpowiedź przychodzi po kilku dniach w poczcie.','Chances depend on your reputation and the club’s status, and your licence must meet the club’s requirements. The reply arrives by mail after a few days.')}</p></div>`;}
{const _cv=coachView;coachView=function(){const h=_cv.apply(this,arguments);try{if(!coach()||SAVE.fired)return h;const i=h.indexOf('</div></div>');const add=licCard()+jobCard();if(i<0)return h+add;
  // po pierwszej karcie (nagłówek trenera)
  const j=h.indexOf('<div class="card">',i);return j<0?h+add:h.slice(0,j)+add+h.slice(j);}catch(e){console.error(e);return h;}};}

// ---------- SZTAB: kursy i szkolenia ----------
function crsCost(s){return round5k(10000+s.skill*s.skill*120);}
function crsDays(s){return 10+Math.round(s.skill*0.8);}
function crsCan(r){const s=SAVE.staff&&SAVE.staff[r];if(!s)return {no:''};if(s.crs)return {no:K6(`Na kursie do ${fmtDMY(s.crs.u)}`,`On a course until ${fmtDMY(s.crs.u)}`)};if(s.skill>=20)return {no:K6('Najwyższy poziom','Top level')};
  if(s.crsD&&daysBetween(s.crsD,today())<150)return {no:K6(`Kolejny kurs od ${fmtDMY(addDays(s.crsD,150))}`,`Next course from ${fmtDMY(addDays(s.crsD,150))}`)};
  const busy=Object.values(SAVE.staff).filter(x=>x&&x.crs).length;if(busy>=2)return {no:K6('Najwyżej 2 osoby naraz na kursie','At most 2 people on courses at once')};if(SAVE.fin.bal<crsCost(s))return {no:K6('Brak pieniędzy','Not enough money')};return {ok:1};}
function crsStart(r){const s=SAVE.staff[r];if(!s||!crsCan(r).ok)return;if(ui.confirm!=='crs'+r){ui.confirm='crs'+r;render();return;}ui.confirm=null;const c=crsCost(s),dn=crsDays(s);
  money(-c,'Sztab');finLog(K6(`Kurs: ${s.first} ${s.last} (${ROLE_N[r]})`,`Course: ${s.first} ${s.last} (${ROLE_N[r]})`),-c);const g=s.skill<12&&s.age<45&&R()<0.4?2:1;s.crs={u:addDays(today(),dn),g,d:today()};
  news(`🎓 ${K6(`${s.first} ${s.last} (${ROLE_N[r].toLowerCase()}) wyjeżdża na kurs na ${dn} dni.`,`${s.first} ${s.last} (${ROLE_N[r]}) leaves for a ${dn}-day course.`)}`);save();render();}
function crsDaily(d){for(const [r,s] of Object.entries(SAVE.staff||{})){if(!s||!s.crs||d<s.crs.u)continue;const g=s.crs.g||1;s.skill=Math.min(20,s.skill+g);s.crsD=d;delete s.crs;
  news(`🎓 ${K6(`${s.first} ${s.last} wrócił z kursu — jakość pracy ${s.skill}/20 (+${g}).`,`${s.first} ${s.last} is back from the course — quality ${s.skill}/20 (+${g}).`)}`);}}
{const _sk=staffSkill;staffSkill=function(r){const v=_sk.apply(this,arguments);try{const s=r!=='sk'&&SAVE.staff&&SAVE.staff[r];if(s&&s.crs)return Math.max(1,v-3);}catch(e){}return v;};}
function crsCard(){const L=STAFF_ROLES.filter(([r])=>SAVE.staff&&SAVE.staff[r]);if(!L.length)return '';
  return `<div class="card"><h2>${K6('Kursy i szkolenia sztabu','Staff courses')}</h2><p class="small mut">${K6('Kurs podnosi jakość pracy specjalisty o 1 (młodszym i słabszym czasem o 2). Na czas kursu jego efekt jest słabszy (zastępstwo). Kolejny kurs tej samej osoby najwcześniej po 150 dniach.','A course raises a specialist’s quality by 1 (younger, weaker ones sometimes by 2). While away, their effect is weaker (cover). The same person can take another course after 150 days at the earliest.')}</p>
   <div class="tw"><table><thead><tr><th class="l">${K6('Stanowisko','Role')}</th><th class="l">${K6('Osoba','Person')}</th><th>${K6('Jakość','Quality')}</th><th>${K6('Koszt','Cost')}</th><th>${K6('Czas','Duration')}</th><th></th></tr></thead><tbody>
   ${L.map(([r,n])=>{const s=SAVE.staff[r];const c=crsCan(r);return `<tr><td class="l">${esc(n)}</td><td class="l">${esc(s.first)} ${esc(s.last)}</td><td><span class="sk ${aCls(s.skill)}">${s.skill}</span></td><td>${fmt(crsCost(s))}</td><td>${crsDays(s)} ${K6('dni','days')}</td><td>${c.ok?`<button class="${ui.confirm==='crs'+r?'btn':'ghost'} sm" onclick="crsStart('${r}')">${ui.confirm==='crs'+r?K6('Potwierdź','Confirm'):K6('Wyślij na kurs','Send on course')}</button>`:`<span class="small ${s.crs?'good':'mut'}">${esc(c.no)}</span>`}</td></tr>`;}).join('')}</tbody></table></div></div>`;}
{const _sv=staffView;staffView=function(){const h=_sv.apply(this,arguments);try{return h+crsCard();}catch(e){console.error(e);return h;}};}

// ---------- WYPOŻYCZENIE Z OPCJĄ WYKUPU (nasi zawodnicy do innych klubów) ----------
function loOptPrice(p){return round5k(pValue(p)*1.25);}
{const _la=loanOutAct;loanOutAct=function(p){const h=_la.apply(this,arguments);try{if(!h||!windowOpen()||h.indexOf('loanOut(')<0)return h;const pr=loOptPrice(p);const i=h.lastIndexOf('</div>');
  const box=`<label class="mopt" style="margin-top:6px"><input type="checkbox" ${ui.loOpt===p.id?'checked':''} onchange="ui.loOpt=this.checked?'${p.id}':null;render()"> ${K6(`Z opcją wykupu: klub może go kupić po sezonie za <b>${fmt(pr)}</b>`,`With a purchase option: the club may buy him after the season for <b>${fmt(pr)}</b>`)}</label><p class="small mut">${K6('Opcja zwiększa zainteresowanie, ale jeśli zawodnik się sprawdzi, możesz go stracić.','The option attracts clubs, but if he does well you may lose him.')}</p>`;
  return i<0?h+box:h.slice(0,i)+box+h.slice(i);}catch(e){return h;}};}
{const _lo=loanOut;loanOut=function(pid,ti,share,fee){const opt=ui.loOpt===pid;const P=PLAYERS[pid];const pr=P?loOptPrice(P.p):0;const r=_lo.apply(this,arguments);try{const p=P&&P.p;if(opt&&p&&p.loan&&p.loan.from===SAVE.team&&p.tm===ti&&!p.loan.opt){p.loan.opt=pr;ui.loOpt=null;news(`🔁 ${K6(`${TEAMS[ti].name} ma opcję wykupu ${p.first} ${p.last} za ${fmt(pr)} po sezonie.`,`${TEAMS[ti].name} hold an option to buy ${p.first} ${p.last} for ${fmt(pr)} after the season.`)}`);save();}}catch(e){console.error(e);}return r;};}
{const _lr=loansReturn;loansReturn=function(){try{const ps=(S()&&S().ps)||{};for(const p of W().players){const L=p.loan;if(!L||!L.opt||L.from!==SAVE.team||p.tm===SAVE.team||p.tm<0)continue;const tm=p.tm;const st=ps[p.id];const g=st&&st.rn?st.rs/st.rn:6;const m=st?st.m:0;
  const can=SAVE.ai[tm]&&SAVE.ai[tm].bud>=L.opt*0.8;const ch=!can?0.03:m>=8&&g>=6.6?0.75:m>=5&&g>=6.2?0.4:0.1;if(R()>=ch)continue;
  delete p.loan;money(L.opt,'Transfery');finLog(K6(`Wykup ${p.first} ${p.last} przez ${TEAMS[tm].name}`,`${TEAMS[tm].name} bought ${p.first} ${p.last}`),L.opt);if(SAVE.ai[tm])SAVE.ai[tm].bud-=L.opt;p.ce=Math.max(p.ce||0,S().n+2);p.jn=S().n+1;
  if(typeof TRH==='function'){try{TRH().unshift({d:today(),n:S().n,id:p.id,nm:p.first+' '+p.last,pos:p.pos,age:p.age,r:rating(p),inn:false,o:tm,fee:L.opt,loan:false});SAVE.trh=TRH().slice(0,80);}catch(e){}}
  sendMail({cat:'fin',from:TEAMS[tm].name,t:K6(`Wykupujemy ${p.first} ${p.last}`,`We are buying ${p.first} ${p.last}`),s:K6(`Korzystamy z opcji wykupu: ${fmt(L.opt)}.`,`We are exercising the purchase option: ${fmt(L.opt)}.`),b:{type:'text',x:K6(`${p.first} ${p.last} sprawdził się na wypożyczeniu (${m} meczów). Zgodnie z umową wykupujemy go za ${fmt(L.opt)} — pieniądze są już na koncie Twojego klubu.`,`${p.first} ${p.last} did well on loan (${m} matches). As agreed, we are buying him for ${fmt(L.opt)} — the money is already in your club’s account.`),go:'finanse'},lab:K6('Transfery','Transfers')});}}catch(e){console.error(e);}
  return _lr.apply(this,arguments);};}
{const _lc=loansCard;loansCard=function(){const h=_lc.apply(this,arguments);try{if(!h)return h;const o=myLoansOut().filter(p=>p.loan.opt);if(!o.length)return h;const i=h.lastIndexOf('</div>');
  return h.slice(0,i)+`<p class="small">${o.map(p=>`🔑 ${esc(p.last)}: ${K6('opcja wykupu','purchase option')} ${fmt(p.loan.opt)} (${tName(p.tm)})`).join('<br>')}</p>`+h.slice(i);}catch(e){return h;}};}

// ---------- OSIĄGNIĘCIA: serie z poziomami ----------
// serie: rodzina progów (ten sam licznik); osiągnięcia dotyczące jednego rywala tworzą jedną serię klubu, a „na ławce klubu” — serię ligi
let ACH_SER=null;
function achSerKey(a){const m=/^(bt|bt30|btA|btH|bt32)_(\d+)$/.exec(a.k);if(a.cat==='rywale'&&m)return ['riv_'+m[2],+m[2]];const n=/^as_(\d+)$/.exec(a.k);if(a.cat==='trener'&&n)return ['asL_'+lgOf(+n[1]),null,lgOf(+n[1])];return [a.k];}
function achSeries(){const defs=achDefs();if(ACH_SER&&ACH_SER.L===LANG&&ACH_SER.D===defs&&ACH_SER.T===TEAMS[0])return ACH_SER.v;const m=new Map();for(const a of defs){const [key,ti,lg]=achSerKey(a);let s=m.get(key);
  if(!s){const nm=ti!=null?K6('Rywal: ','Rival: ')+(TEAMS[ti]?TEAMS[ti].name:TEAM_DEFS[ti].name):lg!=null?K6('Na ławce klubów: ','Coaching clubs: ')+(LG_N[lg]||''):a.n.replace(/ [IVX]+$/,'');s={k:key,cat:a.cat,n:nm,it:[]};m.set(key,s);}s.it.push(a);}
  const v=[...m.values()];ACH_SER={L:LANG,D:defs,T:TEAMS[0],v};return v;}
function achSerCard(s,A){const got=s.it.filter(a=>A.got[a.id]);const lv=got.length,n=s.it.length;const nx=s.it.find(a=>!A.got[a.id]);const v=nx?achVal(nx):0;const pc=nx?Math.round(v/nx.g*100):100;
  const tr=ACH_TIER[(nx||s.it[n-1]).t];const last=got.length?got.map(a=>A.got[a.id]).sort().pop():null;const nm=n>1?esc(s.n):esc(s.it[0].n);
  return `<div class="achc achser ${!nx?'ok':''}" style="--tc:${tr[1]}"><div class="achi">${lv?'🏅':'🔒'}</div><div class="achb"><b>${nm}</b><span class="small mut">${esc(achDesc(nx||s.it[n-1]))}</span>
    <div class="achpips">${s.it.map(a=>`<i class="${A.got[a.id]?'on':''}" style="--tc:${ACH_TIER[a.t][1]}" title="${esc(a.n)}: ${achNum(a.g)}"></i>`).join('')}</div>
    ${nx?`<div class="achp"><i style="width:${pc}%"></i></div><span class="small mut">${achNum(v)} / ${achNum(nx.g)}${last?` · ${K6('ostatnio','last')} ${fmtDMY(last)}`:''}</span>`:`<span class="small good">${K6('Seria ukończona','Series complete')} · ${fmtDMY(last)}</span>`}</div><span class="achtier">${K6('Poziom','Level')} ${lv}/${n}</span></div>`;}
{const _av=achView;achView=function(){if((ui.achV||'ser')!=='ser'){const h=_av.apply(this,arguments);return achVTog(h);}
  ui.achPg=ui.achPg||0;const h=_av.apply(this,arguments);try{const A=ACHS();const all=achSeries();const cat=ui.achCat||'all',flt=ui.achF||'all',q=(ui.achQ||'').toLowerCase();
    const done=s=>s.it.every(a=>A.got[a.id]);let xs=all.filter(s=>(cat==='all'||s.cat===cat)&&(flt==='all'||(flt==='got'?s.it.some(a=>A.got[a.id]):!done(s)))&&(!q||(s.n+' '+s.it.map(a=>achDesc(a)).join(' ')).toLowerCase().includes(q)));
    if(ui.achSort==='near')xs=xs.slice().sort((a,b)=>{const f=s=>{const nx=s.it.find(x=>!A.got[x.id]);return nx?achVal(nx)/nx.g:-1;};return f(b)-f(a);});
    const per=48,pages=Math.max(1,Math.ceil(xs.length/per)),cur=Math.min(ui.achPg,pages-1);const page=xs.slice(cur*per,cur*per+per);
    const grid=`<div class="achgrid">${page.map(s=>achSerCard(s,A)).join('')||`<p class="mut">${K6('Brak wyników.','No results.')}</p>`}</div>${pages>1?`<div class="row" style="gap:8px;justify-content:center;margin-top:10px"><button class="ghost sm" onclick="ui.achPg=${Math.max(0,cur-1)};render()" ${cur===0?'disabled':''}>←</button><span class="small mut">${K6('strona','page')} ${cur+1} / ${pages}</span><button class="ghost sm" onclick="ui.achPg=${Math.min(pages-1,cur+1)};render()" ${cur>=pages-1?'disabled':''}>→</button></div>`:''}`;
    // podmieniamy siatkę pojedynczych osiągnięć (ostatnia karta) na serie
    const i=h.lastIndexOf('<div class="achgrid">');if(i<0)return achVTog(h);const out=h.slice(0,i)+grid+'</div>';
    const cnt=xs.length;return achVTog(out.replace(/<span class="small mut">\d+ wyników<\/span>/,`<span class="small mut">${cnt} ${K6('serii','series')}</span>`),all,A);}catch(e){console.error(e);return h;}};}
function achVTog(h,all,A){const v=ui.achV||'ser';all=all||achSeries();A=A||ACHS();const comp=all.filter(s=>s.it.every(a=>A.got[a.id])).length;
  const tog=`<div class="seg achvt"><button class="${v==='ser'?'on':''}" onclick="ui.achV='ser';ui.achPg=0;render()">${K6('Serie','Series')} <small>${all.length}</small></button><button class="${v==='one'?'on':''}" onclick="ui.achV='one';ui.achPg=0;render()">${K6('Wszystkie poziomy','All levels')} <small>${achDefs().length}</small></button></div>`;
  const M='<div class="achp big">';const i=h.indexOf(M);const sum=`<div class="achsum"><b>${comp}</b><span>/ ${all.length} ${K6('serii ukończonych','series complete')}</span></div>`;
  const j=h.indexOf('<div class="achsum">');let o=h;if(j>=0)o=o.slice(0,j)+sum+o.slice(j);const k=o.indexOf(M);return k<0?o:o.slice(0,k)+tog+o.slice(k);}
