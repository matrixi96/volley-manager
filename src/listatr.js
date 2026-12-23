// ================= LISTA TRANSFEROWA INNYCH KLUBÓW =================
// Kluby komputera wystawiają zawodników, gdy okno transferowe jest otwarte. p.tl = {price, d, w: powód}; Twoi mają ten sam zapis bez powodu.
const TL_WHY={wages:['klub tnie pensje','cutting the wage bill'],extra:['za dużo ludzi na tej pozycji','surplus in his position'],bench:['chce więcej grać','wants to play more'],end:['kończy mu się kontrakt','his contract is running out'],old:['klub odmładza kadrę','the squad is being rejuvenated'],cash:['klub potrzebuje pieniędzy','the club needs money']};
const TL_K={wages:.85,extra:.85,bench:1,end:.7,old:.7,cash:1.15};
function tlWhy(p){const w=p&&p.tl&&TL_WHY[p.tl.w];return w?w[LANG==='en'?1:0]:'';}
// cena do porównań na rynku: z listy transferowej, gdy jest, inaczej wartość
function trPrice(p){return p.tm<0?0:p.tl&&p.tm!==SAVE.team?p.tl.price:pValue(p);}
// jeden klub: kogo i dlaczego chce sprzedać (najwyżej `max` nazwisk na liście)
function tlAiTeam(t,max){const n=S().n;const on=t.players.filter(p=>p.tl).length;if(on>=max)return;const lu=new Set(Object.values(autoLineup(t)));const over=teamWages(t.idx)>wageCap(t.idx);const poor=SAVE.ai[t.idx]&&SAVE.ai[t.idx].bud<150000;const c=[];
  for(const p of t.players){if(p.jr||p.loan||p.tl||p.retired||p.jn===n&&p.age<30||!canSellAI(p))continue;const st=lu.has(p.id);const sur=posCount(t,p.pos)-POS_STD[p.pos];let w=null,s=0;
    if(!st&&sur>0){w='extra';s=3+sur;}else if(p.ce<=n&&!st){w='end';s=3;}else if(!st&&over){w='wages';s=2.5+(p.wage||0)/3e5;}else if(!st&&p.age>=31){w='old';s=2;}else if(!st&&p.age>=20&&p.age<=28&&(hasT(p,'amb')||(p.mor||60)<50)){w='bench';s=2;}
    else if(st&&p.ce<=n&&p.age<=30){w='end';s=1.2;}else if(st&&(poor||over)){w='cash';s=1;}
    if(w)c.push([s+R()*2.5,p,w]);}
  c.sort((a,b)=>b[0]-a[0]);const k=Math.min(max-on,R()<.5?1:R()<.4?2:0);
  for(const [,p,w] of c.slice(0,k))p.tl={price:Math.max(10000,Math.round(pValue(p)*TL_K[w]*(.93+R()*.14)/10000)*10000),d:SAVE._now||today(),w};}
function tlAiTeams(){return TEAMS.filter(t=>t&&t.idx>=0&&t.idx!==SAVE.team&&!isYT(t.idx)&&SAVE.ai[t.idx]&&t.players.length);}
// pierwsze wypełnienie listy: raz na okno (także w starych zapisach)
function tlAiSeed(){if(SAVE.team==null||!SAVE.world||!S()||!windowOpen()||SAVE.tlAi===S().n)return;SAVE.tlAi=S().n;for(const t of tlAiTeams())tlAiTeam(t,2);}
function tlAiClear(){let c=0;for(const p of W().players)if(p.tl&&p.tl.w&&p.tm!==SAVE.team){delete p.tl;c++;}return c;}
// codziennie: raz w tygodniu każdy klub przegląda kadrę; część wystawionych kupują inne kluby; po zamknięciu okna lista znika
function tlAiDay(d){if(SAVE.team==null||!SAVE.world||!S())return;if(!windowOpen()){if(SAVE.tlAiOn){SAVE.tlAiOn=0;tlAiClear();}return;}SAVE.tlAiOn=1;tlAiSeed();const day=daysBetween('2026-01-01',d);
  for(const t of tlAiTeams())if((t.idx+day)%7===0){for(const p of t.players)if(p.tl&&p.tl.w&&(!canSellAI(p)||(daysBetween(p.tl.d,d)>28&&R()<.3)))delete p.tl;else if(p.tl&&p.tl.w&&daysBetween(p.tl.d,d)>14)p.tl.price=Math.max(10000,Math.round(p.tl.price*.95/10000)*10000);
    if(R()<.35)tlAiTeam(t,2);}
  const L=W().players.filter(p=>p.tl&&p.tl.w&&p.tm>=0&&p.tm!==SAVE.team&&!(SAVE.neg&&SAVE.neg.pid===p.id)&&!(ui.neg&&ui.neg.pid===p.id));
  for(const p of L){if(R()>.008||!canSellAI(p))continue;const from=p.tm,fee=p.tl.price,r=rating(p),wd=wageDemand(p);
    const T=tlAiTeams().filter(t=>t.idx!==from&&t.players.length<15&&SAVE.ai[t.idx].bud>=fee&&posCount(t,p.pos)<=POS_STD[p.pos]&&Math.abs(lgRef(lgOf(t.idx))-r)<=9&&teamWages(t.idx)+wd<=wageCap(t.idx)&&forCan(t,p));if(!T.length)continue;
    const t=T[Math.floor(R()*T.length)];SAVE.ai[t.idx].bud-=fee;SAVE.ai[from].bud+=fee;const nm=TEAMS[from].name;movePlayer(p,t.idx);p.wage=wd;p.ce=S().n+1+Math.floor(R()*2);
    if(tmCountry(t.idx)===tmCountry(SAVE.team)||tmCountry(from)===tmCountry(SAVE.team))news(`🔁 Transfer: ${p.first} ${p.last} przechodzi z ${nm} do ${t.name} za ${fmt(fee)}.`);}}
{const _td=tlDay;tlDay=function(d){const r=_td.apply(this,arguments);try{tlAiDay(d);}catch(e){console.error(e);}return r;};}
// po transferze zawodnik nie jest już na liście
{const _mp=movePlayer;movePlayer=function(p,tm){if(p&&p.tl&&p.tm!==tm)delete p.tl;return _mp.apply(this,arguments);};}
// klub chce tyle, ile wpisał na liście
{const _ap=askingPrice;askingPrice=function(p){if(p&&p.tl&&p.tl.w&&p.tm!==SAVE.team)return p.tl.price;return _ap.apply(this,arguments);};}
// ---- widok ----
function tlHead(o){const en=LANG==='en';return `<div class="row wrap"><h2 style="margin:0">${en?'Listed by other clubs':'Wystawieni przez inne kluby'}</h2></div><p class="small mut">${o?(en?'These clubs want to sell: the price is usually lower and the talks easier. The list changes every week and closes with the transfer window.':'Te kluby chcą sprzedać: cena jest zwykle niższa, a rozmowy łatwiejsze. Lista zmienia się co tydzień i znika z końcem okna transferowego.'):(en?'The transfer window is closed.':'Okno transferowe jest zamknięte.')}</p>`;}
function tlMineCard(){const L=myTeam().players.filter(p=>p.tl);const en=LANG==='en';const inb=SAVE.inbox||[];
  return `<div class="card"><h2>${en?'My listed players':'Moi wystawieni'} (${L.length})</h2>${L.length?L.map(p=>{const k=inb.filter(x=>x.pid===p.id).length;return `<div class="row wrap offer">${pFace(p,26)}<button class="link pn" onclick="openCard('${p.id}')">${esc(p.first)} ${esc(p.last)}</button> ${pTag(p.pos)} <span class="small mut">${en?'value':'wartość'} ${fmt(pValue(p))} · ${en?'since':'od'} ${fmtShort(p.tl.d)}</span><span class="sp"></span><span>${en?'price':'cena'} <b>${fmt(p.tl.price)}</b></span>${k?`<button class="btn sm" onclick="ui.mt='offers';render()">${en?'Offers':'Oferty'}: ${k}</button>`:`<small class="mut">${en?'no offers yet':'na razie bez ofert'}</small>`}<button class="link" onclick="tlOff('${p.id}')">${en?'Remove':'Zdejmij'}</button></div>`;}).join(''):`<p class="mut small">${en?'None of your players is listed. Open a player’s card and set a price.':'Nikogo nie wystawiasz. Otwórz kartę swojego zawodnika i ustaw cenę.'}</p>`}</div>`;}
