// Zdjęcia twarzy z folderu na komputerze (tylko wersja PC): Dokumenty/Golden Set/Twarze. Bez zdjęć — rysowane twarze.
const FP={ok:false,root:[],nat:{},dir:''};
(function(){try{if(typeof location==='undefined'||location.protocol!=='app:'&&!window.FP_TEST)return;
  fetch('twarze/index.json').then(r=>r.ok?r.json():null).then(j=>{if(!j)return;FP.dir=j.dir||'';FP.root=j.root||[];FP.nat=j.nat||{};FP.ok=FP.root.length+Object.values(FP.nat).reduce((a,x)=>a+x.length,0)>0;
    if(FP.ok&&typeof render==='function'&&SAVE&&SAVE.team!=null)try{render();}catch(e){}}).catch(()=>{});}catch(e){}})();
function fpCount(){return FP.root.length+Object.values(FP.nat).reduce((a,x)=>a+x.length,0);}
function fpPick(p){const L=(p.nat&&FP.nat[p.nat]&&FP.nat[p.nat].length?FP.nat[p.nat]:FP.root.length?FP.root:Object.values(FP.nat).flat());if(!L.length)return null;return L[strSeed('fp'+p.id)%L.length];}
{const _pf=pFace;pFace=function(p,size){if(FP.ok&&p&&!p.jr){const f=fpPick(p);if(f){const z=size||36;return `<img class="face fphoto" src="twarze/${f.split('/').map(encodeURIComponent).join('/')}" width="${z}" height="${z}" alt="" loading="lazy" onerror="this.outerHTML=''">`;}}return _pf.apply(this,arguments);};}
// informacja w „Ustawienia i zapis gry” (tylko wersja PC)
function fpCard(){if(typeof location==='undefined'||location.protocol!=='app:')return '';const n=fpCount();
  return `<div class="card"><h2>Zdjęcia twarzy</h2><p class="small">${n?`Znaleziono <b>${n}</b> ${n===1?'zdjęcie':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'zdjęcia':'zdjęć'} — zawodnicy mają zdjęcia zamiast rysunków.`:'Brak zdjęć — zawodnicy mają rysowane twarze.'}</p>
   <p class="small mut">Folder: <b>${esc(FP.dir||'Dokumenty/Golden Set/Twarze')}</b>. Zdjęcia w folderze trafiają do wszystkich zawodników, a w podfolderach z kodem kraju (np. PL, BR, FR) — tylko do zawodników z tego kraju. Każdy zawodnik zawsze dostaje to samo zdjęcie. Po zmianie zdjęć uruchom grę ponownie. Używaj tylko zdjęć, do których masz prawo.</p></div>`;}
{const _sv=saveView;saveView=function(){return _sv.apply(this,arguments)+fpCard();};}
