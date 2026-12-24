// Testy uruchamiają grę w aplikacji na komputer (Electron, ten sam main.js i preload.js co w pliku .exe, protokół app://).
// Uruchom pod wirtualnym ekranem: xvfb-run -a node tests/run.js
const path=require('path'),fs=require('fs'),os=require('os');
let PW;try{PW=require('playwright');}catch(e){PW=require('/opt/npm-tools/node_modules/playwright');}
function electronBin(){if(process.env.ELECTRON)return process.env.ELECTRON;for(const p of ['/tmp/el/node_modules/electron',path.join(__dirname,'..','desktop','node_modules','electron')]){try{const f=path.join(p,'path.txt');if(fs.existsSync(f))return path.join(p,'dist',fs.readFileSync(f,'utf8').trim());}catch(e){}}throw new Error('Brak Electrona: npm i electron@45 w /tmp/el albo ustaw ELECTRON');}
function cp(a,b){fs.cpSync(a,b,{recursive:true});}
async function open(opts){opts=opts||{};const root=opts.root||path.resolve(__dirname,'..');const app=fs.mkdtempSync(path.join(os.tmpdir(),'gs-pc-'));const www=path.join(app,'www');fs.mkdirSync(www);
  for(const f of ['main.js','preload.js','bezp.js'])if(fs.existsSync(path.join(root,'desktop',f)))fs.copyFileSync(path.join(root,'desktop',f),path.join(app,f));
  fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({name:'golden-set-test',productName:'Golden Set Test',version:'1.0.0',main:'main.js'}));
  for(const f of fs.readdirSync(root))if(f==='index.html'||f==='manifest.webmanifest'||f.endsWith('.png'))fs.copyFileSync(path.join(root,f),path.join(www,f));
  for(const d of ['3d','obiekty'])if(fs.existsSync(path.join(root,d)))cp(path.join(root,d),path.join(www,d));
  const ud=path.join(app,'dane');const home=path.join(app,'dom');if(opts.przed){fs.mkdirSync(path.join(ud,'saves'),{recursive:true});fs.mkdirSync(path.join(home,'Documents'),{recursive:true});opts.przed({ud,home,saves:path.join(ud,'saves')});}
  const E=await PW._electron.launch({executablePath:electronBin(),args:[app,'--no-sandbox','--user-data-dir='+ud].concat(opts.gl?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']:[]),env:Object.assign({},process.env,{ELECTRON_DISABLE_SECURITY_WARNINGS:'1'},opts.przed?{HOME:home,XDG_CONFIG_HOME:path.join(home,'.config')}:{})});
  const pg=await E.firstWindow();if(!opts.bezCzekania)await pg.waitForFunction(()=>window.vmReady,null,{timeout:60000});
  return {pg,E,app,ud,home,close:async()=>{try{await E.close();}catch(e){}try{fs.rmSync(app,{recursive:true,force:true});}catch(e){}}};}
module.exports={open};
