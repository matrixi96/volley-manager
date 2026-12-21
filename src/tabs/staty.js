const STL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function shortN(p){const t=TEAMS[p.tm];const dup=t&&t.players.some(x=>x.id!==p.id&&x.last===p.last);return dup?p.first[0]+'. '+p.last:p.last;}
// ================= ZGRANIE PAR, SKŁAD WYJŚCIOWY (KAFELKI), CENTRUM DANYCH =================
function pairKey(a,b){return a<b?a+'|'+b:b+'|'+a;}
function pairN(a,b){if(!a||!b)return 0;const P=SAVE.pairs||{};const k=pairKey(a.id,b.id);if(P[k]!=null)return P[k];const ti=a.tm;return Math.round(Math.min(togetherOf(a,ti),togetherOf(b,ti))*0.85);}
function pairChem(a,b){if(!a||!b)return 0.5;let c=0.3+0.7*Math.min(1,pairN(a,b)/25);if(hasT(a,'ind')||hasT(b,'ind'))c-=0.05;if(hasT(a,'lid')||hasT(b,'lid'))c+=0.03;return clamp(c,0.3,1);}
// zgranie całej drużyny = średnia ze zgrania wszystkich par w składzie (ważniejsze: rozgrywający z atakującymi i linia przyjęcia)
function teamPairChem(ps){let s=0,w=0;for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const a=ps[i],b=ps[j];const k=a.pos==='R'||b.pos==='R'?1.5:(/[PL]/.test(a.pos)&&/[PL]/.test(b.pos))?1.3:1;s+=pairChem(a,b)*k;w+=k;}return w?s/w:0.6;}
function pairsAfterMatch(m){if(SAVE.team==null)return;const sd=m.sides.find(s=>s.team.idx===SAVE.team);if(!sd)return;const P=SAVE.pairs||(SAVE.pairs={});
  const ids=sd.slots.map(z=>z.p).concat([sd.libero]).filter(p=>p&&p.st.srv+p.st.rec+p.st.att+p.st.dig+p.st.blk>0).map(p=>p.id);
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const k=pairKey(ids[i],ids[j]);P[k]=(P[k]!=null?P[k]:pairN(PLAYERS[ids[i]]&&PLAYERS[ids[i]].p,PLAYERS[ids[j]]&&PLAYERS[ids[j]].p))+1;}}
// bonus w meczu: zgranie rozgrywającego z atakującymi i linii przyjęcia
function pairBonusSide(team,lu,pl){const W=id=>PLAYERS[id]&&PLAYERS[id].p;const g=id=>pl.find(p=>p.id===id);const R=W(lu.R);
  for(const k of ['A','P1','P2','S1','S2']){const p=g(lu[k]);if(p&&R)p.pcB=(pairChem(R,W(lu[k]))-0.65)*0.03;}
  const rl=[['P1','P2'],['P1','L'],['P2','L']].map(([a,b])=>pairChem(W(lu[a]),W(lu[b])));const av=rl.reduce((a,b)=>a+b,0)/3;
  for(const k of ['P1','P2','L']){const p=g(lu[k]);if(p)p.pcB=(p.pcB||0)+(av-0.65)*0.02;}}
// ---- skład wyjściowy: kafelki na boisku, przeciąganie, ustawienie startowe ----
const SLOT_KEYS=['R','P1','S1','A','P2','S2'];const SLOT_LAB={R:'Rozgrywający',P1:'Przyjmujący',S1:'Środkowy',A:'Atakujący',P2:'Przyjmujący',S2:'Środkowy',L:'Libero'};
function rotOfZone(z){return (7-z)%6;}function zoneOfRot(n){return n===0?1:7-n;}
function startRot(){return (myTac().startRot||0)%6;}
function setStartRot(n){myTac().startRot=n;save();render();}
function keyAtZone(z,n){return SLOT_KEYS[(z-1+n)%6];}
function luDrag(e,k){try{e.dataTransfer.setData('text/plain',k);e.dataTransfer.effectAllowed='move';}catch(x){}ui.luDragK=k;}
function luDrop(e,k){e.preventDefault();let s='';try{s=e.dataTransfer.getData('text/plain');}catch(x){}luSwap(s||ui.luDragK,k);}
function luTap(k){if(!ui.luSel){ui.luSel=k;render();return;}if(ui.luSel===k){ui.luSel=null;render();return;}const a=ui.luSel;ui.luSel=null;luSwap(a,k);}
function luSwap(a,b){ui.luSel=null;if(!a||!b||a===b){render();return;}const lu=myLineup();const isB=x=>x.startsWith('b:');if(isB(a)&&isB(b)){render();return;}
  if(isB(a)||isB(b)){const k=isB(a)?b:a,id=(isB(a)?a:b).slice(2);lu[k]=id;}else{const t=lu[a];lu[a]=lu[b];lu[b]=t;}save();render();}
function luTile(t,lu,k,z,n){const p=t.players.find(x=>x.id===lu[k]);if(!p)return `<div class="lcz empty">${z||''}</div>`;const pos=LINEUP_KEYS.find(x=>x[0]===k)[2];const r=rating(p,pos);const ks=(KEY_ATTR[pos]||[]).slice(0,3);
  const back=z===1||z===5||z===6;const libIn=(k==='S1'||k==='S2')&&back;const off=p.pos!==pos;
  return `<div class="lcz dz ${k==='L'?'lib':''} ${ui.luSel===k?'sel':''} ${off?'off':''}" draggable="true" ondragstart="luDrag(event,'${k}')" ondragover="event.preventDefault();this.classList.add('ov')" ondragleave="this.classList.remove('ov')" ondrop="luDrop(event,'${k}')" onclick="luTap('${k}')" title="Przeciągnij na innego zawodnika, żeby zamienić (albo kliknij dwa kafelki)">
    ${z?`<span class="lczn">${z}</span>`:''}${p.inj?'<span class="lcinj" title="Kontuzja">🚑</span>':''}<button class="lcinfo" onclick="event.stopPropagation();openPop('${p.id}')" title="Profil">i</button>
    <div class="lcf">${pFace(p,46)}${capBadge(p)}<span class="lcnum">${p.num}</span></div>
    <b class="fmnm" style="font-size:13px">${esc(shortN(p))}</b><span class="fmps2">${pTag(pos)} ${SLOT_LAB[k].toUpperCase()}${off?` <span class="bad">(gra poza pozycją)</span>`:''}${libIn?' · ZA NIEGO LIBERO':''}</span>
    <div class="lcst"><span title="Ocena na tej pozycji"><small>ocena</small><b style="color:${off?'var(--bad)':'var(--acc)'}">${r}</b></span>${ks.map(a=>`<span title="${attrName(a)}"><small>${attrSh(a)}</small><b style="color:${attrCol(p[a])}">${p[a]}</b></span>`).join('')}<span title="Forma"><small>forma</small><b>${formChip(p)}</b></span></div>
    <span class="fmen" style="width:86%" title="Świeżość ${Math.round(frOf(p))}%"><i style="width:${frOf(p)}%;background:${frCol(frOf(p))}"></i></span></div>`;}
function benchTile(p){const k='b:'+p.id;const ks=(KEY_ATTR[p.pos]||[]).slice(0,3);
  return `<div class="lcz dz bench ${ui.luSel===k?'sel':''}" draggable="true" ondragstart="luDrag(event,'${k}')" ondragover="event.preventDefault();this.classList.add('ov')" ondragleave="this.classList.remove('ov')" ondrop="luDrop(event,'${k}')" onclick="luTap('${k}')" title="Przeciągnij na zawodnika na boisku, żeby go zastąpić (albo kliknij oba kafelki)">
    ${p.inj?'<span class="lcinj" title="Kontuzja">🚑</span>':''}<button class="lcinfo" onclick="event.stopPropagation();openPop('${p.id}')" title="Profil">i</button>
    <div class="lcf">${pFace(p,46)}${capBadge(p)}<span class="lcnum">${p.num}</span></div>
    <b class="fmnm" style="font-size:13px">${esc(shortN(p))}</b><span class="fmps2">${pTag(p.pos)}</span>
    <div class="lcst"><span title="Ocena"><small>ocena</small><b style="color:var(--acc)">${rating(p)}</b></span>${ks.map(a=>`<span title="${attrName(a)}"><small>${attrSh(a)}</small><b style="color:${attrCol(p[a])}">${p[a]}</b></span>`).join('')}<span title="Forma"><small>forma</small><b>${formChip(p)}</b></span></div>
    <span class="fmen" style="width:86%" title="Świeżość ${Math.round(frOf(p))}%"><i style="width:${frOf(p)}%;background:${frCol(frOf(p))}"></i></span></div>`;}
function chemRow(a,b,la,lb){const c=pairChem(a,b);const pct=chemPct(c);return `<div class="pchem"><span>${a?esc(a.last):'?'} <small class="mut">${la}</small> – ${b?esc(b.last):'?'} <small class="mut">${lb}</small></span><span class="kbar wide"><i style="width:${pct}%;background:${pct>=70?'var(--good)':pct>=40?'var(--acc)':'var(--bad)'}"></i></span><b style="color:${pct>=70?'var(--good)':pct>=40?'var(--acc)':'var(--bad)'}">${pct}%</b><small class="mut">${pairN(a,b)} m.</small></div>`;}
function lineupCourt(t,lu){const n=startRot();const P=k=>t.players.find(p=>p.id===lu[k]);const ids=new Set(Object.values(lu));const c=myCaptain();
  const bench=t.players.filter(p=>!ids.has(p.id)).sort((a,b)=>({R:0,A:1,P:2,S:3,L:4})[a.pos]-({R:0,A:1,P:2,S:3,L:4})[b.pos]||rating(b)-rating(a));
  const rl=[['P1','P2'],['P1','L'],['P2','L']];const sa=[['R','A'],['R','P1'],['R','P2'],['R','S1'],['R','S2']];
  const avg=xs=>Math.round(xs.reduce((s,[a,b])=>s+chemPct(pairChem(P(a),P(b))),0)/xs.length);
  return `<div class="row wrap" style="gap:8px;margin:4px 0 10px"><span class="tsec" style="margin:0">Ustawienie startowe</span>${[1,6,5,4,3,2].map(z=>{const r=rotOfZone(z);return `<button class="ghost sm ${n===r?'on':''}" onclick="setStartRot(${r})" title="Rozgrywający zaczyna w strefie ${z}">R${z}</button>`;}).join('')}<span class="small mut">R${zoneOfRot(n)} = rozgrywający zaczyna w strefie ${zoneOfRot(n)}${n===3||n===4||n===5?' (w pierwszej linii: 2 atakujących z przodu)':' (w drugiej linii: 3 atakujących z przodu)'}. Statystyki ustawień znajdziesz w Centrum danych.</span></div>
   <div class="lcwrap"><div class="lcourt"><div class="fmnet">siatka</div><div class="lcgrid">${[4,3,2,5,6,1].map(z=>luTile(t,lu,keyAtZone(z,n),z,n)).join('')}</div></div>
   <div class="lcside"><div class="ttl small mut">LIBERO</div>${luTile(t,lu,'L',0,n)}
    <div class="lccap"><div class="small mut">KAPITAN</div>${c?`<div class="row" style="gap:8px">${pFace(c,34)}<div><b>${esc(c.first+' '+c.last)}</b><div class="small">${capInfo(c)}</div></div></div>`:''}
     <select onchange="setCaptain(this.value)">${t.players.slice().sort((a,b)=>capScoreUi(b)-capScoreUi(a)).map(p=>`<option value="${p.id}" ${c&&c.id===p.id?'selected':''}>${esc(p.last)} — przywództwo ${(p.prw==null&&ensAttrs(p),p.prw)}${hasT(p,'lid')?' (Lider)':''}</option>`).join('')}</select></div></div></div>
   <div class="lubench"><div class="tsec">Rezerwowi <small class="mut" style="text-transform:none;letter-spacing:0">— przeciągnij na boisko albo kliknij rezerwowego i zawodnika na boisku</small></div><div class="lbgrid">${bench.map(benchTile).join('')||'<span class="mut small">Brak rezerwowych.</span>'}</div></div>
   <div class="lchem"><div><div class="tsec">Linia przyjęcia <span class="mut">· ${avg(rl)}%</span></div>${rl.map(([a,b])=>chemRow(P(a),P(b),pTag(P(a)?P(a).pos:'P'),pTag(P(b)?P(b).pos:'P'))).join('')}</div>
    <div><div class="tsec">Rozgrywający z atakującymi <span class="mut">· ${avg(sa)}%</span></div>${sa.map(([a,b])=>chemRow(P(a),P(b),pTag('R'),SLOT_LAB[b].slice(0,3).toUpperCase())).join('')}</div></div>
   <p class="small mut">Zgranie par rośnie z każdym wspólnym meczem (pełne po ok. 25). Zgrany rozgrywający z atakującym = lepsze wystawy i ataki, zgrana linia przyjęcia = lepsze przyjęcie. Libero wchodzi za środkowego w drugiej linii.</p>`;}
// ---- zapis meczów do Centrum danych ----
const STK=['srv','srvErr','ace','rec','recPos','recErr','att','kill','attErr','blocked','blk','dig','bout','e3','ne'];
function dcRecord(m,c){const s=S();const D=SAVE.dc||(SAVE.dc={});const k=s.n;const L=D[k]||(D[k]={ms:[]});
  const tot=sd=>{const t={};for(const p of sd.pl)for(const x of STK)t[x]=(t[x]||0)+(p.st[x]||0);return t;};
  const dir=i=>{const o={};for(const d of (m.dirStats||[]).filter(x=>x.i===i)){const kk=d.w+':'+d.d;const e=o[kk]||(o[kk]={});e[d.r]=(e[d.r]||0)+1;}return o;};
  const pls=m.sides[0].pl.filter(p=>p.st.srv+p.st.rec+p.st.att+p.st.dig+p.st.blk>0).map(p=>[p.id].concat(STK.map(x=>p.st[x]||0)).concat([Math.round((liveRating(p)||6)*10)/10]));
  L.ms.push({d:today(),kind:c.kind,op:m.sides[1].team.idx,home:c.h===SAVE.team?1:0,won:m.winner===0?1:0,sw:m.setsWon.slice(),sets:m.sets.length,T:tot(m.sides[0]),O:tot(m.sides[1]),rs:(m.rs||[{},{}])[0],rsO:(m.rs||[{},{}])[1],dir:dir(0),dirO:dir(1),pt:m.pt||[{},{}],pl:pls});
  for(const kk of Object.keys(D))if(+kk<k-1)delete D[kk];}
// ---- Centrum danych ----
const DC_TABS=[['ov','Przegląd'],['rot','Ustawienia\u2060'],['att','Atak'],['srv','Zagrywka i przyjęcie'],['def','Blok i obrona'],['ms','Mecze']];
const WING_N={L4:'Lewe skrzydło (strefa 4)',R2:'Prawe skrzydło (strefa 2)',M:'Środek / pipe'};const DIR_N={cross:'skos',line:'prosta',tip:'kiwka',midS:'krótka / prosto',midL:'środek w lewo',midR:'środek w prawo',free:'wolna piłka'};
function dcMs(){const s=S();const D=SAVE.dc||{};const n=ui.dcS||s.n;let ms=((D[n]||{}).ms||[]).slice();const f=ui.dcF||'all';
  if(f==='liga')ms=ms.filter(x=>x.kind!=='spar');else if(f==='spar')ms=ms.filter(x=>x.kind==='spar');else if(f==='last5')ms=ms.slice(-5);return ms;}
function dcSum(ms,k){const o={};for(const m of ms)for(const x of STK)o[x]=(o[x]||0)+(m[k][x]||0);return o;}
const dpc=(a,b)=>b?Math.round(a/b*100):null;const pcs=v=>v==null?'–':v+'%';
function pcCol(v,lo,hi){if(v==null)return '';return v>=hi?'good':v<=lo?'bad':'';}
function dcRot(ms,key){const o={};for(const m of ms)for(const z in (m[key]||{})){const a=m[key][z],e=o[z]||(o[z]=[0,0,0,0]);for(let i=0;i<4;i++)e[i]+=a[i];}return o;}
function dcDir(ms,key){const o={};for(const m of ms)for(const k in (m[key]||{})){const e=o[k]||(o[k]={});for(const r in m[key][k])e[r]=(e[r]||0)+m[key][k][r];}return o;}
function dcPl(ms){const o={};for(const m of ms)for(const row of m.pl){const id=row[0];const e=o[id]||(o[id]={m:0,r:0});e.m++;e.r+=row[row.length-1];STK.forEach((x,i)=>e[x]=(e[x]||0)+row[i+1]);}return o;}
function dataView(){const s=S();const ms=dcMs();const tab=ui.dcT||'ov';const D=SAVE.dc||{};const seasons=Object.keys(D).map(Number).sort((a,b)=>b-a);
  const head=`<div class="ptabs">${DC_TABS.map(([k,l])=>`<button class="tabb ${tab===k?'on':''}" onclick="ui.dcT='${k}';render()">${l}</button>`).join('')}<span class="sp"></span>
    <select onchange="ui.dcF=this.value;render()">${[['all','Wszystkie mecze'],['liga','Liga i play-off'],['spar','Sparingi'],['last5','Ostatnie 5']].map(([v,l])=>`<option value="${v}" ${(ui.dcF||'all')===v?'selected':''}>${l}</option>`).join('')}</select>
    ${seasons.length>1?`<select onchange="ui.dcS=+this.value;render()">${seasons.map(n=>`<option value="${n}" ${(ui.dcS||s.n)===n?'selected':''}>Sezon ${sLabel(n)}</option>`).join('')}</select>`:''}</div>`;
  if(!ms.length)return `${head}<div class="card"><p class="mut">Brak danych. Statystyki pojawią się po rozegraniu pierwszego meczu (od tej wersji gry).</p></div>`;
  const body=tab==='rot'?dcRotView(ms):tab==='att'?dcAttView(ms):tab==='srv'?dcSrvView(ms):tab==='def'?dcDefView(ms):tab==='ms'?dcMatchesView(ms):dcOverview(ms);
  return head+body;}
function dcOverview(ms){const T=dcSum(ms,'T'),O=dcSum(ms,'O');const w=ms.filter(m=>m.won).length;const sets=ms.reduce((a,m)=>a+m.sets,0);const rs=dcRot(ms,'rs');let so=[0,0],bp=[0,0];for(const z in rs){so[0]+=rs[z][1];so[1]+=rs[z][0];bp[0]+=rs[z][3];bp[1]+=rs[z][2];}
  const eff=T.att?Math.round((T.kill-T.attErr-T.blocked)/T.att*100):null;
  const pts=i=>{const p={};for(const m of ms)for(const k in m.pt[i])p[k]=(p[k]||0)+m.pt[i][k];const g={'Atak':(p.kill||0)+(p.blockout||0),'Blok':p.block||0,'Asy':p.ace||0,'Błędy rywala':(p.serr||0)+(p.attErr||0)+(p.setErr||0)+(p.mix||0)+(p.f3m||0)+(p.netTouch||0)};const tot=Object.values(g).reduce((a,b)=>a+b,0)||1;
    return Object.entries(g).map(([l,v])=>`<div class="dcbar"><span>${l}</span><i><b style="width:${v/tot*100}%"></b></i><em>${v} <small class="mut">(${Math.round(v/tot*100)}%)</small></em></div>`).join('');};
  const kp=(l,v,sub,cls)=>`<div><span>${l}</span><b class="${cls||''}">${v}</b><small>${sub||''}</small></div>`;
  return `<div class="kstrip">${kp('Bilans',`${w}–${ms.length-w}`,`${ms.length} meczów · ${sets} setów`)}${kp('Skuteczność ataku',pcs(dpc(T.kill,T.att)),`rywale ${pcs(dpc(O.kill,O.att))}`,pcCol(dpc(T.kill,T.att),40,50))}${kp('Efektywność ataku',eff==null?'–':eff+'%','(punkty − błędy − bloki) / ataki',pcCol(eff,25,35))}${kp('Side-out',pcs(dpc(so[0],so[1])),'punkty po przyjęciu',pcCol(dpc(so[0],so[1]),55,65))}${kp('Break-point',pcs(dpc(bp[0],bp[1])),'punkty przy naszej zagrywce',pcCol(dpc(bp[0],bp[1]),33,42))}</div>
   <div class="kstrip">${kp('Bloki na set',(T.blk/sets).toFixed(2).replace('.',','),`rywale ${(O.blk/sets).toFixed(2).replace('.',',')}`)}${kp('Asy na set',(T.ace/sets).toFixed(2).replace('.',','),`błędy zagrywki ${(T.srvErr/sets).toFixed(1).replace('.',',')}/set`)}${kp('Przyjęcie pozytywne',pcs(dpc(T.recPos,T.rec)),`rywale ${pcs(dpc(O.recPos,O.rec))}`,pcCol(dpc(T.recPos,T.rec),45,55))}${kp('Obrony na set',(T.dig/sets).toFixed(1).replace('.',','),`rywale ${(O.dig/sets).toFixed(1).replace('.',',')}`)}${kp('Po bloku / siatka / 3 m',`${T.bout} / ${T.ne} / ${T.e3}`,'punkty po bloku / błędy siatki / błędy 3 m')}</div>
   <div class="sgrid2"><div class="card"><h2>Jak zdobywamy punkty</h2>${pts(0)}</div><div class="card"><h2>Jak tracimy punkty</h2>${pts(1)}</div></div>
   ${dcMatchesView(ms.slice(-8).reverse(),'Ostatnie mecze')}`;}
function dcRotView(ms){const rs=dcRot(ms,'rs');const t=myTeam();const lu=myLineup();const n0=startRot();
  const rows=[1,6,5,4,3,2].map(z=>{const a=rs[z]||[0,0,0,0];return {z,so:dpc(a[1],a[0]),bp:dpc(a[3],a[2]),nr:a[0],ns:a[2]};});
  const score=r=>(r.so==null?50:r.so)*0.6+(r.bp==null?35:r.bp)*0.4;const valid=rows.filter(r=>r.nr+r.ns>=10);const best=valid.slice().sort((a,b)=>score(b)-score(a))[0];
  const sel=ui.dcRot||zoneOfRot(n0);const n=rotOfZone(sel);
  const mini=`<div class="lcourt mini"><div class="fmnet">siatka</div><div class="lcgrid">${[4,3,2,5,6,1].map(z=>{const k=keyAtZone(z,n);const p=t.players.find(x=>x.id===lu[k]);return `<div class="mz ${k==='R'?'set':''}"><span class="lczn">${z}</span>${p?pFace(p,30):''}<b>${p?esc(p.last):'?'}</b><small>${SLOT_LAB[k]}</small></div>`;}).join('')}</div></div>`;
  return `<div class="dcrot"><div class="card"><div class="tsec" style="margin-top:0">Rekomendacja sztabu</div><h2 style="font-size:30px">${best?STL(`Zaczynaj w R${best.z}`,`Start in R${best.z}`):STL('Za mało danych','Not enough data')}</h2>
    <p class="small mut">${best?STL(`Najlepszy bilans przyjęcia i zagrywki w tym ustawieniu (side-out ${pcs(best.so)}, break-point ${pcs(best.bp)}). Teraz zaczynacie w R${zoneOfRot(n0)}.`,`The best reception and serve record in this rotation (side-out ${pcs(best.so)}, break-point ${pcs(best.bp)}). You currently start in R${zoneOfRot(n0)}.`):STL('Rozegraj kilka meczów, żeby zebrać dane o ustawieniach.','Play a few matches to collect rotation data.')}</p>${best&&rotOfZone(best.z)!==n0?`<button class="btn" onclick="setStartRot(${rotOfZone(best.z)})">${STL('Ustaw start w R','Set start to R')}${best.z}</button>`:''}
    <div class="tw" style="margin-top:12px"><table class="dct"><thead><tr><th class="l">Ustawienie</th><th>Nasze przyjęcie<br><small>side-out</small></th><th>Nasza zagrywka<br><small>break-point</small></th><th>Akcje</th></tr></thead><tbody>
    ${rows.map(r=>`<tr class="clickrow ${sel===r.z?'on':''} ${best&&best.z===r.z?'best':''}" onclick="ui.dcRot=${r.z};render()"><td class="l"><b class="big">R${r.z}</b>${rotOfZone(r.z)===n0?' <span class="mlab" style="--mc:var(--acc)">start</span>':''}<div class="small mut">Rozgrywający w strefie ${r.z}</div></td><td class="${pcCol(r.so,55,65)}"><b class="big">${pcs(r.so)}</b></td><td class="${pcCol(r.bp,33,42)}"><b class="big">${pcs(r.bp)}</b></td><td class="small mut">${r.nr} / ${r.ns}</td></tr>`).join('')}</tbody></table></div>
    <p class="small mut">Side-out: jaki procent akcji wygrywamy po przyjęciu zagrywki rywala. Break-point: jaki procent akcji wygrywamy przy naszej zagrywce. Kliknij ustawienie, żeby zobaczyć ustawienie zawodników.</p></div>
   <div class="card"><div class="tsec" style="margin-top:0">${STL('Nasze R','Our R')}${sel}</div><h2>${STL('Rozgrywający w strefie','Setter in zone')} ${sel}</h2>${mini}<p class="small mut">${n===3||n===4||n===5?'Rozgrywający w pierwszej linii — z przodu atakuje 2 zawodników.':'Rozgrywający w drugiej linii — z przodu atakuje 3 zawodników.'} Libero zastępuje środkowego w drugiej linii.</p><button class="ghost" onclick="go('sklad')">Zmień skład</button></div></div>`;}
function dirTable(o,title,who){const keys=Object.keys(o).filter(k=>!k.endsWith(':free')).sort((a,b)=>Object.values(o[b]).reduce((x,y)=>x+y,0)-Object.values(o[a]).reduce((x,y)=>x+y,0));
  return `<div class="card"><h2>${title}</h2>${keys.length?`<div class="tw"><table><thead><tr><th class="l">Strefa</th><th class="l">Kierunek</th><th>Ataki</th><th>Punkt</th><th>Błąd</th><th>Zablokowany</th><th>Obroniony</th><th class="l">Skuteczność</th></tr></thead><tbody>
   ${keys.map(k=>{const [w,d]=k.split(':');const e=o[k];const n=Object.values(e).reduce((x,y)=>x+y,0);const kl=e.kill||0,er=(e.err||0)+(e.net||0),bl=e.blk||0,dg=(e.dig||0)+(e.wyb||0)+(e.cover||0);const p=dpc(kl,n);
     return `<tr><td class="l">${WING_N[w]||w}</td><td class="l">${DIR_N[d]||d}</td><td>${n}</td><td>${kl}</td><td>${er}</td><td>${bl}</td><td>${dg}</td><td class="l"><span class="dirb"><i style="width:${p||0}%"></i></span> <b class="${who==='me'?pcCol(p,40,50):pcCol(p==null?null:100-p,50,60)}">${pcs(p)}</b></td></tr>`;}).join('')}</tbody></table></div>`:'<p class="mut small">Brak danych.</p>'}</div>`;}
function plName(id){const P=PLAYERS[id];return P?`<button class="link pn" onclick="openPop('${id}')">${esc(P.p.first[0])}. <b>${esc(P.p.last)}</b></button> <small class="mut">${pTag(P.p.pos)}</small>`:'?';}
function dcAttView(ms){const pl=dcPl(ms);const ids=Object.keys(pl).filter(id=>pl[id].att>0).sort((a,b)=>pl[b].att-pl[a].att);const totA=ids.reduce((a,id)=>a+pl[id].att,0)||1;
  return `<div class="card"><h2>Atakujący</h2><div class="tw"><table><thead><tr><th class="l">Zawodnik</th><th>Mecze</th><th>Ataki</th><th>Udział w wystawach</th><th>Punkty</th><th>Skuteczność</th><th>Błędy</th><th>Zablokowany</th><th>Po bloku</th><th>Efektywność</th></tr></thead><tbody>
   ${ids.map(id=>{const e=pl[id];const ef=Math.round((e.kill-e.attErr-e.blocked)/e.att*100);return `<tr><td class="l">${plName(id)}</td><td>${e.m}</td><td>${e.att}</td><td><span class="kbar"><i style="width:${e.att/totA*100}%;background:var(--acc)"></i></span> ${Math.round(e.att/totA*100)}%</td><td>${e.kill}</td><td class="${pcCol(dpc(e.kill,e.att),40,50)}"><b>${pcs(dpc(e.kill,e.att))}</b></td><td>${e.attErr}</td><td>${e.blocked}</td><td>${e.bout}</td><td class="${pcCol(ef,25,35)}"><b>${ef}%</b></td></tr>`;}).join('')}</tbody></table></div>
   <p class="small mut">Efektywność = (punkty − błędy − zablokowane) / ataki. Dobra: powyżej 35%.</p></div>${dirTable(dcDir(ms,'dir'),'Nasze ataki: strefy i kierunki','me')}`;}
function dcSrvView(ms){const pl=dcPl(ms);const T=dcSum(ms,'T'),O=dcSum(ms,'O');const sv=Object.keys(pl).filter(id=>pl[id].srv>0).sort((a,b)=>pl[b].ace-pl[a].ace||pl[b].srv-pl[a].srv);const rc=Object.keys(pl).filter(id=>pl[id].rec>0).sort((a,b)=>pl[b].rec-pl[a].rec);
  const cmp=(l,a,b)=>`<tr><td class="l">${l}</td><td><b>${a}</b></td><td><b>${b}</b></td></tr>`;
  return `<div class="card"><h2>Drużyna kontra rywale</h2><div class="tw"><table class="cmp"><thead><tr><th class="l"></th><th>My</th><th>Rywale</th></tr></thead><tbody>${cmp('Zagrywki',T.srv,O.srv)}${cmp('Asy',T.ace,O.ace)}${cmp('Błędy zagrywki',T.srvErr,O.srvErr)}${cmp('Przyjęcia',T.rec,O.rec)}${cmp('Przyjęcie pozytywne',pcs(dpc(T.recPos,T.rec)),pcs(dpc(O.recPos,O.rec)))}${cmp('Błędy przyjęcia',T.recErr,O.recErr)}</tbody></table></div></div>
  <div class="sgrid2"><div class="card"><h2>Zagrywka</h2><div class="tw"><table><thead><tr><th class="l">Zawodnik</th><th>Zagr.</th><th>Asy</th><th>Błędy</th><th>As %</th><th>Błąd %</th></tr></thead><tbody>${sv.map(id=>{const e=pl[id];return `<tr><td class="l">${plName(id)}</td><td>${e.srv}</td><td>${e.ace}</td><td>${e.srvErr}</td><td>${pcs(dpc(e.ace,e.srv))}</td><td class="${dpc(e.srvErr,e.srv)>15?'bad':''}">${pcs(dpc(e.srvErr,e.srv))}</td></tr>`;}).join('')}</tbody></table></div></div>
   <div class="card"><h2>Przyjęcie</h2><div class="tw"><table><thead><tr><th class="l">Zawodnik</th><th>Przyj.</th><th>Pozytywne</th><th>Błędy</th></tr></thead><tbody>${rc.map(id=>{const e=pl[id];return `<tr><td class="l">${plName(id)}</td><td>${e.rec}</td><td class="${pcCol(dpc(e.recPos,e.rec),45,55)}"><b>${pcs(dpc(e.recPos,e.rec))}</b></td><td>${e.recErr}</td></tr>`;}).join('')}</tbody></table></div></div></div>`;}
function dcDefView(ms){const pl=dcPl(ms);const ids=Object.keys(pl).filter(id=>pl[id].blk+pl[id].dig+(pl[id].ne||0)>0).sort((a,b)=>(pl[b].blk*3+pl[b].dig)-(pl[a].blk*3+pl[a].dig));const sets=ms.reduce((a,m)=>a+m.sets,0);
  const o=dcDir(ms,'dirO');let worst=null;for(const k in o){const n=Object.values(o[k]).reduce((x,y)=>x+y,0);if(n<15||k.endsWith(':free'))continue;const p=(o[k].kill||0)/n;if(!worst||p>worst.p)worst={k,p,n};}
  return `<div class="card"><h2>Blok i obrona — zawodnicy</h2><div class="tw"><table><thead><tr><th class="l">Zawodnik</th><th>Bloki</th><th>Bloki / set</th><th>Obrony</th><th>Siatka w bloku</th></tr></thead><tbody>${ids.map(id=>{const e=pl[id];return `<tr><td class="l">${plName(id)}</td><td>${e.blk}</td><td>${(e.blk/Math.max(1,sets)).toFixed(2).replace('.',',')}</td><td>${e.dig}</td><td class="${e.ne?'bad':''}">${e.ne}</td></tr>`;}).join('')}</tbody></table></div></div>
   ${worst?`<div class="card tmsg no">Najsłabiej bronimy: <b>${WING_N[worst.k.split(':')[0]]}, ${DIR_N[worst.k.split(':')[1]]}</b> — rywale kończą ${Math.round(worst.p*100)}% takich ataków (${worst.n} prób). Rozważ ustawienie bloku w Taktyce, żeby zamknąć ten kierunek.</div>`:''}
   ${dirTable(o,'Ataki rywali przeciwko nam: strefy i kierunki','opp')}`;}
function dcMatchesView(ms,title){return `<div class="card"><h2>${title||'Mecze'}</h2><div class="tw"><table><thead><tr><th class="l">Data</th><th class="l">Rywal</th><th>Wynik</th><th>Atak</th><th>Bloki</th><th>Asy</th><th>Błędy</th><th>Przyjęcie+</th><th class="l">Najlepszy</th></tr></thead><tbody>
  ${(title?ms:ms.slice().reverse()).map(m=>{const T=m.T;const best=m.pl.slice().sort((a,b)=>b[b.length-1]-a[a.length-1])[0];return `<tr><td class="l">${fmtShort(m.d)} <small class="mut">${m.kind==='spar'?'sparing':m.kind==='po'?'play-off':''}</small></td><td class="l">${tDot(m.op)}${esc(TEAMS[m.op].name)} <small class="mut">${m.home?'dom':'wyjazd'}</small></td><td class="${m.won?'good':'bad'}"><b>${m.sw[0]}:${m.sw[1]}</b></td><td>${pcs(dpc(T.kill,T.att))}</td><td>${T.blk}</td><td>${T.ace}</td><td>${T.attErr+T.srvErr}</td><td>${pcs(dpc(T.recPos,T.rec))}</td><td class="l">${best?plName(best[0])+` <b>${fx1(best[best.length-1])}</b>`:''}</td></tr>`;}).join('')}</tbody></table></div></div>`;}

// ================= DANE O RYWALACH (bieżący sezon) =================
// Po każdym meczu ze statystykami zapisujemy, jak grała każda drużyna. Odprawa przed meczem korzysta z tych liczb.
// S().sc[ti] = {m, tot, mid, pipe, w:{L4:[skos,prosta,kiwka],R2:[...]}, wa:{L4:{id:n},R2:{id:n}}, md:[prosto,w lewo,w prawo], rec:{id:[przyjęcia,pozytywne,idealne]}}
function RSC(){const s=S();return s?(s.sc||(s.sc={})):{};}
function scoutAfterMatch(m){try{if(!m||!m.sides)return;const ds=m.dirStats||[];
  m.sides.forEach((sd,i)=>{const ti=sd.team&&sd.team.idx;if(ti==null||ti<0)return;const o=RSC()[ti]||(RSC()[ti]={m:0,tot:0,mid:0,pipe:0,w:{L4:[0,0,0],R2:[0,0,0]},wa:{L4:{},R2:{}},md:[0,0,0],rec:{}});
    o.m++;for(const d of ds){if(d.i!==i||d.d==='free')continue;o.tot++;const P=PLAYERS[d.id];const pos=P?P.p.pos:'';
      if(pos==='S')o.mid++;else if(pos==='P'&&d.w==='M')o.pipe++;
      if(d.w==='L4'||d.w==='R2'){const k=d.d==='cross'?0:d.d==='line'?1:d.d==='tip'?2:-1;if(k>=0){o.w[d.w][k]++;o.wa[d.w][d.id]=(o.wa[d.w][d.id]||0)+1;}}
      else if(/^mid/.test(d.d))o.md[{midS:0,midL:1,midR:2}[d.d]]++;}
    for(const p of sd.pl){const x=p.st;if(!x||!x.rec)continue;const r=o.rec[p.id]||(o.rec[p.id]=[0,0,0]);r[0]+=x.rec;r[1]+=x.recPos||0;r[2]+=x.recPerf||0;}});}catch(e){console.error(e);}}
// dokładność zależy od analityka: liczby z błędem i ile rad dostajemy
function scAcc(){const an=typeof anaSkill==='function'?anaSkill():0;return an>=15?{err:2,lv:3}:an>=10?{err:5,lv:2}:an>=6?{err:8,lv:1}:{err:12,lv:0};}
function scNoise(seed,err){let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))|0;return ((Math.abs(h)%1000)/1000*2-1)*err;}
function scPct(v,seed){const a=scAcc();return clamp(Math.round(v*100+scNoise(seed+'|'+today(),a.err)),0,100);}
function scConf(n){return n>=6?'':(typeof LANG!=='undefined'&&LANG==='en')?(n>=3?' (data from '+n+' matches)':' (little data — '+n+' '+(n===1?'match':'matches')+')'):(n>=3?' (dane z '+n+' meczów)':' (mało danych — '+n+' '+(n===1?'mecz':'mecze')+')');}
// rady oparte na danych z sezonu; zwraca null, gdy jeszcze nie ma danych o rywalu
function preTipsData(opI){const o=RSC()[opI];if(!o||!o.m)return null;const out=[];const t=myTac();const A=scAcc();const op=TEAMS[opI];const cf=scConf(o.m);
  const inT=id=>op.players.some(p=>String(p.id)===String(id)&&!(p.inj>0));const nmP=id=>{const P=PLAYERS[id];return P?P.p.last:'?';};
  // 1. przyjęcie: najsłabszy przyjmujący (nie libero) wg pozytywnego przyjęcia
  const rs=Object.entries(o.rec).filter(([id,r])=>r[0]>=Math.max(6,o.m*4)&&inT(id)&&PLAYERS[id]&&PLAYERS[id].p.pos!=='L').map(([id,r])=>[id,r[1]/r[0],r[0]]).sort((a,b)=>a[1]-b[1]);
  if(rs.length>=2&&rs[1][1]-rs[0][1]>=0.05){const [id,v,n]=rs[0];const v2=rs[1][1];
    out.push({g:'Zagrywka',t:`Zagrywaj w zawodnika: ${nmP(id)}.`,why:`W tym sezonie przyjmuje pozytywnie ${Math.round(v*100)}% zagrywek (${n} przyjęć), najmniej w drużynie — następny ma ${Math.round(v2*100)}%${cf}.`,on:String(t.tgt)===String(id),btn:'Zastosuj',act:`preSet('tgt','${id}')`,ev:{k:'tgt',id}});}
  if(A.lv>=1){
    // 2. kierunki ataku ze skrzydeł → blok
    for(const [w,key,side] of [['L4','blkR','prawej'],['R2','blkL','lewej']]){const a=o.w[w];const n=a[0]+a[1];if(n<12)continue;const c=a[0]/n;const best=c>=0.6?0:c<=0.4?2:null;
      const top=Object.entries(o.wa[w]).sort((x,y)=>y[1]-x[1])[0];const who=top?nmP(top[0]):'';
      if(best==null||(t[key]??1)===best)continue;const pc=scPct(best===0?c:1-c,w+opI);
      out.push({g:'Blok',t:`Blok „${BLK_OPT[best][0].toLowerCase()}” na ${side} stronie siatki.`,why:`Ataki rywala z ${w==='L4'?'lewego':'prawego'} skrzydła${who?' (głównie '+who+')':''} idą w ok. ${pc}% ${best===0?'po skosie':'po prostej'} (${n} ataków)${cf}.`,btn:'Zastosuj',act:`preSet('${key}',${best})`,ev:{k:key,w,dir:best===0?'cross':'line'}});}
    // 3. środek: udział i kierunek krótkiej
    const mT=o.md[0]+o.md[1]+o.md[2];const share=o.tot?o.mid/o.tot:0;
    if(mT>=10){const arr=[[0,o.md[0],'prosto'],[2,o.md[1],'skos na strefę 5'],[3,o.md[2],'skos na strefę 1']].sort((x,y)=>y[1]-x[1]);const b=arr[0];const sh=b[1]/mT;
      if(sh>=0.5&&(t.blkM??1)!==b[0])out.push({g:'Blok',t:`Blok środkowy: „${MID_OPT[b[0]][0].toLowerCase()}”.`,why:`Rywal gra środkiem ok. ${scPct(share,'mid'+opI)}% piłek, a krótkie kończy głównie ${b[2]} (ok. ${scPct(sh,'md'+opI)}%)${cf}.`,btn:'Zastosuj',act:`preSet('blkM',${b[0]})`,ev:{k:'blkM'}});}
    // 4. kiwki
    if(A.lv>=2){const tp=o.w.L4[2]+o.w.R2[2],wn=o.w.L4[0]+o.w.L4[1]+o.w.R2[0]+o.w.R2[1]+tp;if(wn>=20&&tp/wn>=0.12&&!(t.tipL||t.tipR))out.push({g:'Obrona',t:'Włącz asekurację kiwki na skrzydłach.',why:`Rywal kiwa ok. ${scPct(tp/wn,'tip'+opI)}% ataków ze skrzydeł — więcej niż typowe 8%${cf}.`,btn:'Zastosuj',act:`preSet('tipL',1);preSet('tipR',1)`});}
    // 5. pipe
    if(A.lv>=2&&o.tot>=30&&o.pipe/o.tot>=0.12)out.push({g:'Rywal',t:`Rywal często gra pipe (ok. ${scPct(o.pipe/o.tot,'pipe'+opI)}% ataków).`,why:'Atak z drugiej linii ze strefy 6 — środkowy blokujący musi zostać na środku, a obrona w strefie 6 głębiej.'});}
  else out.push({g:'Analiza',t:'Bez dobrego analityka znamy tylko przyjęcie rywala.',why:'Analityk (Sztab) z umiejętnością 6+ policzy, w które kierunki atakuje rywal, i podpowie ustawienie bloku. 10+ dokładniej, 15+ najdokładniej.'});
  return out;}
// zapamiętanie zastosowanych rad, żeby po meczu je rozliczyć
function preRemember(ev){if(!ev||window._dlgPrep)return;const c=typeof myNext==='function'?myNext():null;if(!c)return;const op=c.h===SAVE.team?c.a:c.h;const P=SAVE.preAp&&SAVE.preAp.op===op&&SAVE.preAp.d===today()?SAVE.preAp:(SAVE.preAp={op,d:today(),it:[]});
  if(!P.it.some(x=>x.k===ev.k))P.it.push(ev);save();}
// po meczu: czy rady zadziałały
function preEvaluate(m){const P=SAVE.preAp;if(!P||!m||!m.sides)return;SAVE.preAp=null;const me=m.sides.findIndex(s=>s.team.idx===SAVE.team);if(me<0)return;const op=m.sides[1-me];if(op.team.idx!==P.op)return;
  const L=[];const ds=m.dirStats||[];
  for(const e of P.it){
    if(e.k==='tgt'){const p=op.pl.find(x=>String(x.id)===String(e.id));if(p&&p.st.rec){const bad=p.st.rec-(p.st.recPos||0);L.push(`Zagrywka w ${p.last}: przyjął ${p.st.rec} zagrywek, ${bad} źle lub z błędem (${Math.round(bad/p.st.rec*100)}%).`);}else if(p)L.push(`Zagrywka w ${p.last}: rywal go schował — prawie nie przyjmował.`);}
    else if(e.k==='blkR'||e.k==='blkL'){const xs=ds.filter(d=>d.i!==me&&d.w===e.w&&(d.d==='cross'||d.d==='line'));if(xs.length){const inD=xs.filter(d=>d.d===e.dir).length;const kills=xs.filter(d=>d.r==='kill').length;const stop=xs.filter(d=>d.r==='blk'||d.r==='dig'||d.r==='wyb').length;
      L.push(`Blok na ${e.w==='L4'?'lewe':'prawe'} skrzydło rywala: ${xs.length} ataków, ${inD} w zamknięty kierunek; skończyli ${kills}, zatrzymaliśmy lub podbiliśmy ${stop}.`);}}
    else if(e.k==='blkM'){const xs=ds.filter(d=>d.i!==me&&/^mid/.test(d.d));if(xs.length){const k=xs.filter(d=>d.r==='kill').length;L.push(`Blok na środek: rywal zaatakował krótką ${xs.length} razy, skończył ${k} (${Math.round(k/xs.length*100)}%).`);}}
    else if(e.k==='serve'){const sv=m.sides[me].pl.reduce((a,p)=>[a[0]+(p.st.ace||0),a[1]+(p.st.srvErr||0),a[2]+(p.st.srv||0)],[0,0,0]);L.push(`Zagrywka: ${sv[0]} asów i ${sv[1]} błędów na ${sv[2]} zagrywek.`);}
    else if(e.k==='distQ'){const xs=ds.filter(d=>d.i===me&&d.d!=='free');const mid=xs.filter(d=>{const P=PLAYERS[d.id];return P&&P.p.pos==='S';});if(mid.length){const k=mid.filter(d=>d.r==='kill').length;L.push(`Gra środkiem: ${mid.length} ataków środkowych, skończonych ${k} (${Math.round(k/mid.length*100)}%).`);}}}
  if(!L.length)return;const from=typeof asyName==='function'?asyName():'Asystent';const won=m.winner===me;
  sendMail({cat:'mecz',from,t:'Rozliczenie odprawy',s:L[0].slice(0,90),b:{type:'text',x:`Jak zadziałały rady z odprawy przed meczem (${won?'wygrana':'porażka'} ${m.sets.filter(s=>s[me]>s[1-me]).length}:${m.sets.filter(s=>s[me]<s[1-me]).length}):\n\n• `+L.join('\n• ')},act:0});}
