// ================= TŁUMACZENIE EKRANU NA ANGIELSKI =================
// Gdy język = angielski, każdy tekst wstawiany na ekran przechodzi przez słownik EN_DICT:
// najpierw dokładne dopasowanie całego tekstu, potem podmiana znanych fragmentów (najdłuższe pierwsze,
// tylko na granicach słów). Wyniki są zapamiętywane. Działa też dla podpowiedzi (title, placeholder)
// i napisów rysowanych na canvasie (hala 2D, wykresy).
const I18N={idx:null,memo:new Map(),busy:false,obs:null};
const I18N_W=/[A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźżÀ-ÿ]/;
function i18nIdx(){if(I18N.idx)return I18N.idx;const m=new Map();
  for(const k in EN_DICT){const key=k.slice(0,2);let a=m.get(key);if(!a){a=[];m.set(key,a);}a.push(k);}
  for(const a of m.values())a.sort((x,y)=>y.length-x.length);return I18N.idx=m;}
function i18nUnits(s){return s.replace(/(\d),(\d)/g,'$1.$2').replace(/\bi (\d+) (more|więcej)/g,'and $1 more').replace(/\bza (\d+) (days|dni)/g,'in $1 days').replace(/(\d:\d)\s+z\s+/g,'$1 vs ').replace(/(\d[\dkM.,%]*(?:\s?zł)?)\s+z\s+(\d)/g,'$1 of $2').replace(/(\d+)\s+l\.(?=\s|$|·|,)/g,'$1 y.').replace(/(\d+)\s+lat\b\.?/g,'$1').replace(/(\d)[\s ]tys\.(?=[\s ]|$|\/|\))/g,'$1k').replace(/(\d)[\s ]mln\b/g,'$1M').replace(/(\d)[\s ]mld\b/g,'$1bn').replace(/(\d)[\s\u00a0]pkt\b(?!\s*(?:proc|atryb|do rozd))/g,'$1 pts');}
// zdania ze wstawkami (nazwiska, daty, liczby), których słownik fraz nie złoży w poprawną angielszczyznę: [polski wzór, angielski szablon] — lista w i18n_rx.js
function i18nRx(s){if(typeof EN_RX==='undefined'||!/[a-ząćęłńóśźż]/.test(s))return s;for(const [a,b] of EN_RX)if(a.test(s))s=s.replace(a,b);return s;}
function i18nStr(s0){if(LANG!=='en'||!s0||s0.length<2)return s0;let r=I18N.memo.get(s0);if(r!=null)return r;
  const s=EN_DICT[s0.trim()]!=null?s0:i18nRx(s0);const t=s.trim();let out;
  const ex=EN_DICT[t]!=null?EN_DICT[t]:(typeof EN!=='undefined'&&EN[t]!=null&&!/\{\d\}/.test(t)?EN[t]:null);
  let ex2=ex;if(ex2==null&&t.length>2&&t===t.toUpperCase()&&/[A-ZĄĆĘŁŃÓŚŹŻ]/.test(t)){const parts=t.split(' · ');const tr=parts.map(p=>{const c=p.charAt(0)+p.slice(1).toLowerCase();const v=EN_DICT[c]!=null?EN_DICT[c]:(typeof EN!=='undefined'&&EN[c]!=null?EN[c]:(typeof POS_NAMES!=='undefined'&&Object.keys(POS_NAMES).some(k=>POS_NAMES[k].toUpperCase()===p)?null:null));return v!=null?v.toUpperCase():p;});if(tr.join(' · ')!==t)ex2=tr.join(' · ');}
  if(ex2!=null)out=s.replace(t,ex2);
  if(ex2==null){const idx=i18nIdx();let o='',i=0;const n=s.length;
    while(i<n){const c=s.substr(i,2);const cand=idx.get(c);let hit=null;
      if(cand&&(i===0||!I18N_W.test(s[i-1])||!I18N_W.test(c[0]))){
        for(const k of cand){if(!s.startsWith(k,i))continue;const e=i+k.length;if(e<n&&I18N_W.test(s[e])&&I18N_W.test(k[k.length-1]))continue;hit=k;break;}}
      if(hit){o+=EN_DICT[hit];i+=hit.length;}else{o+=s[i];i++;}}
    out=o;}
  out=i18nOrdS(i18nZl(i18nUnits(out)));
  if(I18N.memo.size>30000)I18N.memo.clear();I18N.memo.set(s0,out);I18N.memo.set(out,out);return out;}
// waluta po angielsku: PLN zamiast zł
// liczebniki porządkowe po angielsku: „14. round” → „14th round”, „10. place” → „10th place”
function i18nOrd(n){n=+n;const t=n%100;return n+(t>=11&&t<=13?'th':n%10===1?'st':n%10===2?'nd':n%10===3?'rd':'th');}
function i18nOrdS(s){return /\d\. /.test(s)?s.replace(/(^|[^\d.])(\d{1,3})\. (round|place|match|matches|in the table|set|league|position|season|win|defeat|win in a row|team)/g,(m,a,n,w)=>a+i18nOrd(n)+' '+w):s;}
function i18nZl(s){return s.indexOf('zł')<0?s:s.replace(/zł\s*\/\s*rok/g,'PLN/yr').replace(/zł\s*\/\s*mies\./g,'PLN/mo').replace(/zł(?![a-ząćęłńóśźż])/g,'PLN');}
const I18N_TH={M:'Pld',Z:'W',P:'L'};// nagłówki tabel: mecze, zwycięstwa, porażki (bez pętli: wyniki nie są kluczami)
const I18N_ATTR=['title','placeholder','aria-label','data-tip'];
function i18nNode(root){if(!root)return;
  if(root.nodeType===3){const p=root.parentNode;if(p&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)){const v=root.nodeValue,r=i18nStr(v);if(r!==v)root.nodeValue=r;}return;}
  if(root.nodeType!==1)return;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(root.nodeName))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);const list=[];let n;while((n=w.nextNode()))list.push(n);
  for(const x of list){const p=x.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||p.isContentEditable)continue;const v=x.nodeValue;if(!v)continue;if(v.length<2){if(p.nodeName==='TH'&&I18N_TH[v])x.nodeValue=I18N_TH[v];else if(v==='P'&&p.nodeName==='I'&&p.classList.contains('l'))x.nodeValue='L';continue;}const r=i18nStr(v);if(r!==v)x.nodeValue=r;}
  const els=[root,...root.querySelectorAll('[title],[placeholder],[aria-label],[data-tip],input[type=button],input[type=submit]')];
  for(const e of els){if(!e.getAttribute)continue;for(const a of I18N_ATTR){const v=e.getAttribute(a);if(v){const r=i18nStr(v);if(r!==v)e.setAttribute(a,r);}}
    if(e.nodeName==='INPUT'&&(e.type==='button'||e.type==='submit')&&e.value){const r=i18nStr(e.value);if(r!==e.value)e.value=r;}}}
function i18nStart(){if(LANG!=='en'||I18N.obs||typeof MutationObserver==='undefined')return;
  const run=recs=>{if(I18N.busy)return;I18N.busy=true;try{for(const m of recs){if(m.type==='characterData')i18nNode(m.target);else if(m.type==='attributes')i18nNode(m.target.nodeType===1?m.target:null);else for(const a of m.addedNodes)i18nNode(a);}}catch(e){console.error(e);}finally{I18N.obs.takeRecords();I18N.busy=false;}};
  I18N.obs=new MutationObserver(run);
  I18N.obs.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:I18N_ATTR});
  I18N.busy=true;try{i18nNode(document.body);document.title=i18nStr(document.title);}finally{I18N.obs.takeRecords();I18N.busy=false;}}
EN_DICT['Tłumaczenie na angielski jest w trakcie — część ekranów jest jeszcze po polsku.']='Some less common texts may still appear in Polish.';
// kwoty po angielsku: 1.36M zł, 475k zł
if(LANG==='en')fmt=function(n){n=Math.round(n);const a=Math.abs(n);let s;if(a>=1e6)s=(n/1e6).toFixed(2)+'M';else if(a>=1e3)s=Math.round(n/1e3)+'k';else s=String(n);return s+' zł';};
// napisy na canvasie
if(LANG==='en'&&typeof CanvasRenderingContext2D!=='undefined'){const P=CanvasRenderingContext2D.prototype;
  for(const f of ['fillText','strokeText']){const o=P[f];P[f]=function(t){if(typeof t==='string'&&t.length>1)arguments[0]=i18nStr(t);return o.apply(this,arguments);};}
  // measureText musi mierzyć ten sam (przetłumaczony) tekst
  {const o=P.measureText;P.measureText=function(t){return o.call(this,typeof t==='string'&&t.length>1?i18nStr(t):t);};}}
// okna dialogowe
if(LANG==='en'){for(const f of ['alert','confirm','prompt']){const o=window[f];if(typeof o==='function')window[f]=function(t){if(typeof t==='string')arguments[0]=i18nStr(t);return o.apply(window,arguments);};}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',i18nStart);else i18nStart();
// kraje i puchary krajowe
Object.assign(EN_DICT,{'Polska':'Poland','Niemcy':'Germany','Włochy':'Italy','Turcja':'Turkey','Japonia':'Japan','Brazylia':'Brazil','Francja':'France','Belgia':'Belgium','Czechy':'Czechia',
 'Puchar Polski':'Polish Cup','Puchar Niemiec':'German Cup','Puchar Włoch':'Italian Cup','Puchar Turcji':'Turkish Cup','Puchar Japonii':'Japanese Cup','Puchar Brazylii':'Brazilian Cup','Puchar Francji':'French Cup','Puchar Belgii':'Belgian Cup','Puchar Iranu':'Iranian Cup','Puchar Czech':'Czech Cup',
 'Ten puchar ruszy od nowego sezonu.':'This cup starts next season.'});
// rozmowy 2: tematy rozmów, zebranie drużyny, zarząd, agenci, konferencje
Object.assign(EN_DICT,{'Zapowiedz większą rolę':'Promise a bigger role','„Od teraz będziesz grał więcej” — obietnica czasu gry':'“From now on you’ll play more” — a playing-time promise',
 'Wyjaśnij jego rolę w zespole':'Explain his role in the team','Powiedz jasno, czego od niego oczekujesz':'Tell him clearly what you expect','Pochwal postępy':'Praise his progress','Doceń, jak rozwinął się w tym sezonie':'Recognise how he has improved this season',
 'Wyznacz cel rozwojowy':'Set a development goal','Konkretny cel na 6 tygodni w jednej umiejętności':'A concrete 6-week goal in one skill','Poproś o pomoc w szatni':'Ask for help in the dressing room','Niech pociągnie za sobą młodszych i zmienników':'Let him lead the youngsters and substitutes',
 'Podnieś na duchu':'Lift his spirits','Wsparcie, gdy brakuje mu pewności siebie':'Support when he lacks confidence','Upomnij za zachowanie':'Warn him about his behaviour','Jasny sygnał: narzekanie psuje atmosferę':'A clear signal: complaining spoils the atmosphere',
 'Wesprzyj w czasie kontuzji':'Support him while injured','Pokaż, że klub na niego czeka':'Show that the club is waiting for him','Rola':'Role','Rozwój':'Development','Szatnia':'Dressing room','Zdrowie':'Health',
 'Zebranie drużyny':'Team meeting','Forma drużyny':'Team form','Cele sezonu':'Season goals','Atmosfera w szatni':'Dressing-room atmosphere',
 'Jestem z was dumny — tak trzymać.':'I’m proud of you — keep it up.','Oczekuję dużo więcej — tak dalej nie będzie.':'I expect much more — this can’t go on.','Spokojnie — analizujemy i pracujemy dalej.':'Calm down — we analyse and keep working.',
 'Gramy o cel zarządu — i go osiągniemy.':'We play for the board’s goal — and we’ll reach it.','Stać nas na więcej niż cel zarządu.':'We can do better than the board’s goal.','Bez presji — mecz po meczu.':'No pressure — one match at a time.',
 'Jesteśmy jedną drużyną — wygrywamy i przegrywamy razem.':'We are one team — we win and lose together.','Kto psuje atmosferę, ten nie gra.':'Whoever spoils the atmosphere doesn’t play.','Drzwi mojego gabinetu są otwarte — przyjdźcie z każdą sprawą.':'My office door is open — come to me with anything.',
 'Kampania promocyjna dla kibiców':'Fan promotion campaign','Więcej obserwujących klub i lepsza frekwencja (+5% fanów).':'More club followers and better attendance (+5% fans).','Sprzęt do odnowy biologicznej':'Recovery equipment','Do końca sezonu kontuzje goją się szybciej.':'Injuries heal faster until the end of the season.',
 'Premie dla zawodników':'Player bonuses','Jednorazowe premie: +5 morale całej drużyny.':'One-off bonuses: +5 morale for the whole team.','Wotum zaufania':'Vote of confidence','Prosisz zarząd o jasne poparcie (tylko przy niskim zaufaniu).':'You ask the board for clear support (only when confidence is low).',
 'Zarząd pyta o serię porażek':'The board asks about the losing streak','Zarząd gratuluje serii zwycięstw':'The board congratulates you on the winning streak','Zarząd: problem z finansami':'Board: financial problem',
 'Mam plan: zmieniam taktykę i skład.':'I have a plan: I’m changing tactics and the line-up.','Potrzebuję wzmocnienia składu.':'I need to strengthen the squad.','Proszę o cierpliwość — forma wróci.':'Please be patient — the form will return.',
 'Proszę o premie dla zawodników.':'I ask for player bonuses.','Proszę o pieniądze na wzmocnienie.':'I ask for money to strengthen the squad.','Dziękuję — pracujemy dalej.':'Thank you — we keep working.',
 'Wystawię na sprzedaż zawodnika z najwyższą pensją.':'I’ll put the highest-paid player up for sale.','Poszukam nowych sponsorów.':'I’ll look for new sponsors.','Wyniki sportowe przyniosą pieniądze.':'Sporting results will bring money.',
 'Dostanie więcej szans w najbliższych tygodniach.':'He will get more chances in the coming weeks.','Musi wywalczyć miejsce na treningach.':'He must earn his place in training.','Jeśli chce, może poszukać nowego klubu.':'If he wants, he can look for a new club.',
 'Porozmawiamy, jeśli zapłacą odpowiednią kwotę.':'We’ll talk if they pay the right fee.','Nie sprzedajemy — zaproponujemy mu lepszy kontrakt.':'We’re not selling — we’ll offer him a better contract.','Nie ma tematu.':'Out of the question.',
 '📞 Zadzwoń do agenta':'📞 Call an agent','— wybierz zawodnika —':'— choose a player —','Moi zawodnicy':'My players','Obserwowani':'Shortlist','Jakie ma oczekiwania przy nowym kontrakcie?':'What does he expect from a new contract?','Czy myśli o odejściu?':'Is he thinking of leaving?','Czy byłby zainteresowany przejściem do nas?':'Would he be interested in joining us?',
 'Gramy najmocniejszym składem — chcemy trofeum.':'We play our strongest line-up — we want the trophy.','Damy szansę zmiennikom.':'We’ll give the substitutes a chance.','Każdy mecz traktujemy tak samo.':'We treat every match the same.',
 'Tak — mamy rachunki do wyrównania.':'Yes — we have a score to settle.','To nowy mecz — przeszłość się nie liczy.':'It’s a new match — the past doesn’t count.','Wyciągnęliśmy wnioski z tamtej porażki.':'We’ve learned from that defeat.',
 'To kluczowy mecz sezonu.':'It’s the key match of the season.','To tylko jeden z wielu meczów.':'It’s just one of many matches.','Faworytem jest rywal — my nie mamy nic do stracenia.':'The opponent is the favourite — we have nothing to lose.',
 'To szansa dla innych.':'It’s a chance for others.','To duża strata, ale damy radę.':'It’s a big loss, but we’ll cope.','Nie rozmawiamy o nieobecnych.':'We don’t talk about absent players.','Świetnie — to był dobry transfer.':'Very well — it was a good signing.','Potrzebuje jeszcze czasu.':'He still needs time.','Oczekuję od niego więcej.':'I expect more from him.',
 'Tak — zasłużył na grę.':'Yes — he has earned his place.','Musi cierpliwie czekać na swój moment.':'He must wait patiently for his moment.','Wszystko zależy od jego pracy na treningach.':'It all depends on his work in training.',
 'Tak — gramy o mistrzostwo.':'Yes — we are playing for the title.','Najważniejszy jest najbliższy mecz.':'The next match is the most important.','Ta drużyna ma charakter.':'This team has character.',
 'To pokazuje charakter tej drużyny.':'It shows this team’s character.','Musimy lepiej zamykać sety.':'We must close out sets better.','Byliśmy blisko — jestem dumny z drużyny.':'We were close — I’m proud of the team.','Takie mecze trzeba wygrywać.':'You have to win matches like this.',
 'To my zagraliśmy bardzo dobrze.':'It was us who played very well.','Szacunek dla rywala — miał słabszy dzień.':'Respect for the opponent — they had an off day.','Nie popadamy w euforię.':'We won’t get carried away.',
 'To zostaje w szatni.':'That stays in the dressing room.','Że wierzę w nich do końca.':'That I believe in them until the end.','Że gramy jak amatorzy.':'That we were playing like amateurs.',
 'Wstyd. Przepraszamy kibiców.':'Shameful. We apologise to the fans.','Przeanalizujemy to spokojnie.':'We’ll analyse it calmly.','Rywal był dziś po prostu lepszy.':'The opponent was simply better today.','Tak — zagrał świetny mecz.':'Yes — he played a great match.','Liczy się wynik drużyny.':'The team result is what counts.',
 'Rozwój zawodników':'Player development','Raport rozwoju: kto robi największe postępy':'Development report: who is improving most','Pełny raport rozwoju':'Full development report'});
Object.assign(EN_DICT,{'Biuro trenera':'Manager’s office'});
// v322: teksty, które zostawały po polsku w wersji angielskiej (przegląd przed betą)
Object.assign(EN_DICT,{'(rozgrywający)':'(setter)','(atakujący)':'(opposite)','(przyjmujący)':'(outside hitter)','(środkowy)':'(middle blocker)',
 'oferta z zagranicy dla':'offer from abroad for','Zarząd ma do Ciebie zaufanie — wotum nie jest potrzebne.':'The board trusts you — a vote of confidence is not needed.',
 'ocena':'rating','wiek':'age','mecze':'matches',
 'Reprezentację prowadzi się obok klubu.':'You coach a national team alongside your club.',
 'Federacje szukają selekcjonera między sezonami. Zgłoś się na wolne miejsce — jeśli federacja Cię zaprosi, czeka Cię rozmowa rekrutacyjna, która może pójść dobrze albo źle. Twoja reputacja:':'Federations look for a head coach between seasons. Apply for a vacancy — if a federation invites you, a job interview follows, which can go well or badly. Your reputation:',
 'Prowadzisz reprezentację':'You coach','Możesz zgłosić się też gdzie indziej — po zatrudnieniu odchodzisz z obecnej kadry.':'You can also apply elsewhere — if hired, you leave your current national team.',
 'Teraz żadna federacja nie szuka selekcjonera. Nowe wakaty pojawiają się po każdym sezonie.':'No federation is looking for a head coach right now. New vacancies appear after every season.',
 'Brak zdjęć — zawodnicy mają rysowane twarze.':'No photos — players have drawn faces.',
 'Zdjęcia w folderze trafiają do wszystkich zawodników, a w podfolderach z kodem kraju (np. PL, BR, FR) — tylko do zawodników z tego kraju. Każdy zawodnik zawsze dostaje to samo zdjęcie. Po zmianie zdjęć uruchom grę ponownie. Używaj tylko zdjęć, do których masz prawo.':'Photos in the folder go to all players; photos in subfolders named with a country code (e.g. PL, BR, FR) only to players from that country. Each player always gets the same photo. Restart the game after changing the photos. Only use photos you have the rights to.',
 '— zawodnicy mają zdjęcia zamiast rysunków.':'— players have photos instead of drawings.','Znaleziono':'Found','zdjęcie':'photo','zdjęcia':'photos','zdjęć':'photos',
 'Strzałki: zmiana od początku sezonu.':'Arrows: change since the start of the season.','kluczowe dla pozycji · skala 1–20':'key for the position · scale 1–20','Zakresy to szacunek skautów (wiedza':'Ranges are scouts’ estimates (knowledge',
 'Puchar Europy':'European Cup','Pucharu Europy':'European Cup','Pucharze Europy':'European Cup','🇪🇺 Puchar Europy':'🇪🇺 European Cup','Puchar Kontynentalny':'Continental Cup','Pucharu Kontynentalnego':'Continental Cup','Pucharze Kontynentalnym':'Continental Cup','🇪🇺 Puchar Kontynentalny':'🇪🇺 Continental Cup',
 'Turniej Narodów':'Nations Tournament','Turnieju Narodów':'Nations Tournament','Turniej Czterolecia':'Quadrennial Championship','Puchar Japonii':'Japanese Cup',
 'Ligi Atlântica':'Liga Atlântica','Lidze Atlântica':'Liga Atlântica','Ligi Atlântica B':'Liga Atlântica B','Lidze Atlântica B':'Liga Atlântica B','Ligi Zagros':'Liga Zagros','Lidze Zagros':'Liga Zagros','Meisterligi':'Meisterliga','Meisterlidze':'Meisterliga','Aufstiegsligi':'Aufstiegsliga','Aufstiegslidze':'Aufstiegsliga'});
Object.assign(EN_DICT,{'Liga Atlântica':'Liga Atlântica','Liga Atlântica B':'Liga Atlântica B','Liga Zagros':'Liga Zagros'});
