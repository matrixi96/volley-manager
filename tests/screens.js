// Przegląd ekranów: zrzut każdej zakładki i jej podzakładek w trzech momentach sezonu (przygotowania, liga, play-off),
// po polsku i angielsku, plus automatyczne kontrole: „undefined”/NaN, poziome rozjechanie kart, polskie słowa w wersji EN, błędy JS.
// Uruchom: node tests/screens.js [ziarno]   → tests/out/screens/*.jpg + tests/out/screens/raport.json
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/npm-tools/node_modules/playwright'));}
const SEED=+process.argv[2]||5;const FILE='file://'+path.resolve(__dirname,'..','index.html');
const OUT=path.join(__dirname,'out','screens'+(process.env.VW?'_'+process.env.VW+'x'+process.env.VH:''));fs.mkdirSync(OUT,{recursive:true});
const MOMENTS=[['prep','2026-08-12'],['liga','2026-12-10'],['po','2027-04-02']];
const PL_WORDS=['oraz','jest','nie','dla','lub','przez','tylko','zawodnik','zawodnicy','mecz','meczu','sezon','sezonu','drużyna','drużyny','klub','klubu','kadra','trener','trenera','liga','ligi','wynik','zmiana','brak','dni','tys','mln','pensja','kontrakt','oferta','skład','rywal','rywala','akcja','obrona','przyjęcie','zagrywka','zespół','kliknij','wybierz','zobacz','więcej'];
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
  const rep={problemy:[],zrzuty:0};const P=(k,x)=>rep.problemy.push([k,x]);
  for(const lang of (process.env.LANGS||'pl,en').split(',')){
    const pg=await b.newPage({viewport:{width:+(process.env.VW||1440),height:+(process.env.VH||900)},deviceScaleFactor:+(process.env.DPR||1)});const jsErr=[];pg.on('pageerror',e=>jsErr.push(e.message));
    await pg.addInitScript(l=>{try{localStorage.setItem('vm_lang',l);}catch(e){}},lang);
    await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady,null,{timeout:15000});
    await pg.evaluate(([seed,lang])=>{let a=seed;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
      window.BLK_OFF=true;ui.start=false;ui.cc={};SAVE={};pickTeam(lgTeams(0)[3].idx);SAVE.coach={first:'Jan',last:'Testowy',exp:'zaw',rep:70,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};
      SAVE.tips='off';if(typeof uiPrefSet==='function')uiPrefSet('guideOff','1');if(typeof dpSetMode==='function')try{dpSetMode('off');}catch(e){}
      window.__goTo=function(d){let g=0;while(today()<d&&g++<600){const e=nextEvent();if(e&&e.d<=today()&&myNext()){simNext();ui.match=null;ui.view=null;ui.pm=null;continue;}const s=S();if(s.phase==='spar'&&!myNext()){skipSpar();continue;}nextDay();}ui.msg=null;return today();};
      window.__names=function(){const n=new Set();const add=s=>String(s||'').split(/[\s\-\.()]+/).forEach(w=>w&&n.add(w.toLowerCase()));for(const p of W().players){add(p.first);add(p.last);}for(const t of TEAMS){add(t.name);add(t.short);add(t.city);}
        for(const s of Object.values(SAVE.staff||{}).concat(SAVE.scouts||[],SAVE.staffPool||[]))if(s){add(s.first);add(s.last);}if(typeof AGENTS!=='undefined')for(const a of AGENTS){add(a[0]);add(a[1]);}add(SAVE.coach.first);add(SAVE.coach.last);
        for(const k in COUNTRIES){add(COUNTRIES[k].n);add(COUNTRIES[k].cup);}if(typeof LG_N!=='undefined')LG_N.forEach(add);return [...n];};
      window.__check=function(lang,names,PLW){const out=[];const app=document.getElementById('app')||document.body;const tx=app.innerText;
        const bad=tx.match(/\bundefined\b|\bNaN\b|\[object Object\]|Infinity/);if(bad){const i=tx.indexOf(bad[0]);out.push(['tekst-'+bad[0],tx.slice(Math.max(0,i-60),i+20).replace(/\s+/g,' ')]);}
        for(const c of app.querySelectorAll('.card')){if(c.closest('.modal'))continue;const st=getComputedStyle(c);if(st.display==='none')continue;if(c.scrollWidth>c.clientWidth+6&&!/auto|scroll/.test(st.overflowX)){const h=c.querySelector('h2,h3,b');out.push(['rozjechana-karta',`${h?h.textContent.trim().slice(0,40):'(bez tytułu)'}: ${c.scrollWidth}px > ${c.clientWidth}px`]);}}
        if(lang==='en'){const N=new Set(names);const found=new Map();for(const w of tx.split(/[^A-Za-zÀ-žĄąĆćĘęŁłŃńÓóŚśŹźŻż]+/)){const l=w.toLowerCase();if(!l||N.has(l))continue;if(/[ąćęłńóśźż]/.test(l)||PLW.includes(l))found.set(l,(found.get(l)||0)+1);}
          if(found.size){const top=[...found.entries()].sort((a,b)=>b[1]-a[1]).slice(0,12).map(([w,n])=>w+(n>1?'×'+n:'')).join(', ');out.push(['polskie-slowa-EN',top]);}}
        return out;};},[SEED,lang]);
    for(const [mn,date] of MOMENTS){
      const d=await pg.evaluate(d=>__goTo(d),date);const names=await pg.evaluate(()=>__names());
      const tabs=await pg.evaluate(()=>NAV.map(x=>x[0]));
      for(const tab of tabs){
        await pg.evaluate(t=>{ui.match=null;ui.view=null;ui.card=null;ui.pop=null;go(t);window.scrollTo(0,0);},tab);await pg.waitForTimeout(60);
        // podzakładki: paski .subtabs i przyciski .tabb na górze widoku
        const subs=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('main .subtabs button, main .tabb')].filter(b=>b.offsetParent);return bs.slice(0,8).map((b,i)=>i);});
        const runs=subs.length?subs:[null];
        for(const si of runs){
          if(si!=null){await pg.evaluate(i=>{const bs=[...document.querySelectorAll('main .subtabs button, main .tabb')].filter(b=>b.offsetParent);if(bs[i])bs[i].click();window.scrollTo(0,0);},si);await pg.waitForTimeout(60);}
          const lab=await pg.evaluate(i=>{if(i==null)return '';const bs=[...document.querySelectorAll('main .subtabs button.on, main .tabb.on')];return bs.map(b=>b.textContent.trim()).join('+').slice(0,30);},si);
          const id=`${lang}_${mn}_${tab}${si!=null?'_'+si:''}`;
          for(const [k,x] of await pg.evaluate(([l,n,w])=>__check(l,n,w),[lang,names,PL_WORDS]))P(k,`${id} (${lab||tab}): ${x}`);
          await pg.screenshot({path:path.join(OUT,id+'.jpg'),type:'jpeg',quality:70,fullPage:true});rep.zrzuty++;}
      }
      console.log(`${lang} ${mn} (${d}): gotowe, zrzutów ${rep.zrzuty}`);
    }
    for(const e of [...new Set(jsErr)])P('js-'+lang,e);await pg.close();}
  fs.writeFileSync(path.join(OUT,'raport.json'),JSON.stringify(rep,null,1));
  const by={};for(const [k,x] of rep.problemy)(by[k]=by[k]||[]).push(x);
  for(const k in by){console.log(`\n${k} ×${by[k].length}`);for(const x of by[k].slice(0,25))console.log('  - '+x);}
  await b.close();})();
