// ================= ŚWIAT 2: historia świata od startu, więcej tabel, porównanie sezonów, terminarz jako lista =================
const SWL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
// ---- 1. historia: 15 poprzednich sezonów (fikcyjnych) generowana przy starcie kariery albo przy wczytaniu starego zapisu ----
// wiersze mają pre:1; mistrzowie losowani z siły obecnych drużyn (z dużą losowością), MVP i legendy klubu to zmyśleni zawodnicy
const HIST_PRE=15;
function histPreGen(){if(SAVE.team==null||!SAVE.world||!S())return;const H=HIST();if(H.pre)return;H.pre=1;
  const first=H.seasons.length?Math.min(...H.seasons.map(r=>r.n)):S().n;const rnd=mulberry32(strSeed('hist'+(SAVE.seed||'')+SAVE.team+(TEAMS[0]?TEAMS[0].name:'')));
  const pickOrder=(ids,sd)=>ids.map(i=>({i,v:teamStrength(TEAMS[i])+(rnd()+rnd()+rnd()-1.5)*sd})).sort((a,b)=>b.v-a.v).map(x=>x.i);
  const nm=c=>{const [f,l]=natName(c,rnd);return `${f[0]}. ${l}`;};
  const rows=[];const myLeg={};
  for(let k=HIST_PRE;k>=1;k--){const n=first-k;const row={n,lab:sLabel(n),lg:{},cup:{},cl:null,cev:null,mvp:{},top:{},pre:1};
    for(const l of allLgs()){const ids=lgIds(l).filter(i=>!isYT(i));if(ids.length<4)continue;if(LG_LV[l]!==0)continue;const o=pickOrder(ids,LG_LV[l]===0?5:6);row.lg[l]=o.slice(0,3);
      row.mvp[l]={id:null,nm:nm(LG_C[l]),tm:o[0]};}
    for(const c of CTRY){const ids=lgIds(COUNTRIES[c].lgs[0]).filter(i=>!isYT(i));if(ids.length)row.cup[c]=pickOrder(ids,8)[0];}
    const eu=CTRY.filter(c=>typeof EU_CL!=='undefined'&&EU_CL[c]);const clIds=[].concat(...eu.map(c=>pickOrder(lgIds(COUNTRIES[c].lgs[0]).filter(i=>!isYT(i)),4).slice(0,EU_CL[c])));
    if(clIds.length)row.cl=pickOrder(clIds,5)[0];const cevIds=[].concat(...CTRY.filter(c=>typeof EU_CEV!=='undefined'&&EU_CEV[c]).map(c=>pickOrder(lgIds(COUNTRIES[c].lgs[0]).filter(i=>!isYT(i)),4).slice(1,1+EU_CEV[c])));
    if(cevIds.length)row.cev=pickOrder(cevIds,6)[0];rows.push(row);}
  H.seasons=rows.concat(H.seasons);
  // rekord tytułów
  const tc={};for(const r of H.seasons)for(const k in r.lg)if(LG_LV[+k]===0&&r.lg[k][0]!=null)tc[r.lg[k][0]]=(tc[r.lg[k][0]]||0)+1;const best=Object.entries(tc).sort((a,b)=>b[1]-a[1])[0];if(best&&(!H.rec.titles||best[1]>H.rec.titles.v))H.rec.titles={v:best[1],tm:+best[0],n:first-1};
  // legendy mojego klubu (byli zawodnicy)
  const myT=histClubTitles(SAVE.team);const POS=['R','A','P','P','S','S','L'];const c0=tmCountry(SAVE.team);
  for(let i=0;i<7;i++){const id='h'+i;if(H.club[id])continue;const [f,l]=natName(rnd()<0.8?c0:natPick(rnd,c0),rnd);const s=3+Math.floor(rnd()*8);const m=Math.round(s*(18+rnd()*10));const pos=POS[i];
    H.club[id]={nm:`${f} ${l}`,pos,s,m,pts:pos==='L'?0:Math.round(m*(pos==='A'?14:pos==='P'?10:pos==='S'?7:2)*(0.7+rnd()*0.5)),mvp:Math.round(m*0.06*rnd()),tr:Math.min(myT,Math.round(rnd()*myT)),pre:1};}}
function histClubTitles(ti){const H=SAVE.hist;if(!H||!H.seasons)return 0;let n=0;for(const r of H.seasons){if(!r.pre)continue;for(const k in r.lg)if(LG_LV[+k]===0&&r.lg[k][0]===ti)n++;for(const c in r.cup)if(r.cup[c]===ti)n++;if(r.cl===ti||r.cev===ti)n++;}return n;}
{const _eb=ensureBg;ensureBg=function(){const r=_eb.apply(this,arguments);try{histPreGen();}catch(e){console.error(e);}return r;};}
{const _pt=pickTeam;pickTeam=function(){const r=_pt.apply(this,arguments);try{histPreGen();}catch(e){console.error(e);}return r;};}
// widok: opis i oznaczenie sezonów sprzed kariery
{const _hv=historyView;historyView=function(){try{histPreGen();}catch(e){}let h=_hv.apply(this,arguments);const H=HIST();
  for(const r of H.seasons)if(r.pre)h=h.replace(`<h2>Sezon ${esc(r.lab)}</h2>`,`<h2>Sezon ${esc(r.lab)} <small class="mut">${SWL('· przed Twoją karierą','· before your career')}</small></h2>`);
  if((ui.hTab||'mistrz')==='leg')h=h.replace(/(<td class="l">)([^<]+)( <span class="small mut">\(odszedł\)<\/span>)/g,(m0,a,b,c)=>{const e=Object.values(H.club).find(x=>x.pre&&x.nm===b);return e?`${a}${b} <span class="small mut">${SWL('(legenda klubu)','(club legend)')}</span>`:m0;});
  return h;};}
// ---- 2. tabele: u siebie, na wyjeździe, forma (5 ostatnich), siatka wyników ----
function tblAgg(res,ids,mode){const T={};for(const i of ids)T[i]={i,m:0,w:0,l:0,pts:0,sw:0,sl:0,pw:0,pl:0};const per={};
  const add=(x,me,op,sets,won,ls)=>{x.m++;x.sw+=me;x.sl+=op;for(const st of sets){x.pw+=st[0];x.pl+=st[1];}if(won){x.w++;x.pts+=ls<=1?3:2;}else{x.l++;x.pts+=ls===2?1:0;}};
  const games=[];for(const rd of res)for(const g of rd)games.push(g);
  if(mode==='forma'){for(const i of ids){const L=games.filter(g=>g.h===i||g.a===i).slice(-5);for(const g of L){const h=g.h===i;if(!T[i])continue;add(T[i],h?g.sw[0]:g.sw[1],h?g.sw[1]:g.sw[0],(g.sets||[]).map(s=>h?s:[s[1],s[0]]),(h?g.sw[0]:g.sw[1])===3,Math.min(...g.sw));}}}
  else for(const g of games){const ls=Math.min(...g.sw);if(mode!=='wyj'&&T[g.h])add(T[g.h],g.sw[0],g.sw[1],g.sets||[],g.sw[0]===3,ls);if(mode!=='dom'&&T[g.a])add(T[g.a],g.sw[1],g.sw[0],(g.sets||[]).map(s=>[s[1],s[0]]),g.sw[1]===3,ls);}
  const ratio=(x,y)=>y?x/y:x?99:0;return Object.values(T).sort((x,y)=>y.pts-x.pts||y.w-x.w||ratio(y.sw,y.sl)-ratio(x.sw,x.sl)||ratio(y.pw,y.pl)-ratio(x.pw,x.pl));}
function tblGrid(res,ids){const M={};for(const rd of res)for(const g of rd){(M[g.h]=M[g.h]||{})[g.a]=g;}const ord=tableFrom(res,ids).map(x=>x.i);
  const head=`<tr><th class="l">${SWL('Gospodarz \\ Gość','Home \\ Away')}</th>${ord.map(i=>`<th title="${esc(TEAMS[i].name)}">${esc(TEAMS[i].short)}</th>`).join('')}</tr>`;
  const rows=ord.map(h=>`<tr class="${h===SAVE.team?'starter':''}"><td class="l">${tDot(h)}${esc(TEAMS[h].short)}</td>${ord.map(a=>{if(a===h)return '<td class="tgx"></td>';const g=M[h]&&M[h][a];if(!g)return '<td class="mut">·</td>';const hw=g.sw[0]===3;const me=h===SAVE.team||a===SAVE.team;
    return `<td class="${me?'tgme':''}"><b class="${hw?'good':'bad'}">${g.sw[0]}:${g.sw[1]}</b></td>`;}).join('')}</tr>`).join('');
  return `<div class="tw"><table class="ltable tgrid"><thead>${head}</thead><tbody>${rows}</tbody></table></div><p class="small mut">${SWL('Wiersz = gospodarz, kolumna = gość. Kolor: wynik z perspektywy gospodarza.','Row = home team, column = away team. Colour: result from the home side.')}</p>`;}
const TBL_V=[['all','Cała','Overall'],['dom','U siebie','Home'],['wyj','Na wyjeździe','Away'],['forma','Forma (5 meczów)','Form (5 matches)'],['siatka','Siatka wyników','Results grid']];
{const _tv=tablesView;tablesView=function(){let h=_tv.apply(this,arguments);const which=ui.tabSel||'sen';if(which!=='sen')return h;
  const v=ui.tabV||'all';const bar=`<div class="seg tblv">${TBL_V.map(([k,pl,en])=>`<button class="${v===k?'on':''}" onclick="ui.tabV='${k}';render()">${SWL(pl,en)}</button>`).join('')}</div>`;
  const i=h.indexOf('<p class="small mut">');if(i<0)return h;h=h.slice(0,i)+bar+h.slice(i);if(v==='all')return h;
  try{const s=S();const vl=ui.lgSel!=null?ui.lgSel:myLg();const L=vl===myLg()?null:(s.oth||{})[vl];const res=L?L.results:s.results;const ids=L?L.ids:curIds();if(!res||!res.length)return h;
    let tb;if(v==='siatka')tb=tblGrid(res,ids);else{const rows=tblAgg(res,ids,v);const ratio=(a,b)=>b?(a/b).toFixed(3).replace('.',','):(a?'MAX':'–');
      tb=`<div class="tw"><table class="ltable"><thead><tr><th>#</th><th class="l">${SWL('Drużyna','Team')}</th><th>M</th><th>Z</th><th>P</th><th>Pkt</th><th>${SWL('Sety','Sets')}</th><th>Ratio</th><th>${SWL('Małe pkt','Points')}</th><th>Ratio</th></tr></thead><tbody>${rows.map((x,j)=>`<tr class="${x.i===SAVE.team?'starter':''}"><td>${j+1}</td><td class="l" style="cursor:pointer" onclick="openTeam(${x.i})">${tDot(x.i)}${tName(x.i)}</td><td>${x.m}</td><td>${x.w}</td><td>${x.l}</td><td><b>${x.pts}</b></td><td>${x.sw}:${x.sl}</td><td class="mut">${ratio(x.sw,x.sl)}</td><td>${x.pw}:${x.pl}</td><td class="mut">${ratio(x.pw,x.pl)}</td></tr>`).join('')}</tbody></table></div>`;}
    return h.replace(/<div class="tw"><table class="ltable">[\s\S]*?<\/table><\/div>/,tb);}catch(e){console.error(e);return h;}};}
// ---- 3. statystyki: Twój klub sezon po sezonie ----
function tsSnap(){const s=S();if(!s||!s.ts||!s.ts[SAVE.team])return;const H=SAVE.tsH||(SAVE.tsH=[]);if(H.some(x=>x.n===s.n&&x.tm===SAVE.team))return;H.push({n:s.n,tm:SAVE.team,lg:myLg(),r:Object.assign({},s.ts[SAVE.team]),pl:s.final?s.final.indexOf(SAVE.team)+1:null});if(H.length>30)H.shift();}
{const _hs=histSeasonEnd;histSeasonEnd=function(){try{tsSnap();}catch(e){console.error(e);}return _hs.apply(this,arguments);};}
function tsHistHtml(){const H=(SAVE.tsH||[]).slice();const s=S();if(s&&s.ts&&s.ts[SAVE.team])H.push({n:s.n,tm:SAVE.team,lg:myLg(),r:s.ts[SAVE.team],pl:null,cur:1});if(H.length<2)return '';
  const f=(a,b,d)=>b?(a/b*(d||1)).toFixed(d===100?1:2).replace('.',','):'–';
  return `<div class="card"><h2>${SWL('Twój klub sezon po sezonie','Your club season by season')}</h2><div class="tw"><table><thead><tr><th class="l">${SWL('Sezon','Season')}</th><th class="l">${SWL('Klub','Club')}</th><th class="l">${SWL('Liga','League')}</th><th>${SWL('Miejsce','Place')}</th><th>${SWL('Atak %','Attack %')}</th><th>${SWL('Bloki / set','Blocks / set')}</th><th>${SWL('Asy / set','Aces / set')}</th><th>${SWL('Błędy zagr. / set','Serve err. / set')}</th><th>${SWL('Przyjęcie poz. %','Pos. reception %')}</th><th>${SWL('Obrony / set','Digs / set')}</th></tr></thead><tbody>
   ${H.reverse().map(x=>{const r=x.r;return `<tr class="${x.cur?'starter':''}"><td class="l">${sLabel(x.n)}${x.cur?` <small class="mut">${SWL('(trwa)','(ongoing)')}</small>`:''}</td><td class="l">${esc(TEAMS[x.tm]?TEAMS[x.tm].short:'?')}</td><td class="l">${esc(LG_N[x.lg]||'')}</td><td>${x.pl||'–'}</td><td>${f(r.kill,r.att,100)}</td><td>${f(r.blk,r.sets)}</td><td>${f(r.ace,r.sets)}</td><td>${f(r.srvErr,r.sets)}</td><td>${f(r.recPos,r.rec,100)}</td><td>${f(r.dig,r.sets)}</td></tr>`;}).join('')}</tbody></table></div></div>`;}
{const _st=statsView;statsView=function(){const h=_st.apply(this,arguments);try{return h+tsHistHtml();}catch(e){console.error(e);return h;}};}
// ---- 4. terminarz: widok listy z wynikami i filtrem rozgrywek ----
const CAL_F=[['all','Wszystkie','All'],['liga','Liga','League'],['po','Play-off','Play-off'],['cup','Puchar','Cup'],['euro','Europa','Europe'],['spar','Sparingi','Friendlies']];
function calListHtml(){let ev={};try{ev=myEvents();}catch(e){}const f=ui.calF||'all';const ds=Object.keys(ev).sort();const td=today();let w=0,l=0;const rows=[];
  for(const d of ds)for(const e of ev[d]){if(f!=='all'&&e.kind!==f)continue;let res='';if(e.r&&e.r.sw){const me=e.r.h===SAVE.team;const a=me?e.r.sw[0]:e.r.sw[1],b=me?e.r.sw[1]:e.r.sw[0];if(a>b)w++;else l++;res=`<b class="${a>b?'good':'bad'}">${a}:${b}</b>`;}
    const kl=e.kind==='liga'?`${SWL('Liga','League')} · K${e.k}`:e.kind==='po'?`Play-off · ${STAGE[e.st]||''}`:e.kind==='cup'?SWL('Puchar','Cup'):e.kind==='euro'?SWL('Europa','Europe'):SWL('Sparing','Friendly');
    rows.push(`<tr class="${d===td?'starter':''} ${d<td&&!e.r?'mut':''}"><td class="l">${fmtShort(d)}${e.t?` <small class="mut">${e.t}</small>`:''}</td><td class="l">${kl}</td><td>${e.home?'🏠':'✈️'}</td><td class="l">${tDot(e.op)}${tName(e.op)}</td><td>${res||(d>=td?`<span class="mut small">${SWL('przed nami','upcoming')}</span>`:'')}</td></tr>`);}
  const exp=myTeam().players.filter(p=>!p.jr&&p.ce!=null&&p.ce<=S().n).sort((a,b)=>rating(b)-rating(a));
  return `<div class="card"><div class="row wrap" style="gap:6px">${CAL_F.map(([k,pl,en])=>`<button class="tabb ${f===k?'on':''}" onclick="ui.calF='${k}';render()">${SWL(pl,en)}</button>`).join('')}<span class="sp"></span><span class="small mut">${SWL('Bilans','Record')}: <b class="good">${w}</b>–<b class="bad">${l}</b></span></div>
   <div class="tw"><table><thead><tr><th class="l">${SWL('Data','Date')}</th><th class="l">${SWL('Rozgrywki','Competition')}</th><th></th><th class="l">${SWL('Rywal','Opponent')}</th><th>${SWL('Wynik','Result')}</th></tr></thead><tbody>${rows.join('')||`<tr><td colspan="5" class="mut">${SWL('Brak meczów.','No matches.')}</td></tr>`}</tbody></table></div></div>
   ${exp.length?`<div class="card"><h2>${SWL('Kontrakty wygasające po sezonie','Contracts ending after the season')}</h2>${exp.map(p=>`<div class="res"><button class="link" onclick="openCard('${p.id}')">${esc(p.first)} ${esc(p.last)}</button> <small class="mut">${pTag(p.pos)} ${p.age} ${SWL('l.','y.')} · ${SWL('ocena','rating')} ${rating(p)} · ${SWL('do','until')} ${ceDate(p.ce)}</small></div>`).join('')}</div>`:''}`;}
{const _cv=calView;calView=function(){const L=ui.calL==='list';const bar=`<div class="card"><div class="seg">${[['cal','Kalendarz','Calendar'],['list','Lista meczów','Match list']].map(([k,pl,en])=>`<button class="${(L?'list':'cal')===k?'on':''}" onclick="ui.calL='${k}';render()">${SWL(pl,en)}</button>`).join('')}</div></div>`;
  if(!L)return bar+_cv.apply(this,arguments);try{return bar+calListHtml()+keyDates();}catch(e){console.error(e);return bar+_cv.apply(this,arguments);}};}
