// Start kariery: pasek kroków (Trener → Świat gry → Klub), krok „Świat gry” (jak dokładnie liczyć ligi zagraniczne, tempo dni) z podsumowaniem trenera
const sL=(a,b)=>LANG==='en'?b:a;
function WQO(){return [['full',sL('Szczegółowo','Detailed'),sL('Każdy mecz liczony akcja po akcji: pełne statystyki i oceny zawodników tego kraju.','Every match simulated rally by rally: full stats and grades for this country’s players.')],['fast',sL('Same wyniki','Results only'),sL('Mecze lig tego kraju liczone szybko, bez statystyk zawodników. Dni mijają trochę szybciej, ale kluby tego kraju są w pucharach nieco słabsze.','This country’s league matches are simulated quickly, without player stats. Days pass a little faster, but its clubs are slightly weaker in cups.')]];}
function wqOf(c){const d=ui.cc||{};return (d.wq&&d.wq[c])||'full';}
function wqSet(c,v){const d=ccDraft();d.wq=Object.assign({},d.wq,{[c]:v});render();}
{const _q=quickLg;quickLg=function(l){const q=SAVE&&SAVE.wq&&SAVE.wq[lgCountry(l)];if(q&&typeof myCountry==='function'&&lgCountry(l)!==myCountry()){if(q==='fast')return true;if(q==='full')return false;}return _q(l);};}
{const _ns=newSeason;newSeason=function(){const fresh=SAVE&&!SAVE.wgStart&&!!ui.cc;if(SAVE&&!SAVE.wq&&ui.cc&&ui.cc.wq)SAVE.wq=Object.assign({},ui.cc.wq);const r=_ns.apply(this,arguments);
  try{if(fresh&&SAVE.team!=null&&S()){SAVE.wgStart={n:S().n,add:round5k(wageBill()*0.12)};if(SAVE.bud)budPlan();}}catch(e){console.error(e);}return r;};}
function stSteps(cur){const d=ui.cc||{};const S3=[[1,sL('Trener','Manager')],[2,sL('Świat gry','Game world')],[3,sL('Klub','Club')]];
  return `<div class="ststeps">${S3.map(([k,l],i)=>{const done=k<cur;const on=k===cur;const go=done?(k===1?'stGo1()':'stGo2()'):'';
    return `${i?'<span class="stsep"></span>':''}<button class="stst ${on?'on':''} ${done?'done':''}" ${go?`onclick="${go}"`:'disabled'}><span>${done?'✓':k}</span>${l}</button>`;}).join('')}</div>`;}
function stGo1(){const d=ccDraft();d.step=1;d.wOk=0;ui.pendingCoach=null;render();}
function stGo2(){const d=ccDraft();if(!ui.pendingCoach){stGo1();return;}d.step=2;d.wOk=0;render();}
function stWorldNext(){const d=ccDraft();d.wOk=1;render();}
function stWorldView(){const c=ui.pendingCoach;const e=C_EXP.find(x=>x[0]===c.exp)||[];
  const ctr=CTRY.map(k=>{const C=COUNTRIES[k];const v=wqOf(k);
    return `<div class="stw"><div class="stwh">${C.fl} <b>${esc(C.n)}</b><small class="mut">${C.lgs.map(l=>LG_N[l]).join(' · ')}</small></div><div class="seg">${WQO().map(([o,n])=>`<button class="${v===o?'on':''}" onclick="wqSet('${k}','${o}')">${n}</button>`).join('')}</div><small class="mut">${(WQO().find(x=>x[0]===v)||[])[2]}</small></div>`;}).join('');
  return `<div class="card"><h2>${sL('Świat gry','Game world')}</h2><p class="mut">${sL('Dla każdego kraju wybierz: szczegółowo (pełne statystyki zawodników) albo same wyniki (trochę szybciej). Kraj klubu, który poprowadzisz (wybierzesz go w następnym kroku — w każdym z czterech krajów, możesz też założyć własny klub), jest zawsze liczony szczegółowo, niezależnie od wyboru tutaj. Tego nie zmienisz w trakcie kariery.','For each country choose: detailed (full player stats) or results only (a little faster). The country of the club you manage (chosen in the next step — in any of the four countries, or you can found your own club) is always simulated in detail, whatever you pick here. You cannot change this later in the career.')}</p>
   ${ctr}</div>
  <div class="card stsum"><h2>${sL('Podsumowanie','Summary')}</h2><div class="row" style="gap:14px;align-items:center">${coachFace(c,72)}<div><b style="font-size:18px">${esc(c.first)} ${esc(c.last)}</b><div class="small mut">${esc(e[1]||'')} · ${sL('reputacja','reputation')} ${c.rep} · ${coachAge(c)} ${sL('lat','years')}</div></div></div>
   <div class="small" style="margin-top:10px">${CTRY.map(k=>`${COUNTRIES[k].fl} ${(WQO().find(x=>x[0]===wqOf(k))||[])[1]}`).join(' · ')}</div>
   <div class="row" style="margin-top:14px"><button class="ghost" onclick="stGo1()">← ${sL('Trener','Manager')}</button><span class="sp"></span><button class="btn" onclick="stWorldNext()">${sL('Dalej: wybór klubu →','Next: choose a club →')}</button></div></div>`;}
{const _cv=coachCreateView;coachCreateView=function(){const d=ccDraft();if(SAVE.team!=null)return _cv.apply(this,arguments);
  if(d.step===2&&ui.pendingCoach&&!d.wOk)return stSteps(2)+stWorldView();
  const h=_cv.apply(this,arguments);return stSteps(d.step>=2&&ui.pendingCoach?3:1)+h;};}
{const _n=ccNext;ccNext=function(){const d=ccDraft();d.wOk=0;return _n.apply(this,arguments);};}
