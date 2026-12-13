// Skauting: kadra według pozycji (pierwszy wybór, zmiennik, słabe miejsca, zadanie na pozycję) i karty skautów ze statusem
const skL=(a,b)=>LANG==='en'?b:a;
const SKP_N={R:1,A:1,P:2,S:2,L:1};
let SKP_LG=null;
// średnia ocena podstawowych zawodników na każdej pozycji w mojej lidze
function skpLeague(){const k=today()+'|'+SAVE.team;if(SKP_LG&&SKP_LG.k===k)return SKP_LG.v;const sum={},cnt={};
  TEAMS.forEach((t,i)=>{if(!t||!t.players||t.players.length<7||i===SAVE.team||(typeof lgOf==='function'&&lgOf(i)!==lgOf(SAVE.team)))return;
    for(const pos in SKP_N){const r=t.players.filter(p=>p.pos===pos&&!p.jr).map(p=>rating(p)).sort((a,b)=>b-a).slice(0,SKP_N[pos]);for(const x of r){sum[pos]=(sum[pos]||0)+x;cnt[pos]=(cnt[pos]||0)+1;}}});
  const v={};for(const pos in SKP_N)v[pos]=cnt[pos]?sum[pos]/cnt[pos]:70;SKP_LG={k,v};return v;}
function skpPos(pos){const t=myTeam();const n=S()?S().n:0;const L=t.players.filter(p=>p.pos===pos&&!p.jr).sort((a,b)=>rating(b)-rating(a));const k=SKP_N[pos];
  const first=L.slice(0,k),back=L.slice(k);const lg=skpLeague()[pos];const avg=first.length?first.reduce((a,p)=>a+rating(p),0)/first.length:0;const d=avg-lg;
  const issues=[];let lvl=null;
  if(first.length<k){issues.push(['bad','brakuje zawodnika do pierwszej szóstki']);lvl='first';}
  else if(d<=-3){issues.push(['bad',`pierwszy wybór słabszy od ligi (${Math.round(avg)} wobec ${Math.round(lg)})`]);lvl='first';}
  if(L.length<POS_STD[pos])issues.push(['bad',`za mało zawodników (${L.length} z ${POS_STD[pos]})`]),lvl=lvl||'rot';
  const minF=first.length?Math.min(...first.map(p=>rating(p))):0;const bb=back[0];
  if(bb&&minF-rating(bb)>=12)issues.push(['warn',`zmiennik dużo słabszy (${rating(bb)} wobec ${minF})`]),lvl=lvl||'rot';
  const old=first.find(p=>p.age>=32);if(old)issues.push(['warn',`${old.last} ma ${old.age} lat`]),lvl=lvl||'pros';
  const ce=first.find(p=>p.ce<=n);if(ce)issues.push(['warn',`${ce.last}: kontrakt kończy się w tym sezonie`]),lvl=lvl||'first';
  const st=issues.some(x=>x[0]==='bad')?['bad','Słabe miejsce']:issues.length?['warn','Do obserwacji']:d>=3?['good','Mocna strona']:['good','W porządku'];
  return {pos,first,back,lg,avg,d,issues,st,lvl};}
function skpTask(pos){return SC().tasks.find(t=>t.type==='asg'&&t.pos===pos);}
// jedno kliknięcie: przydział dla wolnego skauta, poziom zależny od potrzeby
function skpAssign(pos,lvl){const sc=freeScout();if(!sc){ui.scMsg='Nie masz wolnego skauta. Zatrudnij skauta (Sztab) albo zakończ inne zadanie.';render();return;}
  const reg=lvl==='first'?'ALL':myReg();const s=SC();const t={id:'tk'+(s.nid++),type:'asg',sid:sc.id,reg,pos,maxAge:lvl==='pros'?23:40,lvl:lvl||'any',start:today(),until:addDays(today(),60),next:addDays(today(),asgGap(sc,reg)),found:0};
  s.tasks.push(t);ui.scMsg=`${scoutName(sc.id)} szuka: ${POS_NAMES[pos].toLowerCase()} — ${ASG_LVL.find(x=>x[0]===t.lvl)[1].toLowerCase()}, ${reg==='ALL'?'wszystkie regiony':REG_N[reg]}, 2 miesiące. Rekomendacje trafią do zakładki „Rekomendacje”.`;save();render();}
function skpPl(p,bk){return `<div class="skpp${bk?' bk':''}"><span class="fcell">${pFace(p,24)}<button class="link pn" onclick="openPop('${p.id}')">${esc(p.first[0])}. <b>${esc(p.last)}</b></button></span><span class="mut small">${p.age} ${skL('l.','y')}</span><b>${rating(p)}</b></div>`;}
function skpCard(x){const t=skpTask(x.pos);
  return `<div class="skpc s-${x.st[0]}"><div class="row" style="gap:8px;align-items:center"><b class="skph">${pTag(x.pos)} ${esc(POS_NAMES[x.pos])}</b><span class="sp"></span><span class="skst ${x.st[0]}">${_t(x.st[1])}</span></div>
   <div class="small mut" style="margin:2px 0 6px">${_t('średnia ligi')} ${Math.round(x.lg)} · ${_t('nasz pierwszy wybór')} ${x.first.length?Math.round(x.avg):'—'}</div>
   ${x.first.map(p=>skpPl(p,0)).join('')}${x.back.length?`<div class="skpd">${_t('zmiennicy')}</div>`+x.back.map(p=>skpPl(p,1)).join(''):''}${!x.first.length?`<div class="bad small">${_t('Brak zawodnika na tej pozycji.')}</div>`:''}
   ${x.issues.length?`<ul class="skpi">${x.issues.map(([c,tx])=>`<li class="${c}">${esc(tx)}</li>`).join('')}</ul>`:''}
   <div style="margin-top:auto;padding-top:8px">${t?`<div class="small">🧭 ${esc(scoutName(t.sid))} ${skL('szuka do','searching until')} ${fmtShort(t.until)} · ${skL('znaleziono','found')} ${t.found}</div>`:`<button class="ghost sm" onclick="skpAssign('${x.pos}','${x.lvl||'any'}')">${_t('Zadanie na tę pozycję')}</button>`}</div></div>`;}
// status skauta: co robi, do kiedy
function scTaskTxt(t){const P=t.pid&&PLAYERS[t.pid]?PLAYERS[t.pid].p:null;const nm=P?`${P.first[0]}. ${P.last}`:'';
  const until=t.until?` · ${skL('do','until')} ${fmtShort(t.until)}`:` · ${skL('w kolejce','queued')}`;
  if(t.type==='asg')return `🧭 ${skL('szuka','searching')}: ${t.pos?POS_NAMES[t.pos].toLowerCase():_t('każda pozycja')}, ${t.reg==='ALL'?_t('wszystkie regiony'):REG_N[t.reg]}${until}`;
  if(t.type==='obs')return `👁 ${skL('obserwuje','watching')}: ${esc(nm)}${until}`;
  if(t.type==='chr')return `🧠 ${_t('sprawdza charakter')}: ${esc(nm)}${until}`;
  if(t.type==='mkt')return `📋 ${_t('raport z rynku')}${until}`;
  return `📌 ${skL('zadanie','task')}${until}`;}
function scCards(){const sc=scAll();if(!sc.length)return `<div class="card"><p class="bad" style="margin:0">${_t('Nie masz skauta. Zatrudnij go w zakładce Sztab.')}</p></div>`;const T=SC().tasks;
  return `<div class="scgrid">${sc.map(x=>{const L=T.filter(t=>t.sid===x.id);const load=scoutLoad(x),slots=scoutSlots(x);const st=load>=slots?['warn',skL('Zajęty','Busy')]:load?['good',skL('Pracuje','Working')+` · ${skL('wolne','free')} ${slots-load}`]:['bad',_t('Bez zadania')];
    return `<div class="card scc"><div class="row" style="gap:10px;align-items:center">${sFace(x,44)}<div style="flex:1"><b>${esc(x.first)} ${esc(x.last)}</b><div class="small mut">${x.reg==='W'?'🌍':natFl(x.reg)} ${REG_N[x.reg]}</div></div><span class="skst ${st[0]}">${st[1]}</span></div>
     <div class="row small" style="gap:12px;margin:8px 0"><span>${_t('Ogólnie')} <span class="sk ${aCls(x.skill)}">${x.skill}</span></span><span>${_t('Umiejętności')} <span class="sk ${aCls(x.ja)}">${x.ja}</span></span><span>${_t('Potencjał')} <span class="sk ${aCls(x.jp)}">${x.jp}</span></span></div>
     ${L.length?L.map(t=>`<div class="small sctl row" style="gap:6px"><span style="flex:1">${scTaskTxt(t)}</span>${sc.length>1?`<select class="scmv" title="${skL('Przekaż zadanie innemu skautowi','Hand the task to another scout')}" onchange="scMove('${t.id}',this.value)"><option value="">${skL('↪ przekaż…','↪ hand over…')}</option>${sc.filter(y=>y.id!==x.id).map(y=>`<option value="${y.id}">${esc(y.first[0])}. ${esc(y.last)}${scoutLoad(y)>=scoutSlots(y)?skL(' (zajęty — w kolejce)',' (busy — queued)'):''}</option>`).join('')}</select>`:''}</div>`).join(''):`<div class="small mut">${_t('Nic nie robi — daj mu zadanie na pozycję poniżej albo przydział.')}</div>`}</div>`;}).join('')}</div>`;}
function skpView(){const P=['R','A','P','S','L'].map(skpPos);const weak=P.filter(x=>x.st[0]==='bad').map(x=>POS_NAMES[x.pos].toLowerCase());
  return `<h3 class="skh">${_t('Skauci')}</h3>${scCards()}
   <div class="card"><div class="row wrap" style="gap:8px;align-items:baseline"><h2 style="margin:0">${_t('Kadra według pozycji')}</h2><span class="sp"></span><span class="small ${weak.length?'bad':'good'}">${weak.length?_t('Słabe miejsca')+': '+weak.join(', '):_t('Brak słabych miejsc')}</span></div>
   <p class="small mut">${_t('Pierwszy wybór porównany z podstawowymi zawodnikami innych klubów ligi. „Zadanie na tę pozycję” wysyła wolnego skauta: przy słabym miejscu szuka do pierwszej szóstki na całym świecie, przy słabej ławce — wzmocnienia w kraju.')}</p>
   <div class="skpg">${P.map(skpCard).join('')}</div></div>`;}
{const _sv=scoutXView;scoutXView=function(){if(ui.scTab==null)ui.scTab='need';let h;
  if(ui.scTab==='need'){const keep=ui.scTab;ui.scTab='asg';h=_sv();ui.scTab=keep;const i=h.indexOf('</div>');const tabs=h.slice(0,i+6);const msg=ui.scMsg?`<div class="card tmsg ok">${esc(ui.scMsg)}</div>`:'';h=tabs+msg+skpView();}
  else h=_sv();
  const nb=`<button class="tabb ${ui.scTab==='need'?'on':''}" onclick="ui.scTab='need';ui.scMsg=null;render()">${_t('Potrzeby kadry')}</button>`;
  return h.replace('<div class="ptabs">','<div class="ptabs">'+nb).replace(/(<button class="tabb) on(" onclick="ui.scTab='asg')/,ui.scTab==='need'?'$1$2':'$1 on$2');};}
scoutView=scoutXView;

// ---- przekazanie zadania innemu skautowi: wolny skaut przejmuje je od razu (z postępem), zajęty — ustawia w kolejce ----
function scMove(tid,sid){if(!sid)return;const s=SC();const t=s.tasks.find(x=>x.id===tid);const to=scAll().find(x=>x.id===sid);if(!t||!to)return;const from=scAll().find(x=>x.id===t.sid);
  const busy=scoutLoad(to)>=scoutSlots(to);const wasOn=!!t.start;t.sid=sid;
  if(busy&&wasOn){t.start=null;t.until=null;}
  if(t.type==='asg'&&t.start)t.next=addDays(today(),asgGap(to,t.reg));
  ui.scMsg=`${skL('Zadanie przejmuje','Task taken over by')} ${to.first[0]}. ${to.last}${from?` (${skL('od','from')} ${from.first[0]}. ${from.last})`:''}${busy&&wasOn?skL(' — jest zajęty, więc zadanie czeka w kolejce.',' — busy, so the task is queued.'):'.'}`;save();render();}
// ---- skaut główny: gdy etat jest pusty, a są dodatkowi skauci, najlepszy z nich go obejmuje (bez „wakatu”) ----
function scFix(){if(!SAVE||SAVE.team==null||!SAVE.staff||SAVE.staff.sk||!(SAVE.scouts||[]).length)return;let bi=0;SAVE.scouts.forEach((x,i)=>{if(x.skill>SAVE.scouts[bi].skill)bi=i;});SAVE.staff.sk=SAVE.scouts.splice(bi,1)[0];}
{const _r=render;render=function(){try{scFix();}catch(e){console.error(e);}return _r.apply(this,arguments);};}
