// Golden Set — wersja na komputer (Electron). Gra ładuje się z protokołu app:// (moduły 3D i modele działają tak jak na stronie).
const {app,BrowserWindow,protocol,net,Menu,shell,dialog,session,ipcMain}=require('electron');
// linki zewnętrzne tylko do zaufanych adresów (zgłoszenia błędów i strona gry na GitHubie)
const EXT_OK=u=>{try{const x=new URL(u);return x.protocol==='https:'&&['github.com','matrixi96.github.io','store.steampowered.com'].includes(x.hostname);}catch(e){return false;}};
const path=require('path');const fs=require('fs');const {pathToFileURL}=require('url');
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
const ROOT=path.join(__dirname,'www');
// wersja demo: ta sama aplikacja z plikiem www/demo.flag (osobna paczka pod Steam)
const DEMO=fs.existsSync(path.join(ROOT,'demo.flag'));
// ---- Steam (opcjonalnie): działa tylko, gdy gra jest uruchomiona ze Steama (zmienna SteamAppId) albo obok pliku gry leży steam_appid.txt ----
let STEAM=null;
function steamAppId(){const e=+process.env.SteamAppId;if(e>0)return e;try{const t=fs.readFileSync(path.join(path.dirname(process.execPath),'steam_appid.txt'),'utf8').trim();if(+t>0)return +t;}catch(e){}return 0;}
try{const id=steamAppId();if(id){const sw=require('steamworks.js');const c=sw.init(id);STEAM={id,c,name:(()=>{try{return c.localplayer.getName();}catch(e){return '';}})()};sw.electronEnableSteamOverlay();}}catch(e){STEAM=null;console.error('Steam niedostępny:',e&&e.message);}
// ---- zapisy w plikach: %APPDATA%/Golden Set/saves (ten folder synchronizuje Steam Cloud) ----
const SAVE_NAME=/^[A-Za-z0-9_-]{1,60}\.json$/;
function savesDir(){const d=path.join(app.getPath('userData'),'saves');fs.mkdirSync(d,{recursive:true});return d;}
function saveFile(n){if(!SAVE_NAME.test(n))throw new Error('zła nazwa pliku zapisu');return path.join(savesDir(),n);}
// most działa tylko dla strony gry (app://gra/), nigdy dla innej treści
const fromGame=e=>{try{const u=new URL(e.senderFrame.url);return u.protocol==='app:'&&u.host==='gra';}catch(err){return false;}};
const guard=e=>{if(!fromGame(e))throw new Error('odmowa: nieznane źródło');};
ipcMain.handle('vm-save-read',(e,n)=>{guard(e);try{return fs.readFileSync(saveFile(n),'utf8');}catch(err){if(err.code==='ENOENT')return null;throw err;}});
ipcMain.handle('vm-save-write',(e,n,data)=>{guard(e);if(typeof data!=='string'||data.length>128*1024*1024)throw new Error('zły zapis');const f=saveFile(n);const tmp=f+'.tmp';
  fs.writeFileSync(tmp,data,'utf8');try{if(fs.existsSync(f))fs.copyFileSync(f,f.replace(/\.json$/,'.bak'));}catch(err){}fs.renameSync(tmp,f);return true;});
ipcMain.handle('vm-save-delete',(e,n)=>{guard(e);try{fs.unlinkSync(saveFile(n));}catch(err){}return true;});
ipcMain.handle('vm-steam-ach',(e,api)=>{if(!fromGame(e)||!STEAM||!/^[A-Z0-9_]{1,64}$/.test(api))return false;try{return STEAM.c.achievement.activate(api);}catch(err){return false;}});
// ---- zgłoszenia błędów: Dokumenty/Golden Set/Zgłoszenia — plik tekstowy i (na życzenie) kopia zapisu gry do odtworzenia błędu ----
function reportsDir(){return path.join(app.getPath('documents'),'Golden Set','Zgłoszenia');}
const REP_NAME=/^[A-Za-z0-9_-]{1,70}$/;
ipcMain.handle('vm-report-write',(e,name,text,saveData)=>{guard(e);if(!REP_NAME.test(name)||typeof text!=='string'||text.length>300000)throw new Error('złe zgłoszenie');
  const d=reportsDir();fs.mkdirSync(d,{recursive:true});const f=path.join(d,name+'.txt');fs.writeFileSync(f,'\ufeff'+text.replace(/\r?\n/g,'\r\n'),'utf8');
  let sv=null;if(typeof saveData==='string'&&saveData.length>2&&saveData.length<128*1024*1024){sv=path.join(d,name+'-zapis.json');fs.writeFileSync(sv,saveData,'utf8');}
  return {dir:d,file:f,save:sv};});
ipcMain.handle('vm-report-show',(e,name)=>{guard(e);const d=reportsDir();const f=path.join(d,String(name)+'.txt');
  if(REP_NAME.test(String(name))&&fs.existsSync(f))shell.showItemInFolder(f);else{fs.mkdirSync(d,{recursive:true});shell.openPath(d);}return true;});
ipcMain.handle('vm-steam-info',e=>fromGame(e)?({on:!!STEAM,id:STEAM?STEAM.id:0,name:STEAM?STEAM.name:''}):{on:false});
// folder ze zdjęciami twarzy zawodników: Dokumenty/Golden Set/Twarze
// zdjęcia w głównym folderze = dla wszystkich; podfoldery o nazwie kodu kraju (PL, BR, FR…) = dla zawodników z tego kraju
const IMG=/\.(png|jpe?g|webp)$/i;
function facesDir(){return path.join(app.getPath('documents'),'Golden Set','Twarze');}
function facesIndex(){const dir=facesDir();const out={dir,root:[],nat:{}};
  try{fs.mkdirSync(dir,{recursive:true});const rd=path.join(dir,'CZYTAJ.txt');if(!fs.existsSync(rd))fs.writeFileSync(rd,'Wrzuć tutaj zdjęcia twarzy (png, jpg, webp) — najlepiej kwadratowe portrety.\r\nZdjęcia w tym folderze trafią do zawodników losowo, ale każdy zawodnik zawsze dostaje to samo zdjęcie.\r\nPodfoldery nazwane kodem kraju (np. PL, BR, FR, US, IT, DE) — zdjęcia tylko dla zawodników z tego kraju.\r\nPo zmianie zdjęć uruchom grę ponownie.\r\nUżywaj tylko zdjęć, do których masz prawo.\r\n');
    for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.isFile()&&IMG.test(e.name))out.root.push(e.name);else if(e.isDirectory()&&/^[A-Za-z]{2,3}$/.test(e.name)){const L=fs.readdirSync(path.join(dir,e.name)).filter(f=>IMG.test(f));if(L.length)out.nat[e.name.toUpperCase()]=L.map(f=>e.name+'/'+f);}}}catch(e){}
  out.root.sort();for(const k in out.nat)out.nat[k].sort();return out;}
const stFile=()=>path.join(app.getPath('userData'),'okno.json');
function loadState(){try{return JSON.parse(fs.readFileSync(stFile(),'utf8'));}catch(e){return {width:1440,height:900};}}
// tylko jedno okno gry naraz (dwa okna mogłyby nadpisywać sobie zapis)
if(!app.requestSingleInstanceLock()){app.quit();}
let win=null;
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
app.whenReady().then(()=>{
  protocol.handle('app',req=>{let p=decodeURIComponent(new URL(req.url).pathname);if(!p||p==='/')p='/index.html';
    if(p==='/twarze/index.json')return new Response(JSON.stringify(facesIndex()),{headers:{'content-type':'application/json'}});
    if(p.startsWith('/twarze/')){const D=facesDir();const f=path.normalize(path.join(D,p.slice(8)));if(!f.startsWith(D+path.sep)||!IMG.test(f))return new Response('',{status:403});return net.fetch(pathToFileURL(f).toString());}
    const f=path.normalize(path.join(ROOT,p));if(f!==ROOT&&!f.startsWith(ROOT+path.sep))return new Response('',{status:403});return net.fetch(pathToFileURL(f).toString());});
  // gra nie potrzebuje kamery, mikrofonu, lokalizacji, powiadomień itd. — wszystko poza schowkiem i pełnym ekranem jest odrzucane
  const PERM_OK=new Set(['clipboard-sanitized-write','fullscreen']);
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(PERM_OK.has(perm)));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>PERM_OK.has(perm));
  Menu.setApplicationMenu(null);
  const s=loadState();
  win=new BrowserWindow({width:s.width||1440,height:s.height||900,x:s.x,y:s.y,minWidth:960,minHeight:620,backgroundColor:'#0b1220',title:'Golden Set',
    icon:path.join(ROOT,'icon-512.png'),autoHideMenuBar:true,show:false,webPreferences:{preload:path.join(__dirname,'preload.js'),additionalArguments:DEMO?['--vm-demo']:[],contextIsolation:true,sandbox:true,nodeIntegration:false,webSecurity:true,webviewTag:false,navigateOnDragDrop:false,spellcheck:false}});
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
  win.webContents.setWindowOpenHandler(({url})=>{if(EXT_OK(url))shell.openExternal(url);return {action:'deny'};});
  win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('app://gra/')){e.preventDefault();if(EXT_OK(url))shell.openExternal(url);}});
  win.webContents.on('will-redirect',(e,url)=>{if(!url.startsWith('app://gra/'))e.preventDefault();});
});
app.on('window-all-closed',()=>app.quit());
// żadnych dodatkowych okien ani osadzonych stron (webview)
app.on('web-contents-created',(e,wc)=>{wc.on('will-attach-webview',ev=>ev.preventDefault());});
// sprawdzenie nowej wersji na GitHubie (Releases → windows-latest)
async function checkUpdate(){try{const r=await net.fetch('https://api.github.com/repos/matrixi96/volley-manager/releases/tags/windows-latest',{headers:{'User-Agent':'VolleyManager'}});if(!r.ok)return;const j=await r.json();
  const m=/wersja\s+([\d.]+)/.exec(j.name||'');if(!m)return;const nv=m[1].split('.').map(Number),cv=app.getVersion().split('.').map(Number);let newer=false;for(let i=0;i<3;i++){if((nv[i]||0)>(cv[i]||0)){newer=true;break;}if((nv[i]||0)<(cv[i]||0))break;}
  if(!newer||!win)return;const a=await dialog.showMessageBox(win,{type:'info',title:'Nowa wersja gry',message:`Jest nowa wersja gry Golden Set: ${m[1]} (masz ${app.getVersion()}).`,detail:'Pobierz instalator i zainstaluj go na obecną wersję — zapis gry zostanie.',buttons:['Pobierz','Później'],defaultId:0,cancelId:1});
  if(a.response===0)shell.openExternal('https://github.com/matrixi96/volley-manager/releases/tag/windows-latest');}catch(e){}}
