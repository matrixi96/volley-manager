// ---------- OBÓZ: podsumowanie po powrocie (grafika, kafelki, przed/po, najlepsi, tabela) ----------
const CAMP_ENV={spala:'las',szczyrk:'gory',zakopane:'gory',cetniewo:'morze',kopaonik:'gory',saalfelden:'gory',lignano:'morze',belek:'morze',livigno:'gory',teneryfa:'wyspa'};
const CAMP_AT=['kon','szy','sil','sko','czy','kom'];
function campSnap(t){const o={};for(const p of t.players)o[p.id]={r:rating(p),a:CAMP_AT.map(a=>p[a]||0),mor:p.mor==null?60:p.mor,inj:!!p.inj};return o;}
{const _cd=campDay;campDay=function(d){const c=campOf();if(!c||c.done||!c.until||d<c.until)return _cd.apply(this,arguments);
  const t=myTeam();const pre=campSnap(t);const res=_cd.apply(this,arguments);
  try{const M=mailBox().find(m=>m.b&&m.b.type==='camp'&&m.b.rows&&!m.b.v&&m.b.k===c.k);if(M){const C=CAMPS.find(x=>x[0]===c.k);const b=M.b;const post=campSnap(t);
    const went=b.rows.map(r=>r[0]);const ids=went.filter(id=>pre[id]&&post[id]);
    const avg=(S,i)=>ids.length?Math.round(ids.reduce((a,id)=>a+S[id].a[i],0)/ids.length*10)/10:0;
    b.v=2;b.start=c.start;b.until=c.until;b.days=C[4];
    b.avg=CAMP_AT.map((a,i)=>[a,avg(pre,i),avg(post,i)]);
    b.rt={};for(const id of ids)b.rt[id]=[pre[id].r,post[id].r];
    b.mor=ids.length?Math.round(ids.reduce((a,id)=>a+(post[id].mor-pre[id].mor),0)/ids.length):0;
    const fr=t.players.filter(p=>went.includes(p.id)&&!p.inj);b.fr=fr.length?Math.round(fr.reduce((a,p)=>a+(p.fr||0),0)/fr.length):0;
    b.zgr=Math.round((C[6].zgr||0)*3);
    b.miss=t.players.filter(p=>!went.includes(p.id)&&!(pre[p.id]&&pre[p.id].inj)).map(p=>[p.id,p.last]);
    b.injPre=t.players.filter(p=>pre[p.id]&&pre[p.id].inj&&!went.includes(p.id)).map(p=>[p.id,p.last]);
    const up=b.rows.reduce((a,r)=>a+r[2].length,0),inj=b.rows.filter(r=>r[3]).length;
    M.s=TL(`${b.rows.filter(r=>r[2].length).length} zawodników z progresem, +${up} pkt cech${inj?`, kontuzje: ${inj}`:''}.`,`${b.rows.filter(r=>r[2].length).length} players improved, +${up} attribute points${inj?`, injuries: ${inj}`:''}.`);
    save();}}catch(e){console.error(e);}
  return res;};}
// ocena obozu: punkty cech na zawodnika, kontuzje
function campGrade(b){const n=b.rows.length||1;const up=b.rows.reduce((a,r)=>a+r[2].length,0)/n;const inj=b.rows.filter(r=>r[3]).length;const sc=up-inj*0.35;
  return sc>=2.2?['good',TL('Bardzo udany obóz','A very successful camp')]:sc>=1.4?['good',TL('Udany obóz','A successful camp')]:sc>=0.8?['mid',TL('Obóz w normie','A decent camp')]:['bad',TL('Słaby obóz','A weak camp')];}
function campScene(b,C,best){const k='cmp';const env=CAMP_ENV[b.k]||'gory';let land='';
  const sky={gory:['#1e3a5f','#7aa6c9'],morze:['#1d4e89','#f2c38b'],las:['#1f3b2c','#9cc5a1'],wyspa:['#24456b','#f0b27a']}[env];
  if(env==='gory'||env==='wyspa'){const pk=env==='wyspa'?[[700,40,260]]:[[160,46,230],[420,24,260],[690,52,220],[960,30,250],[1180,58,200]];
    land+=pk.map(([x,y,w],i)=>`<path d="M${x-w} 170 L${x} ${y} L${x+w} 170 Z" fill="${i%2?'#33475f':'#3d5573'}"/><path d="M${x-w*0.22} ${y+(170-y)*0.22} L${x} ${y} L${x+w*0.22} ${y+(170-y)*0.22} L${x+w*0.08} ${y+(170-y)*0.17} L${x-w*0.06} ${y+(170-y)*0.24} Z" fill="#f1f5f9" opacity=".92"/>`).join('');
    if(env==='gory')land+=Array.from({length:26},(_,i)=>{const x=i*48+12,h=26+(i*37%18);return `<path d="M${x-12} 176 L${x} ${176-h} L${x+12} 176 Z" fill="#1d3b2a"/>`;}).join('');}
  if(env==='morze'||env==='wyspa'){land+=`<circle cx="${env==='wyspa'?560:1110}" cy="${env==='wyspa'?58:62}" r="30" fill="#fde68a" opacity=".9"/><rect y="132" width="1200" height="44" fill="#1f6f9f"/>`+Array.from({length:14},(_,i)=>`<path d="M${i*90+10} ${146+(i%3)*8} q15 -6 30 0 t30 0" stroke="#bfe3f5" stroke-width="2" fill="none" opacity=".55"/>`).join('')+`<rect y="170" width="1200" height="30" fill="#e9c98f"/>`;}
  if(env==='las')land+=`<rect y="150" width="1200" height="50" fill="#2f5d3a"/>`+Array.from({length:30},(_,i)=>{const x=i*42+6,h=40+(i*29%30);return `<path d="M${x-16} 160 L${x} ${160-h} L${x+16} 160 Z" fill="${i%2?'#1e4d2b':'#25603a'}"/>`;}).join('');
  const faces=best.slice(0,3).map((x,i)=>{const p=x.p;const X=640+i*170;return scnPl(p,i===0?112:96,X,i===0?18:34)+scnPlate(X+(i===0?56:48),158,p.last,`+${x.n} ${TL('pkt cech','attr. pts')}`);}).join('');
  return scnWrap(k,`<defs><linearGradient id="cmpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="1200" height="200" fill="url(#cmpSky)"/>${land}<rect width="1200" height="200" fill="#0b1220" opacity=".28"/>
    <rect x="40" y="34" width="440" height="132" rx="12" fill="#0b1220" opacity=".62"/>
    ${scnTxt(64,66,TL('OBÓZ PRZYGOTOWAWCZY','TRAINING CAMP'),{s:15,f:'#fde68a',a:'start'})}
    ${scnTxt(64,104,String(C[1]).toUpperCase(),{s:String(C[1]).length>16?30:38,f:'#fff',a:'start'})}
    ${scnTxt(64,130,`${(LANG==='en'&&typeof EN_DICT!=='undefined'&&EN_DICT[C[2]])||C[2]} · ${C[4]} ${TL('dni','days')}${b.start?` · ${b.start.slice(8,10)}.${b.start.slice(5,7)} – ${b.until.slice(8,10)}.${b.until.slice(5,7)}`:''}`,{s:16,f:'#cbd5e1',a:'start'})}
    ${scnTxt(64,154,myTeam().name.toUpperCase(),{s:13,f:'#94a3b8',a:'start'})}${faces}`,TL(`Obóz: ${C[1]}`,`Camp: ${C[1]}`));}
function campMailHtml2(b){const C=CAMPS.find(x=>x[0]===b.k);if(!C)return '';const fx=C[6];
  const rows=b.rows||[];const up=rows.reduce((a,r)=>a+r[2].length,0);const prog=rows.filter(r=>r[2].length).length;const inj=rows.filter(r=>r[3]);
  const best=rows.filter(r=>r[2].length).map(r=>({p:PLAYERS[r[0]]&&PLAYERS[r[0]].p,n:r[2].length,r})).filter(x=>x.p).sort((a,b2)=>b2.n-a.n||rating(b2.p)-rating(a.p));
  const [gc,gt]=campGrade(b);const tile=(v,l,cl)=>`<div class="lgt"><b class="${cl||''}">${v}</b><small>${l}</small></div>`;
  const tiles=`<div class="lgtiles">${tile(`${prog}/${rows.length}`,TL('zawodników z progresem','players improved'),'acc')}${tile('+'+up,TL('punktów cech','attribute points'),'good')}${b.zgr?tile('+'+b.zgr,TL('zgranie każdej pary','chemistry per pair'),'good'):''}${b.v?tile((b.mor>0?'+':'')+b.mor,TL('morale (średnio)','morale (average)'),b.mor>0?'good':b.mor<0?'bad':''):''}${b.v?tile(b.fr+'%',TL('świeżość po powrocie','freshness on return'),b.fr>=75?'good':b.fr>=62?'':'bad'):''}${tile(inj.length,TL('kontuzje','injuries'),inj.length?'bad':'good')}${tile(fmt(b.cost),TL('koszt','cost'))}</div>`;
  const nm=k=>(ALL_ATTRS.find(x=>x[0]===k)||[])[1]||k;
  const bars=b.avg?`<div class="cmpav">${b.avg.map(([a,v0,v1])=>{const d=Math.round((v1-v0)*10)/10;return `<div class="cmpar"><span class="cmpan">${esc(nm(a))}</span><span class="cmpbar"><i style="width:${v0/20*100}%"></i><em style="left:${v0/20*100}%;width:${Math.max(0,d)/20*100}%"></em></span><span class="cmpv">${v0.toFixed(1)} → <b>${v1.toFixed(1)}</b>${d>0?` <span class="good">+${d.toFixed(1)}</span>`:''}</span></div>`;}).join('')}</div>`:'';
  const tbl=rows.slice().sort((a,c2)=>c2[2].length-a[2].length).map(r=>{const rt=b.rt&&b.rt[r[0]];const p=PLAYERS[r[0]]&&PLAYERS[r[0]].p;
    return `<tr><td class="l"><button class="link pn" onclick="openPop('${r[0]}')">${esc(p?p.first[0]+'. '+p.last:r[1])}</button>${p?` <span class="mut small">${POS_SHORT[p.pos]||''}</span>`:''}</td><td class="l">${r[2].map(a=>`<span class="trt tu-up">${attrSh(a)} +1</span>`).join('')||'<span class="mut">—</span>'}</td><td>${rt?(rt[1]>rt[0]?`${rt[0]} → <b class="good">${rt[1]}</b>`:`${rt[1]}`):'—'}</td><td>${r[3]?`<span class="bad">🚑 ${r[3]} ${TL('dni','days')}</span>`:'<span class="mut">—</span>'}</td></tr>`;}).join('');
  const b0=best[0];const lead=TL(`Wróciliśmy z obozu w ${esc(C[1])}. <b class="${gc}">${gt}</b> — ${prog} z ${rows.length} zawodników poprawiło cechy (razem +${up} pkt).${b0?` Najwięcej zyskał <b>${esc(b0.p.first)} ${esc(b0.p.last)}</b> (+${b0.n}).`:''}${inj.length?` Niestety ${inj.length===1?'jeden zawodnik doznał urazu':`${inj.length} zawodników doznało urazów`}.`:' Obyło się bez kontuzji.'}`,
    `We are back from the camp in ${esc(C[1])}. <b class="${gc}">${gt}</b> — ${prog} of ${rows.length} players improved (+${up} points in total).${b0?` The biggest gain: <b>${esc(b0.p.first)} ${esc(b0.p.last)}</b> (+${b0.n}).`:''}${inj.length?` Unfortunately ${inj.length===1?'one player picked up an injury':`${inj.length} players picked up injuries`}.`:' No injuries.'}`);
  const miss=(b.miss||[]).length?`<p class="small mut">${TL('Bez efektów obozu (nieobecni)','No camp effect (absent)')}: ${b.miss.map(x=>esc(x[1])).join(', ')}</p>`:'';
  const injPre=(b.injPre||[]).length?`<p class="small mut">${TL('Nie pojechali z powodu kontuzji','Stayed home injured')}: ${b.injPre.map(x=>esc(x[1])).join(', ')}</p>`:'';
  return `${campScene(b,C,best)}<p class="mtext">${lead}</p>${tiles}
    ${bars?`<div class="small mut" style="margin:12px 0 4px">${TL('Średnie cechy uczestników — przed i po obozie','Average attributes of participants — before and after')}</div>${bars}`:''}
    <div class="small mut" style="margin:12px 0 4px">${TL('Plan obozu','Camp profile')}</div><div class="mxbox" style="max-width:420px;margin-top:0">${campFx(fx)}</div>
    <div class="small mut" style="margin:12px 0 4px">${TL('Zawodnicy','Players')}</div>
    <div class="tw"><table><thead><tr><th class="l">${TL('Zawodnik','Player')}</th><th class="l">${TL('Podniesione cechy','Improved attributes')}</th><th>${TL('Ocena','Rating')}</th><th>${TL('Uraz','Injury')}</th></tr></thead><tbody>${tbl}</tbody></table></div>
    ${miss}${injPre}<p class="small mut">${TL('Zgranie par wzrosło (Centrum danych), a zajęcia taktyczne poprawiły czytanie gry i komunikację.','Pair chemistry went up (Data hub), and the tactical sessions improved game reading and communication.')}</p>
    <div class="mact" style="margin-top:8px"><button class="ghost" onclick="go('sklad')">👥 ${TL('Przejdź do składu','Go to squad')}</button><button class="ghost" onclick="go('trening')">🏋️ ${TL('Trening','Training')}</button></div>`;}
campMailHtml=function(b){try{return campMailHtml2(b);}catch(e){console.error(e);return '';}};
