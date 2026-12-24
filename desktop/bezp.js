// Zasady bezpieczeństwa aplikacji na komputer — same sprawdzenia, bez Electrona (testy: tests/ataki.js, tests/bezp.js).
const nodePath=require('path');
// linki, które gra może otworzyć w przeglądarce: tylko własne strony (cudze repozytorium na GitHubie też jest obce)
const EXT=[['github.com',/^\/matrixi96\/[\w.-]+(?:\/|$)/i],['matrixi96.github.io',/^\//],['store.steampowered.com',/^\/app\/\d+(?:\/|$)/]];
function extOk(u){try{const x=new URL(String(u));return x.protocol==='https:'&&!x.username&&!x.password&&!x.port&&String(u).length<9000&&EXT.some(([h,p])=>x.hostname===h&&p.test(x.pathname));}catch(e){return false;}}
// strona gry: tylko app://gra/
function gameUrl(u){try{const x=new URL(u);return x.protocol==='app:'&&x.host==='gra';}catch(e){return false;}}
// nazwy zastrzeżone w Windows (CON, NUL, COM1…) to urządzenia, nie pliki
const DEV=/^(?:con|prn|aux|nul|com\d|lpt\d|conin\$|conout\$)$/i;
function saveNameOk(n){return typeof n==='string'&&/^[A-Za-z0-9_-]{1,60}\.json$/.test(n)&&!DEV.test(n.slice(0,-5));}
function repNameOk(n){return typeof n==='string'&&/^[A-Za-z0-9_-]{1,70}$/.test(n)&&!DEV.test(n);}
const MAX_SAVE=128*1024*1024;
// treść zapisu: tylko obiekt JSON ("{}" albo pełny zapis) — nigdy program ani inny plik
function saveDataOk(d){return typeof d==='string'&&d.length>=2&&d.length<=MAX_SAVE&&d[0]==='{'&&d[d.length-1]==='}';}
// ścieżka pliku w folderze albo null, gdy prośba wychodzi poza folder. P: moduł path (testy podają też wersję dla Windows)
function inDir(dir,rel,P){P=P||nodePath;rel=String(rel);if(/[\0-\x1f:*?"<>|]/.test(rel))return null;const f=P.normalize(P.join(dir,rel));if(!f.startsWith(P.normalize(dir)+P.sep))return null;
  if(f.split(/[\\/]/).some(s=>/[. ]$/.test(s)&&s!=='.'||DEV.test(s.split('.')[0])))return null;return f;}
// adres app://… → ścieżka względna albo null (zły zapis procentowy, bajt zerowy)
function urlPath(u){try{const p=decodeURIComponent(new URL(u).pathname);return /\0/.test(p)?null:(!p||p==='/'?'/index.html':p);}catch(e){return null;}}
// okno.json: rozmiar i położenie okna — plik może być uszkodzony, a okno mogło zostać na odłączonym monitorze
function winState(o,areas){const d={width:1440,height:900};if(!o||typeof o!=='object')return d;const n=v=>typeof v==='number'&&Number.isFinite(v)?Math.round(v):null;const w=n(o.width),h=n(o.height),x=n(o.x),y=n(o.y);
  if(w>=640&&w<=16000)d.width=w;if(h>=400&&h<=16000)d.height=h;
  if(x!=null&&y!=null&&(areas||[]).some(a=>x+d.width>a.x+80&&x<a.x+a.width-80&&y>=a.y-20&&y<a.y+a.height-60)){d.x=x;d.y=y;}return d;}
module.exports={extOk,gameUrl,saveNameOk,repNameOk,saveDataOk,inDir,urlPath,winState,MAX_SAVE};
