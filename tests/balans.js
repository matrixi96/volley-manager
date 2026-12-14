// Balans pod różne style gry: autopilot prowadzi klub przez N sezonów jednym stylem i zapisuje wyniki.
// Style: oszczedny, rozrzutny, mlodzi, bierny. Kluby: slaby (najsłabszy 2. Ligi), sredni (środek 1. Ligi), mocny (najmocniejszy Ekstraligi).
// Uruchom: node tests/balans.js <styl> <klub> [sezony=5] [ziarno=7]  → tests/out/balans_<styl>_<klub>.json
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/npm-tools/node_modules/playwright'));}
const RICH=+(process.env.RICH||1);// warianty bogatego klubu: 1 bez zmian, 2 nadwyżka trafia do budżetów, 3 koszty rosną z zamożnością
const STY=process.argv[2]||'oszczedny',CLUB=process.argv[3]||'sredni',N=+process.argv[4]||5,SEED=+process.argv[5]||7;
const FILE='file://'+path.resolve(__dirname,'..','index.html');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady,null,{timeout:15000});
  if(process.env.NORENDER)await pg.evaluate(()=>{window.__NR=1;});
  await pg.evaluate(rich=>{save=function(){};if(window.__NR)render=function(){};// zapis do IndexedDB w przeglądarce testowej trzymany jest w pamięci i rośnie — w teście niepotrzebny
    window.__RICH=rich;window.__richK=()=>1;
    if(rich===2){const _ns=nextSeason;nextSeason=function(){const r=_ns.apply(this,arguments);try{if(surAmt()>0)surApply('sez',true);}catch(e){}return r;};}
    if(rich===3){window.__richK=()=>{try{const th=surTh();return 1+clamp((SAVE.fin.bal-th)/th*0.08,0,0.35);}catch(e){return 1;}};
      const _wn=wageNeeded;wageNeeded=function(p){return round5k(_wn.apply(this,arguments)*__richK());};
      const _mo=monthly;monthly=function(d){const r=_mo.apply(this,arguments);try{const x=SAVE.fin.bal-surTh();if(x>0){const c=round5k(x*0.006);money(-c,'Koszty klubu');window.__orgCost=(window.__orgCost||0)+c;}}catch(e){}return r;};}
  },RICH);
  await pg.evaluate(([sty,club,seed])=>{let a=seed;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    window.BLK_OFF=true;ui.start=false;ui.cc={};SAVE={};
    const ts=l=>lgTeams(l).filter(t=>!isYT(t.idx)).sort((x,y)=>teamStrength(x)-teamStrength(y));
    const ti=club==='slaby'?ts(2)[0].idx:club==='mocny'?ts(0).slice(-1)[0].idx:ts(1)[Math.floor(ts(1).length/2)].idx;
    pickTeam(ti);SAVE.coach={first:'A',last:'P',exp:'zaw',rep:club==='mocny'?90:40,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03',joined:today()};SAVE.tips='off';
    window.__st={fired:0,buys:0,sells:0,builds:0,promos:0,renews:0,minBal:1e12,debtDays:0,spent:0,earned:0};const ST=window.__st;
    const me=()=>myTeam();const n=()=>S().n;
    const buy=(p,fee)=>{const from=p.tm;if(from<0)fee=0;if(typeof budCan==='function'&&budCan('tr',fee))return false;const w=Math.round(wageDemand(p)*1.05*__richK()/5000)*5000;money(-fee,'Transfery');if(from>=0){SAVE.ai[from].bud+=fee;}finLog(`Zakup: ${p.first} ${p.last}`,-fee);movePlayer(p,SAVE.team);p.wage=w;p.ce=contractEndFor(2+Math.floor(Math.random()*2));ST.buys++;ST.spent+=fee;syncTeams();return true;};
    const starters=()=>{const lu=autoLineup(me());return Object.values(lu).filter(Boolean).map(id=>PLAYERS[id]&&PLAYERS[id].p).filter(Boolean);};
    const room=()=>me().players.length<SQUAD_MAX;
    window.__act=function(){const s=S();const t=today();const team=me();
      ST.minBal=Math.min(ST.minBal,SAVE.fin.bal);if(SAVE.fin.bal<0)ST.debtDays++;
      if(sty!=='bierny'){try{const sp=SPN();for(const cat in sp.off){if(!(sp.act||[]).some(x=>x.cat===cat)){const o=(sp.off[cat]||[])[0];if(o)signSponsor(cat,o.id);}}}catch(e){}}
      // przedłużenia (kontrakty kończące się w tym sezonie), wiosną
      if(sty!=='bierny'&&t.slice(5,7)>='03'&&t.slice(5,7)<='05'){const avg=team.players.reduce((x,p)=>x+rating(p),0)/team.players.length;
        for(const p of team.players.slice()){if(p.jr||p.ce>n())continue;const need=wageNeeded(p);
          const ok=sty==='rozrzutny'?rating(p)>=avg-6:sty==='oszczedny'?(rating(p)>=avg&&need<=p.wage*1.15):sty==='mlodzi'?(p.age<=27&&rating(p)>=avg-8):false;
          if(ok&&p.age<=33){p.wage=round5k(Math.max(need,p.wage));p.ce=contractEndFor(2);ST.renews++;}}}
      // oferty za moich zawodników
      for(const o of (SAVE.inbox||[]).slice()){const P=PLAYERS[o.pid];if(!P||P.p.tm!==SAVE.team)continue;const p=P.p;
        const sell=sty==='mlodzi'?p.age>=29:sty==='oszczedny'?o.fee>=pValue(p)*1.2:false;
        if(sell&&windowOpen()&&team.players.length-1>=SQUAD_MIN){acceptBuy(p.id,o.tm,o.fee);ST.sells++;ST.earned+=o.fee;}}
      if(!windowOpen())return;
      // zakupy
      const cash=()=>SAVE.fin.bal+500000;
      if(sty==='rozrzutny'){for(let k=0;k<2&&room();k++){const st=starters().sort((x,y)=>rating(x)-rating(y));const weak=st[0];if(!weak)break;
          const c=W().players.filter(p=>p.tm!==SAVE.team&&!p.jr&&!p.retired&&!p.inj&&p.pos===weak.pos&&rating(p)>=rating(weak)+4&&p.age<=31).map(p=>({p,fee:p.tm<0?0:Math.round(pValue(p)*1.25)})).filter(x=>x.fee<=cash()-200000).sort((x,y)=>rating(y.p)-rating(x.p))[0];
          if(!c||!buy(c.p,c.fee))break;}
        // obiekty
        try{for(const f of INFRA){const L=myInfra()[f.k];if(BLD().length>=MAX_BUILDS)break;if(L<fMax(f)&&SAVE.fin.bal>upgradeCost(f,L+1)*1.5){startBuild(f.k);ST.builds++;}}}catch(e){}}
      if(sty==='mlodzi'){for(const p of team.players.concat(W().players.filter(x=>x.tm===SAVE.team&&x.jr)).filter(x=>x.jr&&x.age>=18&&(x.pot||0)>=rating(x)+8))if(room()){promote(p.id);ST.promos++;}
        for(let k=0;k<1&&room();k++){const c=W().players.filter(p=>p.tm!==SAVE.team&&!p.jr&&p.age<=21&&(p.pot||0)>=rating(p)+12).map(p=>({p,fee:p.tm<0?0:Math.round(pValue(p)*1.2)})).filter(x=>x.fee<=cash()-300000).sort((x,y)=>(y.p.pot||0)-(x.p.pot||0))[0];if(c)buy(c.p,c.fee);}
        try{const f=INFRA.find(x=>x.k==='akad');const L=myInfra().akad;if(f&&L<fMax(f)&&!BLD().some(x=>x.k==='akad')&&SAVE.fin.bal>upgradeCost(f,L+1)*1.3){startBuild('akad');ST.builds++;}}catch(e){}}
    };
    window.__season=function(){const t0=Date.now();let g=0,last='';const er=[];
      try{while(g++<4000){const s=S();if(s.phase==='end')break;if(SAVE.fired){ST.fired++;SAVE.fired=null;SAVE.offers=null;if(SAVE.board)SAVE.board.conf=50;}
        if(today()!==last){last=today();try{__act();}catch(e){er.push('act:'+e.message);}}
        const e=nextEvent();const c=myNext();
        // czas płynie dzień po dniu (jak w grze): mecz dopiero w swoim dniu
        if(s.phase==='off'){if(addDays(today(),1)>=prepStart(s)){advanceTo(addDays(today(),1));ui.confirm='start';startSeasonFromOff();}else advanceTo(addDays(today(),1));continue;}
        if(!c&&s.phase==='po'){if(e&&e.d<=today()){playPoDay(null,null);roundTick('po',false);}else advanceTo(addDays(today(),1));continue;}
        if(e&&e.d>today()){advanceTo(addDays(today(),1));continue;}
        if(!c){advanceTo(addDays(today(),1));continue;}
        SAVE.lineup=autoLineup(myTeam());simNext();ui.match=null;ui.view=null;ui.pm=null;}}catch(e){er.push(e.message);}
      return {ms:Date.now()-t0,er};};
    window.__snap=function(){const s=S();const t=myTeam();const ad=t.players.filter(p=>!p.jr);const f=SAVE.fin||{};
      return {sezon:s.n,liga:LG_N[myLg()],miejsce:s.final?s.final.indexOf(SAVE.team)+1:null,druzyn:lgIds(myLg()).length,sila:teamStrength(t),
        sila_ligi:Math.round(lgTeams(myLg()).reduce((a,x)=>a+teamStrength(x),0)/lgTeams(myLg()).length),saldo:Math.round(f.bal),pensje:Math.round(wageBill()),kadra:ad.length,wiek:+(ad.reduce((a,p)=>a+p.age,0)/ad.length).toFixed(1),
        zarzad:SAVE.board?Math.round(SAVE.board.conf):null,cel:s.eval?(s.eval.met?'tak':'nie'):null,trofea:(SAVE.coach.trophies||[]).length,koszty_org:window.__orgCost||0,bud_tr:(()=>{try{return Math.round(budLeft().tr);}catch(e){return null;}})(),stat:Object.assign({},window.__st),rywale:lgTeams(myLg()).filter(x=>x.idx!==SAVE.team).map(x=>({s:teamStrength(x),b:Math.round(SAVE.ai[x.idx].bud/1e3),w:Math.round(teamWages(x.idx)/1e3),cap:Math.round(wageCap(x.idx)/1e3),rep:SAVE.ai[x.idx].rep})).sort((a,b)=>b.s-a.s).slice(0,3)};};
  },[STY,CLUB,SEED]);
  const out={styl:STY,klub:CLUB,start:await pg.evaluate(()=>__snap()),sezony:[]};
  for(let k=0;k<N;k++){const r=await pg.evaluate(()=>__season());const sn=await pg.evaluate(()=>__snap());if(process.env.MEM){const mm=await pg.evaluate(()=>{const o={heap:Math.round(performance.memory.usedJSHeapSize/1e6),save:Math.round(JSON.stringify(SAVE).length/1e6*10)/10};const k={};for(const x in SAVE){try{k[x]=JSON.stringify(SAVE[x]).length;}catch(e){}}o.top=Object.entries(k).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([a,b])=>a+':'+Math.round(b/1e3)+'k').join(' ');let ls=0;for(let i=0;i<localStorage.length;i++){const kk=localStorage.key(i);ls+=localStorage.getItem(kk).length;}o.ls=Math.round(ls/1e6*10)/10;return o;});console.error('MEM',JSON.stringify(mm));}out.sezony.push(Object.assign({run:r},sn));
    console.error(`${STY}/${CLUB} s${k+1}: ${sn.liga} ${sn.miejsce}/${sn.druzyn} siła ${sn.sila} (liga ${sn.sila_ligi}) saldo ${sn.saldo} pensje ${sn.pensje} zarząd ${sn.zarzad} cel ${sn.cel} zwoln ${sn.stat.fired} ${(r.ms/1000).toFixed(0)}s ${r.er.length?'BŁ '+r.er[0]:''}`);
    const ns=await pg.evaluate(()=>{try{SAVE.fired=null;nextSeason();return 'ok';}catch(e){return e.message;}});if(ns!=='ok'){out.blad=ns;break;}}
  out.js=[...new Set(errs)].slice(0,10);fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});fs.writeFileSync(path.join(__dirname,'out',`balans_${STY}_${CLUB}${RICH>1?'_w'+RICH:''}.json`),JSON.stringify(out,null,1));await b.close();})();
