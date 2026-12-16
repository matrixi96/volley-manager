// ================= WPŁYWY PRZED SEZONEM: PRAWA TV I DOTACJA MIASTA =================
// Obie kwoty przychodzą jednorazowo przed rozpoczęciem nowego sezonu (1 czerwca, razem z nowym sezonem; nowy klub — od razu przy założeniu).
// Prawa TV zależą od ligi. Dotacja miasta zależy od ligi, miejsca w poprzednim sezonie (awans/spadek) i sukcesów w pucharach.
// Nowy klub przez pierwsze 2 sezony dostaje dotację +50% (program wsparcia nowego klubu).
const DTL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function tvYear(){return tvRound()*nRounds();}
function cityGrantFor(lg,isNew){const e=LG_ECO[lg]??1;let g=round5k(150000+750000*e);if(isNew)g=round5k(g*1.5);return g;}
function cityGrantNew(){const c=SAVE.custom;return !!(c&&c.idx===SAVE.team&&S()&&S().n<=(c.n0??S().n)+1);}
// ---- sukcesy w pucharach (zapisywane na bieżąco, per sezon) ----
function cupSuc(n){SAVE.cupSuc=SAVE.cupSuc||{};return SAVE.cupSuc[n]=SAVE.cupSuc[n]||{cupR:0,cupW:0,euR:0,euW:0};}
{const _cr=cupRoundDone;cupRoundDone=function(c,C){try{if(c===myCountry()&&SAVE.team!=null){const rd=C.rounds[C.r];const t=rd&&rd.ties.find(x=>x.h===SAVE.team||x.a===SAVE.team);if(t&&t.res&&cupWinner(t)===SAVE.team)cupSuc(S().n).cupR++;}}catch(e){}
  const r=_cr.apply(this,arguments);try{if(C.champ===SAVE.team&&SAVE.team!=null)cupSuc(S().n).cupW=1;}catch(e){}return r;};}
{const _ep=euroPay;euroPay=function(comp,key){try{if(SAVE.team!=null){const x=cupSuc(S().n);x.euR++;if(key==='champ')x.euW=1;}}catch(e){}return _ep.apply(this,arguments);};}
// ---- wyliczenie dotacji na sezon n (na podstawie sezonu n-1) ----
function cityGrantCalc(n){if(SAVE.team==null||!S())return {tot:0,rows:[]};const lg=myLg();const base=cityGrantFor(lg,false);const rows=[[DTL(`podstawa: ${LG_N[lg]}`,`base: ${LG_N[lg]}`),base]];let k=1;
  const h=(SAVE.history||[]).filter(x=>x.n===n-1&&x.team===SAVE.team).pop();
  if(h&&h.place){const N=Math.max(2,lgTeams(h.lg).length||12);const f=1.25-0.5*(h.place-1)/(N-1);k*=f;rows.push([DTL(`${h.place}. miejsce w poprzednim sezonie (${LG_N[h.lg]})`,`${h.place}${h.place===1?'st':h.place===2?'nd':h.place===3?'rd':'th'} place last season (${LG_N[h.lg]})`),Math.round((f-1)*100)]);
    if(h.mv===true){k*=1.15;rows.push([DTL('awans','promotion'),15]);}else if(h.mv===false){k*=0.9;rows.push([DTL('spadek','relegation'),-10]);}}
  const cs=(SAVE.cupSuc||{})[n-1];if(cs){const cb=Math.min(0.5,cs.cupR*0.04+(cs.cupW?0.15:0)+cs.euR*0.05+(cs.euW?0.2:0));if(cb>0){k*=1+cb;rows.push([DTL(`puchary${cs.cupW?': Puchar kraju':''}${cs.euW?': puchar europejski':''}${!cs.cupW&&!cs.euW?' (kolejne rundy)':''}`,`cups${cs.cupW?': national cup':''}${cs.euW?': European cup':''}${!cs.cupW&&!cs.euW?' (rounds won)':''}`),Math.round(cb*100)]);}}
  if(cityGrantNew()){k*=1.5;rows.push([DTL('program wsparcia nowego klubu','new-club support programme'),50]);}
  return {tot:round5k(base*k),rows};}
function cityGrant(){if(SAVE.team==null||!S())return 0;const f=SAVE.fin;if(f&&f.pre&&f.pre.n===S().n)return f.pre.cg;return cityGrantCalc(S().n).tot;}
function preSeasonPaid(){const f=SAVE.fin;return !!(f&&f.pre&&f.pre.n===S().n);}
function preSeasonPay(){try{if(SAVE.team==null||!S()||!SAVE.fin)return;const n=S().n;if(SAVE.custom&&SAVE.custom.idx===SAVE.team&&SAVE.custom.n0==null)SAVE.custom.n0=n;
  if(preSeasonPaid())return;const tv=tvYear(),G=cityGrantCalc(n),cg=G.tot;
  money(tv,'Prawa TV');money(cg,'Dotacja miasta');SAVE.fin.pre={n,tv,cg};finLog(DTL(`Przed sezonem: prawa TV (+${fmt(tv)}) i dotacja miasta (+${fmt(cg)})`,`Pre-season: TV rights (+${fmt(tv)}) and city grant (+${fmt(cg)})`),tv+cg);
  const b=SAVE.bud&&SAVE.bud.n===n?SAVE.bud:null;if(b&&b.resTop!=null)b.resTop+=tv+cg;// to zaplanowany przychód sezonu, nie „nieplanowana nadwyżka”
  if(typeof sendMail==='function')sendMail({cat:'fin',from:DTL('Dyrektor finansowy','Finance director'),t:DTL(`Wpływy przed sezonem: ${fmt(tv+cg)}`,`Pre-season income: ${fmt(tv+cg)}`),s:DTL('Prawa TV i dotacja miasta','TV rights and city grant'),
    b:{type:'text',x:DTL(`Na konto wpłynęły prawa TV za sezon (${LG_N[myLg()]}): ${fmt(tv)} oraz dotacja miasta: ${fmt(cg)}.`,`TV rights for the season (${LG_N[myLg()]}): ${fmt(tv)} and the city grant: ${fmt(cg)} have been paid in.`)+' '+DTL('Dotacja','Grant')+': '+G.rows.map((r,i)=>i===0?`${r[0]} ${fmt(r[1])}`:`${r[0]} ${r[1]>=0?'+':''}${r[1]}%`).join(', ')+'.'}});}catch(e){console.error(e);}}
// przed sezonem: nowy sezon w offseason, nowa gra / nowy klub od razu; zabezpieczenie dzienne
{const _os=offseason;offseason=function(){const r=_os.apply(this,arguments);preSeasonPay();return r;};}
{const _pt=pickTeam;pickTeam=function(){const r=_pt.apply(this,arguments);preSeasonPay();return r;};}
{const _fc=foundClub;foundClub=function(){const r=_fc.apply(this,arguments);preSeasonPay();return r;};}
{const _nd=nextDay;nextDay=function(){const r=_nd.apply(this,arguments);if(SAVE.team!=null&&S()&&!preSeasonPaid())preSeasonPay();return r;};}
// budżet na sezon: wpływy przed sezonem są w prognozie przychodów, więc nie liczymy ich drugi raz jako oszczędności
{const _br=budReserve;budReserve=function(){const f=SAVE.fin;const x=f&&f.pre&&S()&&f.pre.n===S().n?f.pre.tv+f.pre.cg:0;return Math.max(0,_br.apply(this,arguments)-x);};}
