// Premia za awans: jednorazowo cała różnica w rocznych prawach TV między nową a starą ligą — trafia na konto i od razu do budżetu transferowego
// minimum: awans do 1. Ligi (poziom 1) 500 tys. zł, do Ekstraligi (poziom 0) 1 mln zł
const PROMO_MIN=[1000000,500000,0];
function promoBonus(oldLg,newLg){const d=(LG_ECO[newLg]||1)-(LG_ECO[oldLg]||1);if(d<=0)return 0;const lv=LG_LV[newLg]||0;return round5k(Math.max(TV_ROUND*d*nRounds(),PROMO_MIN[lv]||0));}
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
  if(typeof sendMail==='function')sendMail({cat:'spon',from:'Dział marketingu',t:`Nowi sponsorzy po awansie do ${LG_N[x.lg]}`,s:'Oferty na stawkach nowej ligi',b:{type:'text',x:`Po awansie do ${LG_N[x.lg]} zgłosili się nowi sponsorzy. Ich stawki są liczone według nowej ligi — wyraźnie wyższe niż dotąd. Oferty czekają w zakładce Sponsorzy. Obecne umowy zostają na starych warunkach do końca.`},act:1,lab:'Sponsorzy'});}
{const _md=mailDaily;mailDaily=function(d){try{spPromoDaily(d);}catch(e){console.error(e);}return _md.apply(this,arguments);};}
