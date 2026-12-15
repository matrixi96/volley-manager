// ================= PREZENTACJA NOWEGO ZAWODNIKA: grafika + konferencja prasowa =================
// Gdy do Twojego klubu dołącza zawodnik (kupno, wolny zawodnik, transfer skauta), zamiast suchej wiadomości
// przychodzi „Prezentacja”: scena na ściance sponsorów (zawodnik z koszulką klubu, trener, dyrektor sportowy, flesze),
// karta transferu i konferencja z 3 pytaniami dziennikarzy. Odpowiedzi wpływają na morale zawodnika, relacje z mediami
// i zaufanie zarządu. Wiadomość niczego nie blokuje — można też wysłać rzecznika.
const pzL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function pzShirt(p,col,x,y){const nm=String(p.last||'').toUpperCase();const num=p.num||'?';
  return `<g transform="translate(${x},${y})"><path d="M-50 -10 L-24 -22 Q0 -12 24 -22 L50 -10 L64 18 L44 26 L38 8 L38 64 L-38 64 L-38 8 L-44 26 L-64 18 Z" fill="${col}" stroke="#0008" stroke-width="2"/>
    <path d="M-24 -22 Q0 -4 24 -22" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
    <text x="0" y="12" text-anchor="middle" font-size="${nm.length>9?9:11}" font-weight="800" fill="#fff" letter-spacing="1">${esc(nm.slice(0,12))}</text>
    <text x="0" y="50" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" stroke="#0006" stroke-width="1">${esc(String(num))}</text></g>`;}
function scnSign(p,o){o=o||{};const k='sg';const col=scnCol();const t=myTeam();const wall=scnWall();
  const fl=[[220,60],[960,50],[320,118],[880,120],[1060,86],[140,96],[470,40],[760,36]].map(([x,y],i)=>`<circle class="scnfl" style="animation-delay:${(i*0.61).toFixed(2)}s" cx="${x}" cy="${y}" r="34" fill="url(#scFl${k})"/>`).join('');
  const dir=scnSuit('dyr'+(SAVE.team||0),52,'#1f2937',104,742,40,scnFem('dyr'+SAVE.team,25));
  const body=`<rect width="1200" height="200" fill="#111827"/><g filter="url(#scBl${k})">${wall}</g><rect width="1200" height="200" fill="#05080f" opacity=".3"/><rect width="1200" height="200" fill="url(#scSp${k})"/>
   ${scnCoach(104,354,40)}${dir}${scnPl(p,116,542,14)}
   ${pzShirt(p,col,600,124)}
   ${scnPlate(406,170,SAVE.coach?SAVE.coach.last:pzL('Trener','Manager'),pzL('trener','manager'))}${scnPlate(794,170,pzL('Dyrektor sportowy','Sporting director'),t.short)}
   ${scnBack(170,174,24)}${scnBack(250,188,22)}<rect x="262" y="150" width="52" height="30" rx="4" fill="#020305"/><circle cx="288" cy="165" r="10" fill="#111827" stroke="#334155" stroke-width="2"/>
   ${scnBack(980,176,25)}<rect x="920" y="140" width="78" height="40" rx="5" fill="#020305"/><circle cx="933" cy="148" r="3" fill="#ef4444" class="scnrec"/>
   ${fl}`;
  return scnWrap(k,body,o.cap||pzL('Prezentacja nowego zawodnika','New signing presentation'));}
// ---- karta transferu ----
function pzCard(p,b){const n=S()?S().n:0;const yrs=p.ce!=null?Math.max(1,p.ce-n+1):null;
  const fromT=b.from!=null&&b.from>=0&&TEAMS[b.from]?TEAMS[b.from]:null;
  const cell=(l,v,s)=>`<div><span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}</div>`;
  return `<div class="kstrip pzk">${cell(pzL('Pozycja','Position'),esc(POS_NAMES[p.pos]||p.pos),`${p.age} ${pzL('l.','y/o')} · ${typeof natFl==='function'?natFl(pNat(p)):''}`)}
    ${cell(pzL('Ocena','Rating'),rating(p),typeof potStars==='function'?pzL('potencjał ','potential ')+potStars(p):'')}
    ${cell(pzL('Skąd','From'),fromT?esc(fromT.name):pzL('wolny zawodnik','free agent'),fromT?(b.fee?fmt(b.fee):pzL('bez odstępnego','no fee')):pzL('bez odstępnego','no fee'))}
    ${cell(pzL('Kontrakt','Contract'),yrs?`${yrs} ${pzL(yrs===1?'sezon':yrs<5?'sezony':'sezonów',yrs===1?'season':'seasons')}`:'—',`${fmt(p.wage||0)}${pzL('/rok','/yr')}`)}</div>`;}
// ---- pytania konferencji (dobierane do transferu) ----
function pzQs(p,b){const n=S()?S().n:0;const t=myTeam();const avg=t.players.filter(x=>!x.jr&&x.id!==p.id).sort((a,c)=>rating(c)-rating(a)).slice(0,7);const av=avg.length?avg.reduce((a,x)=>a+rating(x),0)/avg.length:rating(p);
  const star=rating(p)>=av+2,young=p.age<=21,big=(b.fee||0)>=600000,free=!(b.from>=0);const nm=`${p.first} ${p.last}`;const Q=[];
  Q.push({id:'rola',t:star?pzL(`${nm} to jedno z najgłośniejszych nazwisk lata. Czy od razu będzie liderem?`,`${nm} is one of the biggest names of the summer. Will he lead the team right away?`)
     :young?pzL(`${nm} ma dopiero ${p.age} lat. Jaką ma rolę w zespole?`,`${nm} is only ${p.age}. What is his role in the team?`)
     :pzL(`Jaką rolę w tym sezonie będzie miał ${nm}?`,`What role will ${nm} have this season?`),
   o:[['lider',pzL('To ma być lider tej drużyny.','He is going to lead this team.')],['spok',pzL('Niech spokojnie wejdzie do zespołu.','Let him settle in calmly.')],['walka',pzL('Musi wywalczyć miejsce w składzie jak każdy.','He has to fight for his place like everyone else.')]]});
  if(free)Q.push({id:'jak',t:pzL('Jak udało się go pozyskać bez kwoty odstępnego?','How did you manage to sign him without a transfer fee?'),
   o:[['skaut',pzL('To zasługa naszego skautingu.','Credit goes to our scouting.')],['szybko',pzL('Byliśmy po prostu szybsi od innych.','We were simply quicker than the others.')],['nc',pzL('Bez komentarza.','No comment.')]]});
  else Q.push({id:'kwota',t:big?pzL(`${fmt(b.fee)} to duże pieniądze. Nie przepłaciliście?`,`${fmt(b.fee)} is a lot of money. Did you overpay?`):pzL('Czy kwota transferu była rozsądna?','Was the transfer fee reasonable?'),
   o:[['warty',pzL('Jest wart każdej złotówki.','He is worth every penny.')],['rynek',pzL('Takie są dziś ceny na rynku.','That is the market today.')],['boisko',pzL('Ocenimy to na boisku.','We will judge it on the court.')]]});
  Q.push({id:'cel',t:pzL('Czy z nim w składzie celem jest coś więcej niż plan zarządu?','With him in the squad, are you aiming higher than the board’s target?'),
   o:[['wiecej',pzL('Tak, chcemy więcej.','Yes, we want more.')],['plan',pzL('Cel się nie zmienia, pracujemy.','The target stays the same, we keep working.')],['bez',pzL('Nie składam obietnic.','I make no promises.')]]});
  return Q;}
// skutki odpowiedzi: [morale zawodnika, relacje z mediami, zaufanie zarządu, opis]
function pzFx(qid,a,p,b){const amb=typeof hasT==='function'&&hasT(p,'amb');const M={
  rola:{lider:[amb?8:5,2,0,pzL('Zawodnik czuje zaufanie, media podchwyciły słowa o liderze.','The player feels trusted; the press picked up the leader line.')],spok:[3,1,0,pzL('Spokojna odpowiedź, zawodnik doceniony.','A calm answer; the player feels valued.')],walka:[amb?-4:-1,1,1,pzL('Jasny sygnał dla całej szatni.','A clear signal for the whole dressing room.')]},
  jak:{skaut:[1,2,0,pzL('Media chwalą skauting klubu.','The press praises the club’s scouting.')],szybko:[1,1,0,pzL('Dobra historia dla mediów.','A nice story for the press.')],nc:[0,-3,0,pzL('Dziennikarze niezadowoleni z braku odpowiedzi.','Journalists are unhappy with the non-answer.')]},
  kwota:{warty:[4,1,0,pzL('Zawodnik czuje, że w niego wierzysz.','The player feels you believe in him.')],rynek:[0,1,0,pzL('Neutralnie.','Neutral.')],boisko:[-2,2,1,pzL('Zarząd docenia ostrożność, zawodnik czuje presję.','The board likes the caution; the player feels the pressure.')]},
  cel:{wiecej:[2,2,2,pzL('Zarząd i kibice zadowoleni — ale oczekiwania rosną.','The board and fans are pleased — but expectations rise.')],plan:[0,1,1,pzL('Rozsądnie.','Sensible.')],bez:[0,-1,0,pzL('Media nazywają to asekuracją.','The press calls it playing it safe.')]}};
  return (M[qid]||{})[a]||[0,0,0,''];}
function pzAns(mid,qi,a){const m=mailBox().find(x=>x.id===mid);if(!m||!m.b)return;const b=m.b;const p=W().players.find(x=>x.id===b.pid);if(!p)return;
  b.ans=b.ans||{};const Q=pzQs(p,b);const q=Q[qi];if(!q||b.ans[q.id])return;if(!q.o.some(o=>o[0]===a))return;const f=pzFx(q.id,a,p,b);b.ans[q.id]=a;
  if(p.tm===SAVE.team)addMor(p,f[0]);try{const M=MD();M.rel=clamp((M.rel||50)+f[1],0,100);}catch(e){}if(SAVE.board&&f[2])SAVE.board.conf=clamp((SAVE.board.conf||50)+f[2],0,100);
  if(q.id==='cel'&&a==='wiecej')b.press=1;save();render();}
function pzSkip(mid){const m=mailBox().find(x=>x.id===mid);if(!m||!m.b)return;m.b.skip=1;try{const M=MD();M.rel=clamp((M.rel||50)-1,0,100);}catch(e){}save();render();}
function pzMailHtml(m){const b=m.b;const p=W().players.find(x=>x.id===b.pid);if(!p)return `<p class="mtext">${esc(m.t)}</p>`;
  const Q=pzQs(p,b);const A=b.ans||{};const done=b.skip||Q.every(q=>A[q.id]);
  const qs=b.skip?`<p class="small mut">${pzL('Na konferencję poszedł rzecznik prasowy. Media trochę rozczarowane.','The press officer attended instead. The press is a little disappointed.')}</p>`
   :Q.map((q,i)=>{const a=A[q.id];const fx=a?pzFx(q.id,a,p,b):null;return `<div class="mdq"><b>🎤 ${esc(q.t)}</b>${a?`<div class="small" style="margin-top:4px">„${esc((q.o.find(o=>o[0]===a)||['',''])[1])}” — <span class="mut">${esc(fx[3])}</span></div>`
     :`<div class="mdopts">${q.o.map(o=>`<button class="ghost sm" onclick="pzAns('${m.id}',${i},'${o[0]}')">${esc(o[1])}</button>`).join('')}</div>`}</div>`;}).join('');
  return `${scnSafe(()=>scnSign(p))}${pzCard(p,b)}
   <h3 style="margin:12px 0 6px">${pzL('Konferencja prezentacyjna','Presentation press conference')}</h3>${qs}
   <div class="mact">${done?'':`<button class="ghost" onclick="pzSkip('${m.id}')">${pzL('Wyślij rzecznika','Send the press officer')}</button>`}<button class="ghost" onclick="openCard('${p.id}')">${pzL('Karta zawodnika','Player card')}</button></div>
   <p class="small mut">${pzL('Odpowiedzi wpływają na morale zawodnika, relacje z mediami i zaufanie zarządu.','Your answers affect the player’s morale, media relations and the board’s confidence.')}</p>`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){if(m&&m.b&&m.b.type==='sign')return pzMailHtml(m);return _mb.apply(this,arguments);};}
// wiadomość „✍️ … dołącza do zespołu …” → prezentacja (zamiast suchego tekstu)
{const _mf=mailFromNews;mailFromNews=function(t){try{const s=String(t);if(/^✍️/.test(s)&&/dołącza/.test(s)&&SAVE.team!=null){
    const mine=myTeam().players.slice().sort((a,c)=>String(c.jd||'').localeCompare(String(a.jd||'')));const p=mine.find(x=>s.includes(`${x.first} ${x.last}`));
    if(p){let from=-1,fee=0;const mt=s.match(/ z (.+?) za ([\d\s,\.]+ ?(?:mln|tys\.)? ?zł)/);if(mt){const tt=TEAMS.findIndex(x=>x&&x.name===mt[1]);from=tt;fee=pzFee(mt[2]);}
      sendMail({cat:'trans',from:pzL('Rzecznik prasowy klubu','Club press officer'),t:pzL(`Prezentacja: ${p.first} ${p.last}`,`Presentation: ${p.first} ${p.last}`),s:stripEmoji(s),b:{type:'sign',pid:p.id,from,fee},ic:'✍️',lab:pzL('Transfery','Transfers')});return;}}}catch(e){console.error(e);}
  return _mf.apply(this,arguments);};}
function pzFee(x){const s=String(x).replace(/\s/g,'').replace(',','.');const v=parseFloat(s)||0;return Math.round(/mln/.test(s)?v*1e6:/tys/.test(s)?v*1e3:v);}
