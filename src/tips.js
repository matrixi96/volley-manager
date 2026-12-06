// ================= PODPOWIEDZI ASYSTENTA: wybór na starcie kariery =================
// Pytanie „Czy asystent ma Ci podpowiadać?” włącza albo wyłącza istniejące pomoce:
// samouczek pierwszego sezonu (SAVE.tut), karty „Wprowadzenie” w zakładkach (guideOff) i podpowiedzi w poczcie (tutTips).
// Przy włączonych podpowiedziach asystent raz wyjaśnia też rzeczy, które zdarzają się później: dzień meczowy, kontuzja, koniec sezonu.
// SAVE.tips: 'on' | 'off' (brak = jeszcze nie wybrano); SAVE.tipsSeen: {klucz:1}
const TIPS={
 _pm:['Dzień meczowy','„Graj mecz” prowadzi przez skład, taktykę i przemowę. W trakcie meczu masz czasy i zmiany — najlepiej działają, gdy rywal zdobywa kilka punktów z rzędu. „Symuluj” daje wynik od razu.',
  'Match day','“Play match” takes you through squad, tactics and the team talk. During the match you have timeouts and substitutions — best used when the opponent is on a run. “Simulate” gives the result at once.'],
 _inj:['Kontuzja','Jeden z zawodników jest kontuzjowany i do powrotu nie zagra — sprawdź skład. Dobry fizjoterapeuta skraca przerwy.',
  'Injury','One of your players is injured and can\'t play until he\'s back — check your squad. A good physio shortens lay-offs.'],
 _end:['Koniec sezonu','Sezon dobiegł końca: przeczytaj raport sezonu w poczcie, przedłuż kontrakty kluczowych zawodników i zaplanuj wzmocnienia.',
  'End of season','The season is over: read the season report in your inbox, extend key contracts and plan your signings.']};
function tipsOn(){return SAVE&&SAVE.tips==='on';}
function tipsFresh(){try{return !(SAVE.coach&&SAVE.coach.seasons)&&daysBetween(SAVE.coach.joined||GAME_START,today())<14;}catch(e){return false;}}
function tipsNeedAsk(){if(!SAVE||SAVE.team==null||!SAVE.coach||ui.start||SAVE.fired)return false;if(typeof liveMatch==='function'&&liveMatch())return false;
  if(SAVE.tips==null&&!tipsFresh()){SAVE.tips=guidesOff()?'off':'on';}// stare zapisy: bez pytania, według dotychczasowych ustawień
  return SAVE.tips==null;}
function tipsSet(v){const first=SAVE.tips==null;SAVE.tips=v;SAVE.tipsSeen=SAVE.tipsSeen||{};
  if(v==='on'){uiPrefSet('guideOff','0');if(first)SAVE.tut={i:0};}
  else{uiPrefSet('guideOff','1');SAVE.tut=Object.assign(SAVE.tut||{},{done:1});}
  if(first&&ui.card==='_')ui.card=null;tipHide();save();render();}
// wyłączenie/przywrócenie samouczków w Ustawieniach = to samo co podpowiedzi
{const _off=guideAllOff;guideAllOff=function(){if(SAVE)SAVE.tips='off';return _off.apply(this,arguments);};}
{const _rs=guideReset;guideReset=function(){if(SAVE){SAVE.tips='on';SAVE.tipsSeen={};}return _rs.apply(this,arguments);};}
{const _tt=tutTips;tutTips=function(){if(SAVE&&SAVE.tips==='off')return;return _tt.apply(this,arguments);};}
// podpowiedzi o zdarzeniach
function tipKey(){if(!tipsOn()||!SAVE.coach||ui.start||SAVE.fired)return null;if(typeof liveMatch==='function'&&liveMatch())return null;if(document.getElementById('dpov'))return null;
  const seen=SAVE.tipsSeen||{};const s=S();if(!s)return null;
  if(s.phase==='end'&&!seen._end)return '_end';
  if(ui.pm&&!seen._pm)return '_pm';
  try{if(!seen._inj&&myTeam().players.some(p=>p.inj>0))return '_inj';}catch(e){}
  return null;}
function tipSeen(k){SAVE.tipsSeen=SAVE.tipsSeen||{};SAVE.tipsSeen[k]=1;save();tipHide();render();}
function tipHide(){const el=document.getElementById('tipbox');if(el)el.remove();}
function tipShow(k){const t=TIPS[k];if(!t)return;const en=LANG==='en';const a=SAVE.staff&&SAVE.staff.asy;let el=document.getElementById('tipbox');
  if(el&&el.dataset.k===k)return;if(!el){el=document.createElement('div');el.id='tipbox';el.className='tipbox';document.body.appendChild(el);}el.dataset.k=k;
  el.innerHTML=`<div class="tiph">${a&&typeof sFace==='function'?sFace(a,36):'<span class="tipav">A</span>'}<div><b>${a?esc(a.first[0]+'. '+a.last):(en?'Assistant':'Asystent')}</b><small>${en?'assistant manager':'asystent trenera'} · ${esc(en?t[2]:t[0])}</small></div></div>
   <p data-noi18n>${esc(en?t[3]:t[1])}</p><div class="tipb"><button class="btn sm" onclick="tipSeen('${k}')">${en?'Got it':'Rozumiem'}</button><button class="link small" onclick="guideAllOff()">${en?'Turn off tips':'Wyłącz podpowiedzi'}</button></div>`;}
// wybór przy starcie kariery
function tipsAskHtml(){const en=LANG==='en';return `<div class="modal"><div class="mcard tipask"><div class="pmstep">${en?'Before you start':'Zanim zaczniesz'}</div><h2 style="margin:6px 0">${en?'Should your assistant give you tips?':'Czy asystent ma Ci podpowiadać?'}</h2>
  <p class="small mut">${en?'The game, matches and results are the same either way. You can change this any time in Settings.':'Gra, mecze i wyniki są takie same w obu wariantach. Zmienisz to w każdej chwili w Ustawieniach.'}</p>
  <div class="tipopts"><button class="tipopt on" onclick="tipsSet('on')"><b>${en?'Yes, give me tips':'Tak, podpowiadaj'}</b><small>${en?'A short tutorial, an intro on each tab the first time, and tips when something new happens.':'Krótki samouczek, wprowadzenie przy pierwszym wejściu do zakładki i wyjaśnienia, gdy dzieje się coś nowego.'}</small></button>
  <button class="tipopt" onclick="tipsSet('off')"><b>${en?'No, I\'ll explore':'Nie, sam odkryję'}</b><small>${en?'No tips. The manual and the “?” button stay available.':'Bez podpowiedzi. Instrukcja i przycisk „?” są zawsze dostępne.'}</small></button></div></div></div>`;}
{const _cm=cardModal;cardModal=function(){if(tipsNeedAsk())return tipsAskHtml();return _cm.apply(this,arguments);};}
// samouczek czeka, aż gracz odpowie
{const _tb=tutBar;tutBar=function(){if(SAVE&&SAVE.tips==null)return '';return _tb.apply(this,arguments);};}
{const _r=render;render=function(){try{if(tipsNeedAsk()&&!ui.card)ui.card='_';}catch(e){}const r=_r.apply(this,arguments);try{const k=tipKey();if(k)tipShow(k);else tipHide();}catch(e){console.error(e);}return r;};}
