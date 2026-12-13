// ================= PIERWSZE KROKI: lista zadań dla nowego trenera (zamiast paska samouczka) =================
// Widoczna na ekranie głównym w pierwszym sezonie kariery, dopóki gracz wszystkiego nie zrobi albo jej nie ukryje.
// Zadania odhaczają się same — na podstawie tego, co gracz zrobił w grze.
function fsL(pl,en){return typeof LANG!=='undefined'&&LANG==='en'?en:pl;}
function fsSeen(t){return !!(SAVE.fv&&SAVE.fv[t]);}
{const _go=go;go=function(t){try{if(SAVE&&SAVE.team!=null&&t){SAVE.fv=SAVE.fv||{};if(!SAVE.fv[t]){SAVE.fv[t]=1;}}}catch(e){}return _go.apply(this,arguments);};}
function fsItems(){const s=S();const act=(SAVE.spons&&SAVE.spons.act)||[];const hasSp=c=>act.some(x=>x.cat===c);
  const campOpen=(SAVE.mail||[]).some(m=>m.b&&m.b.type==='camp'&&m.act);const sparOk=!!(s&&s.spar&&((s.spar.opps||[]).length||(s.spar.res||[]).length))||(typeof dlg==='function'&&dlg('spar'));
  const played=!!(s&&((s.spar&&(s.spar.res||[]).length)||(s.results||[]).length));
  return [
   ['sklad',fsL('Sprawdź skład wyjściowy','Check the starting line-up'),fsL('Kto gra w szóstce i jako libero. Kliknij zawodnika, żeby zobaczyć jego kartę.','Who plays in the six and as libero. Click a player to open his card.'),"go('sklad')",fsSeen('sklad')],
   ['taktyka',fsL('Ustaw taktykę','Set your tactics'),fsL('Zagrywka, rozegranie, blok i obrona. Przy każdej opcji widać plusy i ryzyka.','Serve, setting, block and defence. Each option shows its pros and risks.'),"go('taktyka')",fsSeen('taktyka')],
   ['spons',fsL('Sprawdź sponsorów','Check your sponsors'),fsL('Klub ma już umowy na start. Nowe oferty przychodzą w ciągu sezonu — lepsza może zastąpić obecną.','The club already has starting deals. New offers arrive during the season — a better one can replace a current deal.'),"go('sponsorzy')",fsSeen('sponsorzy')||(hasSp('tit')&&hasSp('main')&&fsSeen('finanse'))],
   ['oboz',fsL('Wybierz obóz przygotowawczy','Choose a training camp'),fsL('Wiadomość od kierownika drużyny w Poczcie. Obóz poprawia kondycję przed sezonem.','A message from the team manager in the Inbox. A camp improves fitness before the season.'),"ui.mailF='act';go('poczta')",!campOpen&&fsSeen('poczta')],
   ['spar',fsL('Umów sparingi','Arrange friendlies'),fsL('Mecze towarzyskie przed ligą: sprawdzisz skład i taktykę. Możesz też zlecić to kierownikowi (Sztab → Obowiązki).','Friendlies before the league let you test the line-up and tactics. You can also delegate this to the team manager (Staff → Duties).'),"go('kalendarz')",sparOk],
   ['fin',fsL('Zobacz budżety w Finansach','Look at the budgets in Finances'),fsL('Ile masz na transfery i pensje. Przy każdym podpisie gra pokaże, ile z budżetu zostanie.','How much you have for transfers and wages. Every signing shows how much of the budget remains.'),"go('finanse')",fsSeen('finanse')],
   ['trans',fsL('Przejrzyj rynek transferowy','Browse the transfer market'),fsL('Filtry, potencjał i chęć przejścia. Okno transferowe jest otwarte do 1. kolejki.','Filters, potential and willingness to move. The transfer window is open until round 1.'),"go('transfery')",fsSeen('transfery')],
   ['mecz',fsL('Rozegraj pierwszy mecz','Play your first match'),fsL('Przycisk „Dalej” w prawym górnym rogu przesuwa dni aż do decyzji albo meczu.','The „Continue” button in the top right moves days on until a decision or a match.'),"nextAction()",played]];}
function fsActive(){if(SAVE.team==null||!SAVE.coach||SAVE.fired)return false;if(SAVE.tips==='off')return false;const f=SAVE.fs||{};if(f.hide)return false;
  if(SAVE.coach.seasons)return false;const s=S();if(!s||s.n>1&&!f.keep)return false;return !fsItems().every(x=>x[4]);}
function fsCard(){const L=fsItems();const done=L.filter(x=>x[4]).length;const next=L.find(x=>!x[4]);
  return `<div class="card fscard"><div class="row wrap" style="gap:10px;align-items:center"><span class="fsico">🧭</span><div><b class="fsh">${fsL('Pierwsze kroki','First steps')}</b><div class="small mut">${fsL('Zadania odhaczają się same, gdy je zrobisz.','Tasks tick themselves off when you do them.')}</div></div><span class="sp"></span>
    <span class="small"><b>${done}</b>/${L.length}</span><button class="link small" onclick="SAVE.fs=Object.assign(SAVE.fs||{},{hide:1});save();render()">${fsL('Ukryj listę','Hide list')}</button></div>
    <div class="fsbar"><i style="width:${done/L.length*100}%"></i></div>
    <div class="fslist">${L.map(([k,t,d,a,ok])=>`<div class="fsit ${ok?'ok':''} ${next&&next[0]===k?'next':''}"><span class="fsck">${ok?'✓':''}</span><div><b>${t}</b><small>${d}</small></div>${ok?'':`<button class="${next&&next[0]===k?'btn':'ghost'} sm" onclick="${a}">${k==='mecz'?fsL('Dalej','Continue'):fsL('Przejdź','Go')}</button>`}</div>`).join('')}</div></div>`;}
// pasek samouczka zastępuje lista „Pierwsze kroki” — pokazywana tylko na ekranie głównym (na innych zakładkach nie zasłania widoku)
{const _tb=tutBar;tutBar=function(){try{if(fsActive())return ui.tab==='home'?fsCard():'';}catch(e){console.error(e);}if(SAVE&&SAVE.coach&&!SAVE.coach.seasons&&SAVE.tips!=='off')return '';/* w pierwszym sezonie prowadzi lista „Pierwsze kroki” */return _tb.apply(this,arguments);};}
