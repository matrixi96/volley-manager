// ================= WERSJA NA KOMPUTER (Electron, Steam) =================
// Gdy gra działa w aplikacji na komputer, okno ma most window.vmDesk (desktop/preload.js):
// - zapisy są też plikami w folderze gry (Steam Cloud synchronizuje pliki); plik jest ważniejszy od bazy przeglądarki,
//   bo mógł przyjść z chmury z innego komputera,
// - osiągnięcia z gry odblokowują wybrane osiągnięcia na Steamie.
const DESK=typeof window!=='undefined'&&window.vmDesk?window.vmDesk:null;
function deskFile(k){return String(k).replace(/[^A-Za-z0-9_-]/g,'_')+'.json';}
// zapis do pliku: najwyżej jeden w toku, kolejny czeka i bierze najnowszą wersję
const DESKW={busy:false,pend:{},waiters:[]};
function deskWrite(k,v){if(!DESK)return;DESKW.pend[k]=v;deskPump();}
function deskPump(){if(DESKW.busy)return;const ks=Object.keys(DESKW.pend);if(!ks.length){const w=DESKW.waiters;DESKW.waiters=[];w.forEach(f=>f());return;}
  const k=ks[0];const v=DESKW.pend[k];delete DESKW.pend[k];DESKW.busy=true;
  Promise.resolve(v==null?DESK.saveDelete(deskFile(k)):DESK.saveWrite(deskFile(k),v)).catch(e=>{console.error('zapis pliku',e);storageOk=false;}).then(()=>{DESKW.busy=false;deskPump();});}
// wywoływane przy zamykaniu okna: czeka, aż wszystkie zapisy trafią na dysk
window.vmFlush=function(){try{if(SAVE&&SAVE.team!=null)save();}catch(e){}return new Promise(r=>{if(!DESKW.busy&&!Object.keys(DESKW.pend).length)return r(true);DESKW.waiters.push(()=>r(true));});};
if(DESK){
  {const _s=stSet;stSet=function(k,v){const r=_s.apply(this,arguments);if(ST.ready)deskWrite(k,v);return r;};}
  {const _d=stDel;stDel=function(k){const r=_d.apply(this,arguments);deskWrite(k,null);return r;};}
  // przy starcie: pliki z folderu gry wygrywają z bazą przeglądarki; gdy pliku brak — powstaje z bazy (przeniesienie starego zapisu)
  {const _i=stInit;stInit=function(){return _i.apply(this,arguments).then(async()=>{try{
      for(const k of stKeys()){let f=null;try{f=await DESK.saveRead(deskFile(k));}catch(e){}
        if(f!=null&&f!==''){if(ST.c[k]!==f){ST.c[k]=f;if(ST.mode==='idb'){ST.pend[k]=f;stFlush();}else stLsSet(k,f);}}
        else if(ST.c[k]!=null)deskWrite(k,ST.c[k]);}}catch(e){console.error('pliki zapisu',e);}});};}
}
// ---- osiągnięcia na Steamie: nazwa API na Steamie ↔ osiągnięcie w grze ----
const STEAM_ACH=[['FIRST_WIN','win_1'],['WINS_100','win_100'],['WINS_500','win_500'],['WINS_1000','win_1000'],
 ['COMEBACK','w02_1'],['STREAK_10','streak_10'],['STREAK_20','streak_20'],['GIANT_KILLER','wStr10_1'],['MIRACLE','wStr15_1'],['NO_SERVE_ERRORS','mNoSE_1'],
 ['SEASON_1','seasons_1'],['SEASON_5','seasons_5'],['SEASON_10','seasons_10'],['SEASON_20','seasons_20'],
 ['CHAMPION','champ0_1'],['CHAMPION_3','champ0_3'],['CHAMPION_5','champ0_5'],['FIRST_LEAGUE_CHAMP','champ1_1'],['SECOND_LEAGUE_CHAMP','champ2_1'],['ALL_TITLES','allTitles_1'],
 ['PODIUM','medal0_1'],['FINALIST','final0_1'],['PROMOTION','promo_1'],['TO_THE_ELITE','promo0_1'],['DOUBLE_PROMOTION','dblPromo_1'],
 ['BOARD_GOAL','goal_1'],['GOAL_RUN_5','goalRun_5'],['PERFECT_PLAYOFF','perfPo_1'],['INSTANT_TITLE','firstSeasonTitle_1'],['FINAL_SWEEP','finSweep_1'],['SERIES_COMEBACK','serComeback_1'],
 ['OWN_CLUB_ELITE','ownPromo0_1'],['OWN_CLUB_CHAMP','ownChamp_1'],
 ['SEASON_MVP','awMvp_1'],['STAR_90','best_90'],['GALACTICOS','n85_5'],
 ['FIRST_SIGNING','sign_1'],['RECORD_SALE','sellFee_1000000'],['RECORD_BUY','buyFee_1000000'],
 ['RICH_CLUB','bal_10000000'],['COMPLETE_CLUB','infAll_1'],['TITLE_SPONSOR','spTit_1'],['CLUB_BRAND_90','rep_90'],
 ['COACH_REP_100','crep_100'],['ELITE_COACH','inEL_1'],['TITLES_TWO_CLUBS','titleClubs_2'],
 ['ACADEMY_PROMO','jrPromo_1'],['ACADEMY_10','jrPromo_10'],['YOUTH_CHAMPS','jrChamp_1'],['DECADE','days_3650']];
const STEAM_BY_ID=Object.fromEntries(STEAM_ACH.map(([s,g])=>[g,s]));
const STEAMS={sent:new Set()};
function steamSync(){if(!DESK||!DESK.achieve||!SAVE||!SAVE.ach||!SAVE.ach.got)return;for(const id in SAVE.ach.got){const s=STEAM_BY_ID[id];if(s&&!STEAMS.sent.has(s)){STEAMS.sent.add(s);Promise.resolve(DESK.achieve(s)).catch(()=>{});}}}
if(DESK){const _ac=achCheck;achCheck=function(){const r=_ac.apply(this,arguments);try{steamSync();}catch(e){}return r;};}

