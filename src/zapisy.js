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
