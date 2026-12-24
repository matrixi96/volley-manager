// v273: rywale z czołówki naprawdę walczą o tytuł
// 1) czołowe kluby komputera w najwyższych ligach inwestują budżet w skład (zakupy, które realnie wzmacniają szóstkę)
// 2) gdy Twój klub wygrywa ligę 2 razy z rzędu, 3 najbogatsze kluby Twojej ligi ogłaszają „sezon ataku”
function rvDom(){if(SAVE.team==null||LG_LV[myLg()]!==0)return 0;const h=(SAVE.coach&&SAVE.coach.hist)||[];let k=0;
  for(let i=h.length-1;i>=0;i--){const e=h[i];if(e.fired||e.team!==SAVE.team||e.place!==1)break;k++;}return k;}
function rvPosNeeds(t){const lu=autoLineup(t);const out=[];for(const [k,,pos] of LINEUP_KEYS){const p=t.players.find(x=>x.id===lu[k]);out.push({pos,r:p?rating(p,pos):0,id:p&&p.id});}return out.sort((a,b)=>a.r-b.r);}
// v333: wyrównanie ligi, w której gra gracz (klucz = numer ligi). W Boğaziçi Ligi rywale mieli płaską czołówkę i ponad dwa razy mniej
// na transfery niż w Ekstralidze, a pełny limit obcokrajowców blokował im wzmocnienia.
// big: ilu potentatów (wg renomy) dostaje co lato „bud” na transfery i większy fundusz płac „wg”; free: jaka część niewykorzystanych pensji
// przechodzi na transfery; swap: klub z pełnym limitem może zwolnić najsłabszego rezerwowego obcokrajowca, żeby wziąć lepszego zawodnika;
// buys/spend: ilu zawodników potentat może kupić jednego lata i jaką część budżetu wydać (inaczej pieniądze leżały na koncie)
var RV_PLUS={7:{big:4,bud:2500000,wg:1.25,free:0.5,swap:true,buys:5,spend:0.92}};
function rvPlus(lg){return lg===myLg()?RV_PLUS[lg]||null:null;}
function rvPlusMoney(ts,X){const big=ts.slice().sort((x,y)=>SAVE.ai[y.idx].rep-SAVE.ai[x.idx].rep).slice(0,X.big).map(t=>t.idx);
  for(const t of ts){const a=SAVE.ai[t.idx];a.bud=round5k(a.bud+Math.max(0,wageCap(t.idx)-teamWages(t.idx))*X.free);
    if(big.includes(t.idx)){a.bud=round5k(a.bud+X.bud);if(a.wg)a.wg=round5k(a.wg*X.wg);}}
  return big;}
// zakup z ewentualną wymianą obcokrajowca: gdy nic się nie uda kupić, rezerwowy zostaje w klubie
function rvBuyX(t,a,cash,mine,swap){if(!swap||forN(t)<forCap(t)||t.players.length<=SQUAD_MIN)return rvBuy(t,a,cash,mine);
  const squad=()=>{if(ST_C)delete ST_C[t.idx];t.players=W().players.filter(p=>p.tm===t.idx&&!p.jr);};
  const st=new Set(Object.values(autoLineup(t)));const x=t.players.filter(p=>isForeign(p,t)&&!st.has(p.id)&&!p.loan&&posCount(t,p.pos)>1).sort((p,q)=>rating(p)-rating(q))[0];
  if(!x)return rvBuy(t,a,cash,mine);
  x.tm=-1;squad();const f=rvBuy(t,a,cash,mine);
  if(f<0){x.tm=t.idx;squad();}else{x.wage=0;x.ce=0;}
  return f;}
function rvBuy(t,a,cash,mine){const n=S().n;const low=LG_LV[lgOf(t.idx)]!==0;// niższa liga: zawodnicy na jej poziomie (wolni wg faLvlOK, z wyższej ligi tylko rezerwowi)
  const need=rvPosNeeds(t);
  for(const nd of need.slice(0,3)){const min=nd.r+2;
    const cands=W().players.filter(p=>p.pos===nd.pos&&p.tm!==t.idx&&p.tm!==SAVE.team&&!p.jr&&!p.loan&&!p.retired&&!p.inj&&p.age<=31&&(p.tm<0||!isYT(p.tm))&&rating(p)>=min&&forCan(t,p)&&(!low||(rating(p)<=nd.r+7&&(p.tm<0?faLvlOK(p,lgOf(t.idx)):LG_LV[lgOf(p.tm)]>=LG_LV[lgOf(t.idx)]||!isStarter(p)))));
    let best=null;for(const p of cands){const fee=p.tm<0?0:askingPrice(p);if(fee>cash)continue;const wd=wageDemand(p);if(teamWages(t.idx)+wd>wageCap(t.idx)*1.05)continue;
      const sc=rating(p)*1e7-fee-wd;if(!best||sc>best.sc)best={p,fee,wd,sc};}
    if(!best)continue;const {p,fee,wd}=best;const from=p.tm;
    if(from>=0){SAVE.ai[from]&&(SAVE.ai[from].bud+=fee);}
    movePlayer(p,t.idx);p.wage=wd;p.ce=n+1+Math.floor(R()*3);p.jd=today();a.bud=Math.max(0,a.bud-fee);t.players=W().players.filter(x=>x.tm===t.idx&&!x.jr);
    // za duża kadra: odchodzi najsłabszy rezerwowy
    if(t.players.length>18){const st=new Set(Object.values(autoLineup(t)));const x=t.players.filter(q=>!st.has(q.id)).sort((q,r)=>rating(q)-rating(r))[0];if(x){x.tm=-1;x.wage=0;x.ce=0;if(ST_C)delete ST_C[t.idx];syncTeams();t.players=W().players.filter(y=>y.tm===t.idx&&!y.jr);}}
    if(from>=0&&TEAMS[from]&&TEAMS[from].players.length<SQUAD_MIN)aiSign(TEAMS[from],p.pos);
    if(mine)news(((typeof LANG!=='undefined'&&LANG==='en')?`💰 ${t.name} strengthen the squad: ${p.first} ${p.last} (${i18nStr(POS_NAMES[p.pos])}, rating ${rating(p)})${from>=0?` from ${TEAMS[from].name} for ${fmt(fee)}`:' as a free agent'}.`:`💰 ${t.name} wzmacnia skład: ${p.first} ${p.last} (${POS_NAMES[p.pos]}, ocena ${rating(p)})${from>=0?` z ${TEAMS[from].name} za ${fmt(fee)}`:' jako wolny zawodnik'}.`));
    return fee;}
  return -1;}
// v330: na czas zakupów składy rywali są pamiętane (ST_C) — wcześniej liczyły się od nowa przy każdym kandydacie i start sezonu trwał kilka razy dłużej;
// po zakupach pamięć jest wyłączana, bo zostawiona na cały sezon podawałaby nieaktualne składy podstawowe
function rvInvest(){if(SAVE.team==null||!SAVE.world)return;const _st=ST_C;ST_C={};try{rvInvestRun();}finally{ST_C=_st?{}:null;}}
function rvInvestRun(){const dom=rvDom();const myL=myLg();
  for(let lg=0;lg<LG_LV.length;lg++){const low=LG_LV[lg]!==0;if(low&&lg!==myL)continue;// v325: w niższej lidze wzmacniają się rywale z ligi gracza (mniejsza skala)
    const ts=lgTeams(lg).filter(t=>t&&t.idx!==SAVE.team&&SAVE.ai[t.idx]&&!isYT(t.idx));
    const X=rvPlus(lg);const big=X?rvPlusMoney(ts,X):[];
    const top=ts.slice().sort((x,y)=>teamStrength(y)-teamStrength(x)).slice(0,low?8:lg===myL?10:5).map(t=>t.idx).concat(big);// v325: w lidze gracza wzmacnia się też środek tabeli
    const atk=lg===myL&&dom>=2?ts.slice().sort((x,y)=>SAVE.ai[y.idx].rep-SAVE.ai[x.idx].rep).slice(0,3).map(t=>t.idx):[];
    for(const t of ts){const a=SAVE.ai[t.idx];const isAtk=atk.includes(t.idx);if(!top.includes(t.idx)&&!isAtk)continue;
      if(isAtk){a.bud=round5k(a.bud*1.4+600000*Math.min(dom-1,3));a.wg=round5k(a.wg*1.15);
        news(`⚔️ ${t.name} ogłasza sezon ataku: klub chce przerwać serię ${TEAMS[SAVE.team].name} i mocno inwestuje w skład.`);}
      // część budżetu transferowego idzie na pensje, żeby było z czego opłacić lepszych zawodników
      const mv=round5k(a.bud*(isAtk?0.4:0.3));const room=Math.max(0,teamWages(t.idx)+mv-a.wg);if(room>0){a.wg=round5k(a.wg+room);a.bud=Math.max(0,a.bud-round5k(room*0.6));}
      const pot=big.includes(t.idx);let cash=round5k(a.bud*(pot?X.spend:isAtk?0.85:0.6));const maxB=low?(LG_LV[lg]===1?2:1):pot?X.buys:isAtk?4:3;
      for(let k=0;k<maxB;k++){const f=rvBuyX(t,a,cash,lg===myL,X&&X.swap);if(f<0)break;cash-=f;}}}}
// v325: zakupy dopiero po wyjazdach gwiazd za granicę (starsAbroad) — wcześniej kluby kupowały, a tego samego dnia traciły po 1–3 gwiazdy
// bez możliwości zastąpienia ich; tu znane są też już właściwe limity płac (wgLg), więc działa to od pierwszego lata
{const _sa=starsAbroad;starsAbroad=function(){const r=_sa.apply(this,arguments);try{rvInvest();}catch(e){console.error(e);}return r;};}
// w sezonie ataku rywale częściej i chętniej składają oferty za Twoje gwiazdy
{const _so=starOfferChance;starOfferChance=function(p){const c=_so.apply(this,arguments);try{if(rvDom()>=2)return clamp(c+0.2,0.05,0.95);}catch(e){}return c;};}
