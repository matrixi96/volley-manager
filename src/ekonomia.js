// Premia za awans: jednorazowo połowa różnicy w rocznych prawach TV między nową a starą ligą — trafia na konto i od razu do budżetu transferowego
function promoBonus(oldLg,newLg){const d=(LG_ECO[newLg]||1)-(LG_ECO[oldLg]||1);if(d<=0)return 0;return round5k(TV_ROUND*d*nRounds()*0.5);}
{const _ns=nextSeason;nextSeason=function(){const lg0=SAVE.team!=null&&S()?myLg():null;const r=_ns.apply(this,arguments);
  try{if(lg0!=null&&SAVE.team!=null&&S()&&!SAVE.fired){const lg1=myLg();const x=promoBonus(lg0,lg1);if(x>0){money(x,'Premia za awans');finLog(`Premia za awans do ${LG_N[lg1]}`,x);
    const b=typeof BUD==='function'?BUD():null;if(b)b.tr=(b.tr||0)+x;news(`👔 Zarząd: premia za awans ${fmt(x)} trafia w całości do budżetu transferowego.`);save();}}}catch(e){console.error(e);}return r;};}
