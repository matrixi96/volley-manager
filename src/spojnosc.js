// ================= SPÓJNOŚĆ LICZB NA EKRANACH =================
// Budżety przeliczają się codziennie (prognoza przychodów, wpływy ponad rezerwę), a nie dopiero po wejściu w Finanse —
// dzięki temu Pulpit, Transfery, Sztab i Finanse pokazują zawsze te same kwoty.
function budDaily(){try{if(SAVE.team==null||!S()||!BUD())return;if(typeof budRefresh==='function')budRefresh();if(typeof budLive==='function')budLive();}catch(e){console.error(e);}}
{const _nd=nextDay;nextDay=function(){const r=_nd.apply(this,arguments);budDaily();return r;};}
// pulpit: te same kwoty co w Transferach i Finansach (z dodatkami z wpływów w trakcie sezonu, dostępne = min(budżet, saldo + 500 tys.))
ptBudgets=function(){const b=BUD();if(!b)return '';const L=budLeft();const trTot=b.tr+(b.trAdd||0)+(b.extra||0)+(b.surTr||0);const avail=Math.min(L.tr,Math.max(0,SAVE.fin.bal+500000));
  const wgY=b.wg+(b.surWg||0),wgM=Math.round(wgY/12),useM=Math.round(wageBill()/12);const bar=(u,t)=>`<div class="ptbar"><i style="width:${Math.min(100,Math.round(u/Math.max(1,t)*100))}%"></i></div>`;
  return ptCard('Budżet transferowy',`<div class="ptbig ${L.tr<0?'bad':''}">${fmt(Math.max(0,avail))}</div><div class="small mut">wydane w tym sezonie ${fmt(b.trUsed)} z ${fmt(trTot)}${avail<L.tr?' · ograniczone przez saldo klubu':''}</div>${bar(b.trUsed,trTot)}`,['Transfery',"go('transfery')"])
    +ptCard('Budżet płacowy',`<div class="ptbig ${useM>wgM?'bad':''}">${fmt(Math.max(0,wgM-useM))}<small> / mies.</small></div><div class="small mut">pensje ${fmt(useM)} z ${fmt(wgM)} miesięcznie</div>${bar(useM,wgM)}`,['Finanse',"go('finanse')"]);};
// oferta, z której klub się wycofał (albo zniknęła w inny sposób), nie może zostać w poczcie jako „wymaga decyzji”
function offerMailSync(){try{const live=new Set((SAVE.inbox||[]).map(o=>o.pid+'|'+o.tm));for(const m of mailBox())if(m.act&&m.b&&m.b.type==='offer'&&!live.has(m.b.pid+'|'+m.b.tm))m.act=0;}catch(e){}}
{const _oc=offerCounter;offerCounter=function(){const r=_oc.apply(this,arguments);offerMailSync();return r;};}
{const _nd2=nextDay;nextDay=function(){const r=_nd2.apply(this,arguments);offerMailSync();return r;};}
