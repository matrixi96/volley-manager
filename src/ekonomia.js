// Premia za awans: jednorazowo cała różnica w rocznych prawach TV między nową a starą ligą — trafia na konto i od razu do budżetu transferowego
// minimum: awans do 1. Ligi (poziom 1) 500 tys. zł, do Ekstraligi (poziom 0) 1 mln zł
const PROMO_MIN=[1000000,500000,0];
function promoBonus(oldLg,newLg){return 0;// od v299: prawa TV nowej ligi wpływają przed sezonem, a za awans płaci zarząd (applyLeagueMoves) — bez drugiej premii
  const d=(LG_ECO[newLg]||1)-(LG_ECO[oldLg]||1);if(d<=0)return 0;const lv=LG_LV[newLg]||0;return round5k(Math.max(TV_ROUND*d*nRounds(),PROMO_MIN[lv]||0));}
{const _ns=nextSeason;nextSeason=function(){const lg0=SAVE.team!=null&&S()?myLg():null;const r=_ns.apply(this,arguments);
  try{if(lg0!=null&&SAVE.team!=null&&S()&&!SAVE.fired){const lg1=myLg();const x=promoBonus(lg0,lg1);if(x>0){money(x,'Premia za awans');finLog(`Premia za awans do ${LG_N[lg1]}`,x);
    const b=typeof BUD==='function'?BUD():null;if(b)b.tr=(b.tr||0)+x;SAVE.spPromo={lg:lg1,d:`${seasonYear(S().n)}-07-01`};news(`👔 Zarząd: premia za awans ${fmt(x)} trafia w całości do budżetu transferowego.`);save();}}}catch(e){console.error(e);}return r;};}
// nowe propozycje cen: bilety po zmianie ligi, karnety przed każdą sprzedażą (sezon bez sprzedanych karnetów)
function ecoRefresh(){if(SAVE.team==null||!SAVE.world||!S())return;const e=ECO(),s=S(),lg=myLg();let ch=0;
  if(e.tixLg!==lg){const b=bestPrice();if(b&&b.price!==e.tix){e.tix=b.price;if(typeof news==='function')news(`🎟️ Dział finansów ustawił nową cenę biletu: ${fmt(e.tix)} (${LG_N[lg]}). Zmienisz ją w Finansach.`);}e.tixLg=lg;ch=1;}
  if(e.karRef!==s.n&&(!e.karS||e.karS.season!==s.n||(e.karS.n+e.karS.u+e.karS.v)===0)){e.kar={n:karBest('n'),u:karBest('u'),v:myInfra().vip?karBest('v'):e.kar.v};e.karRef=s.n;ch=1;}
  return ch;}
{const _ns2=nextSeason;nextSeason=function(){const r=_ns2.apply(this,arguments);try{ecoRefresh();}catch(e){console.error(e);}return r;};}
{const _r=render;render=function(){try{if(SAVE&&SAVE.team!=null&&!ui.start&&SAVE.world&&ecoRefresh())save();}catch(e){}return _r.apply(this,arguments);};}
// sponsorzy po awansie: po urlopach (ok. miesiąc po końcu sezonu) przychodzą nowe oferty na stawkach nowej ligi
function spPromoDaily(d){const x=SAVE.spPromo;if(!x||SAVE.team==null||myLg()!==x.lg)return;if(d<x.d)return;SAVE.spPromo=null;
  try{genSpOffers();}catch(e){console.error(e);return;}
  if(typeof sendMail==='function')sendMail({cat:'spon',from:'Dział marketingu',t:`Nowi sponsorzy po awansie do ${LG_GEN[x.lg]||LG_N[x.lg]}`,s:'Oferty na stawkach nowej ligi',b:{type:'text',x:`Po awansie do ${LG_GEN[x.lg]||LG_N[x.lg]} zgłosili się nowi sponsorzy. Ich stawki są liczone według nowej ligi — wyraźnie wyższe niż dotąd. Oferty czekają w zakładce Sponsorzy. Obecne umowy zostają na starych warunkach do końca.`,go:'sponsorzy'},act:0,lab:'Sponsorzy'});}
{const _md=mailDaily;mailDaily=function(d){try{spPromoDaily(d);}catch(e){console.error(e);}return _md.apply(this,arguments);};}
// oferty sponsorów w dowolnym dniu: miesięczna pula ofert trafia do kolejki z losowymi dniami przyjścia; oferta jest ważna 30 dni
function spQueue(d){const s=SPN();const keep=s.off||{};for(const k in keep)for(const o of keep[k])if(!o.exp)o.exp=addDays(d,30);
  genSpOffers();const fresh=s.off;s.off=keep;for(const [k] of SP_CAT)s.off[k]=s.off[k]||[];
  const last=+addDays(addMonths(d,1),-1).slice(8);s.pend=(s.pend||[]).concat(Object.values(fresh).flat().map(o=>Object.assign(o,{arr:d.slice(0,8)+String(1+Math.floor(R()*last)).padStart(2,'0')})));}
function spArrive(d){if(SAVE.team==null)return;const s=SPN();if(!s.off)return;let gone=0;
  for(const k in s.off){const n0=s.off[k].length;s.off[k]=s.off[k].filter(o=>!o.exp||o.exp>d);gone+=n0-s.off[k].length;}
  if(!s.pend||!s.pend.length)return;const now=s.pend.filter(o=>o.arr<=d);if(!now.length)return;s.pend=s.pend.filter(o=>o.arr>d);
  for(const o of now){o.exp=addDays(d,30);delete o.arr;(s.off[o.cat]=s.off[o.cat]||[]).push(o);s.off[o.cat].sort((a,b)=>b.m-a.m);}
  s.wk=(s.wk||[]).concat(now.map(o=>({id:o.id,cat:o.cat,n:o.n,m:o.m,mo:o.mo,t:o.t,exp:o.exp})));}
// v335: nowe oferty zbieramy przez tydzień — w poniedziałek przychodzi JEDEN list ze wszystkimi (oferty widać w zakładce Sponsorzy od dnia, w którym przyszły)
function spLive(o){return ((SPN().off||{})[o.cat]||[]).find(x=>x.id===o.id)||null;}
const spIsMail=m=>m.cat==='spon'&&(/^(Nowa oferta sponsorska: |Nowe oferty sponsorskie \()/.test(String(m.t||''))||/^Nowy sponsor \(/.test(String(m.t||'')));
function spWeekly(d){const en=typeof LANG!=='undefined'&&LANG==='en';if(SAVE.team==null||dow(d)!==1)return null;const s=SPN();const L=(s.wk||[]).filter(spLive);s.wk=[];if(!L.length||typeof sendMail!=='function')return null;
  if(typeof dlg==='function'&&dlg('spons'))return null;/* umowy podpisuje dyrektor — sam o nich napisze */
  L.sort((a,b)=>b.m-a.m);for(const x of mailBox())if(spIsMail(x)&&!x.st&&!x.ar){x.ar=1;x.r=1;x.act=0;x.aa=1;}
  const cn=c=>{const x=(SP_CAT.find(x=>x[0]===c)||[,c])[1];return (en&&typeof i18nStr==='function'?i18nStr(x):x).toLowerCase();},o=L[0];
  return sendMail({cat:'spon',from:'Dział marketingu',t:`Nowe oferty sponsorskie (${L.length})`,s:en?`Best one: ${o.n} (${cn(o.cat)}) — ${fmt(o.m)}/mo, ${o.mo} months.`:`Najlepsza: ${o.n} (${cn(o.cat)}) — ${fmt(o.m)}/mies., ${o.mo} mies.`,b:{type:'spons',L},act:1,lab:'Oferty'});}
// stare zapisy: dawne listy o pojedynczych ofertach i potwierdzenia podpisu idą do archiwum
function spMailOld(){const s=SPN();if(s.wkV)return 0;s.wkV=1;let n=0;for(const m of mailBox())if(spIsMail(m)&&!m.st&&!m.ar){m.ar=1;m.r=1;m.act=0;m.aa=1;n++;}return n;}
{const _md2=mailDaily;mailDaily=function(d){try{spMailOld();spArrive(d);spWeekly(d);}catch(e){console.error(e);}return _md2.apply(this,arguments);};}
