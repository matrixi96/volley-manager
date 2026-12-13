// ================= BIURO LIGI: bogate wiadomości (MVP kolejki, niespodzianki, hity, walka o ósemkę) =================
// Przy wysłaniu zapisujemy migawkę (tabela, forma, liderzy) — wiadomość pokazuje stan z tamtego dnia.
function wL(pl,en){return typeof LANG!=='undefined'&&LANG==='en'?en:pl;}
function lgPick(a,seed){return a[hashN(String(seed))%a.length];}
function lgTeamsIn(t){const out=[];const xs=TEAMS.filter(x=>x&&x.name).slice().sort((a,b)=>b.name.length-a.name.length);let rest=String(t);
  for(const x of xs){const i=rest.indexOf(x.name);if(i>=0){out.push([i,x.idx]);rest=rest.slice(0,i)+'¤'.repeat(x.name.length)+rest.slice(i+x.name.length);}}
  return out.sort((a,b)=>a[0]-b[0]).map(x=>x[1]);}
function lgSnap(i){const s=S();let tb=[];try{tb=leagueTable();}catch(e){}const k=tb.findIndex(x=>x.i===i);const r=tb[k]||null;
  let form=[];try{form=teamForm(i).slice(-5).map(w=>w?1:0);}catch(e){}
  let top=null;for(const p of (TEAMS[i].players||[])){const q=(s.ps||{})[p.id];if(q&&q.pts&&(!top||q.pts>top.pts))top={id:p.id,n:p.first[0]+'. '+p.last,pts:q.pts,m:q.m||0};}
  return {i,pos:k>=0?k+1:null,pts:r?r.pts:null,w:r?r.w:null,l:r?r.l:null,sw:r?r.sw:null,sl:r?r.sl:null,form,str:teamStrength(TEAMS[i]),top,n:tb.length};}
function lgH2H(a,b){const out=[];for(const rd of (S().results||[]))for(const g of rd)if((g.h===a&&g.a===b)||(g.h===b&&g.a===a))out.push({h:g.h,a:g.a,sw:g.sw});return out;}
function lgWinP(w,l){const d=teamStrength(TEAMS[w])-teamStrength(TEAMS[l]);return Math.round(100/(1+Math.exp(-0.23*d)));}
function lgPayload(t){const s=S();const tx=String(t);const ids=lgTeamsIn(tx);let k='inne';const P={type:'lg',x:stripEmoji(tx),ids};
  if(/^⭐ MVP/.test(tx)&&s.lastRound&&s.lastRound.mvp){k='mvp';const mv=s.lastRound.mvp;const pl=PLAYERS[mv.id]&&PLAYERS[mv.id].p;
    s.mvpN=s.mvpN||{};s.mvpN[mv.id]=(s.mvpN[mv.id]||0)+1;const g=pl?s.lastRound.res.find(x=>x.h===pl.tm||x.a===pl.tm):null;
    Object.assign(P,{mv:{id:mv.id,pts:mv.pts,blk:mv.blk,ace:mv.ace,cnt:s.mvpN[mv.id]},g,n:s.lastRound.n,team:(s.lastRound.team||[]).map(x=>x.id)});}
  else if(/^😮/.test(tx)&&ids.length>=2){k='niesp';const L=ids[0],W=ids[1];const g=(s.lastRound&&s.lastRound.res||[]).find(x=>(x.h===W&&x.a===L)||(x.h===L&&x.a===W));Object.assign(P,{W,L,g,p:lgWinP(W,L)});}
  else if(/^📣 Hit/.test(tx)&&ids.length>=2){k='hit';Object.assign(P,{h2h:lgH2H(ids[0],ids[1])});}
  else if(/czołowej ósemki/.test(tx)&&ids.length){k=/wypada/.test(tx)?'osemka-':'osemka+';}
  else if(/liderem ligi/.test(tx)){k='lider';if(!ids.length&&SAVE.team!=null)ids.push(SAVE.team);try{P.top3=leagueTable().slice(0,3).map(r=>({i:r.i,pts:r.pts,w:r.w,l:r.l}));}catch(e){}}
  else if(/^🏆 .*losowanie/.test(tx)&&ids.length){k='puchar';if(SAVE.team!=null&&!ids.includes(SAVE.team))ids.unshift(SAVE.team);const d=tx.match(/\((\d\d\.\d\d\.\d{4})\)/);P.dt=d?d[1]:'';P.rd=(tx.match(/losowanie \(([^)]+)\)/)||[])[1]||'';P.home=/u siebie/.test(tx);}
  P.k=k;P.snap=ids.slice(0,2).map(lgSnap);return P;}
{const _mf=mailFromNews;mailFromNews=function(t){const before=(SAVE.mail||[])[0];const r=_mf.apply(this,arguments);
  try{const m=(SAVE.mail||[])[0];if(!m||m===before||!m.b||m.b.type!=='text')return r;const tx=String(t);
    if(m.from==='Biuro ligi'||/czołowej ósemki/.test(tx)){if(/czołowej ósemki/.test(tx)){m.cat='liga';m.from='Biuro ligi';m.s='Liga';}m.b=lgPayload(tx);}}catch(e){console.error(e);}return r;};}

// ---- rysowanie ----
function lgCrest(i,z){return typeof teamCrest==='function'?teamCrest(i,z):'';}
function lgForm(f){return (f||[]).map(x=>`<i class="lgf ${x?'w':'l'}">${x?wL('Z','W'):wL('P','L')}</i>`).join('')||'<span class="mut small">—</span>';}
function lgRow(sn){if(!sn)return '';const t=TEAMS[sn.i];
  return `<div class="lgrow">${lgCrest(sn.i,34)}<div class="lgrn"><b>${esc(t.name)}</b><small>${sn.pos?`${sn.pos}. ${wL('miejsce','place')} · ${sn.pts} ${wL('pkt','pts')} · ${sn.w}–${sn.l}`:wL('poza tabelą ligi','not in the league table')}</small></div>
    <div class="lgrc"><span class="small mut">${wL('forma','form')}</span><span>${lgForm(sn.form)}</span></div><div class="lgrc"><span class="small mut">${wL('siła składu','squad strength')}</span><b>${sn.str}</b></div>
    <div class="lgrc"><span class="small mut">${wL('najlepszy punktujący','top scorer')}</span><b>${sn.top?esc(sn.top.n)+' · '+sn.top.pts+' '+wL('pkt','pts'):'—'}</b></div></div>`;}
function lgTile(v,l,c){return `<div class="lgt"><b class="${c||''}">${v}</b><small>${l}</small></div>`;}
function lgGame(g){if(!g)return '';return `<div class="lggame">${lgCrest(g.h,26)}<b>${esc(TEAMS[g.h].short)}</b><span class="lgsc">${g.sw[0]}:${g.sw[1]}</span><b>${esc(TEAMS[g.a].short)}</b>${lgCrest(g.a,26)}<small class="mut">${(g.sets||[]).map(x=>x[0]+':'+x[1]).join(', ')}</small></div>`;}
function lgMine(b){const my=SAVE.team;const nx=(()=>{try{const c=myNext();return c?(c.h===my?c.a:c.h):null;}catch(e){return null;}})();
  const ids=b.ids||[];if(ids.includes(my))return `<div class="lgnote good">🏐 ${wL('Chodzi o nasz klub.','This is about our club.')}</div>`;
  if(nx!=null&&ids.includes(nx))return `<div class="lgnote warn">⚠️ ${wL(`${TEAMS[nx].name} to nasz najbliższy rywal.`,`${TEAMS[nx].name} are our next opponents.`)} <button class="link" onclick="go('mecz')">${wL('Odprawa przed meczem →','Pre-match briefing →')}</button></div>`;return '';}
function lgMailHtml(m){const b=m.b;const sn=b.snap||[];let hero='',body='';
  if(b.k==='mvp'&&b.mv&&PLAYERS[b.mv.id]){const p=PLAYERS[b.mv.id].p;const mv=b.mv;const t=TEAMS[p.tm];
    const head=mv.blk>=5?wL('Mur pod siatką','A wall at the net'):mv.ace>=4?wL('Armata z linii zagrywki','A cannon from the service line'):mv.pts>=25?wL('Show jednego aktora','A one-man show'):mv.pts>=18?wL('Lider w ataku','Leading the attack'):wL('Cichy bohater kolejki','The round\'s quiet hero');
    const Q=[wL('Cieszę się, ale wygrała cała drużyna.','I\'m happy, but the whole team won this.'),wL('Rozgrywający dawał mi świetne piłki — reszta była prosta.','The setter gave me great balls — the rest was easy.'),wL('Pracowaliśmy nad tym cały tydzień na treningach.','We worked on this all week in training.'),wL('Takie mecze się pamięta. Jedziemy dalej!','You remember games like this. On we go!'),wL('Najważniejsze są punkty dla zespołu, nie moje statystyki.','Points for the team matter, not my stats.')];
    hero=`<div class="lghero" style="--c1:${t?t.color:'#334155'}"><div class="lgface">${pFace(p,104)}</div><div><span class="lgbadge">⭐ ${wL('MVP','MVP')} ${b.n}. ${wL('kolejki','round')}</span><h3>${esc(head)}</h3><div class="lgname">${esc(p.first)} <b>${esc(p.last)}</b></div>
      <div class="small">${t?lgCrest(p.tm,20)+' '+esc(t.name)+' · ':''}${POS_NAMES[p.pos]} · ${p.age} ${wL('l.','y/o')} · ${wL('ocena','rating')} ${rating(p)}</div></div></div>`;
    body=`<div class="lgtiles">${lgTile(mv.pts,wL('punktów','points'),'acc')}${lgTile(mv.blk,wL('bloków','blocks'))}${lgTile(mv.ace,wL('asów','aces'))}${lgTile(mv.cnt+'×',wL('MVP w tym sezonie','MVP this season'),mv.cnt>1?'good':'')}</div>
      ${lgGame(b.g)}<blockquote class="lgq">„${esc(lgPick(Q,m.id))}” <small>— ${esc(p.first[0])}. ${esc(p.last)}</small></blockquote>
      ${(b.team||[]).length?`<h4 class="lgh">${wL('Drużyna kolejki','Team of the round')}</h4><div class="lgteam">${b.team.map(id=>{const P=PLAYERS[id];if(!P)return '';const q=P.p;return `<button class="lgtm" onclick="openCard('${id}')">${pFace(q,46)}<small>${pTag(q.pos)}</small><b>${esc(q.last)}</b><small class="mut">${TEAMS[q.tm]?esc(TEAMS[q.tm].short):''}</small></button>`;}).join('')}</div>`:''}`;}
  else if(b.k==='niesp'&&b.W!=null){const g=b.g;const W=b.W,L=b.L;
    hero=`<div class="lghero vs" style="--c1:${TEAMS[W].color};--c2:${TEAMS[L].color}"><span class="lgbadge">😮 ${wL('Niespodzianka','Upset')}</span><div class="lgvs"><div>${lgCrest(W,64)}<b>${esc(TEAMS[W].name)}</b></div><span class="lgsc big">${g?(g.h===W?g.sw[0]+':'+g.sw[1]:g.sw[1]+':'+g.sw[0]):'3:?'}</span><div>${lgCrest(L,64)}<b>${esc(TEAMS[L].name)}</b></div></div>
      <h3>${esc(lgPick([wL('Dawid pokonał Goliata','David beat Goliath'),wL('Faworyt na deskach','The favourite floored'),wL('Nikt na to nie stawiał','Nobody bet on this'),wL('Tabela nie gra — grają ludzie','The table doesn\'t play — people do')],m.id))}</h3></div>`;
    const sw=sn.find(x=>x.i===W),sl=sn.find(x=>x.i===L);
    body=`<div class="lgtiles">${lgTile(b.p+'%',wL('szans dawano zwycięzcy przed meczem','win chance given beforehand'),'acc')}${lgTile(Math.abs((sl?sl.str:0)-(sw?sw.str:0)),wL('punktów różnicy w sile składów','points of squad strength gap'))}${sw&&sw.pos?lgTile(sw.pos+'.',wL('miejsce zwycięzcy','winner\'s place')):''}${sl&&sl.pos?lgTile(sl.pos+'.',wL('miejsce przegranego','loser\'s place')):''}</div>
      ${g?`<div class="small mut" style="margin:6px 0">${wL('Sety','Sets')}: ${(g.sets||[]).map(x=>g.h===W?x[0]+':'+x[1]:x[1]+':'+x[0]).join(', ')}</div>`:''}${sn.map(lgRow).join('')}`;}
  else if(b.k==='hit'&&sn.length>=2){const [A,B]=sn;const tot=Math.max(1,A.str+B.str);
    hero=`<div class="lghero vs" style="--c1:${TEAMS[A.i].color};--c2:${TEAMS[B.i].color}"><span class="lgbadge">📣 ${wL('Hit kolejki','Match of the round')}</span><div class="lgvs"><div>${lgCrest(A.i,64)}<b>${esc(TEAMS[A.i].name)}</b><small>${A.pos?A.pos+'. '+wL('miejsce','place'):''}</small></div><span class="lgsc big">vs</span><div>${lgCrest(B.i,64)}<b>${esc(TEAMS[B.i].name)}</b><small>${B.pos?B.pos+'. '+wL('miejsce','place'):''}</small></div></div></div>`;
    const h2=b.h2h||[];
    body=`<div class="lgcmp"><div class="lgbar"><span>${A.str}</span><div><i style="width:${A.str/tot*100}%;background:${TEAMS[A.i].color}"></i><i style="width:${B.str/tot*100}%;background:${TEAMS[B.i].color}"></i></div><span>${B.str}</span></div><small class="mut">${wL('siła składów','squad strength')}</small></div>
      <div class="lgtiles">${lgTile((A.pts??'—')+' : '+(B.pts??'—'),wL('punkty w tabeli','table points'),'acc')}${lgTile((A.w??0)+'–'+(A.l??0)+' / '+(B.w??0)+'–'+(B.l??0),wL('bilans','record'))}${lgTile(h2.length?h2.map(g=>g.h===A.i?g.sw[0]+':'+g.sw[1]:g.sw[1]+':'+g.sw[0]).join(', '):'—',h2.length?wL('wcześniej w sezonie','earlier this season'):wL('pierwsze starcie w sezonie','first meeting this season'))}</div>
      ${sn.map(lgRow).join('')}`;}
  else if((b.k==='osemka+'||b.k==='osemka-')&&sn.length){const A=sn[0];const up=b.k==='osemka+';
    hero=`<div class="lghero" style="--c1:${TEAMS[A.i].color}"><div class="lgface">${lgCrest(A.i,84)}</div><div><span class="lgbadge">${up?'📈':'📉'} ${wL('Walka o play-off','Play-off race')}</span><h3>${esc(up?wL(`${TEAMS[A.i].name} w czołowej ósemce`,`${TEAMS[A.i].name} into the top eight`):wL(`${TEAMS[A.i].name} poza ósemką`,`${TEAMS[A.i].name} drop out of the top eight`))}</h3><div class="small">${A.pos?A.pos+'. '+wL('miejsce','place')+' · '+A.pts+' '+wL('pkt','pts'):''}</div></div></div>`;
    let gap='';try{const tb=leagueTable();const e8=tb[7],e9=tb[8];if(e8&&e9)gap=lgTile(Math.abs(e8.pts-e9.pts),wL('pkt różnicy między 8. a 9. miejscem','pts between 8th and 9th'),'acc');}catch(e){}
    body=`<div class="lgtiles">${gap}${lgTile(lgForm(A.form),wL('ostatnie mecze','last matches'))}${A.top?lgTile(esc(A.top.n)+' · '+A.top.pts+' '+wL('pkt','pts'),wL('najlepszy punktujący','top scorer')):''}</div>`;}
  else if(b.k==='lider'&&sn.length){const A=sn[0];const t3=b.top3||[];
    hero=`<div class="lghero" style="--c1:${TEAMS[A.i].color}"><div class="lgface">${lgCrest(A.i,84)}</div><div><span class="lgbadge">🏆 ${wL('Nowy lider','New leader')}</span><h3>${esc(A.i===SAVE.team?wL('Jesteśmy na szczycie!','We are top of the table!'):wL(`${TEAMS[A.i].name} na czele tabeli`,`${TEAMS[A.i].name} top the table`))}</h3><div class="small">${A.pts} ${wL('pkt','pts')} · ${A.w}–${A.l}</div></div></div>`;
    body=`<div class="lgtiles">${t3[1]?lgTile('+'+(t3[0].pts-t3[1].pts),wL('pkt przewagi nad 2. miejscem','pts ahead of 2nd'),'acc'):''}${lgTile(lgForm(A.form),wL('ostatnie mecze','last matches'))}${A.top?lgTile(esc(A.top.n)+' · '+A.top.pts+' '+wL('pkt','pts'),wL('najlepszy punktujący','top scorer')):''}</div>
      ${t3.length?`<h4 class="lgh">${wL('Czołówka','Top of the table')}</h4>${t3.map((r,k)=>`<div class="lggame"><b>${k+1}.</b>${lgCrest(r.i,24)}<b style="flex:1">${esc(TEAMS[r.i].name)}</b><span class="mut small">${r.w}–${r.l}</span><b>${r.pts} ${wL('pkt','pts')}</b></div>`).join('')}`:''}`;}
  else if(b.k==='puchar'&&sn.length>=2){const [A,B]=sn;
    hero=`<div class="lghero vs" style="--c1:${TEAMS[A.i].color};--c2:${TEAMS[B.i].color}"><span class="lgbadge">🏆 ${esc(typeof cupName==='function'?cupName(myCountry()):wL('Puchar','Cup'))}${b.rd?' · '+esc(b.rd):''}</span><div class="lgvs"><div>${lgCrest(b.home?A.i:B.i,64)}<b>${esc(TEAMS[b.home?A.i:B.i].name)}</b></div><span class="lgsc big">vs</span><div>${lgCrest(b.home?B.i:A.i,64)}<b>${esc(TEAMS[b.home?B.i:A.i].name)}</b></div></div><h3>${b.dt?esc(b.dt):''}</h3></div>`;
    const lgA=lgOf(A.i),lgB=lgOf(B.i);
    body=`<div class="lgtiles">${lgTile(esc(LG_N[lgA]),TEAMS[A.i].short)}${lgTile(esc(LG_N[lgB]),TEAMS[B.i].short)}${lgTile(A.str+' : '+B.str,wL('siła składów','squad strength'),'acc')}${lgTile(b.home?wL('u siebie','home'):wL('na wyjeździe','away'),wL('gramy','we play'))}</div>${sn.map(lgRow).join('')}`;}
  else{hero=`<p class="mtext">${esc(b.x)}</p>`;body=sn.map(lgRow).join('');}
  return `<div class="lgm">${hero}${body}${lgMine(b)}</div>`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){if(m&&m.b&&m.b.type==='lg'){try{return lgMailHtml(m);}catch(e){console.error(e);return `<p class="mtext">${esc(m.b.x||m.t)}</p>`;}}return _mb.apply(this,arguments);};}
