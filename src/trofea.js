// ================= TROFEA: GRAFIKA I PODSUMOWANIE + RAPORT „WSCHODZĄCE GWIAZDY” (30.04) =================
const TL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
const TROF_RE=/^🏆.*(wygrywa|zdobywa|Mistrzem ligi juniorów)/;
const TROF_T=t=>/(wygrywa |zdobywa |Mistrzem ligi juniorów)/.test(String(t||''))&&!/losowanie|liderem|lider/.test(String(t||''));
function trName(tx){const s=stripEmoji(String(tx)).replace(/\p{Regional_Indicator}{2}\s*/gu,'');let m=s.match(/wygrywa (.+?) w sezonie/)||s.match(/wygrywa (.+?)!/)||s.match(/zdobywa (.+?)!/)||s.match(/wygrywa (.+?)\.?$/);if(m)return m[1].trim();if(/juniorów/.test(s))return TL('Liga juniorów','Junior league');return TL('Trofeum','Trophy');}
// migawka w chwili wysłania: finał (wynik), czołówka ligi, najlepsi zawodnicy sezonu
function trPayload(tx,ids){const s=S();const ch=ids[0];const P={k:'trofeum',ch,comp:trName(tx),n:s?s.n:null};
  try{if(/Puchar Europy/.test(tx)&&s.euro&&s.euro.cl&&s.euro.cl.ff){const f=s.euro.cl.ff[3];if(f&&f.res)P.fin={h:f.h,a:f.a,sw:f.res.sw.slice()};const b=s.euro.cl.ff[2];if(b&&b.res)P.bronze=rw(b);}}catch(e){}
  try{if(/Puchar Kontynentalny/.test(tx)&&s.euro&&s.euro.cev){const cr=s.euro.cev.rounds[s.euro.cev.rounds.length-1];const t=cr&&cr.ties&&cr.ties[0];if(t)P.fin={h:t.a,a:t.b,two:1};}}catch(e){}
  try{if(s.cups)for(const c in s.cups){const C=s.cups[c];if(C.champ===ch&&C.rounds&&C.rounds.length){const L=C.rounds[C.rounds.length-1];const t=L&&L.ties&&L.ties.find(x=>x.h===ch||x.a===ch);if(t&&t.res)P.fin={h:t.h,a:t.a,sw:(t.res.sw||t.res).slice?(t.res.sw||t.res).slice():null};}}}catch(e){}
  try{const lg=lgOf(ch);const fin=s.lgFinal&&s.lgFinal[lg];if(fin)P.lgTop=fin.slice(0,3);P.lg=lg;P.lgPos=fin?fin.indexOf(ch)+1:null;}catch(e){}
  try{const ps=s.ps||{};P.tops=(TEAMS[ch].players||[]).filter(p=>ps[p.id]&&ps[p.id].pts).sort((a,b)=>ps[b.id].pts-ps[a.id].pts).slice(0,3).map(p=>({id:p.id,pts:ps[p.id].pts,m:ps[p.id].m||0}));}catch(e){}
  P.str=teamStrength(TEAMS[ch]);return P;}
{const _lp=lgPayload;lgPayload=function(t){const P=_lp.apply(this,arguments);try{if(TROF_RE.test(String(t))&&P.ids&&P.ids.length)Object.assign(P,trPayload(t,P.ids));}catch(e){console.error(e);}return P;};}
// ---- grafika ----
function trConf(seed,cols){let h=hashN(String(seed));const r=()=>{h=(h*1103515245+12345)>>>0;return (h>>>8)/16777216;};let o='';
  for(let i=0;i<70;i++){const x=r()*1200,y=r()*190,w=4+r()*7,c=cols[i%cols.length],a=Math.round(r()*180);o+=`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(1)}" height="${(w*0.45).toFixed(1)}" fill="${c}" opacity="${(0.55+r()*0.4).toFixed(2)}" transform="rotate(${a} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;}return o;}
function trCup(x,y,sc){return `<g transform="translate(${x},${y}) scale(${sc})"><defs><linearGradient id="trg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a16207"/><stop offset=".45" stop-color="#fde047"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>
  <path d="M-34 0 h68 v14 q0 46 -34 54 q-34 -8 -34 -54 z" fill="url(#trg)"/><path d="M-34 8 q-26 0 -22 22 q4 16 26 18" fill="none" stroke="url(#trg)" stroke-width="7"/><path d="M34 8 q26 0 22 22 q-4 16 -26 18" fill="none" stroke="url(#trg)" stroke-width="7"/>
  <rect x="-8" y="66" width="16" height="22" fill="#ca8a04"/><rect x="-28" y="88" width="56" height="14" rx="2" fill="#92400e"/><rect x="-36" y="102" width="72" height="10" rx="2" fill="#78350f"/><circle cx="0" cy="26" r="9" fill="#fef9c3" opacity=".55"/></g>`;}
function trScene(P){const k='tf';const t=TEAMS[P.ch];const col=t&&t.color||'#facc15';const cols=[col,'#facc15','#ffffff','#f97316',col];
  const pl=(P.tops||[]).map(x=>PLAYERS[x.id]&&PLAYERS[x.id].p).filter(Boolean);
  return scnWrap(k,`<defs><radialGradient id="trsp" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fef3c7" stop-opacity=".35"/><stop offset="1" stop-color="#0b1220" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="200" fill="#0b1220"/><rect width="1200" height="200" fill="${col}" opacity=".18"/><rect width="1200" height="200" fill="url(#trsp)"/>${trConf(P.ch+'|'+P.comp,cols)}
    <g transform="translate(90,34)">${typeof teamCrest==='function'?teamCrest(P.ch,128).replace('<svg','<svg x="0" y="0"'):''}</g>
    ${trCup(600,32,1.15)}${scnTxt(600,24,String(P.comp).toUpperCase(),{s:15,f:'#fde68a'})}${scnTxt(600,190,(t?t.name:'').toUpperCase(),{s:17,f:'#fff'})}
    ${pl[0]?scnPl(pl[0],112,860,30):''}${pl[1]?scnPl(pl[1],96,990,46):''}`,`${P.comp} — ${t?t.name:''}`);}
function trMailHtml(m){const P=m.b;const t=TEAMS[P.ch];if(!t)return null;const tn=i=>TEAMS[i]?esc(TEAMS[i].short||TEAMS[i].name):'?';
  const cells=[];
  if(P.fin&&P.fin.h!=null){const op=P.fin.h===P.ch?P.fin.a:P.fin.h;const sw=P.fin.sw;const my=sw&&(P.fin.h===P.ch?sw[0]:sw[1]),ot=sw&&(P.fin.h===P.ch?sw[1]:sw[0]);
    cells.push(lgTile(sw?`${my}:${ot}`:'✔',TL('finał z','final vs')+' '+tn(op),'acc'));}
  if(P.lgPos)cells.push(lgTile(`${P.lgPos}.`,TL('miejsce w lidze','league place')+(P.lg!=null?' · '+esc(LG_N[P.lg]||''):'')));
  cells.push(lgTile(String(P.str),TL('siła składu','squad strength')));
  if(P.bronze!=null)cells.push(lgTile(tn(P.bronze),TL('3. miejsce','3rd place')));
  const tops=(P.tops||[]).map(x=>{const p=PLAYERS[x.id]&&PLAYERS[x.id].p;if(!p)return '';return `<button class="ghost" onclick="openCard('${p.id}')">👤 ${esc(p.first[0])}. ${esc(p.last)} <small class="mut">· ${x.pts} ${TL('pkt','pts')}${x.m?' · '+x.m+' '+TL('mecz.','m'):''}</small></button>`;}).join('');
  const podium=P.lgTop&&P.lgTop.length>1?`<div class="small mut" style="margin-top:8px">${TL('Czołówka ligi','League top 3')}: ${P.lgTop.map((i,k)=>`<b>${k+1}.</b> ${tn(i)}`).join(' · ')}</div>`:'';
  const mine=P.ch===SAVE.team;
  return `${trScene(P)}<p class="mtext">${mine?TL(`<b>To nasze trofeum!</b> ${esc(t.name)} zdobywa: ${esc(P.comp)}.`,`<b>Our trophy!</b> ${esc(t.name)} wins: ${esc(P.comp)}.`):TL(`${esc(t.name)} zdobywa trofeum: <b>${esc(P.comp)}</b>.`,`${esc(t.name)} win the trophy: <b>${esc(P.comp)}</b>.`)}</p>
    <div class="lgtiles">${cells.join('')}</div>${tops?`<div class="small mut" style="margin:10px 0 4px">${TL('Najlepsi zawodnicy sezonu w drużynie','Team\'s best players of the season')}</div><div class="mact mglinks">${tops}</div>`:''}${podium}`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){try{if(m&&m.b&&m.b.type==='lg'&&(m.b.k==='trofeum'||TROF_T(m.t))){if(m.b.k!=='trofeum'&&m.b.ids&&m.b.ids.length)Object.assign(m.b,trPayload(m.t,m.b.ids));if(m.b.k==='trofeum'){const h=trMailHtml(m);if(h)return h;}}}catch(e){console.error(e);}return _mb.apply(this,arguments);};}

// ================= RAPORT: TOP 50 WSCHODZĄCYCH GWIAZD ŚWIATA (30 kwietnia, przed naborem juniorów 1 maja) =================
// Gracze do 21 lat z całego świata: potencjał, obecna ocena i postęp w tym sezonie (ocena z początku sezonu zapisywana przy starcie sezonu).
function rsSnapBase(){try{if(!SAVE.world||!S())return;const n=S().n;if(SAVE.rsBase&&SAVE.rsBase.n===n)return;const o={};for(const p of W().players){if(p.retired||p.age>22)continue;o[p.id]=rating(p);}SAVE.rsBase={n,r:o};}catch(e){}}
function rsList(){const B=SAVE.rsBase&&SAVE.rsBase.n===S().n?SAVE.rsBase.r:{};const L=[];
  for(const p of W().players){if(p.retired||p.age>21||p.pos==null)continue;const r=rating(p),pt=p.pot!=null?p.pot:r;const g=B[p.id]!=null?r-B[p.id]:null;
    const sc=pt*0.6+r*0.4+(g!=null?Math.max(0,g)*1.2:0)-(p.age-17)*0.4;L.push({id:p.id,sc,r,g,age:p.age,tm:p.tm,pos:p.pos,nat:pNat(p)});}
  return L.sort((a,b)=>b.sc-a.sc).slice(0,50);}
function rsSend(){try{if(SAVE.team==null||!S())return;const n=S().n;if(SAVE.rsSent===n)return;SAVE.rsSent=n;const L=rsList();
  const pl=L.filter(x=>x.nat==='PL').length;const mine=L.filter(x=>x.tm===SAVE.team).length;
  sendMail({cat:'media',from:TL('Globalny raport skautów','Global scouting report'),t:TL(`Top 50 wschodzących gwiazd świata — sezon ${sLabel(n)}`,`World's top 50 rising stars — ${sLabel(n)}`),s:TL('Raport przed naborem juniorów','Report before the youth intake'),
    b:{type:'rstars',n,L,pl,mine},ic:'⭐'});}catch(e){console.error(e);}}
{const _nd=nextDay;nextDay=function(){const r=_nd.apply(this,arguments);try{if(SAVE.team!=null&&S()){const d=today();if(d.slice(5)==='04-30')rsSend();if(!SAVE.rsBase||SAVE.rsBase.n!==S().n)rsSnapBase();}}catch(e){}return r;};}
{const _os=offseason;offseason=function(){const r=_os.apply(this,arguments);rsSnapBase();return r;};}
function rsScene(L){const k='rs';const P=L.slice(0,5).map(x=>PLAYERS[x.id]&&PLAYERS[x.id].p).filter(Boolean);let st='';let h=7;for(let i=0;i<90;i++){h=(h*1103515245+12345)>>>0;const x=(h>>>8)%1200;h=(h*1103515245+12345)>>>0;const y=(h>>>8)%200;st+=`<circle cx="${x}" cy="${y}" r="${(i%3)*0.6+0.6}" fill="#fff" opacity="${0.25+(i%5)*0.12}"/>`;}
  return scnWrap(k,`<rect width="1200" height="200" fill="#0a0f24"/><rect width="1200" height="200" fill="#4c1d95" opacity=".35"/>${st}
    ${scnTxt(150,92,'TOP 50',{s:44,f:'#fde68a'})}${scnTxt(150,124,TL('WSCHODZĄCYCH GWIAZD','RISING STARS'),{s:16,f:'#e9d5ff'})}${scnTxt(150,148,'🌍',{s:20})}
    ${P.map((p,i)=>scnPl(p,i===0?118:96,360+i*160,i===0?30:46)+scnTxt(360+i*160+(i===0?59:48),190,`${i+1}. ${p.last}`,{s:12,f:'#fff'})).join('')}`,TL('Top 50 wschodzących gwiazd świata','World\'s top 50 rising stars'));}
function rsMailHtml(m){const b=m.b;const L=b.L||[];const rows=L.map((x,i)=>{const p=PLAYERS[x.id]&&PLAYERS[x.id].p;if(!p)return '';const t=x.tm>=0&&TEAMS[x.tm]?TEAMS[x.tm]:null;const me=x.tm===SAVE.team;
    return `<tr class="${me?'mine':''}" style="cursor:pointer" onclick="openCard('${p.id}')"><td>${i+1}</td><td class="l"><b>${esc(p.first)} ${esc(p.last)}</b></td><td>${(NAT[x.nat]||[])[1]||''}</td><td>${POS_SHORT[p.pos]||p.pos}</td><td>${x.age}</td><td class="l">${t?esc(t.short||t.name):`<span class="mut">${TL('wolny','free agent')}</span>`}</td><td><b>${rating(p)}</b></td><td class="stars">${potStars(p)}</td><td>${x.g==null?'—':x.g>0?`<span class="good">+${x.g}</span>`:x.g<0?`<span class="bad">${x.g}</span>`:'0'}</td></tr>`;}).join('');
  return `${rsScene(L)}<p class="mtext">${TL(`Przed jutrzejszym naborem juniorów skauci z całego świata wybrali 50 najbardziej obiecujących zawodników do 21 lat. Polaków na liście: <b>${b.pl}</b>${b.mine?`, z Twojego klubu: <b>${b.mine}</b>`:''}. Kliknij zawodnika, żeby otworzyć jego kartę.`,`Ahead of tomorrow's youth intake, scouts from around the world picked the 50 most promising players aged 21 or under. Poles on the list: <b>${b.pl}</b>${b.mine?`, from your club: <b>${b.mine}</b>`:''}. Click a player to open his card.`)}</p>
    <div class="tblw"><table class="tbl"><thead><tr><th>#</th><th class="l">${TL('Zawodnik','Player')}</th><th></th><th>${TL('Poz','Pos')}</th><th>${TL('Wiek','Age')}</th><th class="l">${TL('Klub','Club')}</th><th>${TL('Ocena','Rating')}</th><th>${TL('Potencjał','Potential')}</th><th>${TL('Postęp w sezonie','Progress this season')}</th></tr></thead><tbody>${rows}</tbody></table></div>`;}
{const _mb2=mailBodyHtml;mailBodyHtml=function(m){if(m&&m.b&&m.b.type==='rstars'){try{return rsMailHtml(m);}catch(e){console.error(e);}}return _mb2.apply(this,arguments);};}
// ================= OFERTA PRACY W REPREZENTACJI: kadra, gwiazdy, ostatnie wyniki =================
function ntInvMore(c){try{const s=S();const sq=ntSquad(c);const rk=ntRank();const pos=rk.findIndex(x=>x.c===c)+1;
  const stars=sq.slice().sort((a,b)=>rating(b)-rating(a)).slice(0,5);
  const avgAge=sq.length?Math.round(sq.reduce((a,p)=>a+p.age,0)/sq.length*10)/10:0;
  // ostatnie mecze tej kadry (bieżące lato), od najnowszego
  const G=[];if(s&&s.nt)for(const cp of s.nt.comps)for(const x of cp.gm.concat(cp.ko||[]))if(x.res&&(x.h===c||x.a===c)){const my=x.h===c?x.res.sw[0]:x.res.sw[1],ot=x.h===c?x.res.sw[1]:x.res.sw[0];G.push({op:x.h===c?x.a:x.h,my,ot,d:x.d||'',n:cp.n});}
  G.sort((a,b)=>String(b.d).localeCompare(String(a.d)));
  const H=(SAVE.ntHist||[]).filter(h=>h.med&&h.med.includes(c));const med=[0,0,0];for(const h of SAVE.ntHist||[])(h.med||[]).forEach((x,k)=>{if(x===c)med[k]++;});
  const tile=(v,l,cl)=>`<div class="lgt"><b class="${cl||''}">${v}</b><small>${l}</small></div>`;
  const tiles=`<div class="lgtiles">${tile(pos+'.',TL('miejsce w rankingu','world ranking'),'acc')}${tile(ntStr(c),TL('siła kadry','squad strength'))}${tile(avgAge,TL('średni wiek','average age'))}${tile(`🥇${med[0]} 🥈${med[1]} 🥉${med[2]}`,TL('medale (w Twojej karierze)','medals (your career)'))}</div>`;
  const st=stars.map(p=>{const t=p.tm>=0&&TEAMS[p.tm]?TEAMS[p.tm]:null;return `<button class="ntstar" onclick="openCard('${p.id}')">${pFace(p,40)}<span><b>${esc(p.first[0])}. ${esc(p.last)}</b><small>${POS_SHORT[p.pos]} · ${rating(p)} · ${p.age} ${TL('l.','y')}${t?' · '+esc(t.short||t.name):''}</small></span></button>`;}).join('');
  const res=G.slice(0,6).map(g=>`<div class="ntres ${g.my>g.ot?'w':'l'}"><b>${g.my}:${g.ot}</b> ${TL('z','vs')} ${(NAT[g.op]||[])[1]||''} ${esc(natN(g.op))} <small class="mut">· ${esc(g.n)}</small></div>`).join('');
  const past=H.slice(-3).reverse().map(h=>`<div class="small">${['🥇','🥈','🥉'][h.med.indexOf(c)]} ${esc(h.n)} ${h.Y}</div>`).join('');
  return `${tiles}<div class="small mut" style="margin:10px 0 4px">${TL('Gwiazdy kadry','Squad stars')}</div><div class="ntstars">${st||'<span class="mut">—</span>'}</div>
    <div class="row wrap" style="gap:24px;margin-top:10px;align-items:flex-start"><div><div class="small mut" style="margin-bottom:4px">${TL('Ostatnie mecze','Recent matches')}</div>${res||`<div class="small mut">${TL('W tym roku kadra jeszcze nie grała.','The team has not played this year yet.')}</div>`}</div>
    ${past?`<div><div class="small mut" style="margin-bottom:4px">${TL('Ostatnie medale','Recent medals')}</div>${past}</div>`:''}</div>
    <div class="mact" style="margin-top:8px"><button class="ghost" onclick="go('kadra');ui.ntSel=null;ntOpen('${c}')">👥 ${TL('Zobacz całą kadrę','View the whole squad')}</button></div>`;}catch(e){console.error(e);return '';}}
