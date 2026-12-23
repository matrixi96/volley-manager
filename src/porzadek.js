// ================= PORZĄDEK: szybszy zapis w meczu, mniej szumu w poczcie, wygasające decyzje, skróty klawiszowe =================
const PZL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;

// ---- zapis w trakcie meczu na żywo ----
// pełny zapis świata ma kilka MB, więc w trakcie meczu zapisujemy najwyżej co 10 s;
// zawsze od razu: po secie, przy pauzie, przy wyjściu z meczu i przy zamykaniu okna
{const _pl=persistLive;let last=0,tmr=null;
  const flush=function(){if(tmr){clearTimeout(tmr);tmr=null;}last=Date.now();const m=ui.match;if(m&&!m.over)m._svS=m.sets.length;return _pl.apply(this,arguments);};
  persistLive=function(){const m=ui.match;const live=m&&!m.over&&m.ctx;
    if(live&&!m.paused&&m._svS===m.sets.length&&Date.now()-last<10000){
      if(!tmr)tmr=setTimeout(()=>{tmr=null;try{const mm=ui.match;if(mm&&!mm.over&&mm.ctx)flush();}catch(e){console.error(e);}},Math.max(500,10000-(Date.now()-last)));
      return;}
    return flush.apply(this,arguments);};
  window.persistLiveNow=flush;}
if(typeof window!=='undefined'&&window.vmFlush){const _f=window.vmFlush;window.vmFlush=function(){try{const m=ui.match;if(m&&!m.over&&m.ctx)persistLiveNow();}catch(e){}return _f.apply(this,arguments);};}

// ---- dziennik meczów zawodników z zagranicznych lig: ostatnie 4 mecze zamiast 8 (mniejszy zapis) ----
{const _rs=recordStats;recordStats=function(m){const r=_rs.apply(this,arguments);try{const my=myCountry();
  for(const sd of m.sides)for(const cp of sd.pl){const P=PLAYERS[cp.id];const p=P&&P.p;if(!p||!p.ml||p.ml.length<=4)continue;if(p.tm===SAVE.team||(p.tm>=0&&tmCountry(p.tm)===my))continue;p.ml=p.ml.slice(-4);}}catch(e){}return r;};}

// ---- decyzja o obozie po terminie: nie blokuje gry i sama się zamyka ----
function campStale(m){try{return !!(m&&m.b&&m.b.type==='camp'&&typeof campOf==='function'&&!campOf()&&typeof campCanBook==='function'&&!campCanBook());}catch(e){return false;}}
{const _bl=blkLive;blkLive=function(m){if(campStale(m))return false;return _bl.apply(this,arguments);};}
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);try{for(const m of mailBox())if(m.act&&campStale(m))m.act=0;}catch(e){}return r;};}

// ---- poczta: wiadomości ligi (MVP kolejki, hit kolejki, rekordy) tylko w „Wiadomościach ze świata”, chyba że dotyczą Twojego klubu ----
// SAVE.mailLg: 'mine' (domyślnie) | 'all'
function mailLgMode(){return (SAVE&&SAVE.mailLg)||'mine';}
function mailLgSet(v){SAVE.mailLg=v;save();render();}
function mailAboutMe(t){const T=SAVE.team!=null&&TEAMS[SAVE.team];if(!T)return true;const s=String(t);return s.includes(T.name)||new RegExp('\\('+T.short+'\\)').test(s)||(T.players||[]).some(p=>s.includes(p.first+' '+p.last));}
// Wieść o obcym klubie (transfer, wzmocnienie składu, trener, liga…) nigdy nie idzie do poczty, bez względu na to, jaką ikonką się zaczyna.
// Obca = pada w niej nazwa innego klubu, a nie ma nic o moim: ani nazwy, ani mojego zawodnika (także wypożyczonego, juniora i takiego, który właśnie odszedł).
function newsMyNames(){const me=SAVE.team;const o=[];for(const p of W().players)if(p.tm===me||(p.loan&&p.loan.from===me)||(p.mv||[]).some(x=>x.f===me||x.t===me))o.push(p.first+' '+p.last);return o;}
function newsForeign(t,names){if(SAVE.team==null||!SAVE.world)return false;const s=String(t);if(mailAboutMe(s)||/(^|[^\p{L}])(tw(ój|oj|ó)|nasz|ciebie|cię |your|our )/iu.test(s)||/\p{Ll}(amy|emy|imy|ymy)(?!\p{L})/u.test(s))return false;// „zagramy z…”, „odpadamy” — to o nas
  if(!TEAMS.some(x=>x&&x.idx>=0&&x.idx!==SAVE.team&&x.name&&s.includes(x.name)))return false;return !(names||newsMyNames()).some(n=>s.includes(n));}
{const _mn=mailFromNews;mailFromNews=function(t){try{if(newsForeign(t))return;}catch(e){console.error(e);}return _mn.apply(this,arguments);};}
{const _mn=mailFromNews;mailFromNews=function(t){if(mailLgMode()==='mine'&&/^(⭐|📣|📈|😮)/u.test(String(t))&&!mailAboutMe(t))return;return _mn.apply(this,arguments);};}
{const _mv=mailView;mailView=function(){const h=_mv.apply(this,arguments);const m=mailLgMode();
  const bar=`<div class="mlgset small"><span class="mut">${PZL('Wiadomości ligi w poczcie:','League news in your inbox:')}</span><button class="ghost sm ${m==='mine'?'on':''}" onclick="mailLgSet('mine')">${PZL('tylko o moim klubie','only about my club')}</button><button class="ghost sm ${m==='all'?'on':''}" onclick="mailLgSet('all')">${PZL('wszystkie','all')}</button><span class="mut">${PZL('Pozostałe są w „Wiadomościach ze świata” na ekranie głównym.','The rest are in “World news” on the home screen.')}</span></div>`;
  return h+bar;};}

// ---- skróty klawiszowe: spacja = „Dalej”, Esc = zamknij okno ----
function kbBusy(e){const tg=(e.target&&e.target.tagName)||'';return /INPUT|SELECT|TEXTAREA/.test(tg)||(e.target&&e.target.isContentEditable);}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||kbBusy(e))return;if(!ui||ui.start||!SAVE||SAVE.team==null)return;
  if(e.code==='Space'){if(ui.match&&!ui.match.over&&ui.tab==='mecz')return;// w meczu spacja = pauza
    if(document.getElementById('dpov')||document.querySelector('.modal')||ui.card)return;
    e.preventDefault();try{if(e.target&&e.target.blur)e.target.blur();}catch(er){}try{nextAction();}catch(er){console.error(er);}return;}
  if(e.key==='Escape'){if(document.getElementById('dpov'))return;
    const ks=['talk','roleP','teamPop','pop','zeb','agCall','dgo'];for(const k of ks)if(ui[k]){ui[k]=null;ui.talkRes=null;ui.roleRes=null;ui.zebRes=null;e.preventDefault();render();return;}
    if(ui.card&&!ui.neg&&!ui.cmp){ui.card=null;e.preventDefault();render();}}});
