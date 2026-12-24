// Straż przycisków (src/straz.js) nie może blokować prawdziwych przycisków gry: test otwiera zakładki, podzakładki i okna (ok. 260 widoków)
// i sprawdza, czy każde polecenie z ekranu jest dozwolone. Uruchom: xvfb-run -a node tests/przyciski.js [plik zapisu .json]
const G0=require('./pcpage');const fs=require('fs');
const TYP='s';const ZAPIS=process.argv[2];
(async()=>{const G=await G0.open({});const pg=G.pg;pg.on('console',m=>{if(m.type()==='error'&&!/WebGL/.test(m.text()))console.log('K',m.text().slice(0,300));});pg.on('pageerror',e=>console.log('PE',e.message));await pg.setViewportSize({width:1500,height:900});const T0=Date.now();
 if(ZAPIS)await pg.evaluate(txt=>{window.__txt=txt;},fs.readFileSync(ZAPIS,'utf8'));
 else await pg.evaluate(()=>{window.BLK_OFF=true;localStorage.setItem('vm_dp','off');ui.start=false;SAVE={};pickTeam(lgIds(0)[3]);SAVE.coach={first:'Adam',last:'Nowy',exp:'zaw',rep:80,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:1,dob:'1985-03-03',joined:today()};SAVE.tips='off';let g=0;while(!(S().phase==='liga'&&S().round>2)&&g++<400){const e=nextEvent();if(e&&e.d<=today()&&myNext()){simNext();ui.match=null;ui.view=null;ui.pm=null;}else{const d0=today();if(S().phase==='off')ui.confirm='start';nextDay();if(today()===d0)advanceTo(addDays(d0,1));}}window.__txt=JSON.stringify(SAVE);});
 const n=await pg.evaluate(({TYP})=>{window.BLK_OFF=true;localStorage.setItem('vm_dp','off');stSet=function(){return true;};window.__hits=[];window.Zz9=i=>{__hits.push(i);};
  window.__load=()=>{const c=console.error;loadObj(JSON.parse(__txt));ui.start=false;ui.sm=null;};__load();
  // widoki: zakładki, podzakładki, okna
  const V=[];const seen=new Set();const add=(k,f)=>{if(!seen.has(k)){seen.add(k);V.push([k,f]);}};
  const RST=()=>{for(const k of Object.keys(ui))if(!__ui0.includes(k))delete ui[k];ui.pop=null;ui.card=null;ui.teamPop=null;ui.start=false;ui.sm=null;ui.talk=null;ui.bug=null;ui.cmp=null;ui.art=null;ui.socX=null;ui.sim=null;ui.confirm=null;ui.msg=null;};
  window.__ui0=Object.keys(ui);window.__RST=RST;
  const at=e=>{const o=[];for(const a of e.attributes)if(/^(data-)?on[a-z]+$/.test(a.name))o.push(a.value);return o;};
  const tabs=[...new Set(NAV.map(x=>x[0]).concat(Object.keys(NAV_L||{})))];
  for(const t of tabs)add('tab:'+t,()=>{RST();ui.tab=t;});
  const crawl=(k0,f0)=>{try{f0();render();}catch(e){return;}const shapes={};
    for(const e of document.querySelectorAll('#app *,body>div *'))for(const h of at(e)){const sh=h.replace(/'[^']*'/g,'§').replace(/-?\d+/g,'#');const isTab=/^(ui\.\w+=('[^']*'|\d+|null|true);)+render\(\)$/.test(h);const isOpen=/^(event\.stopPropagation\(\);)?(openCard|openPop|openTeam|teamPop|talkOpen|mailOpen|negOpen|cmpOpen|aOpen|socOpen|trnOpen|ntOpen|smShow|bugOpen|infoOpen|jrOpen|spOpen|roleOpen|histOpen|openClub|clubOpen|scOpen|tacOpen)\(/.test(h);
      if(!isTab&&!isOpen)continue;const key=isTab?h:sh;shapes[key]=shapes[key]||0;if(shapes[key]>=(isTab?1:2))continue;shapes[key]++;if(V.length<260)add(k0+' > '+(isTab?h:sh+shapes[key]),()=>{f0();render();const x=[...document.querySelectorAll('#app *,body>div *')].find(e=>at(e).includes(h));__run(h);});}};
  window.__run=h=>{const m=/(\w+)\((.*)\)$/.exec(h.replace(/^event\.stopPropagation\(\);/,''));if(/^ui\./.test(h)){for(const a of h.split(';')){const q=/^ui\.(\w+)=(.*)$/.exec(a);if(q)ui[q[1]]=q[2]==='null'?null:q[2]==='true'?true:/^'/.test(q[2])?q[2].slice(1,-1):+q[2];}}else if(m){const args=m[2].split(',').filter(x=>x!=='').map(x=>/^'/.test(x)?x.slice(1,-1):+x);window[m[1]].apply(null,args);}};
  const n0=V.length;for(let i=0;i<n0;i++)crawl(V[i][0],V[i][1]);
  for(const s of ['load','set','help'])add('menu:'+s,()=>{RST();ui.start=true;ui.sm=s;});
  window.__V=V;window.__SEL=['click','change','input','focus','error','load','dragstart','dragover','drop','mouseover'].flatMap(x=>['[on'+x+']','[data-on'+x+']']).join(',');return V.length;},{TYP});
 console.log('widoków',n,Math.round((Date.now()-T0)/1000)+'s');
 const r=await pg.evaluate(async()=>{const bad={},all=new Set();let er=[];let q=0;for(const v of __V){if(++q%8===0)await new Promise(r=>setTimeout(r,0));try{v[1]();render();}catch(e){er.push(v[0]+' '+e.message);}
   for(const e of document.querySelectorAll('*'))for(const a of e.attributes)if(/^(data-)?on[a-z]+$/.test(a.name)){all.add(a.value);if(/^on/.test(a.name)||!hGet(a.value))bad[a.name+' '+a.value.slice(0,200)]=v[0];}}return {n:all.size,bad,er:er.slice(0,5),blk:HX.blocked};});
 const zle=Object.keys(r.bad);console.log(zle.length?'✗ zablokowane prawdziwe polecenia: '+JSON.stringify(r.bad,null,1):`✓ ${r.n} poleceń z ekranu — wszystkie dozwolone`);if(r.er.length)console.log('widoki z błędem:',r.er);
 console.log(zle.length?'SĄ BŁĘDY':'Przyciski OK');await G.close();process.exit(zle.length?1:0);})().catch(e=>{console.log('ERR',e.message);process.exit(1);});
