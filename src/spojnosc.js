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

// v300: przeliczenie umów sponsorskich z wcześniejszych wersji (stawki sponsorów ×1,6, w niższych ligach dodatkowo wg spEco)
function spMigr(){try{if(SAVE.team==null||SAVE.spX2||typeof SPN!=='function')return;const f=(420/260)*spEco()/(LG_ECO[myLg()]||1);const sp=SPN();
  const rd=x=>{const v=x*f;return v>=10000?Math.round(v/1000)*1000:Math.max(500,Math.round(v/100)*100);};for(const c of sp.act||[])c.m=rd(c.m||300);for(const k of Object.keys(sp.off||{}))for(const o of sp.off[k]||[])o.m=rd(o.m||300);SAVE.spX2=1;}catch(e){console.error(e);}}
{const _nd3=nextDay;nextDay=function(){spMigr();return _nd3.apply(this,arguments);};}
{const _pt=pickTeam;pickTeam=function(){const r=_pt.apply(this,arguments);if(SAVE)SAVE.spX2=1;return r;};}
{const _fc=foundClub;foundClub=function(){const r=_fc.apply(this,arguments);if(SAVE)SAVE.spX2=1;return r;};}
{const _rd=render;render=function(){if(SAVE&&SAVE.team!=null&&!SAVE.spX2)spMigr();return _rd.apply(this,arguments);};}
// ================= URLOP PO ZAKOŃCZENIU SEZONU DRUŻYNY =================
// Drużyna, która skończyła sezon (nie gra w play-off albo odpadła), idzie na urlop od razu — nie trenuje, aż do startu przygotowań (1 sierpnia).
function mySeasonOver(){try{const s=S();if(!s||SAVE.team==null)return false;const me=SAVE.team;
  if(s.phase==='end'||s.phase==='off')return true;if(s.phase!=='po'||!s.po)return false;
  // czy moja drużyna jest w ogóle w play-off swojej ligi
  const mine=s.po.series.filter(x=>x.hi===me||x.lo===me);if(!mine.length)return true;
  const st=s.po.stage;const cur=mine.filter(x=>st==='FB'?(x.st==='F'||x.st==='B'):x.st===st);
  if(cur.some(x=>!seriesDone(x)))return false;// gra teraz
  if(cur.length&&st!=='FB'){const x=cur[0];if(seriesWinner(x)===me)return false;// awans dalej
    if(st==='SF'&&lgCfg(myLg()).po.b)return false;}// mecz o brąz
  if(!cur.length){// po etapie, w którym nas nie ma: odpadliśmy wcześniej
    return true;}
  return true;}catch(e){return false;}}
{const _ta=trainingActive;trainingActive=function(d){if(!_ta.apply(this,arguments))return false;return !mySeasonOver();};}

// wiadomości o transferach między innymi klubami: tylko w „Wiadomościach ze świata”, nie w poczcie (porządki w starych zapisach)
function mailTrClean(){try{if(SAVE.team==null||!SAVE.mail||SAVE.mailTrCl===2)return;if(SAVE.world&&typeof newsForeign==='function'){const nm=newsMyNames();SAVE.mail=SAVE.mail.filter(m=>!(m&&!m.act&&m.b&&m.b.type==='text'&&/^(trans|liga|klub|druz)$/.test(m.cat)&&m.b.x===m.t&&newsForeign(m.t,nm)));}const me=TEAMS[SAVE.team]&&TEAMS[SAVE.team].name;SAVE.mail=SAVE.mail.filter(m=>!(m&&/^Wolny zawodnik .* podpisuje kontrakt z /.test(m.t||'')&&me&&!String(m.t).includes(me)));SAVE.mailTrCl=2;}catch(e){}}
{const _rd2=render;render=function(){if(SAVE&&SAVE.team!=null&&SAVE.mailTrCl!==2)mailTrClean();return _rd2.apply(this,arguments);};}

// Skład: po wejściu w zakładkę najpierw Kadra (skład wyjściowy jest drugą zakładką); linki „Sprawdź skład” otwierają skład wyjściowy
{const _go=go;go=function(tab){try{if(tab==='sklad'&&ui.tab!=='sklad'){if(ui._sqLu){ui._sqLu=0;ui.sqTab=null;}else if(ui.sqTab==null)ui.sqTab='kadra';}}catch(e){}return _go.apply(this,arguments);};}

// zawodnik, którego klub nie ma kim zastąpić: zamiast odmowy wyższa cena (+30%), a po transferze klub od razu szuka następcy
{const _ap=askingPrice;askingPrice=function(p){const v=_ap.apply(this,arguments);try{if(p&&p.tm>=0&&p.tm!==SAVE.team&&!p.loan&&!canSellAI(p))return Math.round(v*1.3/10000)*10000;}catch(e){}return v;};}
{const _mp=movePlayer;movePlayer=function(p,to){const from=p?p.tm:-1;const pos=p&&p.pos;const r=_mp.apply(this,arguments);
  try{if(p&&to===SAVE.team&&from>=0&&from!==SAVE.team&&TEAMS[from]&&!isNT(from)){const t=TEAMS[from];t.players=W().players.filter(x=>x.tm===from&&!x.jr);if(posCount(t,pos)<(POS_MIN[pos]||1)||t.players.length<SQUAD_MIN||(posCount(t,pos)<(POS_STD[pos]||2)&&R()<0.6))aiSign(t,pos);}}catch(e){console.error(e);}return r;};}
// ================= KLUBY DBAJĄ O ZMIENNIKÓW =================
// Kluby komputerowe chcą mieć na każdej pozycji zmiennika (POS_STD: 2 rozgrywających, 2 atakujących, 4 przyjmujących, 4 środkowych, 2 libero).
// Po sezonie uzupełniają braki od razu, a w trakcie okna transferowego raz w tygodniu szukają wolnych zawodników na brakujące pozycje.
function aiDepthFill(t,genOk){let k=0;for(const pos of ['R','L','A','P','S']){let guard=4;while(guard-->0&&posCount(t,pos)<(POS_STD[pos]||2)&&t.players.length<17){
    if(!genOk&&!W().players.some(p=>p.tm<0&&p.pos===pos&&!p.inj&&!p.retired))break;aiSign(t,pos);k++;}}return k;}
{const _ao=aiOffseason;aiOffseason=function(){const r=_ao.apply(this,arguments);try{for(const t of TEAMS){if(!t||t.idx===SAVE.team||t.idx<0||isNT(t.idx)||isYT(t.idx))continue;aiDepthFill(t,true);}syncTeams();}catch(e){console.error(e);}return r;};}
{const _nd4=nextDay;nextDay=function(){const r=_nd4.apply(this,arguments);try{if(SAVE.team!=null&&windowOpen()){const d=today();if(!SAVE.aiDepD||daysBetween(SAVE.aiDepD,d)>=7){SAVE.aiDepD=d;let n=0;
    for(const t of TEAMS){if(!t||t.idx===SAVE.team||t.idx<0||isNT(t.idx)||isYT(t.idx))continue;if(R()<0.35)n+=aiDepthFill(t,false);}if(n)syncTeams();}}}catch(e){console.error(e);}return r;};}

// porządki w starych zapisach: wiadomości o rozwiązaniu / wygaśnięciu umów sponsorskich znikają z poczty
function mailSpClean(){try{if(SAVE.team==null||!SAVE.mail||SAVE.mailSpCl)return;SAVE.mail=SAVE.mail.filter(m=>!(m&&(/^Umowa ze sponsorem .* rozwiązana/.test(m.t||'')||(m.b&&m.b.type==='spexp'))));SAVE.mailSpCl=1;}catch(e){}}
{const _rd3=render;render=function(){if(SAVE&&SAVE.team!=null&&!SAVE.mailSpCl)mailSpClean();return _rd3.apply(this,arguments);};}
