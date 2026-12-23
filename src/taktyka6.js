// ================= TAKTYKA: plany na rywali, przyjęcie we wszystkich ustawieniach, instrukcje warunkowe; CENTRUM DANYCH: trend formy, mapa ataku, na tle ligi =================
// SAVE.tPlan = {idx rywala: {tac, d}} — zapisany plan taktyczny; SAVE.tPlanOff = 1 wyłącza automatyczne wczytywanie przed meczem.
// myTac().rcv = [0..2 ×6] — przyjęcie w ustawieniach R1–R6 (0 standard, 1 libero szerzej, 2 odciążony przyjmujący z pierwszej linii).
// myTac().ci = [{c, a:{serve?, dist?}}] — instrukcje warunkowe (do 4), sprawdzane przed każdą akcją Twojego meczu.
const T6=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;

// ---------- grupa „Plany i ustawienia” w zakładce Taktyka ----------
{const _tv=tacticsView;tacticsView=function(){const g=ui.tacG||'srv';let h;
  if(g==='plan'){ui.tacG='more';try{h=_tv.apply(this,arguments);}finally{ui.tacG='plan';}const e=h.indexOf('</div></div>');h=(e>=0?h.slice(0,e+12):'').replace(/class="tabb on"/g,'class="tabb"')+tpCard()+ciCard()+rcvCard();}
  else h=_tv.apply(this,arguments);
  const b=`<button class="tabb ${g==='plan'?'on':''}" onclick="ui.tacG='plan';render()">${T6('Plany i ustawienia','Plans & rotations')}</button>`;const e=h.indexOf('</div></div>');if(e>=0)h=h.slice(0,e)+b+h.slice(e);
  const nx=tpNextOpp();if(nx!=null&&tpGet(nx)&&!SAVE.tPlanOff&&g!=='plan'){const i=h.indexOf('</div></div>');if(i>=0)h=h.slice(0,i+12)+`<div class="card tpnote">📋 ${T6(`Na najbliższy mecz z <b>${tName(nx)}</b> wczytany zostanie zapisany plan taktyczny. Zmiany tutaj dotyczą taktyki podstawowej.`,`Your saved game plan will be loaded for the next match against <b>${tName(nx)}</b>. Changes here affect your default tactics.`)} <button class="link" onclick="ui.tacG='plan';render()">${T6('Zobacz plan','View plan')}</button></div>`+h.slice(i+12);}
  return h;};}

// ---------- PLAN NA RYWALA ----------
function TPLAN(){return SAVE.tPlan||(SAVE.tPlan={});}
function tpGet(ti){return TPLAN()[ti]||null;}
function tpNextOpp(){try{const c=myNext();if(!c||c.kind==='nt')return null;const op=c.h===SAVE.team?c.a:c.h;return op!=null&&TEAMS[op]?op:null;}catch(e){return null;}}
function tpCopy(t){const o=JSON.parse(JSON.stringify(t||{}));delete o.tgt;delete o.tgtOnce;return o;}
function tpSum(t){const sv=SERVE_OPT[t.serve!=null?t.serve:1],ds=DIST_OPT[t.dist||0];const n=(t.ci||[]).length;return `${T6('zagrywka','serve')}: ${esc(sv?sv[0]:'?')} · ${T6('rozegranie','setting')}: ${esc(ds?ds[0]:'?')}${t.startRot?` · ${T6('start','start')} R${zoneOfRot(t.startRot%6)}`:''}${n?` · ${n} ${T6('instr. warunkowe','conditional instr.')}`:''}`;}
function tpSave(ti){ti=+ti;if(!(ti>=0)||!TEAMS[ti])return;TPLAN()[ti]={tac:tpCopy(myTac()),d:today()};save();render();}
function tpDel(ti){delete TPLAN()[ti];save();render();}
function tpLoad(ti){const P=tpGet(ti);if(!P)return;const keep=myTac();for(const k of Object.keys(keep))if(k!=='tgt'&&k!=='tgtOnce')delete keep[k];Object.assign(keep,tpCopy(P.tac));save();ui.tacG='srv';render();}
function tpCard(){const nx=tpNextOpp();const P=TPLAN();const lg=lgIds(myLg()).filter(i=>i!==SAVE.team);const ids=[...new Set((nx!=null?[nx]:[]).concat(lg).concat(Object.keys(P).map(Number)))].filter(i=>TEAMS[i]);
  const rows=Object.keys(P).map(Number).filter(i=>TEAMS[i]).sort((a,b)=>(b===nx)-(a===nx)||TEAMS[a].name.localeCompare(TEAMS[b].name));
  return `<div class="card"><h2>${T6('Plan na rywala','Opponent game plan')}${tipQ(T6('Zapisz obecną taktykę jako plan na konkretnego rywala. Przed meczem z nim plan wczyta się sam — tylko na ten mecz, Twoja taktyka podstawowa się nie zmienia.','Save your current tactics as a plan for a specific opponent. It loads automatically before the match against them — for that match only; your default tactics stay unchanged.'))}</h2>
   ${nx!=null?`<p class="small">${T6('Najbliższy rywal','Next opponent')}: ${tDot(nx)}<b>${tName(nx)}</b> — ${tpGet(nx)?`<span class="good">${T6('plan zapisany','plan saved')}</span>`:`<span class="mut">${T6('bez planu','no plan')}</span>`}</p>`:''}
   <div class="row wrap" style="gap:8px"><select id="tpSel">${ids.map(i=>`<option value="${i}" ${i===nx?'selected':''}>${esc(TEAMS[i].name)}${P[i]?' ✓':''}</option>`).join('')}</select><button class="btn" onclick="tpSave(document.getElementById('tpSel').value)">💾 ${T6('Zapisz obecną taktykę jako plan','Save current tactics as plan')}</button>
    <label class="mopt"><input type="checkbox" ${SAVE.tPlanOff?'':'checked'} onchange="SAVE.tPlanOff=this.checked?0:1;save();render()"> ${T6('wczytuj plan automatycznie przed meczem','load the plan automatically before the match')}</label></div>
   ${rows.length?`<div class="tw" style="margin-top:10px"><table><thead><tr><th class="l">${T6('Rywal','Opponent')}</th><th class="l">${T6('Plan','Plan')}</th><th>${T6('Zapisany','Saved')}</th><th></th></tr></thead><tbody>${rows.map(i=>`<tr class="${i===nx?'starter':''}"><td class="l">${tDot(i)}<b>${tName(i)}</b>${i===nx?` <span class="tag">${T6('najbliższy','next')}</span>`:''}</td><td class="l small">${tpSum(P[i].tac)}</td><td class="small">${fmtDMY(P[i].d)}</td><td><button class="link small" onclick="tpLoad(${i})">${T6('Ustaw jako podstawową','Make default')}</button> · <button class="link small" onclick="tpDel(${i})">${T6('Usuń','Delete')}</button></td></tr>`).join('')}</tbody></table></div>`:`<p class="small mut" style="margin-top:8px">${T6('Nie masz jeszcze zapisanych planów. Ustaw taktykę pod rywala (zagrywka, rozegranie, blok, instrukcje warunkowe) i zapisz ją tutaj.','No saved plans yet. Set your tactics for an opponent (serve, setting, block, conditional instructions) and save them here.')}</p>`}</div>`;}
{const _bm=buildMatch;buildMatch=function(ctx){const m=_bm.apply(this,arguments);try{if(m&&ctx&&ctx.kind!=='nt'&&!SAVE.tPlanOff){const op=ctx.h===SAVE.team?ctx.a:ctx.h;const P=tpGet(op);const sd=m.sides[0];
  if(P&&sd&&sd.team&&sd.team.idx===SAVE.team){Object.assign(sd.tactics,tpCopy(P.tac));if(m.setNo===1&&m.score[0]+m.score[1]===0)sd.rot=baseRot(sd.tactics);m.tPlan=op;m.log.push({t:`📋 ${T6(`Wczytano plan taktyczny na ${esc(TEAMS[op].name)}.`,`Game plan for ${esc(TEAMS[op].name)} loaded.`)}`,c:'sys'});}}}catch(e){console.error(e);}return m;};}

// ---------- INSTRUKCJE WARUNKOWE ----------
const CI_C=[['trail3','przegrywamy seta różnicą 3+ pkt','we trail the set by 3+'],['lead5','prowadzimy w secie różnicą 5+ pkt','we lead the set by 5+'],['end','końcówka seta na styku (od 20 pkt, w tie-breaku od 10)','tight set ending (from 20, from 10 in the tie-break)'],['tb','tie-break','tie-break'],['setDown','przegrywamy w setach','we trail in sets'],['setUp','prowadzimy w setach','we lead in sets']];
function ciList(){const t=myTac();return t.ci||(t.ci=[]);}
function ciAdd(){const L=ciList();if(L.length>=4)return;L.push({c:'trail3',a:{serve:2}});save();render();}
function ciDel(i){ciList().splice(i,1);save();render();}
function ciSetC(i,v){const r=ciList()[i];if(r){r.c=v;save();render();}}
function ciSetA(i,k,v){const r=ciList()[i];if(!r)return;r.a=r.a||{};if(v==='')delete r.a[k];else r.a[k]=+v;save();render();}
function ciMove(i,d){const L=ciList();const j=i+d;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];save();render();}
function ciMatch(m,i,c){const my=m.score[i],op=m.score[1-i],tb=m.setNo===5;
  switch(c){case 'trail3':return op-my>=3;case 'lead5':return my-op>=5;case 'end':return Math.max(my,op)>=(tb?10:20)&&Math.abs(my-op)<=2;case 'tb':return tb;case 'setDown':return m.setsWon[1-i]>m.setsWon[i];case 'setUp':return m.setsWon[i]>m.setsWon[1-i];}return false;}
function ciTxt(r){const c=CI_C.find(x=>x[0]===r.c);const a=r.a||{};const parts=[];if(a.serve!=null&&SERVE_OPT[a.serve])parts.push(T6('zagrywka','serve')+': '+SERVE_OPT[a.serve][0].toLowerCase());if(a.dist!=null&&DIST_OPT[a.dist])parts.push(T6('rozegranie','setting')+': '+DIST_OPT[a.dist][0].toLowerCase());
  return `${T6('Gdy','When')} ${c?T6(c[1],c[2]):'?'} → ${parts.join(', ')||T6('bez zmian','no change')}`;}
function ciApply(m){if(!m||m.over||SAVE.team==null)return;const i=m.sides.findIndex(s=>s.team&&s.team.idx===SAVE.team);if(i<0)return;const sd=m.sides[i];const R=sd.tactics.ci||[];if(!R.length&&!m._ciB)return;
  const B=m._ciB||(m._ciB={serve:sd.tactics.serve,dist:sd.tactics.dist||0});const L=m._ciL||(m._ciL={});
  for(const k of ['serve','dist'])if(L[k]!=null&&sd.tactics[k]!==L[k])B[k]=sd.tactics[k];// zmiana ręczna w trakcie meczu staje się nową bazą
  const act=R.findIndex(r=>ciMatch(m,i,r.c));const want={serve:B.serve,dist:B.dist};if(act>=0)for(const k of ['serve','dist'])if(R[act].a&&R[act].a[k]!=null)want[k]=R[act].a[k];
  for(const k of ['serve','dist']){sd.tactics[k]=want[k];L[k]=want[k];}
  const prev=m._ciA==null?-1:m._ciA;if(act!==prev){m._ciA=act;m.ciN=(m.ciN||0)+(act>=0?1:0);if(!m.quick)m.log.push({t:act>=0?`📋 ${T6('Instrukcja','Instruction')}: ${esc(ciTxt(R[act]))}`:`📋 ${T6('Instrukcja przestała obowiązywać — wracamy do podstawowych ustawień.','Instruction no longer applies — back to the base settings.')}`,c:'sys'});}}
{const _dr=doRally;doRally=function(m){try{ciApply(m);}catch(e){console.error(e);}return _dr.apply(this,arguments);};}
function ciCard(){const L=ciList();const opt=(arr,cur,none)=>`<option value="" ${cur==null?'selected':''}>${none}</option>`+arr.map(([l],j)=>`<option value="${j}" ${cur===j?'selected':''}>${esc(l)}</option>`).join('');
  return `<div class="card"><div class="row"><h2>${T6('Instrukcje warunkowe','Conditional instructions')}${tipQ(T6('Asystent zmienia zagrywkę i rozegranie, gdy w meczu zajdzie dana sytuacja, a potem wraca do podstawowych ustawień. Liczy się pierwsza pasująca instrukcja (kolejność od góry).','Your assistant switches serve and setting when a situation occurs in the match, then returns to the base settings. The first matching instruction wins (top to bottom).'))}</h2><span class="sp"></span>${L.length<4?`<button class="ghost sm" onclick="ciAdd()">+ ${T6('Dodaj instrukcję','Add instruction')}</button>`:''}</div>
   ${L.length?L.map((r,i)=>`<div class="cirow"><span class="cin">${i+1}.</span><span>${T6('Gdy','When')}</span><select onchange="ciSetC(${i},this.value)">${CI_C.map(([k,pl,en])=>`<option value="${k}" ${r.c===k?'selected':''}>${esc(T6(pl,en))}</option>`).join('')}</select><span>→</span>
     <label class="flt"><span>${T6('Zagrywka','Serve')}</span><select onchange="ciSetA(${i},'serve',this.value)">${opt(SERVE_OPT,(r.a||{}).serve,T6('bez zmian','no change'))}</select></label>
     <label class="flt"><span>${T6('Rozegranie','Setting')}</span><select onchange="ciSetA(${i},'dist',this.value)">${opt(DIST_OPT,(r.a||{}).dist,T6('bez zmian','no change'))}</select></label><span class="sp"></span>
     <button class="ghost xs" ${i===0?'disabled':''} onclick="ciMove(${i},-1)">▲</button><button class="ghost xs" ${i===L.length-1?'disabled':''} onclick="ciMove(${i},1)">▼</button><button class="link small" onclick="ciDel(${i})">${T6('Usuń','Remove')}</button></div>`).join('')
   :`<p class="small mut">${T6('Brak instrukcji. Przykład: „Gdy przegrywamy seta różnicą 3+ pkt → zagrywka ryzykowna” albo „Gdy końcówka seta na styku → zagrywka bezpieczna”.','No instructions yet. Example: “When we trail the set by 3+ → risky serve” or “When the set ending is tight → safe serve”.')}</p>`}
   <p class="small mut">${T6('Instrukcje działają w meczach rozgrywanych na żywo i symulowanych. Zapisują się razem z planem na rywala.','Instructions work in both live and simulated matches. They are saved together with an opponent plan.')}</p></div>`;}

// ---------- PRZYJĘCIE W USTAWIENIACH R1–R6 ----------
const RCV_O=[['Standard','Standard','Libero i obaj przyjmujący dzielą boisko według ustawienia.','Libero and both outside hitters share the court by formation.'],['Libero szerzej','Libero wider','Libero bierze więcej zagrywek, przyjmujący rzadziej.','Libero takes more serves, outside hitters fewer.'],['Odciąż 1. linię','Shield front row','Przyjmujący z pierwszej linii przyjmuje rzadko — więcej przyjmują libero i przyjmujący z drugiej linii.','The front-row outside hitter rarely receives — libero and the back-row hitter take more.']];
function rcvW(sd,x,rz){if(!sd||!sd.team||sd.team.idx!==SAVE.team||rz==null)return 1;const v=(sd.tactics.rcv||[])[rz]|0;if(!v)return 1;const fr=x.zone>=1&&x.zone<=3;
  if(v===1)return x.role==='L'?1.5:fr?0.75:0.95;if(v===2)return x.role==='L'?1.25:fr?0.4:1.15;return 1;}
function rcvSet(rz,v){const t=myTac();const a=t.rcv||(t.rcv=[0,0,0,0,0,0]);a[rz]=+v;if(!a.some(Boolean))delete t.rcv;save();render();}
function rcvCourt(r,lu,t,sel){const n=rotOfZone(r);const RT=RECV[r];const sc=15,W=9*sc,H=9*sc;const g=id=>t.players.find(p=>p.id===id);
  const P=[1,2,3,4,5,6].map(z=>{let k=keyAtZone(z,n);const back=z===1||z===5||z===6;if((k==='S1'||k==='S2')&&back&&lu.L)k='L';return {z,k,p:g(lu[k]),x:RT[z][1],y:9-RT[z][0]};});
  // podpis pod kropką; gdy dwie kropki stoją blisko siebie, druga ma podpis nad kropką
  const dots=P.map((d,i)=>{const cx=d.x*sc,cy=d.y*sc;const role=d.k==='L'?'L':d.k[0];const rec=role==='L'||role==='P';const fr=d.z>=2&&d.z<=4;const op=!rec||!sel?1:sel===1?(role==='L'?1:0.6):(fr?0.35:1);
    const near=P.slice(0,i).some(e=>Math.hypot(e.x-d.x,e.y-d.y)<1.5);const ly=near?cy-12:cy+19;
    return `<g><circle cx="${cx}" cy="${cy}" r="8.5" class="rvc ${rec?'rvrec':''} ${role==='R'?'rvset':''}" style="opacity:${op}"/><text x="${cx}" y="${cy+3.3}" text-anchor="middle" class="rvt">${role}</text><text x="${clamp(cx,18,W-18)}" y="${ly}" text-anchor="middle" class="rvn">${d.p?esc(d.p.last.slice(0,8)):''}</text></g>`;}).join('');
  return `<svg viewBox="-12 -16 ${W+24} ${H+30}" class="rcvsvg"><rect x="0" y="0" width="${W}" height="${H}" class="rvcourt"/><line x1="0" x2="${W}" y1="0" y2="0" class="rvnet"/><line x1="0" x2="${W}" y1="${3*sc}" y2="${3*sc}" class="rv3m"/>${dots}</svg>`;}
function rcvCard(){const t=myTeam(),lu=myLineup();const tac=myTac();const a=tac.rcv||[];let rs={};try{rs=dcRot(dcMs(),'rs');}catch(e){}
  return `<div class="card"><h2>${T6('Przyjęcie we wszystkich ustawieniach','Reception in every rotation')}${tipQ(T6('Ustawienie zawodników przy przyjęciu zagrywki rywala w każdym z sześciu ustawień (numer = strefa rozgrywającego). Podświetleni zawodnicy przyjmują zagrywkę. Możesz zdecydować, kto bierze więcej przyjęć w danym ustawieniu.','Player positions when receiving serve in each of the six rotations (number = setter’s zone). Highlighted players receive. You can decide who takes more receptions in each rotation.'))}</h2>
   <div class="rcvgrid">${[1,6,5,4,3,2].map(r=>{const v=a[r-1]|0;const x=rs[r];const so=x&&x[0]?Math.round(x[1]/x[0]*100):null;
     return `<div class="rcvbox ${v?'on':''}"><div class="row"><b>R${r}</b><span class="sp"></span>${so!=null?`<small class="${so>=65?'good':so<55?'bad':'mut'}" title="${T6('Side-out w tym ustawieniu (ten sezon)','Side-out in this rotation (this season)')}">SO ${so}%</small>`:''}</div>${rcvCourt(r,lu,t,v)}
      <select onchange="rcvSet(${r-1},this.value)" title="${esc(T6(RCV_O[v][2],RCV_O[v][3]))}">${RCV_O.map((o,j)=>`<option value="${j}" ${v===j?'selected':''}>${esc(T6(o[0],o[1]))}</option>`).join('')}</select></div>`;}).join('')}</div>
   <p class="small mut">${RCV_O.slice(1).map(o=>`<b>${esc(T6(o[0],o[1]))}</b> — ${esc(T6(o[2],o[3]))}`).join(' ')} ${T6('Libero zastępuje środkowego w drugiej linii. Ustawienia zapisują się w taktyce (i w planie na rywala).','The libero replaces the back-row middle. Settings are saved with your tactics (and in opponent plans).')}</p></div>`;}

// ---------- CENTRUM DANYCH: trend formy mecz po meczu ----------
function dcTrend(ms){if(ms.length<2)return '';const L=ms.map(m=>(TEAMS[m.op]?TEAMS[m.op].short:'?')+(m.won?' ✓':' ✗'));
  const pc=(a,b)=>b?Math.round(a/b*1000)/10:null;
  const atk=ms.map(m=>pc(m.T.kill,m.T.att)),rec=ms.map(m=>pc(m.T.recPos,m.T.rec)),ef=ms.map(m=>m.T.att?Math.round((m.T.kill-m.T.attErr-m.T.blocked)/m.T.att*1000)/10:null);
  const so=ms.map(m=>{let a=0,b=0;for(const z in (m.rs||{})){a+=m.rs[z][1];b+=m.rs[z][0];}return b?Math.round(a/b*1000)/10:null;});
  const avg=v=>{const x=v.filter(y=>y!=null);return x.length?x.reduce((s,y)=>s+y,0)/x.length:null;};const last=v=>{const x=v.slice(-3).filter(y=>y!=null);return x.length?x.reduce((s,y)=>s+y,0)/x.length:null;};
  const tr=(l,v)=>{const a=avg(v),b=last(v);if(a==null||b==null)return '';const d=Math.round((b-a)*10)/10;return `<div><span>${l}</span><b class="${d>=2?'good':d<=-2?'bad':''}">${d>0?'▲ +':d<0?'▼ ':'► '}${String(d).replace('.',',')} pp</b><small>${T6('ostatnie 3 mecze vs średnia','last 3 matches vs average')}</small></div>`;};
  return `<div class="card"><h2>${T6('Forma mecz po meczu','Form match by match')}</h2><div class="kstrip">${tr(T6('Skuteczność ataku','Kill %'),atk)}${tr(T6('Przyjęcie pozytywne','Positive reception'),rec)}${tr('Side-out',so)}</div>
   ${z6Line([{n:T6('Skuteczność ataku %','Kill %'),c:'var(--acc)',v:atk},{n:T6('Efektywność ataku %','Attack efficiency %'),c:'#a78bfa',v:ef},{n:T6('Przyjęcie pozytywne %','Positive reception %'),c:'#38bdf8',v:rec},{n:'Side-out %',c:'#22c55e',v:so}],L,{h:200,fmt:x=>Math.round(x)})}
   <div class="dcwl">${ms.map(m=>`<span class="${m.won?'w':'l'}" title="${esc(TEAMS[m.op]?TEAMS[m.op].name:'')} ${m.sw[0]}:${m.sw[1]}">${m.won?'W':'P'}</span>`).join('')}</div></div>`;}
{const _ov=dcOverview;dcOverview=function(ms){if(ui.dcT==='lg')return dcLeague(ms);const h=_ov.apply(this,arguments);try{const t=dcTrend(ms);if(!t)return h;const i=h.indexOf('<div class="sgrid2">');return i<0?h+t:h.slice(0,i)+t+h.slice(i);}catch(e){console.error(e);return h;}};}

// ---------- CENTRUM DANYCH: mapa kierunków ataku ----------
// osobne boisko dla każdego miejsca ataku: strzałki wychodzą z jednego punktu, więc się nie krzyżują
const DM_O={L4:[1.3,9],R2:[7.7,9],M:[4.5,9]};
const DM_T={L4:{cross:[7.5,2.9],line:[1.3,1.5],tip:[3.15,4.5]},R2:{cross:[1.5,2.9],line:[7.7,1.5],tip:[5.85,4.5]},M:{midL:[1.6,2.6],midS:[4.5,1.5],midR:[7.4,2.6],tip:[7.5,6.4]}};
const DM_W=[['L4','Ze strefy 4','From zone 4','lewe skrzydło','left wing'],['M','Ze środka','From the middle','krótka i pipe','quick and pipe'],['R2','Ze strefy 2','From zone 2','prawe skrzydło','right wing']];
const DM_D={cross:['skos','cross'],line:['prosta','line'],tip:['kiwka','tip'],midL:['w lewo','left'],midS:['prosto','straight'],midR:['w prawo','right']};
const dmCol=(p,who)=>who==='me'?(p>=50?'g':p>=40?'y':'r'):(p<=40?'g':p<=50?'y':'r');const DM_MIN=5;
function dirMap(o,who){const cnt=k=>Object.values(o[k]||{}).reduce((a,b)=>a+b,0);const keys=Object.keys(o).filter(k=>{const [w,d]=k.split(':');return DM_T[w]&&DM_T[w][d]&&cnt(k);});const tot=keys.reduce((s,k)=>s+cnt(k),0);
  if(!tot)return `<p class="small mut">${T6('Brak danych.','No data.')}</p>`;
  const sc=20,S9=9*sc;const box=DM_W.map(([w,pl,en,spl,sen])=>{const ks=keys.filter(k=>k.startsWith(w+':')).sort((a,b)=>cnt(b)-cnt(a));const n=ks.reduce((a,k)=>a+cnt(k),0);const kl=ks.reduce((a,k)=>a+(o[k].kill||0),0);
    const [ox,oy]=DM_O[w].map(v=>v*sc);let ar='',bb='',rows='';
    for(const k of ks.slice().reverse()){const d=k.split(':')[1];const c=cnt(k),p=Math.round((o[k].kill||0)/c*100);const cl=c<DM_MIN?'n':dmCol((o[k].kill||0)/c*100,who);const [tx,ty]=DM_T[w][d].map(v=>v*sc);const len=Math.hypot(tx-ox,ty-oy),ux=(tx-ox)/len,uy=(ty-oy)/len;const sw=3+13*c/n;const hw=sw/2+4.5;const R=16.5;
      const ex=tx-ux*(R+1),ey=ty-uy*(R+1),bx=ex-ux*11,by=ey-uy*11;
      ar+=`<g class="dm-${cl}"><line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke-width="${sw.toFixed(1)}"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)}L${(bx-uy*hw).toFixed(1)} ${(by+ux*hw).toFixed(1)}L${(bx+uy*hw).toFixed(1)} ${(by-ux*hw).toFixed(1)}z"/></g>`;
      bb+=`<g class="dmb dm-${cl}"><circle cx="${tx}" cy="${ty}" r="${R}"/><text x="${tx}" y="${ty+4.2}" text-anchor="middle">${p}%</text></g>`;}
    for(const k of ks){const d=k.split(':')[1];const c=cnt(k),p=Math.round((o[k].kill||0)/c*100);const cl=c<DM_MIN?'n':dmCol((o[k].kill||0)/c*100,who);
      rows+=`<div class="dmr"><span>${T6(DM_D[d][0],DM_D[d][1])}</span><span>${c}</span><span>${Math.round(c/n*100)}%</span><b class="dm-${cl}">${p}%</b></div>`;}
    return `<div class="dmx"><div class="dmt"><b>${T6(pl,en)}</b><small>${T6(spl,sen)}</small></div>
      <svg viewBox="-4 -4 ${S9+8} ${S9+12}" class="dmsvg" role="img" aria-label="${T6(pl,en)}"><rect x="0" y="0" width="${S9}" height="${S9}" class="rvcourt"/><line x1="0" x2="${S9}" y1="${6*sc}" y2="${6*sc}" class="rv3m"/>${ar}<line x1="-4" x2="${S9+4}" y1="${S9}" y2="${S9}" class="rvnet"/><circle cx="${ox}" cy="${oy}" r="5.5" class="dmo"/>${bb}</svg>
      ${n?`<div class="dmr dmrh"><span>${T6('kierunek','direction')}</span><span>${T6('ataki','attacks')}</span><span>${T6('udział','share')}</span><b>${T6('skończone','kills')}</b></div>${rows}<div class="dmr dmrs"><span>${T6('razem','total')}</span><span>${n}</span><span></span><b>${Math.round(kl/n*100)}%</b></div>`:`<p class="small mut">${T6('Brak ataków.','No attacks.')}</p>`}</div>`;}).join('');
  // najważniejszy wniosek jednym zdaniem
  const nm=k=>{const [w,d]=k.split(':');const W=DM_W.find(x=>x[0]===w);return `${T6(DM_D[d][0],(d==='midL'||d==='midR'?'to the ':'')+DM_D[d][1])} ${T6(W[1],W[2]).replace(/^./,c=>c.toLowerCase())}`;};const pc=k=>Math.round((o[k].kill||0)/cnt(k)*100);
  const big=keys.filter(k=>cnt(k)>=Math.max(8,tot*0.05)&&!k.endsWith(':tip')).sort((a,b)=>pc(b)-pc(a));const most=keys.slice().sort((a,b)=>cnt(b)-cnt(a))[0];let sum='';
  if(big.length>=2){const x=big[0],y=big[big.length-1];sum=who==='me'?T6(`Najlepiej kończymy: <b>${nm(x)}</b> (${pc(x)}%). Najsłabiej: <b>${nm(y)}</b> (${pc(y)}%).`,`We finish best: <b>${nm(x)}</b> (${pc(x)}%). Worst: <b>${nm(y)}</b> (${pc(y)}%).`):T6(`Rywale najczęściej: <b>${nm(most)}</b> (${Math.round(cnt(most)/tot*100)}% ich ataków). Najwięcej kłopotu sprawia nam: <b>${nm(x)}</b> (kończą ${pc(x)}%).`,`Opponents most often: <b>${nm(most)}</b> (${Math.round(cnt(most)/tot*100)}% of their attacks). Hardest for us to stop: <b>${nm(x)}</b> (they finish ${pc(x)}%).`);}
  return `${sum?`<p class="dmsum">${sum}</p>`:''}<div class="dmtri">${box}</div>`;}
{const _av=dcAttView;dcAttView=function(ms){const h=_av.apply(this,arguments);try{const me=dcDir(ms,'dir'),op=dcDir(ms,'dirO');
  const card=`<div class="card"><h2>${T6('Mapa kierunków ataku','Attack direction map')}</h2>
   <div class="dmleg"><span><i class="dm-g"></i>${T6('dobrze dla nas','good for us')}</span><span><i class="dm-y"></i>${T6('średnio','average')}</span><span><i class="dm-r"></i>${T6('źle dla nas','bad for us')}</span><span><i class="dm-n"></i>${T6(`mniej niż ${DM_MIN} ataków`,`fewer than ${DM_MIN} attacks`)}</span><span class="mut">${T6('Liczba w kółku: ile ataków kończy się punktem. Grubsza strzałka: częstszy kierunek. Patrzymy zza pleców atakującego, siatka jest na dole.','Number in the circle: share of attacks that score. Thicker arrow: more frequent direction. Seen from behind the attacker, the net is at the bottom.')}</span></div>
   <div class="dmgrid"><div><h4>${T6('Nasze ataki','Our attacks')}</h4>${dirMap(me,'me')}</div><div><h4>${T6('Ataki rywali','Opponent attacks')}</h4>${dirMap(op,'op')}</div></div></div>`;
  const i=h.indexOf('<div class="card"><h2>Nasze ataki');return i<0?h+card:h.slice(0,i)+card+h.slice(i);}catch(e){console.error(e);return h;}};}

// ---------- CENTRUM DANYCH: zawodnicy na tle ligi ----------
DC_TABS.push(['lg','Na tle ligi']);Object.assign(EN_DICT,{'Na tle ligi':'Vs the league','Plan sezonu':'Season plan'});
const LG_ST=[['pts','Pkt/mecz','Pts/match',r=>r.pts/r.m,1],['kill','Ataki skończone/mecz','Kills/match',r=>r.kill/r.m,1],['katt','Skut. ataku','Kill %',r=>r.att>=15?r.kill/r.att*100:null,0,1],['blk','Bloki/mecz','Blocks/match',r=>r.blk/r.m,2],['ace','Asy/mecz','Aces/match',r=>r.ace/r.m,2],['dig','Obrony/mecz','Digs/match',r=>r.dig/r.m,1],['rec','Przyj. poz.','Pos. reception',r=>r.rec>=15?r.recPos/r.rec*100:null,0,1],['gr','Nota','Grade',r=>r.rn?r.rs/r.rn:null,1]];
function lgAvgs(){const s=S();const ps=s.ps||{};const ids=new Set(lgIds(myLg()));const acc={};
  for(const i of ids){if(i===SAVE.team)continue;for(const p of TEAMS[i].players){const r=ps[p.id];if(!r||r.m<3)continue;const A=acc[p.pos]||(acc[p.pos]={});for(const [k,,,f] of LG_ST){const v=f(r);if(v==null)continue;const e=A[k]||(A[k]=[0,0]);e[0]+=v;e[1]++;}}}
  const out={};for(const pos in acc){out[pos]={};for(const k in acc[pos])if(acc[pos][k][1]>=3)out[pos][k]=acc[pos][k][0]/acc[pos][k][1];}return out;}
function dcLeague(ms){const t=myTeam();const ps=S().ps||{};const avg=lgAvgs();const pl=t.players.filter(p=>ps[p.id]&&ps[p.id].m>0).sort((a,b)=>'RAPSL'.indexOf(a.pos)-'RAPSL'.indexOf(b.pos)||ps[b.id].m-ps[a.id].m);
  const f1=(v,d)=>v==null?'—':(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace('.',',');
  const cell=(p,[k,,,f,d,pct])=>{const r=ps[p.id];const v=f(r);const a=(avg[p.pos]||{})[k];if(v==null)return '<td class="mut">—</td>';const rel=a?v/a:null;const cls=rel==null?'':k==='gr'?(v-a>=0.4?'good':v-a<=-0.4?'bad':''):rel>=1.15?'good':rel<=0.85?'bad':'';
    return `<td class="${cls}"><b>${f1(v,d)}${pct?'%':''}</b>${a!=null?`<br><small class="mut">${T6('śr.','avg')} ${f1(a,d)}${pct?'%':''}</small>`:''}</td>`;};
  const relevant=pos=>({R:['pts','ace','blk','dig','gr'],A:['pts','kill','katt','blk','ace','gr'],P:['pts','kill','katt','rec','dig','ace','gr'],S:['pts','kill','katt','blk','ace','gr'],L:['rec','dig','gr']})[pos]||LG_ST.map(x=>x[0]);
  return `<div class="card"><h2>${T6('Zawodnicy na tle ligi','Players vs the league')}</h2><p class="small mut">${T6(`Porównanie z średnią zawodników na tej samej pozycji w ${esc(LG_N[myLg()])} (min. 3 mecze). Zielone: wyraźnie lepiej od średniej, czerwone: wyraźnie gorzej. Wszystkie rozgrywki tego sezonu.`,`Compared with the average of players in the same position in ${esc(LG_N[myLg()])} (min. 3 matches). Green: clearly above average, red: clearly below. All competitions this season.`)}</p>
   <div class="tw"><table class="dclg"><thead><tr><th class="l">${T6('Zawodnik','Player')}</th><th>${T6('Mecze','Apps')}</th>${LG_ST.map(x=>`<th>${T6(x[1],x[2])}</th>`).join('')}</tr></thead><tbody>
   ${pl.map(p=>{const rv=relevant(p.pos);return `<tr><td class="l">${plName(p.id)}</td><td>${ps[p.id].m}</td>${LG_ST.map(x=>rv.includes(x[0])?cell(p,x):'<td class="mut">·</td>').join('')}</tr>`;}).join('')||`<tr><td colspan="10" class="mut">${T6('Brak rozegranych meczów.','No matches played yet.')}</td></tr>`}</tbody></table></div></div>`;}
