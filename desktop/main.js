// Golden Set — wersja na komputer (Electron). Gra ładuje się z protokołu app:// (moduły 3D i modele działają tak jak na stronie).
const {app,BrowserWindow,protocol,net,Menu,shell,dialog,session,ipcMain,screen}=require('electron');
// zasady: jakie adresy, nazwy plików i ścieżki są dozwolone (testy: tests/ataki.js)
const SEC=require('./bezp');
const path=require('path');const fs=require('fs');const {pathToFileURL}=require('url');
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
const ROOT=path.join(__dirname,'www');
if(app.isPackaged||!app.commandLine.hasSwitch('no-sandbox'))app.enableSandbox();// testy na koncie root działają bez piaskownicy
// gotowa gra (nie testy) nie daje się podłączyć do narzędzi podglądu przeglądarki, którymi inny program mógłby sterować oknem
if(app.isPackaged&&['remote-debugging-port','remote-debugging-pipe','remote-debugging-address','load-extension','disable-web-security'].some(s=>app.commandLine.hasSwitch(s)))app.exit(1);
// wersja demo: ta sama aplikacja z plikiem www/demo.flag (osobna paczka pod Steam)
const DEMO=fs.existsSync(path.join(ROOT,'demo.flag'));
// ---- Steam (opcjonalnie): działa tylko, gdy gra jest uruchomiona ze Steama (zmienna SteamAppId) albo obok pliku gry leży steam_appid.txt ----
let STEAM=null;
function steamAppId(){const e=+process.env.SteamAppId;if(e>0)return e;try{const t=fs.readFileSync(path.join(path.dirname(process.execPath),'steam_appid.txt'),'utf8').trim();if(+t>0)return +t;}catch(e){}return 0;}
try{const id=steamAppId();if(id){const sw=require('steamworks.js');const c=sw.init(id);STEAM={id,c,name:(()=>{try{return c.localplayer.getName();}catch(e){return '';}})()};sw.electronEnableSteamOverlay();}}catch(e){STEAM=null;console.error('Steam niedostępny:',e&&e.message);}
// ---- zapisy w plikach: %APPDATA%/Golden Set/saves (ten folder synchronizuje Steam Cloud) ----
const MAX_FILES=60;
function savesDir(){const d=path.join(app.getPath('userData'),'saves');fs.mkdirSync(d,{recursive:true});return d;}
function saveFile(n){if(!SEC.saveNameOk(n))throw new Error('zła nazwa pliku zapisu');return path.join(savesDir(),n);}
// most działa tylko dla strony gry (app://gra/) w głównym oknie, nigdy dla innej treści ani ramki
const fromGame=e=>{try{const f=e.senderFrame;return !!f&&f.parent===null&&SEC.gameUrl(f.url);}catch(err){return false;}};
const guard=e=>{if(!fromGame(e))throw new Error('odmowa: nieznane źródło');};
const readJson=f=>{try{const t=fs.readFileSync(f,'utf8');if(!SEC.saveDataOk(t))return null;JSON.parse(t);return t;}catch(e){return null;}};
// uszkodzony plik (np. po zaniku prądu) jest odkładany na bok, a gra dostaje kopię sprzed ostatniego zapisu
ipcMain.handle('vm-save-read',(e,n)=>{guard(e);const f=saveFile(n);if(!fs.existsSync(f))return null;const t=readJson(f);if(t!=null)return t;
  const k=readJson(f.replace(/\.json$/,'.bak'));try{fs.renameSync(f,f.replace(/\.json$/,'.uszkodzony'));}catch(err){}return k;});
ipcMain.handle('vm-save-backup',(e,n)=>{guard(e);return readJson(saveFile(n).replace(/\.json$/,'.bak'));});
ipcMain.handle('vm-save-write',(e,n,data)=>{guard(e);if(!SEC.saveDataOk(data))throw new Error('zły zapis');const f=saveFile(n);
  if(!fs.existsSync(f)&&fs.readdirSync(savesDir()).filter(x=>x.endsWith('.json')).length>=MAX_FILES)throw new Error('za dużo plików zapisu');
  const tmp=f+'.tmp';const fd=fs.openSync(tmp,'w');try{fs.writeFileSync(fd,data,'utf8');fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  try{if(fs.existsSync(f))fs.copyFileSync(f,f.replace(/\.json$/,'.bak'));}catch(err){}fs.renameSync(tmp,f);return true;});
ipcMain.handle('vm-save-delete',(e,n)=>{guard(e);try{fs.unlinkSync(saveFile(n));}catch(err){}return true;});
ipcMain.handle('vm-steam-ach',(e,api)=>{if(!fromGame(e)||!STEAM||typeof api!=='string'||!/^[A-Z0-9_]{1,64}$/.test(api))return false;try{return STEAM.c.achievement.activate(api);}catch(err){return false;}});
// ---- zgłoszenia błędów: Dokumenty/Golden Set/Zgłoszenia — plik tekstowy i (na życzenie) kopia zapisu gry do odtworzenia błędu ----
function reportsDir(){return path.join(app.getPath('documents'),'Golden Set','Zgłoszenia');}
ipcMain.handle('vm-report-write',(e,name,text,saveData)=>{guard(e);if(!SEC.repNameOk(name)||typeof text!=='string'||text.length>300000)throw new Error('złe zgłoszenie');
  const d=reportsDir();fs.mkdirSync(d,{recursive:true});if(fs.readdirSync(d).length>=200)throw new Error('w folderze Zgłoszenia jest już 200 plików — usuń stare');const f=path.join(d,name+'.txt');fs.writeFileSync(f,'\ufeff'+text.replace(/\r?\n/g,'\r\n'),'utf8');
  let sv=null;if(SEC.saveDataOk(saveData)){sv=path.join(d,name+'-zapis.json');fs.writeFileSync(sv,saveData,'utf8');}
  return {dir:d,file:f,save:sv};});
ipcMain.handle('vm-report-show',(e,name)=>{guard(e);const d=reportsDir();const f=SEC.repNameOk(name)?path.join(d,name+'.txt'):null;
  if(f&&fs.existsSync(f))shell.showItemInFolder(f);else{fs.mkdirSync(d,{recursive:true});shell.openPath(d);}return true;});
ipcMain.handle('vm-steam-info',e=>fromGame(e)?({on:!!STEAM,id:STEAM?STEAM.id:0,name:STEAM?STEAM.name:''}):{on:false});
// folder ze zdjęciami twarzy zawodników: Dokumenty/Golden Set/Twarze
// zdjęcia w głównym folderze = dla wszystkich; podfoldery o nazwie kodu kraju (PL, BR, FR…) = dla zawodników z tego kraju
const IMG=/\.(png|jpe?g|webp)$/i;const MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'};
const faceOk=(d,n)=>IMG.test(n)&&n.length<200&&SEC.inDir(d,n)!=null&&(()=>{try{const s=fs.statSync(path.join(d,n));return s.isFile()&&s.size<12*1024*1024;}catch(e){return false;}})();
function facesDir(){return path.join(app.getPath('documents'),'Golden Set','Twarze');}
function facesIndex(){const dir=facesDir();const out={dir,root:[],nat:{}};
  try{fs.mkdirSync(dir,{recursive:true});const rd=path.join(dir,'CZYTAJ.txt');if(!fs.existsSync(rd))fs.writeFileSync(rd,'Wrzuć tutaj zdjęcia twarzy (png, jpg, webp) — najlepiej kwadratowe portrety.\r\nZdjęcia w tym folderze trafią do zawodników losowo, ale każdy zawodnik zawsze dostaje to samo zdjęcie.\r\nPodfoldery nazwane kodem kraju (np. PL, BR, FR, US, IT, DE) — zdjęcia tylko dla zawodników z tego kraju.\r\nPo zmianie zdjęć uruchom grę ponownie.\r\nUżywaj tylko zdjęć, do których masz prawo.\r\n');
    for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.isFile()&&faceOk(dir,e.name)){if(out.root.length<5000)out.root.push(e.name);}else if(e.isDirectory()&&/^[A-Za-z]{2,3}$/.test(e.name)){const L=fs.readdirSync(path.join(dir,e.name)).filter(f=>faceOk(path.join(dir,e.name),f)).slice(0,5000);if(L.length)out.nat[e.name.toUpperCase()]=L.map(f=>e.name+'/'+f);}}}catch(e){}
  out.root.sort();for(const k in out.nat)out.nat[k].sort();return out;}
const stFile=()=>path.join(app.getPath('userData'),'okno.json');
function loadState(){let o=null;try{o=JSON.parse(fs.readFileSync(stFile(),'utf8'));}catch(e){}let A=[];try{A=screen.getAllDisplays().map(d=>d.workArea);}catch(e){}return SEC.winState(o,A);}
// tylko jedno okno gry naraz (dwa okna mogłyby nadpisywać sobie zapis)
if(!app.requestSingleInstanceLock()){app.quit();}
let win=null;
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
app.whenReady().then(()=>{
  const no=(c)=>new Response('',{status:c});
  // plik z dysku → odpowiedź; przeglądarka nie zgaduje typu pliku
  const send=async(f,mime)=>{const r=await net.fetch(pathToFileURL(f).toString());const h=new Headers(r.headers);h.set('x-content-type-options','nosniff');if(mime){h.set('content-type',mime);h.set('content-security-policy',"default-src 'none'; sandbox");}return new Response(r.body,{status:r.status,headers:h});};
  protocol.handle('app',async req=>{if(!SEC.gameUrl(req.url)||req.method!=='GET')return no(404);const p=SEC.urlPath(req.url);if(!p)return no(400);
    try{if(p==='/twarze/index.json')return new Response(JSON.stringify(facesIndex()),{headers:{'content-type':'application/json'}});
      if(p.startsWith('/twarze/')){const D=facesDir();const m=IMG.exec(p);const f=m&&SEC.inDir(D,p.slice(8));return f?await send(f,MIME[m[1].toLowerCase()]):no(403);}
      const f=SEC.inDir(ROOT,p);return f?await send(f):no(403);}catch(e){return no(404);}});
  // strona gry nie ma dostępu do internetu: każde połączenie spoza jej własnych plików jest odrzucane (sprawdzenie nowej wersji robi sama aplikacja)
  session.defaultSession.webRequest.onBeforeRequest((d,cb)=>{const own=/^(?:app|data|blob|devtools):/.test(d.url);const main=d.webContentsId==null&&(d.url.startsWith('file:')||d.url===UPD);cb({cancel:!(own||main)});});
  session.defaultSession.on('will-download',e=>e.preventDefault());
  session.defaultSession.setDevicePermissionHandler(()=>false);
  // gra nie potrzebuje kamery, mikrofonu, lokalizacji, powiadomień itd. — wszystko poza schowkiem i pełnym ekranem jest odrzucane
  const PERM_OK=new Set(['clipboard-sanitized-write','fullscreen']);
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(PERM_OK.has(perm)));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>PERM_OK.has(perm));
  Menu.setApplicationMenu(null);
  const s=loadState();
  win=new BrowserWindow({width:s.width||1440,height:s.height||900,x:s.x,y:s.y,minWidth:960,minHeight:620,backgroundColor:'#0b1220',title:'Golden Set',
    icon:path.join(ROOT,'icon-512.png'),autoHideMenuBar:true,show:false,webPreferences:{preload:path.join(__dirname,'preload.js'),additionalArguments:DEMO?['--vm-demo']:[],contextIsolation:true,sandbox:true,nodeIntegration:false,webSecurity:true,webviewTag:false,navigateOnDragDrop:false,spellcheck:false,devTools:!app.isPackaged}});
  win.webContents.setWebRTCIPHandlingPolicy('disable_non_proxied_udp');
  // gra zawsze startuje w trybie pełnoekranowym (F11 przełącza na okno i z powrotem)
  win.maximize();win.setFullScreen(true);
  win.once('ready-to-show',()=>{win.show();if(!STEAM&&!DEMO)setTimeout(checkUpdate,4000);});// na Steamie aktualizacje robi Steam
  win.setTitle('Golden Set '+(DEMO?'Demo ':'')+app.getVersion());win.on('page-title-updated',e=>e.preventDefault());
  win.loadURL('app://gra/index.html');
  // przy zamykaniu: najpierw gra dopisuje zapis do pliku (najwyżej 5 s), potem okno się zamyka
  let flushed=false;
  win.on('close',e=>{try{fs.writeFileSync(stFile(),JSON.stringify(Object.assign(win.getNormalBounds(),{max:win.isMaximized(),full:win.isFullScreen()})));}catch(err){}
    if(flushed)return;e.preventDefault();const done=()=>{if(flushed)return;flushed=true;win.close();};setTimeout(done,5000);
    win.webContents.executeJavaScript('window.vmFlush?window.vmFlush():true').then(done,done);});
  win.webContents.on('before-input-event',(e,i)=>{if(i.type!=='keyDown')return;
    if(i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault();}
    else if((i.control||i.meta)&&(i.key==='='||i.key==='+')){win.webContents.setZoomLevel(win.webContents.getZoomLevel()+0.5);e.preventDefault();}
    else if((i.control||i.meta)&&i.key==='-'){win.webContents.setZoomLevel(win.webContents.getZoomLevel()-0.5);e.preventDefault();}
    else if((i.control||i.meta)&&i.key==='0'){win.webContents.setZoomLevel(0);e.preventDefault();}});
  // linki zewnętrzne otwierają się w zwykłej przeglądarce
  win.webContents.setWindowOpenHandler(({url})=>{if(SEC.extOk(url))shell.openExternal(url);return {action:'deny'};});
  const page=u=>SEC.gameUrl(u)&&['/','/index.html'].includes(new URL(u).pathname);
  win.webContents.on('will-navigate',(e,url)=>{if(!page(url)){e.preventDefault();if(SEC.extOk(url))shell.openExternal(url);}});
  win.webContents.on('will-frame-navigate',e=>{if(!e.isMainFrame)e.preventDefault();});
  win.webContents.on('will-redirect',(e,url)=>{if(!page(url))e.preventDefault();});
});
app.on('window-all-closed',()=>app.quit());
// żadnych dodatkowych okien ani osadzonych stron (webview)
app.on('web-contents-created',(e,wc)=>{wc.on('will-attach-webview',ev=>ev.preventDefault());if(win&&wc!==win.webContents)wc.setWindowOpenHandler(()=>({action:'deny'}));});
// sprawdzenie nowej wersji na GitHubie (Releases → windows-latest)
const UPD='https://api.github.com/repos/matrixi96/volley-manager/releases/tags/windows-latest';
async function checkUpdate(){try{const r=await net.fetch(UPD,{headers:{'User-Agent':'VolleyManager'}});if(!r.ok)return;const j=await r.json();
  const m=/wersja\s+([\d.]+)/.exec(j.name||'');if(!m)return;const nv=m[1].split('.').map(Number),cv=app.getVersion().split('.').map(Number);let newer=false;for(let i=0;i<3;i++){if((nv[i]||0)>(cv[i]||0)){newer=true;break;}if((nv[i]||0)<(cv[i]||0))break;}
  if(!newer||!win)return;const a=await dialog.showMessageBox(win,{type:'info',title:'Nowa wersja gry',message:`Jest nowa wersja gry Golden Set: ${m[1]} (masz ${app.getVersion()}).`,detail:'Pobierz instalator i zainstaluj go na obecną wersję — zapis gry zostanie.',buttons:['Pobierz','Później'],defaultId:0,cancelId:1});
  if(a.response===0)shell.openExternal('https://github.com/matrixi96/volley-manager/releases/tag/windows-latest');}catch(e){}}
