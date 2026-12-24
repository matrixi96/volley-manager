// ================= BEZPIECZNIK ZAPISÓW =================
// 1) zapis z zewnątrz (kod zapisu, plik) jest najpierw sprawdzany, potem wczytywany „na próbę”; gdy coś nie gra, wraca poprzednia kariera
// 2) gdy automatyczny zapis jest uszkodzony, gra i tak się uruchamia: próbuje kopii sprzed ostatniego zapisu, a zły plik odkłada na bok
const BZP={max:180e6};
const BZt=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
const bzInt=(v,a,b)=>typeof v==='number'&&Number.isInteger(v)&&v>=a&&v<=b;
const bzDate=d=>typeof d==='string'&&/^20[2-9]\d-\d\d-\d\d$|^2[1-9]\d\d-\d\d-\d\d$/.test(d)&&!isNaN(Date.parse(d));
// → null, gdy zapis wygląda dobrze, albo krótki opis problemu
function saveErr(o){if(!o||typeof o!=='object'||Array.isArray(o))return 'brak danych gry';
  if(!bzInt(o.team,0,TEAMS.length-1))return 'nieznany klub';
  if(o.date!=null&&!bzDate(o.date))return 'zła data';
  const s=o.season;if(s!=null){if(typeof s!=='object'||!bzInt(s.n,1,500))return 'zły numer sezonu';if(s.phase!=null&&!(s.phase in PHASE_NAMES))return 'nieznany etap sezonu';
    if(s.rounds!=null&&!(Array.isArray(s.rounds)&&s.rounds.length<200&&s.rounds.every(r=>Array.isArray(r)&&r.length<60&&r.every(f=>Array.isArray(f)&&bzInt(f[0],0,TEAMS.length-1)&&bzInt(f[1],0,TEAMS.length-1)))))return 'zły terminarz';
    if(s.results!=null&&!Array.isArray(s.results))return 'złe wyniki';}
  if(o.lg!=null&&!(Array.isArray(o.lg)&&o.lg.length<=TEAMS.length+50&&o.lg.every(x=>x==null||bzInt(x,-1,LG_N.length-1))))return 'złe ligi';
  if(o.world!=null){const P=o.world.players;if(!Array.isArray(P)||P.length<200||P.length>60000)return 'zła lista zawodników';
    for(const p of P)if(!p||typeof p!=='object'||typeof p.id!=='string'||!p.id||!['R','A','P','S','L'].includes(p.pos)||!bzInt(p.tm,-1,TEAMS.length-1)||!(p.age>=10&&p.age<=70)||typeof p.last!=='string'||![p.zag,p.ata,p.prz,p.blo,p.roz].every(x=>typeof x==='number'&&x>=0&&x<=100))return 'zepsuci zawodnicy';}
  return null;}
// wstrzymuje zapisywanie na dysk na czas próby
{const _s=stSet;stSet=function(k,v){if(ST.hold)return true;return _s.apply(this,arguments);};}
// próba: wczytanie i narysowanie najważniejszych ekranów
function saveTry(o){const e=saveErr(o);if(e)throw new Error(e);loadObj(o);if(!myTeam()||!myTeam().players.length)throw new Error('pusta kadra');nextEvent();
  const keep={tab:ui.tab,start:ui.start,sm:ui.sm,load:ui.load};try{ui.start=false;ui.sm=null;ui.load=null;for(const t of ['home','sklad','taktyka','tabela','kalendarz','poczta','transfery','finanse']){ui.tab=t;render();}}finally{Object.assign(ui,keep);}}
// → true: wczytano; false: zapis odrzucony, poprzednia kariera została bez zmian
function saveSwap(o){const prev=SAVE&&SAVE.team!=null?JSON.stringify(SAVE):null;const slot=ui.loadSlotN;ST.hold=true;let ok=false;
  try{saveTry(o);ok=true;}catch(e){console.error('Odrzucony zapis:',e&&e.message||e);ui.loadSlotN=null;ui.match=null;
    try{if(prev)loadObj(JSON.parse(prev));else{SAVE={};resetTeams();}}catch(x){console.error(x);SAVE={};resetTeams();}}
  finally{ST.hold=false;}
  if(ok){if(slot&&!SAVE.slot)SAVE.slot=slot;save();}return ok;}
importCode=function(){const v=String(($('#imp')||{}).value||'').trim();const bad=()=>{ui.msg='Ten kod zapisu jest nieprawidłowy.';};
  if(!v||v.length>BZP.max)bad();
  else{let o=null;try{o=JSON.parse(decodeURIComponent(escape(atob(v))));}catch(e){}
    if(!o||o.team==null||!o.season||!saveSwap(o))bad();else{ui.msg='Wczytano grę z kodu.';ui.code=null;ui.tab='mecz';}}
  render();};
// sloty: uszkodzony zapis jest widoczny (można go usunąć), ale nie da się go wczytać
{const _si=slotInfo;slotInfo=function(){const o=_si.apply(this,arguments);if(!o)return null;const e=saveErr(o);return e?{zly:e,slot:o.slot}:o;};}
{const _d=descSave;descSave=function(o){return o&&o.zly?BZt('uszkodzony zapis — nie da się go wczytać','damaged save — it cannot be loaded'):_d.apply(this,arguments);};}
function slotBad(i){const o=slotInfo(i);if(!o||!o.zly)return false;ui.msg=BZt(`Zapis w slocie ${i} jest uszkodzony (${o.zly}). Obecna kariera zostaje bez zmian.`,`The save in slot ${i} is damaged. Your current career is unchanged.`);render();return true;}
{const _l=loadSlot;loadSlot=function(i){if(slotBad(i))return;return _l.apply(this,arguments);};}
{const _l=smLoad;smLoad=function(i){if(slotBad(i))return;return _l.apply(this,arguments);};}
// ---- start gry ----
// licznik prób: jeśli trzy poprzednie starty nie doszły do końca (gra się zawiesiła na zapisie), zapis nie jest wczytywany sam
const bzTry=v=>{try{if(v===undefined)return +localStorage.getItem('vm_start')||0;if(v)localStorage.setItem('vm_start',String(v));else localStorage.removeItem('vm_start');}catch(e){}return 0;};
function bzPark(){const bad=ST.c[KEY];SAVE={};try{resetTeams();}catch(e){console.error(e);}ui.match=null;
  if(bad!=null){try{if(typeof DESK!=='undefined'&&DESK)Promise.resolve(DESK.saveWrite('uszkodzony_zapis.json',bad)).catch(()=>{});}catch(e){}try{stDel(KEY);}catch(e){}}}
async function bzStart(boot){const n=bzTry();bzTry(n+1);let err=null;
  try{const raw=stGet(KEY);let o=null;if(raw){try{o=JSON.parse(raw);}catch(e){err='uszkodzony plik';}}
    if(!err&&o&&o.team!=null)err=saveErr(o);if(!err&&n>=3&&o&&o.team!=null)err='gra trzy razy nie wstała z tym zapisem';
    if(!err)boot();}catch(e){err=e&&e.message||'błąd';console.error(e);}
  if(err){console.error('Zapis automatyczny odrzucony:',err);let ok=false;
    let kopia=null;if(typeof DESK!=='undefined'&&DESK&&DESK.saveBackup&&n<3)try{kopia=JSON.parse(await DESK.saveBackup(deskFile(KEY)));}catch(e){}
    bzPark();ST.ready=true;if(kopia&&kopia.team!=null)ok=saveSwap(kopia);
    ui.start=true;ui.sm=null;ui.load=null;ui.msg=ok?BZt('Ostatni automatyczny zapis był uszkodzony. Wczytałem kopię sprzed chwili — sprawdź, czy nie brakuje ostatniego dnia.','The last autosave was damaged. An earlier copy has been loaded — the last day may be missing.')
      :BZt('Automatyczny zapis był uszkodzony, więc gra go nie wczytała i odłożyła na bok. Wczytaj ostatni zapis ze slotu.','The autosave was damaged, so the game set it aside. Load your latest save from a slot.');
    try{render();}catch(e){console.error(e);}window.vmReady=true;}
  setTimeout(()=>bzTry(0),50);}
{const _b=vmBoot;vmBoot=function(){return bzStart(_b);};}
