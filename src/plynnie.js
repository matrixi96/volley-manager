// v270: czas płynie zawsze dzień po dniu — żadnych skoków do celu (koniec sezonu, okno transferowe, przygotowania, play-off bez nas)
syncDate=function(){};// nigdy nie przesuwaj daty do następnego wydarzenia
function plOffStart(){const s=S();return `${2026+s.n}-06-01`;}
// jeden dzień gry; true = obsłużone tutaj
function plDay(){const s=S();if(!s||SAVE.fired||(typeof liveMatch==='function'&&liveMatch()))return false;
  if(s.phase==='po'&&!myNext()){let k=0;while(S().phase==='po'&&!myNext()&&k++<6){const e=nextEvent();if(!e||e.d>today())break;playPoDay(null,null);roundTick('po',false);}
    if(S().phase==='po'){if(myNext())return false;const e=nextEvent();if(e&&e.d<=today())return false;}}
  const s2=S();
  if(s2.phase==='end'){const ex=typeof extraNext==='function'?extraNext(null):null;if(ex&&ex.d<=today())return false;
    const t=addDays(today(),1);if(t>=plOffStart()){nextSeason();if(S().phase==='end'){render();return true;}news('🔁 1 czerwca: koniec sezonu, otwarcie okna transferowego.');save();ui.tab='home';render();return true;}
    advanceTo(t);save();ui.tab='home';render();return true;}
  if(s.phase==='po'&&s2.phase==='po'){advanceTo(addDays(today(),1));save();ui.tab='home';render();return true;}
  return false;}
{const _o=_dpNd;_dpNd=function(){try{if(plDay())return;}catch(e){console.error(e);}return _o.apply(this,arguments);};}
// pierwszy klik też idzie przez plDay — bez tego gra stawała dokładnie w dniu zakończenia sezonu (v324), potem rusza ekran upływu dni
{const _nd=nextDay;nextDay=function(){if(DP.run)return;const d0=SAVE&&SAVE.team!=null?today():null,acts=d0?dpActIds():null;let done=false;try{done=plDay();}catch(e){console.error(e);}
  if(!done)return _nd.apply(this,arguments);if(d0&&today()!==d0&&!SAVE.fired&&dpMode()!=='off')dpStart(d0,acts);};}
// "Dalej" nigdy nie przeskakuje: najwyżej jeden dzień (z ekranem przetwarzania dni)
{const _na=nextAction;nextAction=function(){try{const s=S();if(s&&!SAVE.fired&&!(typeof liveMatch==='function'&&liveMatch())){
   if(s.phase==='end'||(s.phase==='po'&&!myNext()))return nextDay();
   const e=nextEvent();if(e&&e.d>today())return nextDay();}}catch(er){console.error(er);}return _na.apply(this,arguments);};}
// ważne terminy zatrzymują upływ dni
function plKey(){const s=S();if(!s)return null;const d=today();
  if(s.offDate===d&&s.phase==='off')return 'Otwarcie okna transferowego — czas na transfery i kontrakty.';
  if(s.phase==='off'&&d===`${d.slice(0,4)}-07-01`&&typeof campCanBook==='function'&&campCanBook())return 'Wybierz obóz przygotowawczy (Trening) i umów sparingi.';
  if(s.phase==='spar'&&typeof prepStart==='function'&&d===prepStart(s))return 'Start przygotowań do sezonu.';
  if(d.slice(5)==='05-01'&&typeof nabOpen==='function'&&nabOpen())return 'Nabór do szkółki — przejrzyj kandydatów (Juniorzy).';
  return null;}
{const _sw=dpStopWhy;dpStopWhy=function(){const w=_sw.apply(this,arguments);if(w)return w;try{const k=plKey();if(k&&SAVE._plKey!==today()){SAVE._plKey=today();ui.msg='📅 '+k;return 'key';}}catch(e){console.error(e);}return null;};}
// po play-off następne „wydarzenie” to otwarcie okna transferowego 1 czerwca (nie data z przeszłości)
{const _ne=nextEvent;nextEvent=function(){const e=_ne.apply(this,arguments);try{const s=S();if(s&&s.phase==='end'&&e&&e.d<today()&&!(typeof extraNext==='function'&&extraNext(null)))return {d:plOffStart()};}catch(er){console.error(er);}return e;};}
// mail o naborze: przycisk do zakładki
{const _mb=mailBodyHtml;mailBodyHtml=function(m){let h=_mb.apply(this,arguments);try{if(m&&m.act&&/^Testy naborowe/.test(m.t||'')&&typeof nabOpen==='function'&&(!nabOpen()||NAB().c.every(c=>NAB().dec[c.id])||NAB().c.filter(c=>NAB().dec[c.id]==='acc').length>=nabSlots()))m.act=0;/* nabór zamknięty albo już zdecydowane */if(m&&m.act&&/^Testy naborowe/.test(m.t||'')&&!/<button/.test(h))h+=`<div class="row" style="margin-top:10px"><button class="link" onclick="ui.jrTab='n';go('juniorzy')">${LANG==='en'?'Go to the intake':'Przejdź do naboru'}</button></div>`;}catch(e){console.error(e);}return h;};}
// nazwy krajów po angielsku
const NAT_EN={PL:'Poland',DE:'Germany',IT:'Italy',TR:'Türkiye',BR:'Brazil',FR:'France',RS:'Serbia',US:'USA',AR:'Argentina',CU:'Cuba',SI:'Slovenia',BG:'Bulgaria',NL:'Netherlands',BE:'Belgium',CA:'Canada',JP:'Japan',IR:'Iran',UA:'Ukraine',CZ:'Czechia',FI:'Finland'};
{const _nn=natN;natN=function(c){return LANG==='en'&&NAT_EN[c]?NAT_EN[c]:_nn.apply(this,arguments);};}
