// Decyzje dotyczące drużyny blokują przejście dalej, dopóki gracz nie odpowie.
// Liczą się wiadomości „Wymaga działania” o kadrze, rozmowach, sparingach, obozie, juniorach i od zarządu (nie: sponsorzy, media, agenci).
const BLK_CAT=['trans','klub','mecz','trening','zarz','druz'];
function blkPending(){if(window.BLK_OFF||SAVE.team==null||SAVE.fired)return [];const t=today();// BLK_OFF ustawiają tylko testy automatyczne
  return mailBox().filter(m=>m.act&&!m.ar&&BLK_CAT.includes(m.cat)&&m.lab!=='Agenci'&&(!m.d||daysBetween(m.d,t)<=14));}
function blkStop(){const L=blkPending();if(!L.length)return false;ui.blk=L.map(m=>m.id);if(typeof DP!=='undefined'&&DP.run&&typeof dpStop==='function')dpStop();
  ui.tab='poczta';ui.mailF='act';mailOpen(L[0].id);return true;}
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
