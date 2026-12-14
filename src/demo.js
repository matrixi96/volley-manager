// ================= WERSJA DEMO =================
// Demo = ta sama gra z flagą: w aplikacji (plik www/demo.flag → --vm-demo) albo w przeglądarce (?demo=1).
// Można rozegrać cały pierwszy sezon (z play-off). 1 czerwca, gdy zaczyna się nowy sezon, demo się kończy:
// ekran podsumowania + zachęta do pełnej wersji. Zapis zostaje — pełna wersja wczyta go i gra toczy się dalej.
const DEMO=!!((typeof window!=='undefined'&&window.vmDesk&&window.vmDesk.demo)||(typeof location!=='undefined'&&/[?&]demo=1\b/.test(location.search)));
const DEMO_URL='https://store.steampowered.com/search/?term=Golden%20Set';
function demoL(p,e){return typeof LANG!=='undefined'&&LANG==='en'?e:p;}
function demoSummary(){const s=S();const c=SAVE.coach||{};const h=(c.hist||[]).slice(-1)[0]||{};const t=myTeam();
  const best=t?t.players.filter(p=>!p.jr).sort((a,b)=>rating(b)-rating(a))[0]:null;
  return {team:t?t.name:'',lg:LG_N[myLg()]||'',place:h.place||null,goal:h.met,best:best?`${best.first} ${best.last} (${rating(best)})`:'',ach:SAVE.ach?Object.keys(SAVE.ach.got||{}).length:0};}
function demoEndHtml(){const x=demoSummary();
  return `<div class="modal demoend"><div class="mcard" style="max-width:560px;text-align:center">
    <div style="display:flex;justify-content:center;margin-bottom:8px">${typeof gsBall==='function'?gsBall(64):''}</div>
    <h2 style="margin:0 0 6px">${demoL('To koniec wersji demo','This is the end of the demo')}</h2>
    <p class="mut">${demoL('Pierwszy sezon za Tobą. W pełnej wersji kariera trwa dalej: okno transferowe, nowe sezony, awanse, puchary europejskie, reprezentacja i własny klub.','Your first season is over. In the full game your career goes on: the transfer window, new seasons, promotions, European cups, the national team and your own club.')}</p>
    <div class="kstrip" style="margin:12px 0"><div><span>${demoL('Klub','Club')}</span><b>${esc(x.team)}</b><small>${esc(x.lg)}</small></div>
      <div><span>${demoL('Miejsce','Place')}</span><b class="acc">${x.place||'—'}</b><small>${x.goal==null?'':x.goal?demoL('cel zarządu wykonany','board target met'):demoL('cel zarządu niewykonany','board target missed')}</small></div>
      <div><span>${demoL('Osiągnięcia','Achievements')}</span><b>${x.ach}</b><small>${esc(x.best)}</small></div></div>
    <p class="small">${demoL('Twój zapis zostaje — pełna wersja wczyta go automatycznie i zagrasz od tego miejsca.','Your save is kept — the full game loads it automatically and you continue from here.')}</p>
    <div class="row wrap" style="gap:8px;justify-content:center;margin-top:10px">
      <button class="btn" onclick="window.open(DEMO_URL,'_blank')">${demoL('Zobacz pełną wersję na Steamie','See the full game on Steam')}</button>
      <button class="ghost" onclick="demoClose()">${demoL('Zamknij','Close')}</button></div></div></div>`;}
function demoShow(){let el=document.getElementById('demoend');if(!el){el=document.createElement('div');el.id='demoend';document.body.appendChild(el);}el.innerHTML=demoEndHtml();}
function demoClose(){const el=document.getElementById('demoend');if(el)el.remove();ui.demoEnd=0;}
if(DEMO){
  // koniec sezonu w demo: nowy sezon się nie zaczyna (data stoi na 31 maja), pokazuje się podsumowanie
  {const _ns=nextSeason;nextSeason=function(){if(SAVE&&SAVE.team!=null&&!SAVE.fired){SAVE.demoEnd=1;try{save();}catch(e){}ui.demoEnd=1;demoShow();return;}return _ns.apply(this,arguments);};}
  {const _r=render;render=function(){const r=_r.apply(this,arguments);try{const b=document.querySelector('.sbrand .tx');if(b&&!/DEMO/.test(b.textContent))b.innerHTML='GOLDEN SET <small style="color:#f2b705;font-size:.7em;margin-left:4px">DEMO</small>';}catch(e){}return r;};}
  try{document.title='Golden Set — Demo';}catch(e){}
}
