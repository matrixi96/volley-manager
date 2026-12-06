// ================= SKŁAD: pasek przed meczem, kadra meczowa (14), skrót taktyki =================
// Kadra meczowa: do protokołu wpisuje się najwyżej 14 zawodników (szóstka, libero i rezerwowi).
// Kto jest poza kadrą, nie może wejść z ławki. Dotyczy wszystkich drużyn; AI wybiera kadrę automatycznie.
const MD_MAX=14;
function mdAuto(t,lu){const ids=new Set(Object.values(lu||{}).filter(Boolean));const ok=t.players.filter(p=>!(p.inj>0));
  const rest=ok.filter(p=>!ids.has(p.id)).sort((a,b)=>rating(b)-rating(a));const out=new Set(ids);
  const need=[...ok.filter(p=>ids.has(p.id))];const has=pos=>[...out].some(id=>{const p=t.players.find(x=>x.id===id);return p&&p.pos===pos;});
  // drugi libero i drugi rozgrywający, jeśli są
  for(const pos of ['L','R']){const cnt=[...out].filter(id=>{const p=t.players.find(x=>x.id===id);return p&&p.pos===pos;}).length;if(cnt<2){const c=rest.find(p=>p.pos===pos&&!out.has(p.id));if(c&&out.size<MD_MAX)out.add(c.id);}}
  for(const p of rest){if(out.size>=MD_MAX)break;out.add(p.id);}void need;void has;return out;}
// moja kadra: SAVE.mdOut = zawodnicy świadomie odsunięci; reszta zdrowych wg kolejności, maks. 14
function mdMine(){const t=myTeam(),lu=myLineup();const outSet=new Set(SAVE.mdOut||[]);const ids=new Set(Object.values(lu).filter(Boolean));
  const ok=t.players.filter(p=>!(p.inj>0)&&!outSet.has(p.id));const sq=new Set([...ids]);
  if(!SAVE.mdOut)return mdAuto(t,lu);
  for(const p of ok.filter(p=>!ids.has(p.id)).sort((a,b)=>rating(b)-rating(a))){if(sq.size>=MD_MAX)break;sq.add(p.id);}return sq;}
function mdSquad(t,lu){return t.idx===SAVE.team?mdMine():mdAuto(t,lu);}
{const _ms=makeSide;makeSide=function(team,lu,tac,home,x){try{if(team&&team.idx>=0&&TEAMS[team.idx]===team&&(team.players.length>MD_MAX||(team.idx===SAVE.team&&SAVE.mdOut&&SAVE.mdOut.length))){const sq=mdSquad(team,lu);for(const id of Object.values(lu||{}))if(id)sq.add(id);
  const orig=team.players;team.players=orig.filter(p=>sq.has(p.id));try{return _ms.call(this,team,lu,tac,home,x);}finally{team.players=orig;}}}catch(e){console.error(e);}return _ms.apply(this,arguments);};}
function mdToggle(id){const t=myTeam();const lu=myLineup();if(Object.values(lu).includes(id))return;const sq=mdMine();
  SAVE.mdOut=SAVE.mdOut||t.players.filter(p=>!sq.has(p.id)).map(p=>p.id);const o=new Set(SAVE.mdOut);
  if(sq.has(id)){o.add(id);}else{if(sq.size>=MD_MAX){tradeMsg(false,_t('Kadra meczowa jest pełna (14). Najpierw odsuń kogoś z ławki.'));return;}o.delete(id);}
  SAVE.mdOut=[...o];save();render();}
function mdBest(){autoLu();SAVE.mdOut=null;save();render();}
function sqStars(v){const s=Math.max(0.5,Math.min(5,Math.round((v-48)/7*2)/2));let h='';for(let i=1;i<=5;i++)h+=s>=i?'★':s>=i-0.5?'<span style="opacity:.55">★</span>':'<span style="opacity:.25">★</span>';return h;}
function sqStrip(){const t=myTeam(),lu=myLineup();const c=myNext();const w=c?nextEvent():null;const str=lineupStrength(t,lu);const sq=mdMine();
  let opp='—';if(c){const oi=c.kind==='nt'?null:(c.h===SAVE.team?c.a:c.h);opp=c.kind==='nt'?esc(natN(c.h===myNT()?c.a:c.h)):(TEAMS[oi]?`${teamCrest(oi,18)} ${esc(TEAMS[oi].name)}`:'—');opp+=w?` · ${fmtShort(w.d)}${c.kind!=='nt'?' · '+(c.h===SAVE.team?'D':'W'):''}`:'';}
  let ostr='';try{if(c&&c.kind!=='nt'){const oi=c.h===SAVE.team?c.a:c.h;const os=lineupStrength(TEAMS[oi],autoLineup(TEAMS[oi]));ostr=` <small class="mut">${_t('rywal')} ${sqStars(os)}</small>`;}}catch(e){}
  return `<div class="card sqstrip"><div><small>${_t('NASTĘPNY RYWAL')}</small><b>${opp}</b></div><div><small>${_t('SIŁA SKŁADU')}</small><b class="acc">${sqStars(str)} <span class="mut" style="font-size:13px">${str}</span>${ostr}</b></div>
   <div><small>${_t('KADRA MECZOWA')}</small><b>${sq.size}/${MD_MAX}</b></div><span class="sp"></span><button class="btn" onclick="mdBest()">${_t('Najsilniejszy skład')}</button></div>`;}
function sqTacSum(){const tc=myTac();const it=[['ZAGRYWKA',(SERVE_OPT[tc.serve??1]||SERVE_OPT[1])[0]],['ROZEGRANIE',(DIST_OPT[tc.dist||0]||DIST_OPT[0])[0]],['ATAK',(ATK_OPT[tc.atk||0]||ATK_OPT[0])[0]+(tc.adir?' · '+ADIR_OPT[tc.adir][0].toLowerCase():'')],['OBRONA',tc.dsys===1?'Rotacyjna':'„Diament”']];
  return `<div class="card sqtac">${it.map(([k,v])=>`<div><small>${_t(k)}</small><b>${_t(v)}</b></div>`).join('')}<span class="sp"></span><button class="ghost" onclick="go('taktyka')">${_t('Plan meczu')} →</button></div>`;}
function sqMdCard(){const t=myTeam(),lu=myLineup();const sq=mdMine();const st=new Set(Object.values(lu).filter(Boolean));
  const row=(p,grp)=>{const lock=st.has(p.id);const fr=frOf(p);return `<tr class="${p.inj>0?'injr':''}"><td class="l"><span class="fcell">${pFace(p,24)}<button class="link pn" onclick="openPop('${p.id}')">${esc(p.first[0])}. <b>${esc(p.last)}</b></button></span></td><td>${pTag(p.pos)}</td><td><b>${rating(p)}</b></td><td>${formChip(p)}</td><td>${(p.mor??60)>=65?`<span class="good">${_t('dobre')}</span>`:(p.mor??60)>=45?`<span class="mid">${_t('przeciętne')}</span>`:`<span class="bad">${_t('słabe')}</span>`}</td><td><span class="frbar"><i style="width:${fr}%;background:${fr>=80?'var(--good)':fr>=60?'#fbbf24':'var(--bad)'}"></i></span> ${fr}%</td>
   <td>${p.inj>0?`<span class="bad">🚑 ${p.inj} ${_t('dni')}</span>`:'<span class="good">✓</span>'}</td><td>${lock?'<span class="mut small">'+_t('w szóstce')+'</span>':p.inj>0?'':`<button class="ghost sm" onclick="mdToggle('${p.id}')">${grp==='b'?'−':'+'}</button>`}</td></tr>`;};
  const starters=t.players.filter(p=>st.has(p.id)),bench=t.players.filter(p=>sq.has(p.id)&&!st.has(p.id)).sort((a,b)=>rating(b)-rating(a)),out=t.players.filter(p=>!sq.has(p.id)).sort((a,b)=>(a.inj>0)-(b.inj>0)||rating(b)-rating(a));
  const hd=(l,n)=>`<tr class="mdgrp"><td colspan="8">${l} ${n}</td></tr>`;
  return `<div class="card"><div class="row"><h2>${_t('Kadra meczowa')}</h2><span class="sp"></span><span class="small mut">${_t('Do protokołu wpisuje się najwyżej 14 zawodników. Spoza kadry nikt nie wejdzie z ławki.')}</span></div>
   <div class="tw"><table class="mdtab"><thead><tr><th class="l">${_t('Zawodnik')}</th><th>${_t('Poz')}</th><th>${_t('Ocena')}</th><th>${_t('Forma')}</th><th>${_t('Morale')}</th><th>${_t('Świeżość')}</th><th>${_t('Zdrowie')}</th><th></th></tr></thead><tbody>
   ${hd(_t('SKŁAD WYJŚCIOWY'),`${starters.length}/7`)}${starters.map(p=>row(p,'s')).join('')}
   ${hd(_t('ŁAWKA'),`${bench.length} ${_t('z')} ${MD_MAX-starters.length}`)}${bench.map(p=>row(p,'b')).join('')}
   ${hd(_t('POZA KADRĄ MECZOWĄ'),out.length)}${out.map(p=>row(p,'o')).join('')}</tbody></table></div></div>`;}
{const _sv=squadView;squadView=function(){const h=_sv.apply(this,arguments);if(ui.sqTab||SAVE.team==null)return h;try{
  const i=h.indexOf('<div class="card"><div class="row"><h2>Skład wyjściowy');if(i<0)return sqStrip()+h;
  return h.slice(0,i)+sqStrip()+h.slice(i)+sqTacSum()+sqMdCard();}catch(e){console.error(e);return h;}};}
