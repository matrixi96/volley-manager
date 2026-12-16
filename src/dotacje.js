// ================= STAŁE WPŁYWY: PRAWA TV I DOTACJA MIASTA (co miesiąc) =================
// Prawa TV: roczna kwota ligi (stawka za kolejkę × liczba kolejek) wypłacana w 12 ratach.
// Dotacja miasta: zależy od ligi; nowy klub przez pierwsze 2 sezony dostaje +50% (program wsparcia nowego klubu).
function tvYear(){return tvRound()*nRounds();}
function cityGrantFor(lg,isNew){const e=LG_ECO[lg]??1;let g=round5k(150000+750000*e);if(isNew)g=round5k(g*1.5);return g;}
function cityGrantNew(){const c=SAVE.custom;return !!(c&&c.idx===SAVE.team&&S()&&S().n<=(c.n0??S().n)+1);}
function cityGrant(){if(SAVE.team==null||!S())return 0;const c=SAVE.custom;if(c&&c.idx===SAVE.team&&c.n0==null)c.n0=S().n;return cityGrantFor(myLg(),cityGrantNew());}
{const _mo=monthly;monthly=function(d){const r=_mo.apply(this,arguments);try{if(!SAVE.fin||SAVE.team==null)return r;const tv=Math.round(tvYear()/12),cg=Math.round(cityGrant()/12);
  money(tv,'Prawa TV');money(cg,'Dotacja miasta');finLog(LANG==='en'?`TV rights (+${fmt(tv)}) and city grant (+${fmt(cg)})`:`Prawa TV (+${fmt(tv)}) i dotacja miasta (+${fmt(cg)})`,tv+cg);}catch(e){console.error(e);}return r;};}
