// ================= SKŁAD I KARTA ZAWODNIKA: filtry, zestawy kolumn, głębia składu, wykres oceny, historia kontuzji =================
// Skład → Kadra: filtr pozycji (ui.sqPos) i zestawy kolumn (ui.sqCols: ogolny | mecz | kontr | rozw | wlasny; własny zestaw w SAVE.sqCols).
// Skład wyjściowy: „Głębia składu” — kolejność zmienników na każdej pozycji (SAVE.depth[pos] = [id…]). Kolejność decyduje, kto wchodzi
// za kontuzjowanego przed meczem i kto jest pierwszy na liście zmian w meczu.
// Karta → Kariera: wykres oceny w czasie, szczegółowe statystyki sezonów (p.car[].x dla naszych zawodników), historia kontuzji (p.injH).
const Z6=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;

// ---------- wspólny prosty wykres liniowy (SVG) ----------
// S = [{n:'nazwa', c:'kolor', v:[liczby|null…]}], labels = podpisy osi X; opts {h, min, max, fmt, ref:[wartość, opis]}
function z6Line(S,labels,o){o=o||{};const W=o.w||1000,H=o.h||190,L=40,R=12,T=12,B=26;const all=S.flatMap(s=>s.v).filter(v=>v!=null);if(all.length<2)return `<p class="small mut">${Z6('Za mało danych na wykres.','Not enough data for a chart yet.')}</p>`;
  let mn=o.min!=null?o.min:Math.min(...all),mx=o.max!=null?o.max:Math.max(...all);if(o.ref)mn=Math.min(mn,o.ref[0]),mx=Math.max(mx,o.ref[0]);if(mx-mn<4){const c=(mx+mn)/2;mn=c-2;mx=c+2;}const pad=(mx-mn)*0.08;mn-=pad;mx+=pad;
  const n=labels.length,X=i=>L+(n<=1?0:(W-L-R)*i/(n-1)),Y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn));const f=o.fmt||(v=>Math.round(v));
  const grid=[0,0.5,1].map(t=>{const v=mn+(mx-mn)*t;return `<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="z6g"/><text x="${L-5}" y="${Y(v)+4}" text-anchor="end" class="z6t">${f(v)}</text>`;}).join('');
  const step=Math.max(1,Math.ceil(n/8));const xl=labels.map((l,i)=>i%step===0||i===n-1?`<text x="${X(i)}" y="${H-6}" text-anchor="${i===0?'start':i===n-1?'end':'middle'}" class="z6t">${esc(l)}</text>`:'').join('');
  const ref=o.ref?`<line x1="${L}" x2="${W-R}" y1="${Y(o.ref[0])}" y2="${Y(o.ref[0])}" class="z6ref"/><text x="${W-R}" y="${Y(o.ref[0])-4}" text-anchor="end" class="z6t">${esc(o.ref[1])}</text>`:'';
  const lines=S.map(s=>{const pts=s.v.map((v,i)=>v==null?null:[X(i),Y(v)]);let d='',up=false;pts.forEach(p=>{if(!p){up=false;return;}d+=(up?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)+' ';up=true;});
    return `<path d="${d}" fill="none" stroke="${s.c}" stroke-width="2.2" stroke-linejoin="round"/>${pts.map((p,i)=>p?`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="${s.c}"><title>${esc(labels[i])}: ${f(s.v[i])}</title></circle>`:'').join('')}`;}).join('');
  const leg=S.length>1?`<div class="z6leg">${S.map(s=>`<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div>`:'';
  return `<svg class="z6chart" viewBox="0 0 ${W} ${H}">${grid}${ref}${lines}${xl}</svg>${leg}`;}

// ---------- KADRA: filtr pozycji i zestawy kolumn ----------
const SQ_POS=[['','Wszyscy','All'],['R','Rozgrywający','Setters'],['A','Atakujący','Opposites'],['P','Przyjmujący','Outside hitters'],['S','Środkowi','Middles'],['L','Libero','Liberos']];
function sqPs(p){return (S()&&S().ps||{})[p.id]||null;}
function sqDv(p){try{const B=DEV().b0[p.id];return B?Math.round((ratingF(p)-B.r)*10)/10:null;}catch(e){return null;}}
// kolumny: [klucz, PL, EN, sortowanie, komórka(p,inLu)]
const SQ_COLS=[
  ['age','Wiek','Age','wiek',p=>p.age],
  ['h','Wzrost','Height','h',p=>p.h],
  ['nat','Kraj','Nation',null,p=>natTag(p)],
  ['rat','Ocena','Rating','ocena',p=>`<b>${rating(p)}</b>`],
  ['key','Kluczowe','Key attributes',null,p=>`<span class="keyc">${(KEY_ATTR[p.pos]||[]).slice(0,3).map(k=>`<span title="${attrName(k)}"><small>${attrSh(k)}</small> <b style="color:${attrCol(p[k])}">${p[k]}</b></span>`).join('')}</span>`],
  ['chr','Charakter','Personality',null,p=>trChips(p,true)],
  ['fm','Forma','Form','fm',p=>formChip(p)],
  ['fr','Świeżość','Freshness','fr',p=>frBar(p)],
  ['kon','Kond.','Stamina','kon',p=>`<b style="color:${attrCol(p.kon)}">${p.kon}</b>`],
  ['mor','Morale','Morale','x_mor',p=>morEmo(p.mor)],
  ['inj','Zdrowie','Fitness','x_inj',p=>p.inj?`<span class="bad">🚑 ${p.inj} ${Z6('dni','days')}</span>`:'<span class="good">✓</span>'],
  ['sm','Mecze','Apps','x_sm',p=>{const r=sqPs(p);return r?r.m:0;}],
  ['spts','Pkt','Pts','x_spts',p=>{const r=sqPs(p);return r?r.pts:0;}],
  ['sgr','Nota','Avg grade','x_sgr',p=>{const r=sqPs(p);return r&&r.rn?(r.rs/r.rn).toFixed(1):'—';}],
  ['sdv','Postęp w sezonie','Progress this season','x_sdv',p=>{const d=sqDv(p);return d==null?'—':`<b class="${d>=1?'good':d<=-1?'bad':'mut'}">${d>0?'+':''}${String(d).replace('.',',')}</b>`;}],
  ['pot','Potencjał','Potential','pot',p=>`<span class="stars">${potStars(p)}</span>`],
  ['val','Wartość','Value','wart',p=>fmt(pValue(p))],
  ['wage','Pensja','Wage','pensja',p=>fmt(p.wage)],
  ['ce','Kontrakt','Contract','kontrakt',p=>`<span class="${p.ce<=S().n?'bad':''}">${ceDate(p.ce)}</span>`],
];
const SQ_SETS=[['ogolny','Ogólny','General',null],['mecz','Mecz','Match',['rat','fm','fr','kon','mor','inj','sm','spts','sgr']],['kontr','Kontrakty','Contracts',['age','nat','rat','val','wage','ce']],['rozw','Rozwój','Development',['age','rat','sdv','pot','key']],['wlasny','Własny','Custom',null]];
function sqMyCols(){const c=SAVE.sqCols;return Array.isArray(c)&&c.length?c.filter(k=>SQ_COLS.some(x=>x[0]===k)):['age','rat','fm','fr','pot','ce'];}
function sqColToggle(k){const c=sqMyCols().slice();const i=c.indexOf(k);if(i>=0){if(c.length>1)c.splice(i,1);}else{const ord=SQ_COLS.map(x=>x[0]);c.push(k);c.sort((a,b)=>ord.indexOf(a)-ord.indexOf(b));}SAVE.sqCols=c;save();render();}
function sqSortX(pl){const k=ui.sort;if(!k||k.slice(0,2)!=='x_')return pl;const g={x_mor:p=>-(p.mor==null?60:p.mor),x_inj:p=>-(p.inj||0),x_sm:p=>-((sqPs(p)||{}).m||0),x_spts:p=>-((sqPs(p)||{}).pts||0),x_sgr:p=>{const r=sqPs(p);return r&&r.rn?-r.rs/r.rn:0;},x_sdv:p=>-(sqDv(p)||0)}[k];return g?pl.slice().sort((a,b)=>g(a)-g(b)):pl;}
{const _ss=squadSimple;squadSimple=function(pl,inLu){const set=ui.sqCols||'ogolny';pl=sqSortX(pl);if(set==='ogolny')return _ss.call(this,pl,inLu);
  const S6=SQ_SETS.find(x=>x[0]===set);const keys=set==='wlasny'?sqMyCols():(S6&&S6[3])||sqMyCols();const C=keys.map(k=>SQ_COLS.find(x=>x[0]===k)).filter(Boolean);
  return `<div class="tw"><table class="squad simple"><thead><tr><th onclick="srt('pos')">#</th><th class="l" onclick="srt('pos')">${Z6('Zawodnik','Player')}</th><th onclick="srt('pos')">${Z6('Poz','Pos')}</th>${C.map(c=>`<th ${c[3]?`onclick="srt('${c[3]}')"`:''} class="${c[0]==='key'||c[0]==='chr'?'l':''}">${Z6(c[1],c[2])}</th>`).join('')}</tr></thead><tbody>
  ${pl.map(p=>`<tr class="${inLu.has(p.id)?'starter':''}"><td>${p.num}</td><td class="l"><span class="fcell">${pFace(p,28)}<button class="link pn" onclick="openPop('${p.id}')">${esc(p.first)} <b>${esc(p.last)}</b></button>${capBadge(p)}</span>${p.tl?` <span class="tag tlsale">💰 ${Z6('Na sprzedaż','For sale')}</span>`:''}${p.inj&&!keys.includes('inj')?` 🚑<small class="bad">${p.inj}</small>`:''}${inLu.has(p.id)?` <span class="tag">${inLu.get(p.id)}</span>`:''}</td><td>${pTag(p.pos)}</td>${C.map(c=>`<td class="${c[0]==='key'||c[0]==='chr'?'l':''}">${c[4](p,inLu)}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>`;};}
function sqBar(total,shown){const pos=ui.sqPos||'',set=ui.sqCols||'ogolny';
  const chips=SQ_POS.map(([k,pl,en])=>{const n=k?myTeam().players.filter(p=>p.pos===k).length:total;return `<button class="${pos===k?'on':''}" onclick="ui.sqPos='${k}';render()">${k?pTag(k)+' ':''}${Z6(pl,en)} <small>${n}</small></button>`;}).join('');
  const sets=ui.sqFull?'':`<label class="flt"><span>${Z6('Kolumny','Columns')}</span><select onchange="ui.sqCols=this.value;render()">${SQ_SETS.map(([k,pl,en])=>`<option value="${k}" ${set===k?'selected':''}>${Z6(pl,en)}</option>`).join('')}</select></label>`;
  const mine=!ui.sqFull&&set==='wlasny'?`<div class="sqcolpick">${SQ_COLS.map(c=>`<label><input type="checkbox" ${sqMyCols().includes(c[0])?'checked':''} onchange="sqColToggle('${c[0]}')"> ${Z6(c[1],c[2])}</label>`).join('')}</div>`:'';
  return `<div class="sqbar"><div class="seg sqpos">${chips}</div><span class="sp"></span>${sets}</div>${mine}${pos&&shown!==total?`<p class="small mut" style="margin:4px 0 0">${Z6(`Pokazano ${shown} z ${total} zawodników.`,`Showing ${shown} of ${total} players.`)}</p>`:''}`;}
{const _sv=squadView;squadView=function(){if(ui.sqTab!=='kadra'||SAVE.team==null)return _sv.apply(this,arguments);
  const pos=ui.sqPos||'';const t0=myTeam();const total=t0.players.length;let h;
  if(pos){// lista kadry powstaje z t.players.slice() — tylko ta kopia jest filtrowana, reszta (skład, ławka) widzi pełną kadrę
    const lu0=myLineup();const _mt=myTeam,_ml=myLineup;const view=Object.create(t0);const arr=t0.players.slice();Object.defineProperty(arr,'slice',{value:function(){return Array.prototype.filter.call(this,p=>p.pos===pos);}});view.players=arr;
    myTeam=function(){return view;};myLineup=function(){return lu0;};try{h=_sv.apply(this,arguments);}finally{myTeam=_mt;myLineup=_ml;}const n=t0.players.filter(p=>p.pos===pos).length;h=h.replace(`>Kadra (${total})<`,`>Kadra (${n}/${total})<`);}
  else h=_sv.apply(this,arguments);
  const shown=pos?t0.players.filter(p=>p.pos===pos).length:total;
  const M='<div class="card"><div class="row"><h2>Kadra (';const i=h.indexOf(M);if(i<0)return h;const j=h.indexOf('</div></div>',i);if(j<0)return h;
  return h.slice(0,j+12)+sqBar(total,shown)+h.slice(j+12);};}

// ---------- GŁĘBIA SKŁADU ----------
const DP_POS=[['R',['R']],['A',['A']],['P',['P1','P2']],['S',['S1','S2']],['L',['L']]];
function DEPTH(){return SAVE.depth||(SAVE.depth={});}
function dpPosOfKey(k){const r=DP_POS.find(x=>x[1].includes(k));return r?r[0]:null;}
// zmiennicy na pozycji w ustalonej kolejności (najpierw ręczna kolejność, potem wg oceny na tej pozycji)
function dpSubs(pos,t,lu){t=t||myTeam();lu=lu||myLineup();const st=new Set(Object.values(lu));const ord=DEPTH()[pos]||[];
  return t.players.filter(p=>p.pos===pos&&!st.has(p.id)&&!p.jr).sort((a,b)=>{const ia=ord.indexOf(a.id),ib=ord.indexOf(b.id);return (ia<0?999:ia)-(ib<0?999:ib)||rating(b,pos)-rating(a,pos);});}
function dpCmp(x,y){if(SAVE.team==null||!x||!y||x.pos!==y.pos)return 0;const o=(SAVE.depth||{})[x.pos];if(!o||!o.length)return 0;const a=o.indexOf(x.id),b=o.indexOf(y.id);return (a<0?999:a)-(b<0?999:b);}
function dpMove(pos,id,dir){const L=dpSubs(pos).map(p=>p.id);const i=L.indexOf(id),j=i+dir;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];DEPTH()[pos]=L;save();render();}
function dpReset(){SAVE.depth={};save();render();}
function depthCard(){const t=myTeam(),lu=myLineup();if(!t||!lu)return '';const gp=k=>t.players.find(p=>p.id===lu[k]);
  const col=([pos,keys])=>{const st=keys.map(gp).filter(Boolean);const sb=dpSubs(pos,t,lu);const set=(DEPTH()[pos]||[]).length>0;
    const row=(p,lab,cls,btn)=>`<div class="gbrow ${cls}"><span class="gbn">${lab}</span><span class="fcell">${pFace(p,24)}<button class="link pn" onclick="openPop('${p.id}')">${esc(p.last)}</button></span>${p.inj?` <small class="bad">🚑 ${p.inj}</small>`:''}<span class="sp"></span><b class="small">${rating(p,pos)}</b>${btn||''}</div>`;
    return `<div class="gbcol"><h4>${pTag(pos)} ${Z6(POS_NAMES[pos],{R:'Setter',A:'Opposite',P:'Outside hitter',S:'Middle blocker',L:'Libero'}[pos])}${set?` <small class="mut" title="${Z6('Kolejność ustawiona ręcznie','Order set manually')}">✎</small>`:''}</h4>
      ${st.map(p=>row(p,Z6('podst.','starter'),'st')).join('')}
      ${sb.length?sb.map((p,i)=>row(p,`${i+1}.`,'',`<span class="gbbtn"><button class="ghost xs" ${i===0?'disabled':''} onclick="dpMove('${pos}','${p.id}',-1)" title="${Z6('Wyżej','Up')}">▲</button><button class="ghost xs" ${i===sb.length-1?'disabled':''} onclick="dpMove('${pos}','${p.id}',1)" title="${Z6('Niżej','Down')}">▼</button></span>`)).join(''):`<div class="small bad gbnone">${Z6('Brak zmiennika na tej pozycji','No back-up in this position')}</div>`}
      ${sb.length&&sb.every(p=>p.inj)?`<div class="small bad">${Z6('Wszyscy zmiennicy kontuzjowani','All back-ups injured')}</div>`:''}</div>`;};
  const any=Object.values(DEPTH()).some(a=>a&&a.length);
  return `<div class="card"><div class="row"><h2>${Z6('Głębia składu','Depth chart')}</h2><span class="sp"></span>${any?`<button class="link small" onclick="dpReset()">${Z6('Kolejność wg oceny','Order by rating')}</button>`:''}</div>
   <p class="small mut">${Z6('Kolejność zmienników na każdej pozycji. Pierwszy zdrowy zmiennik zastąpi kontuzjowanego zawodnika z podstawowego składu przed meczem i jest pierwszy na liście zmian w trakcie meczu.','Back-up order for each position. The first fit back-up replaces an injured starter before the match and is listed first when you make a substitution.')}</p>
   <div class="gbgrid">${DP_POS.map(col).join('')}</div></div>`;}
{const _sv=squadView;squadView=function(){const h=_sv.apply(this,arguments);if(ui.sqTab||SAVE.team==null)return h;try{
  const M='<div class="card"><div class="row"><h2>Skład wyjściowy';const i=h.indexOf(M);if(i<0)return h;const j=h.indexOf('<div class="card">',i+10);
  return j<0?h+depthCard():h.slice(0,j)+depthCard()+h.slice(j);}catch(e){console.error(e);return h;}};}
// kontuzja w podstawie: zastępuje pierwszy zdrowy zmiennik z głębi składu (gdy kolejność ustawiono ręcznie)
{const _hl=healthyLineup;healthyLineup=function(team,lu){const r=_hl.apply(this,arguments);try{if(!team||team.idx!==SAVE.team||!SAVE.depth||!r.ch.length)return r;
  const ok=r.lu;const ch=[];for(const c of r.ch){const [o,n,l]=c;const K=LINEUP_KEYS.find(x=>x[1]===l);const pos=K?dpPosOfKey(K[0]):null;
    if(!pos||!(DEPTH()[pos]||[]).length){ch.push(c);continue;}const used=new Set(Object.values(ok));used.delete(n.id);
    const ord=DEPTH()[pos];const out=p=>typeof pOut==='function'?pOut(p):!!p.inj;const cand=ord.map(id=>team.players.find(p=>p.id===id)).find(p=>p&&!out(p)&&!used.has(p.id)&&p.pos===pos);
    if(cand&&cand.id!==n.id){ok[K[0]]=cand.id;ch.push([o,cand,l]);}else ch.push(c);}
  return {lu:ok,ch};}catch(e){console.error(e);return r;}};}

// ---------- KARTA: szybka karta — porównanie ----------
{const _pm=popModal;popModal=function(){const h=_pm.apply(this,arguments);try{if(!h||!ui.pop||typeof cmpOpen!=='function')return h;const M='>Pełna karta zawodnika</button>';const i=h.indexOf(M);if(i<0)return h;
  return h.slice(0,i+M.length)+`<button class="ghost" onclick="const i=ui.pop;ui.pop=null;cmpOpen(i)">⚖ ${Z6('Porównaj','Compare')}</button>`+h.slice(i+M.length);}catch(e){return h;}};}

// ---------- KARTA: historia kontuzji (zapis dla zawodników naszego klubu) ----------
function injLog(){if(SAVE.team==null||!SAVE.world)return;const d=today();for(const p of myTeam().players){if(!p.inj||!p.injUntil)continue;const H=p.injH||(p.injH=[]);const L=H[H.length-1];
  if(L&&L.u===p.injUntil)continue;if(L&&!L.b&&L.u!==p.injUntil&&daysBetween(L.d,d)<3){L.u=p.injUntil;L.days=p.injD||L.days;continue;}
  H.push({d,n:p.injN||Z6('Uraz','Injury'),days:p.injD||p.inj,u:p.injUntil,tm:SAVE.team});if(H.length>15)H.splice(0,H.length-15);}}
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);try{injLog();}catch(e){console.error(e);}return r;};}

// ---------- KARTA: szczegółowe statystyki sezonów (dla naszych zawodników zapisywane na koniec sezonu) ----------
{const _of=offseason;offseason=function(){let snap=null,n=null;try{const s=S();if(s&&s.ps&&SAVE.team!=null){n=s.n;snap={};for(const p of myTeam().players.concat(typeof myLoansOut==='function'?myLoansOut():[])){const r=s.ps[p.id];if(r&&r.m)snap[p.id]={k:r.kill||0,a:r.att||0,ae:r.attErr||0,b:r.blk||0,s:r.ace||0,se:r.srvErr||0,dg:r.dig||0,rc:r.rec||0,rp:r.recPos||0};}}}catch(e){console.error(e);}
  const res=_of.apply(this,arguments);
  try{if(snap)for(const id in snap){const P=PLAYERS[id];if(!P)continue;const c=(P.p.car||[]).find(x=>x.n===n);if(c&&!c.x)c.x=snap[id];}}catch(e){console.error(e);}return res;};}
function kStatRow(lab,tm,m,x,cur){const pc=(a,b)=>b?Math.round(a/b*100)+'%':'—';
  return `<tr class="${cur?'kcur':''}"><td class="l">${lab}</td><td class="l">${tm}</td><td>${m}</td><td>${x.k}</td><td>${pc(x.k,x.a)}</td><td>${x.b}</td><td>${x.s}</td><td>${x.dg}</td><td>${x.rc}</td><td>${pc(x.rp,x.rc)}</td></tr>`;}
function kStats(p){const tn=i=>i>=0&&TEAMS[i]?`${tDot(i)}${esc(TEAMS[i].short)}`:'—';const r=(S().ps||{})[p.id];const rows=[];
  if(r&&r.m)rows.push(kStatRow(`${sLabel(S().n)} <small class="mut">(${Z6('trwa','current')})</small>`,tn(p.tm),r.m,{k:r.kill||0,a:r.att||0,b:r.blk||0,s:r.ace||0,dg:r.dig||0,rc:r.rec||0,rp:r.recPos||0},1));
  for(const c of (p.car||[]).slice().reverse())if(c.x)rows.push(kStatRow(sLabel(c.n),tn(c.tm),c.m,c.x));
  if(!rows.length)return '';
  return `<div class="card"><h3>${Z6('Statystyki szczegółowe','Detailed statistics')}</h3><div class="tw"><table><thead><tr><th class="l">${Z6('Sezon','Season')}</th><th class="l">${Z6('Klub','Club')}</th><th>${Z6('Mecze','Apps')}</th><th>${Z6('Ataki skończone','Kills')}</th><th>${Z6('Skut. ataku','Kill %')}</th><th>${Z6('Bloki','Blocks')}</th><th>${Z6('Asy','Aces')}</th><th>${Z6('Obrony','Digs')}</th><th>${Z6('Przyjęcia','Receptions')}</th><th>${Z6('Przyj. poz.','Pos. rec.')}</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>
   <p class="small mut">${Z6('Szczegóły zapisują się dla zawodników Twojego klubu od tej wersji gry.','Details are recorded for your club’s players from this version of the game.')}</p></div>`;}
// ---------- KARTA: wykres oceny ----------
function kRatingChart(p){const mine=p.tm===SAVE.team||(p.loan&&p.loan.from===SAVE.team);const known=mine||(typeof knowOf==='function'?knowOf(p)>=60:true);
  if(!known)return `<div class="card"><h3>${Z6('Ocena w czasie','Rating over time')}</h3><p class="small mut">${Z6('Za mało informacji o zawodniku — wyślij skauta, żeby śledzić jego rozwój.','Not enough information about this player — send a scout to track his development.')}</p></div>`;
  let lab=[],v=[];const D=(SAVE.dev&&SAVE.dev.s||{})[p.id];
  if(D&&D.length>=2){lab=D.map(x=>typeof fmtShort==='function'?fmtShort(x[0]):x[0]);v=D.map(x=>x[1]);const cur=typeof ratingF==='function'?ratingF(p):rating(p);if(D[D.length-1][0]!==today()){lab.push(Z6('teraz','now'));v.push(cur);}}
  else{for(const c of (p.car||[]))if(c.r!=null){lab.push(sLabel(c.n));v.push(c.r);}lab.push(Z6('teraz','now'));v.push(rating(p));}
  if(v.length<2)return `<div class="card"><h3>${Z6('Ocena w czasie','Rating over time')}</h3><p class="small mut">${Z6('Wykres pojawi się po pierwszym miesiącu w klubie albo po pierwszym pełnym sezonie.','The chart appears after the first month at the club or after the first full season.')}</p></div>`;
  const d=Math.round((v[v.length-1]-v[0])*10)/10;
  return `<div class="card"><div class="row"><h3 style="margin:0">${Z6('Ocena w czasie','Rating over time')}</h3><span class="sp"></span><span class="small">${Z6('Zmiana','Change')}: <b class="${d>=1?'good':d<=-1?'bad':''}">${d>0?'+':''}${String(d).replace('.',',')}</b></span></div>
   ${z6Line([{n:Z6('Ocena','Rating'),c:'var(--acc)',v}],lab,{fmt:x=>String(Math.round(x*10)/10).replace('.',',')})}
   <p class="small mut">${D&&D.length>=2?Z6('Dokładna ocena z postępem treningowym, zapisywana co miesiąc.','Exact rating including training progress, recorded monthly.'):Z6('Ocena na koniec kolejnych sezonów.','Rating at the end of each season.')}</p></div>`;}
function kInjuries(p){const H=(p.injH||[]).slice().reverse();const cur=p.inj?`<div class="res"><span class="bad">🚑 ${esc(p.injN||Z6('Uraz','Injury'))}</span> · ${Z6('jeszcze','another')} ${p.inj} ${Z6('dni','days')}${p.injUntil?` (${Z6('do','until')} ${fmtDMY(p.injUntil)})`:''}</div>`:'';
  const sum=H.reduce((s,x)=>s+(+x.days||0),0);
  return `<div class="card"><h3>${Z6('Historia kontuzji','Injury history')}</h3>${cur}${H.length?`<div class="tw"><table><thead><tr><th class="l">${Z6('Data','Date')}</th><th class="l">${Z6('Uraz','Injury')}</th><th>${Z6('Przerwa','Out for')}</th></tr></thead><tbody>${H.map(x=>`<tr><td class="l">${fmtDMY(x.d)}</td><td class="l">${esc(x.n)}</td><td>${x.days} ${Z6('dni','days')}</td></tr>`).join('')}</tbody></table></div><p class="small mut">${Z6(`Łącznie ${H.length} ${H.length===1?'uraz':'urazy/urazów'}, ${sum} dni przerwy.`,`${H.length} injur${H.length===1?'y':'ies'} in total, ${sum} days out.`)}${typeof reinjF==='function'&&reinjF(p)>1.05?' <span class="bad">'+Z6('Niedawno wrócił po urazie — większe ryzyko odnowienia.','Recently back from injury — higher risk of recurrence.')+'</span>':''}</p>`:(cur?'':`<p class="small mut">${p.tm===SAVE.team?Z6('Bez kontuzji w Twoim klubie.','No injuries at your club.'):Z6('Brak danych o kontuzjach — zapisujemy je dla zawodników Twojego klubu.','No injury data — injuries are recorded for your club’s players.')}</p>`)}</div>`;}
{const _kc=kCareer;kCareer=function(p){const h=_kc.apply(this,arguments);try{return kRatingChart(p)+h+kStats(p)+kInjuries(p);}catch(e){console.error(e);return h;}};}

// ---------- zawodnik poza pozycją, choć na ławce siedzi zdrowy specjalista ----------
// (stare zapisy: skład mógł się przestawić, gdy zawodnik był na zgrupowaniu kadry — v319 to naprawia, a tu łatwo wrócić do właściwego ustawienia)
function luOffPos(){const t=myTeam(),lu=myLineup();if(!t||!lu)return [];const st=new Set(Object.values(lu));const out=p=>typeof pOut==='function'?pOut(p):!!p.inj;const res=[];
  for(const [k,l,pos] of LINEUP_KEYS){if(k==='L')continue;const p=t.players.find(x=>x.id===lu[k]);if(!p||p.pos===pos)continue;
    const q=t.players.filter(x=>x.pos===pos&&!st.has(x.id)&&!out(x)&&!x.jr).sort((a,b)=>rating(b,pos)-rating(a,pos))[0];if(q&&rating(q,pos)>=rating(p,pos)-1)res.push({k,l,pos,p,q});}return res;}
function luFixPos(k){const t=myTeam(),lu=myLineup();const x=luOffPos().find(y=>y.k===k);if(!x)return;const p=x.p;lu[k]=x.q.id;
  // zawodnik wraca na swoją pozycję, jeśli jest lepszy od obecnie grającego tam najsłabszego
  const keys=LINEUP_KEYS.filter(([kk,,ps])=>ps===p.pos&&kk!=='L').map(z=>z[0]);const weak=keys.map(kk=>({kk,r:rating(t.players.find(y=>y.id===lu[kk])||p,p.pos)})).sort((a,b)=>a.r-b.r)[0];
  if(weak&&rating(p,p.pos)>weak.r)lu[weak.kk]=p.id;save();render();}
function luOffCard(){const L=luOffPos();if(!L.length)return '';
  return `<div class="card tpnote"><b>⚠ ${Z6('Zawodnik gra poza swoją pozycją','Player out of position')}</b>${L.map(x=>`<div class="row wrap" style="gap:8px;margin-top:6px"><span class="small">${esc(x.p.last)} (${pTag(x.p.pos)}) ${Z6('gra jako','plays as')} <b>${esc(Z6(x.l.replace(/ \d$/,'').toLowerCase(),{R:'setter',A:'opposite',P:'outside hitter',S:'middle blocker'}[x.pos]))}</b> (${rating(x.p,x.pos)}), ${Z6('a na ławce jest','while on the bench is')} ${esc(x.q.first)} <b>${esc(x.q.last)}</b> (${pTag(x.q.pos)}, ${rating(x.q,x.pos)}).</span><span class="sp"></span><button class="ghost sm" onclick="luFixPos('${x.k}')">${Z6('Wstaw do składu','Bring him in')}</button></div>`).join('')}</div>`;}
{const _sv=squadView;squadView=function(){const h=_sv.apply(this,arguments);if(ui.sqTab||SAVE.team==null)return h;try{const c=luOffCard();if(!c)return h;const M='<div class="card"><div class="row"><h2>Skład wyjściowy';const i=h.indexOf(M);return i<0?c+h:h.slice(0,i)+c+h.slice(i);}catch(e){console.error(e);return h;}};}
