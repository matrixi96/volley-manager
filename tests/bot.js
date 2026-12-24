// Wirtualny gracz + strażnik reguł. Gra jak człowiek: dzień po dniu („Następny dzień”), odpowiada na wiadomości
// przyciskami z poczty, rozgrywa mecze, a codziennie sprawdza reguły, których gra nigdy nie może złamać.
// Uruchom: node tests/bot.js <scenariusz> [sezony] [ziarno]   scenariusze: slaby, mocny, obcy, wlasny
// Wynik: raport w konsoli + tests/out/bot_<scenariusz>_<ziarno>.json
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/npm-tools/node_modules/playwright'));}
const SC=process.argv[2]||'slaby',N=+process.argv[3]||1,SEED=+process.argv[4]||11;
const FILE='file://'+path.resolve(__dirname,'..','index.html');
(async()=>{
  const G=await require('./pcpage').open();const pg=G.pg;const b={close:G.close};
  const jsErr=[];pg.on('pageerror',e=>jsErr.push(e.message+' @'+String(e.stack||'').split('\n')[1]));
  const setup=await pg.evaluate(([sc,seed])=>{let a=seed;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    window.BLK_OFF=false;ui.start=false;
    const coach={first:'Bot',last:'Testowy',exp:'zaw',rep:sc==='mocny'?95:40,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:0,dob:'1985-03-03'};
    const weakest=l=>lgTeams(l).filter(t=>!isYT(t.idx)).sort((x,y)=>teamStrength(x)-teamStrength(y))[0].idx;
    const strongest=l=>lgTeams(l).filter(t=>!isYT(t.idx)).sort((x,y)=>teamStrength(y)-teamStrength(x))[0].idx;
    if(sc==='wlasny'){ui.cc={step:3};ui.pendingCoach=Object.assign({},coach);ui.ccC='PL';ui.oc=null;const o=ocDraft();o.name='Bot Volley';o.short='BOT';foundClub();}
    else{ui.cc={};SAVE={};const ti=sc==='mocny'?strongest(0):sc==='obcy'?weakest(COUNTRIES.DE.lgs[COUNTRIES.DE.lgs.length-1]):weakest(2);pickTeam(ti);SAVE.coach=Object.assign(coach,{joined:today()});}
    SAVE.tips='off';if(typeof uiPrefSet==='function')uiPrefSet('guideOff','1');if(typeof dpSetMode==='function')try{dpSetMode('off');}catch(e){}
    const box=document.createElement('div');box.id='botbox';box.style.display='none';document.body.appendChild(box);
    // ---------- strażnik reguł ----------
    window.__inv=function(full){const v=[];const s=S();const t=today();const add=(k,x)=>v.push([k,x]);
      try{if(s.phase==='spar'&&s.rounds&&s.rounds[0]){const f=s.rounds[0].find(f=>f[0]===SAVE.team||f[1]===SAVE.team);if(f&&fixtureWhen(s,0,f).d<t)add('liga-nie-ruszyla','faza sparingów po terminie 1. kolejki');}}catch(e){add('inv-wyjatek',e.message);}
      try{const e=nextEvent();if(e&&e.d<t)add('mecz-w-przeszlosci',`najbliższe wydarzenie ${e.d} < dziś ${t} (faza ${s.phase})`);}catch(e){add('inv-wyjatek',e.message);}
      const f=SAVE.fin||{};if(!isFinite(f.bal))add('kasa-nan','saldo klubu nie jest liczbą');
      try{const B=BUD();for(const k in B)if(typeof B[k]==='number'&&!isFinite(B[k]))add('budzet-nan','budżet '+k);}catch(e){}
      if(SAVE.staff&&!SAVE.staff.sk&&(SAVE.scouts||[]).length)add('skaut-wakat','etat skauta pusty mimo dodatkowych skautów');
      try{for(const c of (SPN().act||[]))if((c.cat==='tit'||c.cat==='main')&&c.months<12&&c.start>=window.__t0)add('sponsor-krotki',`${c.n} (${c.cat}) ${c.months} mies.`);}catch(e){}
      const me=myTeam();for(const p of me.players)if(!isFinite(rating(p)))add('ocena-nan',p.last);
      const ids=new Set(me.players.map(p=>p.id));for(const k in (SAVE.lineup||{})){const id=SAVE.lineup[k];if(id&&typeof id==='string'&&!ids.has(id))add('sklad-obcy',`pozycja ${k}: zawodnik spoza kadry`);}
      if(s.phase==='liga'&&me.players.filter(p=>!p.jr&&!p.inj).length<7)add('za-malo-zdrowych','mniej niż 7 zdrowych zawodników w lidze');
      for(const m of mailBox())if(m.act&&!m.ar&&m.d&&daysBetween(m.d,t)>=1&&daysBetween(m.d,t)<=14){let h='';try{h=mailBodyHtml(m);}catch(e){add('poczta-wyjatek',`${m.t}: ${e.message}`);continue;}
        if(m.act&&!/<button/.test(h))add('dzialanie-bez-przycisku',`„${m.t}” (${m.cat}/${(m.b||{}).type||'-'})`);}
      if(full){const keep=ui.tab;for(const [k] of NAV){try{ui.tab=k;const h=document.getElementById('app');render();const tx=h?h.innerText:'';
          const bad=tx.match(/\bundefined\b|\bNaN\b|\[object Object\]/);if(bad){const i=tx.indexOf(bad[0]);add('tekst-'+bad[0],`zakładka ${k}: „…${tx.slice(Math.max(0,i-50),i+20).replace(/\s+/g,' ')}…”`);}}catch(e){add('zakladka-wyjatek',`${k}: ${e.message}`);}}ui.tab=keep;}
      return v;};
    // ---------- decyzje w poczcie: jak człowiek — klika przycisk w wiadomości; gdy ten tylko przenosi do zakładki, szuka tam przycisku dla tej sprawy ----------
    // ---------- rynek: bot wzmacnia skład jak rozsądny człowiek (najsłabsza pozycja w podstawie, w granicach budżetu transferowego i płacowego) ----------
    window.__mk={buys:0,spent:0,renew:0,rel:0,log:[]};
    window.__market=function(){try{if(SAVE.trBan||!windowOpen())return;const d=today();if(window.__mkD&&daysBetween(window.__mkD,d)<7)return;window.__mkD=d;
      const me=myTeam(),n=S().n;const by=pos=>me.players.filter(p=>!p.jr&&p.pos===pos).sort((a,b)=>rating(b)-rating(a));
      // przedłużenia: dobrzy zawodnicy z kończącym się kontraktem
      for(const p of me.players){if(p.jr||p.loan||p.ce>=n+(S().phase==='off'?1:0)||p.age>32)continue;const pr=by(p.pos);const idx=pr.indexOf(p);if(idx>=(POS_STD[p.pos]||2))continue;const w=wageNeeded(p);if(w-p.wage>Math.max(0,budLeft().wg))continue;renew(p.id,w,2);window.__mk.renew++;}
      for(let k=0;k<2;k++){if(me.players.length>=SQUAD_MAX){const subs=me.players.filter(p=>!p.jr&&!p.loan).sort((a,b)=>rating(a)-rating(b));const w=subs.find(p=>{const pr=by(p.pos);return pr.indexOf(p)>=(POS_MIN[p.pos]||1)&&releaseCost(p)<=150000;});if(!w)break;ui.confirm='rel'+w.id;releasePlayer(w.id);window.__mk.rel++;}
        const slots=[];for(const [pos,c] of Object.entries({R:1,A:1,P:2,S:2,L:1})){const pr=by(pos);for(let i=0;i<Math.max(c,POS_MIN[pos]||1);i++)slots.push({pos,r:pr[i]?rating(pr[i]):30,st:i<c});}
        slots.sort((a,b)=>(a.st===b.st?a.r-b.r:a.st?-1:1));const L=budLeft();const cash=Math.min(L.tr,SAVE.fin.bal+500000-300000);const wgFree=L.wg;let best=null;
        for(const sl of slots.slice(0,4)){for(const p of W().players){if(p.tm===SAVE.team||p.jr||p.retired||p.loan||p.pos!==sl.pos||p.age>32)continue;if(p.tm<0&&typeof faLvlOK==='function'&&!faLvlOK(p))continue;const r=rating(p);if(r<sl.r+3)continue;
          if(p.tm>=0&&!canSellAI(p))continue;const fee=p.tm>=0?Math.round(askingPrice(p)*(1.05-cA('neg')/200)/10000)*10000:0;if(fee>cash)continue;const w=wageNeeded(p);if(w>wgFree)continue;
          const sc=(r-sl.r)*(sl.st?1.5:1)/(1+(fee+2*w)/1e6);if(!best||sc>best.sc)best={p,fee,w,sc,from:p.tm,gain:r-sl.r};}}
        if(!best)break;const before=me.players.length;makeOffer(best.p.id,best.fee,best.w,2);ui.tmsg=null;if(myTeam().players.length>before){window.__mk.buys++;window.__mk.spent+=best.fee;window.__mk.log.push(`${d} ${best.p.last} (${best.p.pos}, ${rating(best.p)}, +${best.gain}) ${best.from>=0?TEAMS[best.from].short:'wolny'} ${Math.round(best.fee/1e3)}k/${Math.round(best.w/1e3)}k`);SAVE.lineup=autoLineup(myTeam());}else break;}
    }catch(e){window.__mk.err=e.message;}};
    window.__decide=function(m,att){const box=document.getElementById('botbox');let h='';try{h=mailBodyHtml(m);}catch(e){return 'wyjatek: '+e.message;}box.innerHTML=h;
      const bs=[...box.querySelectorAll('button[data-onclick]')].filter(x=>!x.disabled);if(!bs.length)return 'brak przycisków';
      const act=bs.filter(x=>{const o=x.getAttribute('data-onclick');return !/^\s*(ui\.[a-zA-Z]+=[^;]+;)*\s*go\(/.test(o)&&!/openCard\(|openPop\(/.test(o);});
      if(act.length){const pick=act[(att+((window.__R=window.__R||{})[m.id]??=Math.floor(Math.random()*act.length)))%act.length];try{pick.click();}catch(e){return 'wyjatek: '+e.message;}return 'klik: '+pick.textContent.trim().slice(0,40);}
      // tylko nawigacja: przejdź i poszukaj przycisku z identyfikatorem sprawy
      try{bs[0].click();}catch(e){}const id=(m.b||{}).id;const app=document.getElementById('app');
      const cand=id?[...app.querySelectorAll('button[data-onclick]')].filter(x=>x.getAttribute('data-onclick').includes(id)):[];
      if(cand.length){const pick=cand[(att+Math.floor(Math.random()*cand.length))%cand.length];try{pick.click();}catch(e){return 'wyjatek: '+e.message;}return 'zakładka: '+pick.textContent.trim().slice(0,40);}
      return 'nawigacja bez decyzji';};
    // ---------- zdrowie świata po sezonie (długie kariery) ----------
    window.__world=function(){const o={};let t=performance.now();const js=JSON.stringify(SAVE);o.zapisMB=+(js.length/1e6).toFixed(2);o.zapisMs=Math.round(performance.now()-t);t=performance.now();JSON.parse(js);o.wczytMs=Math.round(performance.now()-t);
      const P=W().players;o.zawodnicy=P.length;o.wolni=P.filter(p=>p.tm<0&&!p.retired).length;o.emeryci=P.filter(p=>p.retired).length;
      const sq=TEAMS.filter(x=>x&&x.players).map(x=>x.players.filter(p=>!p.jr).length);o.kadraMin=Math.min(...sq);o.kadraMax=Math.max(...sq);
      const top=lgTeams(0).flatMap(x=>x.players.filter(p=>!p.jr));o.ocenaEks=+(top.reduce((a,p)=>a+rating(p),0)/top.length).toFixed(1);o.wiekEks=+(top.reduce((a,p)=>a+p.age,0)/top.length).toFixed(1);
      const l2=lgTeams(2).flatMap(x=>x.players.filter(p=>!p.jr));o.ocena2L=+(l2.reduce((a,p)=>a+rating(p),0)/l2.length).toFixed(1);
      o.silaEks=Math.round(lgTeams(0).reduce((a,x)=>a+teamStrength(x),0)/lgTeams(0).length);
      const bud=SAVE.ai.filter(Boolean).map(a=>a.bud||0);o.aiBudSr=Math.round(bud.reduce((a,b)=>a+b,0)/bud.length/1e3);o.aiBudMax=Math.round(Math.max(...bud)/1e3);
      o.nanAI=SAVE.ai.filter(a=>a&&(!isFinite(a.bud)||!isFinite(a.rep))).length;o.saldo=Math.round((SAVE.fin||{}).bal/1e3);
      {const tp=lgTeams(0).flatMap(x=>x.players.filter(p=>!p.jr));o.pensjaEks=Math.round(tp.reduce((a,p)=>a+(p.wage||0),0)/tp.length/1e3);const st=lgTeams(0).map(x=>teamStrength(x)).sort((a,b)=>b-a);o.silaRozrzut=st[0]-st[st.length-1];
       const lf=(S().lgFinal||{})[0];o.mistrzEks=lf?TEAMS[lf[0]].short:(SAVE.history&&SAVE.history.length&&SAVE.history[SAVE.history.length-1].lg===0?TEAMS[SAVE.history[SAVE.history.length-1].champ].short:'?');
       o.mojeMiejsce=SAVE.history&&SAVE.history.length?SAVE.history[SAVE.history.length-1].place+'/'+LG_N[SAVE.history[SAVE.history.length-1].lg]:'-';o.mlodzi=P.filter(p=>!p.retired&&p.age<=21&&p.tm>=0).length;o.gwiazdy=P.filter(p=>!p.retired&&rating(p)>=85).length;o.gw80=P.filter(p=>!p.retired&&rating(p)>=80).length;o.top5sila=Math.round(TEAMS.map(x=>teamStrength(x)).sort((a,b)=>b-a).slice(0,5).reduce((a,b)=>a+b,0)/5);}
      {const fp=SAVE.fin.prev||{};o.fin=Object.fromEntries(Object.entries(fp).map(([k,v])=>[k,Math.round(v/1e3)]));o.mojePensje=Math.round(wageBill()/1e3);o.pre=SAVE.fin.pre;o.rynek={k:window.__mk.buys,wyd:Math.round(window.__mk.spent/1e3),prz:window.__mk.renew,zw:window.__mk.rel,err:window.__mk.err,ost:window.__mk.log.slice(-4)};o.cupSuc=SAVE.cupSuc;o.preMail=(mailBox().find(m=>/Wpływy przed/.test(m.t))||{b:{}}).b.x;o.mojaSila=teamStrength(myTeam());o.ligaSila=lgTeams(myTeam().lg).map(x=>teamStrength(x)).sort((a,b)=>b-a).join(',');}
      o.poczta=(SAVE.mail||[]).length;o.news=(SAVE.news||[]).length;o.klucze=Object.keys(SAVE).length;
      const big=Object.entries(SAVE).map(([k,v])=>[k,JSON.stringify(v||'').length]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,n])=>k+':'+Math.round(n/1e3)+'k');o.najwieksze=big.join(' ');
      return o;};
    window.__t0=today();return {team:myTeam().name,lg:LG_N[myLg()],data:today()};},[SC,SEED]);
  console.log(`Scenariusz ${SC}: ${setup.team} (${setup.lg}), start ${setup.data}`);
  const V={},log=[];const t0=Date.now();
  const rec=(k,x,d)=>{const o=V[k]||(V[k]={n:0,first:d,ex:[]});o.n++;if(o.ex.length<4&&!o.ex.includes(x))o.ex.push(x);};
  await pg.evaluate(()=>{window.__lgStats=function(){const s=S();if(!s||!s.ps)return null;const L=myLg();const ids=new Set(lgTeams(L).map(t=>t.idx));let sets=0,games=0;for(const rd of s.results||[])for(const g of rd){if(!ids.has(g.h))continue;games++;sets+=(g.sets||[]).length;}
    const T={blk:0,ace:0,kill:0,att:0,attErr:0,srvErr:0};const M={blk:0,ace:0,kill:0,att:0,attErr:0};for(const t of lgTeams(L))for(const p of t.players){const r=s.ps[p.id];if(!r)continue;for(const k in T)T[k]+=r[k]||0;if(t.idx===SAVE.team)for(const k in M)M[k]+=r[k]||0;}
    let w=0,l=0,ms=0;for(const rd of s.results||[])for(const g of rd){if(g.h!==SAVE.team&&g.a!==SAVE.team)continue;const me=g.h===SAVE.team?0:1;if(g.sw[me]===3)w++;else l++;ms+=(g.sets||[]).length;}
    const tb=(()=>{try{const tb=leagueTable();return tb.findIndex(x=>x.i===SAVE.team)+1;}catch(e){return null;}})();const P=(a,b)=>b?Math.round(a/b*1000)/10:0;const per=(a,b)=>b?Math.round(a/b*100)/100:0;
    return {liga:LG_N[L],mecze:games,bloki_na_set_druzyna:per(T.blk,sets*2),asy_na_set:per(T.ace,sets*2),skutecznosc_ataku:P(T.kill,T.att),bledy_ataku:P(T.attErr,T.att),
      my:{miejsce:tb,bilans:w+'-'+l,bloki_na_set:per(M.blk,ms),asy_na_set:per(M.ace,ms),skutecznosc_ataku:P(M.kill,M.att)}};};});
  let lastLg=null;
  let seasons=0,lastD='',same=0,days=0,matches=0,decisions=0,stuck=0;
  while(seasons<N&&days<N*420+60){
    const st=await pg.evaluate(()=>{const s=S();return {d:today(),ph:s.phase,n:s.n,fired:!!SAVE.fired};});
    const full=days%14===0;
    const inv=await pg.evaluate(f=>window.__inv(f),full);for(const [k,x] of inv)rec(k,x,st.d);
    if(st.fired){rec('zwolniony','trener zwolniony (nie błąd)',st.d);await pg.evaluate(()=>{SAVE.fired=null;SAVE.offers=null;if(SAVE.board)SAVE.board.conf=50;render();});}
    // decyzje blokujące
    for(let att=0;att<8;att++){const L=await pg.evaluate(()=>blkPending().map(m=>({id:m.id,t:m.t,cat:m.cat,ty:(m.b||{}).type})));if(!L.length)break;
      const m=L[0];const r=await pg.evaluate(([id,att])=>{const m=mailBox().find(x=>x.id===id);const r=window.__decide(m,att);render();return r;},[m.id,att]);decisions++;
      if(att===7){const still=await pg.evaluate(id=>blkPending().some(x=>x.id===id),m.id);if(still){rec('decyzja-utknela',`„${m.t}” (${m.cat}/${m.ty||'-'}): ${r}`,st.d);stuck++;await pg.evaluate(id=>{mailDone(id);},m.id);}}}
    // mecz dziś → rozegraj; inaczej następny dzień
    const r=await pg.evaluate(()=>{try{const e=nextEvent();if(e&&e.d<=today()&&myNext()){if(myNext().kind!=='nt')try{SAVE.lineup=autoLineup(myTeam());}catch(x){}simNext();const m=ui.match;ui.match=null;ui.view=null;ui.pm=null;render();return 'mecz';}
      const s=S();const ph=s.phase,n0=s.n;
      try{const sp=SPN();for(const cat of Object.keys(sp.off||{})){const L=sp.off[cat]||[];if(!L.length)continue;const has=(sp.act||[]).filter(c=>c.cat===cat).length;if(has>=(cat==='small'?3:1))continue;const o=L.slice().sort((a,b)=>b.m-a.m)[0];signSponsor(cat,o.id);}ui.spMsg=null;}catch(e){}
      try{window.__market();}catch(e){}
      if(blkPending().length)return 'blokada';nextDay();if(S().n!==n0)return 'sezon';return 'dzien';}catch(e){return 'wyjatek: '+e.message;}});
    if(r==='mecz'){matches++;try{lastLg=await pg.evaluate(()=>window.__lgStats());}catch(e){}}if(r==='sezon'){seasons++;console.log(`  sezon ${seasons} zakończony (${((Date.now()-t0)/1000).toFixed(0)} s, dni ${days}, mecze ${matches})`);console.log('    mecze ligi: '+JSON.stringify(lastLg));const w=await pg.evaluate(()=>window.__world());try{const ms=await pg.evaluate(()=>{const B=mailBox();const by={};for(const m of B){const k=(m.cat||'?')+'|'+String(m.from||'?').replace(/\d+/g,'#').slice(0,26)+'|'+String(m.t||'').replace(/\d+/g,'#').slice(0,34);by[k]=(by[k]||0)+1;}return {n:B.length,nowe:B.filter(m=>!m.r).length,top:Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,25)};});console.log('    poczta: '+JSON.stringify(ms));}catch(e){}(global.__W=global.__W||[]).push(w);console.log('    świat: '+JSON.stringify(w));}
    if(r.startsWith('wyjatek'))rec('wyjatek-petli',r,st.d);
    const d2=await pg.evaluate(()=>today());if(r==='dzien'||r==='sezon'){const dd=await pg.evaluate(([a,b])=>daysBetween(a,b),[st.d,d2]);if(dd>1)rec('skok-daty',`${st.d} → ${d2} (${dd} dni, faza ${st.ph})`,st.d);}if(d2===st.d&&r!=='mecz'&&r!=='sezon'){same++;if(same>=5){rec('gra-stoi',`data ${d2} nie zmienia się (${r}, faza ${st.ph})`,st.d);await pg.evaluate(()=>{const s=S();if(s.phase==='spar')skipSpar();else advanceTo(addDays(today(),1));});same=0;}}else same=0;
    days++;}
  const out={scenariusz:SC,ziarno:SEED,sezony:seasons,dni:days,mecze:matches,decyzje:decisions,sek:Math.round((Date.now()-t0)/1000),swiat:global.__W||[],naruszenia:V,js:[...new Set(jsErr)].slice(0,15)};
  fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});fs.writeFileSync(path.join(__dirname,'out',`bot_${SC}_${SEED}.json`),JSON.stringify(out,null,1));
  console.log(`Dni ${days}, mecze ${matches}, decyzje ${decisions}, czas ${out.sek} s`);
  const ks=Object.keys(V).filter(k=>k!=='zwolniony');console.log(ks.length?'NARUSZENIA:':'Brak naruszeń reguł');for(const k of ks)console.log(` - ${k} ×${V[k].n} (od ${V[k].first}): ${V[k].ex.join(' | ')}`);
  if(V.zwolniony)console.log(` (trener zwolniony ${V.zwolniony.n}×)`);
  if(out.js.length){console.log('BŁĘDY JS:');for(const e of out.js)console.log(' - '+e);}
  await b.close();process.exit(ks.length||out.js.length?1:0);})();
