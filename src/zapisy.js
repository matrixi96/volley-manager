// Kilka karier: nowa gra albo wczytanie innego zapisu nie kasuje obecnej kariery — zostaje odłożona w jej slocie (albo w pierwszym wolnym)
function stashSlot(){if(!smHasSave())return 0;if(SAVE.slot&&SAVE_SLOTS.includes(SAVE.slot))return SAVE.slot;return SAVE_SLOTS.find(i=>!slotInfo(i))||0;}
function stashCurrent(){const i=stashSlot();if(!i)return 0;SAVE.slot=i;try{persistLive();const o=Object.assign({},SAVE,{savedAt:new Date().toLocaleString('pl-PL')});if(stSet(slotKey(i),JSON.stringify(o))===false)return 0;}catch(e){return 0;}return i;}
{const _sn=smNew;smNew=function(){if(smHasSave()&&ui.confirm==='smnew'){if(!stashCurrent()){render();return;}}return _sn.apply(this,arguments);};}
{const _nl=newGame;newGame=function(){if(SAVE.team!=null&&SAVE.coach&&ui.confirm==='new'){if(!stashCurrent()){ui.msg='Wszystkie sloty są zajęte — usuń któryś zapis, żeby zacząć nową karierę bez utraty obecnej.';ui.confirm=null;render();return;}}return _nl.apply(this,arguments);};}
{const _sl=smLoad;smLoad=function(i){if(smHasSave()&&SAVE.slot!==i)stashCurrent();ui.loadSlotN=i;return _sl.apply(this,arguments);};}
{const _ls=loadSlot;loadSlot=function(i){if(SAVE.team!=null&&SAVE.coach&&SAVE.slot!==i)stashCurrent();ui.loadSlotN=i;return _ls.apply(this,arguments);};}
{const _lo=loadObj;loadObj=function(o){const r=_lo.apply(this,arguments);if(ui.loadSlotN){SAVE.slot=ui.loadSlotN;ui.loadSlotN=null;try{save();}catch(e){}}return r;};}
// nowa kariera zaczyna bez przypisanego slotu
{const _r=resetTeams;resetTeams=function(){const r=_r.apply(this,arguments);if(SAVE&&SAVE.team==null)delete SAVE.slot;return r;};}
// ---- usuwanie zapisów (menu główne → Wczytaj grę oraz Ustawienia → Zapis gry): dwa kliknięcia, bez cofania ----
// usunięcie slotu bieżącej kariery nie kasuje samej kariery — zostaje w zapisie automatycznym, tylko bez przypisanego slotu
function smDel(i){const k='smdel'+i;if(ui.confirm!==k){ui.confirm=k;ui.msg=null;render();return;}ui.confirm=null;
  try{stDel(slotKey(i));}catch(e){console.error(e);}
  if(SAVE&&SAVE.slot===i){delete SAVE.slot;try{save();}catch(e){}}
  ui.msg=_t('Usunięto zapis ze slotu {0}.',i);render();}
// bieżąca kariera z zapisu automatycznego (gdy ma też kopię w slocie, kopia zostaje)
function smCurRow(){if(!smHasSave())return '';const sl=SAVE.slot&&slotInfo(SAVE.slot)?SAVE.slot:0;const on=ui.confirm==='smdelcur';
  return `<div class="smslot smcur"><span><b>${_t('Bieżąca kariera (zapis automatyczny)')}</b><small>${descSave(SAVE)}${sl?' · '+_t('kopia w slocie {0} zostanie',sl):''}</small></span><span class="smacts"><button class="smbtn sm smdel ${on?'on':''}" onclick="smDelCur()">${on?_t('Na pewno usunąć?'):_t('Usuń')}</button></span></div>`;}
function smDelCur(){if(ui.confirm!=='smdelcur'){ui.confirm='smdelcur';ui.msg=null;render();return;}ui.confirm=null;clearTimeout(timer);
  SAVE={};resetTeams();ui.match=null;save();ui.msg=_t('Usunięto bieżącą karierę.');render();}
{const _d=delSlot;delSlot=function(i){const sure=ui.confirm==='del'+i;const r=_d.apply(this,arguments);if(sure&&SAVE&&SAVE.slot===i){delete SAVE.slot;try{save();}catch(e){}}return r;};}
