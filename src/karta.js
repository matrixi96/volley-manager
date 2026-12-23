// Karta zawodnika na pełny ekran: przewijanie ‹ ›, pasek stanu, zakładki (Profil / Pozycje i zasięg / Kariera), wyróżnione kluczowe atrybuty
const kL=(a,b)=>LANG==='en'?b:a;
// kariera: archiwum sezonów (zapis na początku przerwy między sezonami) i ruchy między klubami
{const _of=offseason;offseason=function(){try{const s=S();if(s&&s.ps){for(const p of W().players){const r=s.ps[p.id];if(!r||!r.m)continue;p.car=(p.car||[]).concat([{n:s.n,tm:p.tm,m:r.m,pts:r.pts||0,mvp:r.mvp||0,g:r.rn?Math.round(r.rs/r.rn*10)/10:null,r:rating(p)}]).slice(-15);}}}catch(e){console.error(e);}return _of.apply(this,arguments);};}
{const _mp=movePlayer;movePlayer=function(p,tm){try{if(p&&p.tm!==tm&&SAVE.world&&S())p.mv=(p.mv||[]).concat([{n:S().n,d:today(),f:p.tm,t:tm}]).slice(-12);}catch(e){}return _mp.apply(this,arguments);};}
// lista do przewijania: kadra (moja lub klubu zawodnika) w kolejności pozycji
const KPO={R:0,A:1,P:2,S:3,L:4};
function kNavList(p){if(ui.cList&&ui.cList.includes(p.id))return ui.cList;if(p.tm<0)return [p.id];const t=TEAMS[p.tm];if(!t)return [p.id];
  const L=t.players.filter(x=>!x.jr===!p.jr).slice().sort((a,b)=>(KPO[a.pos]-KPO[b.pos])||(rating(b)-rating(a)));return L.map(x=>x.id);}
function kNav(d){const P=PLAYERS[ui.card];if(!P)return;const L=kNavList(P.p);const i=L.indexOf(P.p.id);if(i<0||L.length<2)return;const id=L[(i+d+L.length)%L.length];openCard(id);}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(!ui||!ui.card||ui.neg||ui.cmp)return;const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='SELECT'||tg==='TEXTAREA')return;if(e.key==='ArrowLeft'){kNav(-1);e.preventDefault();}else if(e.key==='ArrowRight'){kNav(1);e.preventDefault();}});
// zasięg: z wzrostu i skoczności (szacunek)
function kReach(p){const st=Math.round(p.h*1.335);const sko=p.sko==null?10:p.sko;const j=Math.round(52+sko*2.1);return {st,atk:st+j,blk:st+Math.round(j*0.86),j};}
function kStatus(p){const mine=p.tm===SAVE.team;const it=[];
  if(mine){const mor=p.mor==null?60:p.mor;let sat=null;try{sat=pSat(p,TEAMS[p.tm]).v;}catch(e){}
    it.push([kL('Forma','Form'),formChip(p,true)]);it.push([kL('Morale','Morale'),`<b style="color:${mor>=65?'var(--good)':mor>=45?'var(--acc)':'var(--bad)'}">${mor}</b>`]);
    if(sat!=null)it.push([kL('Zadowolenie','Happiness'),`<b style="color:${sat>=60?'var(--good)':sat>=40?'var(--acc)':'var(--bad)'}">${Math.round(sat)}</b>`]);
    it.push([kL('Świeżość','Freshness'),`<b style="color:${frCol(frOf(p))}">${Math.round(frOf(p))}%</b>`]);
    it.push([kL('Zdrowie','Health'),p.inj?`<b class="bad">🚑 ${p.inj} ${kL('dni','days')}</b>`:`<b class="good">✓</b>`]);
    if(typeof roleOf==='function'&&!p.jr)it.push([kL('Rola','Role'),`<b>${esc(roleN(roleOf(p)))}</b>`]);
    it.push([kL('Kontrakt','Contract'),`<b>${ceDate(p.ce)}</b>`]);}
  else{it.push([kL('Klub','Club'),p.tm>=0?`<b>${tDot(p.tm)}${esc(TEAMS[p.tm].short)}</b>`:`<b class="good">${kL('wolny','free')}</b>`]);it.push([kL('Wartość','Value'),`<b>${p.tm>=0?fmt(pValue(p)):'—'}</b>`]);
    it.push([kL('Kontrakt','Contract'),`<b>${p.tm>=0?ceDate(p.ce):'—'}</b>`]);it.push([kL('Wiedza','Knowledge'),`<b>${knowOf(p)}%</b>`]);
    if(typeof willShort==='function')it.push([kL('Chęć przejścia','Willing to move'),`<b>${esc(willShort(p))}</b>`]);
    it.push([kL('Zdrowie','Health'),p.inj?`<b class="bad">🚑 ${p.inj} ${kL('dni','days')}</b>`:`<b class="good">✓</b>`]);}
  return `<div class="kstat">${it.map(([l,v])=>`<div><small>${l}</small>${v}</div>`).join('')}</div>`;}
function kPosTab(p){const mine=p.tm===SAVE.team;const nat=rating(p);const R=kReach(p);const unk=!mine&&knowOf(p)<45;
  const rows=['R','A','P','S','L'].map(pos=>{const v=rating(p,pos);const d=v-nat;const lv=pos===p.pos?[kL('naturalna','natural'),'good']:d>=-4?[kL('dobrze','well'),'good']:d>=-10?[kL('przeciętnie','average'),'warn']:[kL('słabo','poorly'),'bad'];
    return `<div class="kpos"><span>${pTag(pos)} ${esc(POS_NAMES[pos])}</span><div class="kbar2"><i style="width:${clamp(v,0,100)}%" class="${lv[1]}"></i></div><b>${unk?'?':v}</b><small class="${lv[1]==='warn'?'tkw':lv[1]}">${lv[0]}</small></div>`;}).join('');
  const hg=HEIGHT[p.pos]||[180,200];
  return `<div class="kcols"><div class="card"><h3>${kL('Gra na pozycjach','Positions')}</h3><p class="small mut">${kL('Ocena zawodnika, gdyby grał na danej pozycji. Umiejętności liczą się inaczej dla każdej pozycji; libero nie atakuje ani nie blokuje.','The player’s rating if he played in each position. Skills count differently per position; a libero does not attack or block.')}</p>${rows}</div>
   <div class="card"><h3>${kL('Zasięg','Reach')}</h3><p class="small mut">${kL('Szacunek z wzrostu i skoczności.','Estimated from height and jump.')}</p>
    <div class="kreach"><div><small>${kL('Wzrost','Height')}</small><b>${p.h} cm</b><small class="mut">${kL('typowo na pozycji','typical for the position')} ${hg[0]}–${hg[1]}</small></div><div><small>${kL('Zasięg stojąc','Standing reach')}</small><b>${R.st} cm</b></div><div><small>${kL('Zasięg w ataku','Spike reach')}</small><b class="acc">${unk?'?':R.atk+' cm'}</b></div><div><small>${kL('Zasięg w bloku','Block reach')}</small><b class="acc">${unk?'?':R.blk+' cm'}</b></div></div>
    <div class="small mut" style="margin-top:8px">${kL('Siatka mężczyzn: 243 cm. Każdy centymetr ponad nią to łatwiejszy atak i szczelniejszy blok.','Men’s net: 243 cm. Every centimetre above it means easier attacks and a tighter block.')}</div></div></div>`;}
function kCareer(p){const ps=(S().ps||{})[p.id];const rows=(p.car||[]).slice().reverse();const tn=i=>i>=0&&TEAMS[i]?`${tDot(i)}${esc(TEAMS[i].short)}`:`<span class="mut">${kL('bez klubu','no club')}</span>`;
  const cur=ps&&ps.m?`<tr class="kcur"><td class="l">${sLabel(S().n)} <small class="mut">(${kL('trwa','current')})</small></td><td class="l">${tn(p.tm)}</td><td>${ps.m}</td><td>${ps.pts||0}</td><td>${ps.mvp||0}</td><td>${ps.rn?(ps.rs/ps.rn).toFixed(1):'—'}</td><td>${p.tm===SAVE.team||knowOf(p)>=60?rating(p):'—'}</td></tr>`:'';
  const tbl=cur||rows.length?`<div class="tw"><table><thead><tr><th class="l">${kL('Sezon','Season')}</th><th class="l">${kL('Klub','Club')}</th><th>${kL('Mecze','Matches')}</th><th>${kL('Pkt','Pts')}</th><th>MVP</th><th>${kL('Nota','Grade')}</th><th>${kL('Ocena','Rating')}</th></tr></thead><tbody>${cur}${rows.map(c=>`<tr><td class="l">${sLabel(c.n)}</td><td class="l">${tn(c.tm)}</td><td>${c.m}</td><td>${c.pts}</td><td>${c.mvp}</td><td>${c.g!=null?c.g.toFixed(1):'—'}</td><td>${c.r}</td></tr>`).join('')}</tbody></table></div>`:`<p class="mut small">${kL('Brak rozegranych meczów w zapisanych sezonach. Historia zapisuje się na koniec każdego sezonu.','No matches in recorded seasons yet. History is saved at the end of each season.')}</p>`;
  const mv=(p.mv||[]).slice().reverse();const th=(typeof TRH==='function'?TRH():[]).filter(x=>x.id===p.id);
  const moves=mv.length?mv.map(m=>`<div class="kmv"><span class="mut small">${m.d?fmtDMY(m.d):sLabel(m.n)}</span><span>${tn(m.f)} → ${tn(m.t)}</span>${(()=>{const x=th.find(y=>y.d===m.d);return x?`<small class="mut">${x.loan?kL('wypożyczenie','loan'):x.fee?fmt(x.fee):kL('bez odstępnego','free')}</small>`:'';})()}</div>`).join(''):`<p class="mut small">${kL('Brak zmian klubu od początku gry.','No club changes since the game started.')}${p.tm>=0&&p.jn?' '+kL('W obecnym klubie od sezonu','At his current club since')+' '+sLabel(p.jn)+'.':''}</p>`;
  return `<div class="kcols"><div class="card" style="flex:2"><h3>${kL('Sezony','Seasons')}</h3>${tbl}</div><div class="card"><h3>${kL('Zmiany klubu','Club moves')}</h3>${moves}</div></div>`;}
{const _cm=cardModal;cardModal=function(){const h=_cm.apply(this,arguments);
  if(!h||!ui.card||ui.cmp||ui.sim||ui.art||ui.socP!=null||ui.socX||ui.neg||!PLAYERS[ui.card]||h.indexOf('<div class="mcard">')<0)return h;
  const p=PLAYERS[ui.card].p;const tab=ui.cTab||'prof';const L=kNavList(p);const i=L.indexOf(p.id);
  let out=h.replace('<div class="mcard">','<div class="mcard kfull">');
  const nav=L.length>1?`<div class="knav"><button class="ghost" onclick="kNav(-1)" title="← ${kL('poprzedni','previous')}">‹</button><small class="mut">${i+1} / ${L.length}</small><button class="ghost" onclick="kNav(1)" title="${kL('następny','next')} →">›</button></div>`:'';
  const tabs=`<div class="ptabs ktabs">${[['prof',kL('Profil','Profile')],['pos',kL('Pozycje i zasięg','Positions & reach')],['car',kL('Kariera','Career')]].map(([k,l])=>`<button class="tabb ${tab===k?'on':''}" onclick="ui.cTab='${k}';render()">${l}</button>`).join('')}</div>`;
  const M='✕</button></div>';const j=out.indexOf(M);if(j<0)return out;const head=out.slice(0,j+M.length).replace('<span class="sp"></span>','<span class="sp"></span>'+nav);
  let body=out.slice(j+M.length);
  if(tab==='prof'){// kluczowe atrybuty dla pozycji: wyróżnione
    const w=WEIGHTS[p.pos]||{};const key=Object.keys(w).filter(k=>w[k]>=0.8);for(const [k,l] of ALL_ATTRS)if(key.includes(k))body=body.split(`<div class="crow"><span>${l}</span>`).join(`<div class="crow key" title="${kL('Kluczowy atrybut na tej pozycji','Key attribute for this position')}"><span>${l}</span>`);
    if(p.tm===SAVE.team)body=body.replace(/<div><span class="mut small">(Forma|Świeżość|Zdrowie|Kontrakt do)<\/span><b[\s\S]*?<\/b><\/div>/g,'');
    return head+kStatus(p)+tabs+body;}
  return head+kStatus(p)+tabs+(tab==='pos'?kPosTab(p):kCareer(p))+'</div></div>';};}
{const _oc=openCard;openCard=function(id){const was=ui.card;const r=_oc.apply(this,arguments);if(!was)ui.cTab=ui.cTab||'prof';return r;};}
// ---- dziennik meczów zawodnika (ostatnie 8) do profilu ----
{const _rs=recordStats;recordStats=function(m){const r=_rs.apply(this,arguments);try{const d=today();m.sides.forEach((sd,i)=>{const op=m.sides[1-i].team;const won=m.winner===i;const sw=m.sets.reduce((a,st)=>{a[st[i]>st[1-i]?0:1]++;return a;},[0,0]);
  for(const cp of sd.pl){const x=cp.st;if(!x||x.srv+x.rec+x.att+x.dig+x.blk===0)continue;const P=PLAYERS[cp.id];if(!P)continue;const lr=liveRating(cp);
    P.p.ml=(P.p.ml||[]).concat([{d,op:op.idx,w:won?1:0,s:sw.join(':'),k:m.ctx&&m.ctx.kind||'',pts:x.kill+x.blk+x.ace,kill:x.kill,att:x.att,ace:x.ace,blk:x.blk,dig:x.dig,rec:x.rec,g:lr!=null?Math.round(lr*10)/10:null}]).slice(-8);}});}catch(e){console.error(e);}return r;};}
function kStars(n,possible){n=Math.max(0,Math.min(5,n));return `<span class="stars">${'★'.repeat(n)}${possible>n?`<span class="pstp">${'★'.repeat(possible-n)}</span>`:''}<span class="mut">${'★'.repeat(5-Math.max(n,possible||0))}</span></span>`;}
function kPanel(t,body,extra){return `<div class="kpn"><div class="kpnh"><span>${t}</span>${extra||''}</div>${body}</div>`;}
function kProfile(p,act){const mine=p.tm===SAVE.team,know=mine?100:knowOf(p);const r=rating(p),br=baseRating(p);const W=WEIGHTS[p.pos]||{};
  // umiejętności
  const ab='<span class="stars">'+(mine?kStars(starsN(r)):typeof abStars==='function'?abStars(p):kStars(starsN(r)))+'</span>';
  const fam=pos=>{const v=rating(p,pos),d=v-r;return pos===p.pos?['Naturalna','good']:d>=-4?['Dobra','good']:d>=-10?['Średnia','tkw']:['Słaba','bad'];};
  const posRows=['R','A','P','S','L'].map(pos=>{const f=fam(pos);return `<tr><td class="l">${esc(POS_NAMES[pos])}</td><td>${know<45&&pos!==p.pos?'<span class="mut">?</span>':kStars(starsN(rating(p,pos)))}</td><td class="r small ${know<45&&pos!==p.pos?'mut':f[1]}">${know<45&&pos!==p.pos?'?':f[0]}</td></tr>`;}).join('');
  const growth=mine?r-br:null;
  const col1=kPanel('Umiejętności',`<div class="kab"><span>Poziom na pozycji</span>${ab}</div><div class="kab"><span>Potencjał</span><span class="stars">${potStars(p)}</span></div>
    <div class="kpns">Gra na pozycjach</div><table class="kpt"><thead><tr><th class="l">Pozycja</th><th>Poziom</th><th class="r">Znajomość</th></tr></thead><tbody>${posRows}</tbody></table>
    ${mine?`<div class="kpns">Rozwój</div><div class="kab"><span>Zmiana w sezonie</span><b class="${growth>0?'good':growth<0?'bad':''}">${growth>0?'+':''}${growth} ${growth?'oceny':''}</b></div><div class="kab"><span>Ocena</span><b>${r}</b></div>`:`<div class="kpns">Wiedza o zawodniku</div><div class="kab"><span>Skauting</span><b>${know}%</b></div>`}`);
  // atrybuty
  const grp=(n,G)=>`<div><div class="kpns">${n}</div>${G.map(([k,l])=>{const d=mine&&p.base?p[k]-p.base[k]:0;const ae=aEst(p,k);const key=(W[k]||0)>=0.8;
    return `<div class="kar ${key?'key':''}"><span>${l}</span><span>${d?`<small class="${d>0?'good':'bad'}">${d>0?'▲':'▼'}${Math.abs(d)}</small> `:''}<b class="attr ${aCls(Math.round((ae[0]+ae[1])/2))}">${aTxt(p,k)}</b></span></div>`;}).join('')}</div>`;
  const col2=kPanel('Atrybuty',`<div class="kag">${grp('Techniczne',ATTRS)}${grp('Fizyczne',PHYS)}${grp('Mentalne',MENTAL)}</div>
    <div class="small mut" style="margin-top:8px">${mine?'Strzałki: zmiana od początku sezonu.':`Zakresy to szacunek skautów (wiedza ${know}%).`}</div>`,`<span class="small mut"><i class="kkey"></i>kluczowe dla pozycji · skala 1–20</span>`);
  // kontrakt i cechy
  const tr=(ensTraits(p),typeof trKnown==='function'&&!trKnown(p))?'<div class="small mut">Charakter nieznany — skaut może go sprawdzić.</div>':p.tr.map(k=>`<div class="ktr">${trChip(k,true)}<span class="small mut">${esc(TRAITS[k][2])}</span></div>`).join('')+(typeof zgCardHtml==='function'?zgCardHtml(p,mine):'');
  const col3=kPanel('Kontrakt i wartość',`<div class="kval"><small>Wartość</small><b>${p.tm>=0?fmt(pValue(p)):'—'}</b></div>
    <div class="kab"><span>Pensja miesięcznie</span><b>${p.tm>=0?fmt(Math.round(p.wage/12)):'—'}</b></div><div class="kab"><span>Kontrakt do</span><b>${p.tm>=0?ceDate(p.ce):'—'}</b></div>
    ${mine&&typeof roleOf==='function'&&!p.jr?`<div class="kab"><span>Rola</span><b>${esc(roleN(roleOf(p)))}</b></div><div class="small mut">${roleExpTxt(roleOf(p))}${plShare(p)!=null?` · czas gry ${Math.round(plShare(p)*100)}%`:''} · <button class="link small" onclick="ui.roleP='${p.id}';render()">Porozmawiaj o roli</button></div>`:''}
    ${!mine&&typeof willOf==='function'?`<div class="kab"><span>Chęć przejścia</span><b>${esc(willShort(p))}</b></div>`:''}`)
    +kPanel('Cechy zawodnika',tr+(mine&&!p.jr?(isCap(p)?'<div class="ktr"><span class="capb">C</span> <span class="small">Kapitan drużyny</span></div>':`<div style="margin-top:6px"><button class="link" onclick="setCaptain('${p.id}')">©️ Mianuj kapitanem</button></div>`):''));
  // ten sezon
  const st=(S().ps||{})[p.id];const mor=p.mor==null?60:p.mor;const fr=mine?Math.round(frOf(p)):null;
  const top=`<div class="kss"><span><small>Dostępność</small><b class="${p.inj?'bad':'good'}">${p.inj?'Kontuzja · '+p.inj+' dni':'Dostępny'}</b></span><span><small>Forma</small>${formChip(p,true)}</span><span><small>Morale</small><b>${mor>=80?'Bardzo wysokie':mor>=62?'Wysokie':mor>=45?'Przeciętne':'Niskie'}</b></span>${fr!=null?`<span><small>Świeżość</small><i class="kfb"><i style="width:${fr}%;background:${frCol(fr)}"></i></i><b>${fr}%</b></span>`:''}</div>`;
  const pc=(a,b)=>b?Math.round(a/b*100)+'%':'–';const gr=v=>v==null?'–':`<span class="kgr ${v>=7?'good':v<=5.4?'bad':''}">${v.toFixed(1).replace('.',',')}</span>`;
  const ML=(p.ml||[]).slice().reverse();const kind={liga:'Liga',spar:'Sparing',cup:'Puchar',po:'Play-off',euro:'Puchary eur.',nt:'Kadra'};
  const tbl=st||ML.length?`<div class="tw"><table class="kml"><thead><tr><th class="l">Mecz</th><th class="l">Rywal</th><th>Wynik</th><th>Pkt</th><th>Atak</th><th>As</th><th>Blok</th><th>Obr</th><th>Nota</th></tr></thead><tbody>
    ${st?`<tr class="ksum"><td class="l">SEZON</td><td class="l">${st.m} ${LANG==='en'?(st.m===1?'match':'matches'):st.m===1?'mecz':st.m<5?'mecze':'meczów'}</td><td></td><td>${st.pts}</td><td>${st.kill}/${st.att} <small class="mut">${pc(st.kill,st.att)}</small></td><td>${st.ace}</td><td>${st.blk}</td><td>${st.dig}</td><td>${gr(st.rn?st.rs/st.rn:null)}</td></tr>`:''}
    ${ML.map(x=>`<tr><td class="l small">${fmtShort(x.d)} <span class="mut">${kind[x.k]||''}</span></td><td class="l">${TEAMS[x.op]?tDot(x.op)+esc(TEAMS[x.op].short):'—'}</td><td class="${x.w?'good':'bad'}">${x.w?'W':(LANG==='en'?'L':'P')} ${x.s}</td><td>${x.pts}</td><td>${x.kill}/${x.att}</td><td>${x.ace}</td><td>${x.blk}</td><td>${x.dig}</td><td>${gr(x.g)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="small mut">Jeszcze bez meczów w tym sezonie.</div>';
  const bottom=kPanel(`Sezon ${sLabel(S().n)}`,top+tbl);
  return `<div class="kdash"><div class="kc1">${col1}</div><div class="kc2">${col2}</div><div class="kc3">${col3}</div></div>${bottom}${act?`<div class="kact">${act}</div>`:''}`;}
{const _cm2=cardModal;cardModal=function(){const h=_cm2.apply(this,arguments);if(!h||!ui.card||(ui.cTab||'prof')!=='prof'||h.indexOf('<div class="mcard kfull">')<0)return h;const P=PLAYERS[ui.card];if(!P)return h;const p=P.p;
  try{const i0=h.indexOf('<div class="kstat">');if(i0<0)return h;const tabsI=h.indexOf('<div class="ptabs ktabs">');const tabsE=h.indexOf('</div>',tabsI)+6;
    const ai=h.indexOf('<div class="act">',tabsE);const end=h.lastIndexOf('</div></div>');const act=ai>=0?h.slice(ai,end):'';
    // nagłówek: większe zdjęcie, nazwisko, klub, kraj, wiek, wzrost
    let head=h.slice(0,i0);const rI=head.indexOf('<div class="row">'),spI=head.indexOf('<span class="sp"></span>');
    if(rI>=0&&spI>rI){const nat=typeof pNat==='function'?pNat(p):p.nat;const info=`<div class="row kph"><span class="kphf">${pFace(p,92)}</span><div class="kphi"><div class="kphp">${esc(POS_NAMES[p.pos]).toUpperCase()}${p.star?' ⭐':''}</div><div class="kphn"><b>${esc(p.last).toUpperCase()}</b> <span>${esc(p.first)}</span>${p.num&&p.tm>=0?` <small class="mut">#${p.num}</small>`:''}</div>
      <div class="kphm">${p.tm>=0?`${tDot(p.tm)}<b>${esc(TEAMS[p.tm].name)}</b>${p.jr?' · U20':''}`:'<b class="good">Wolny zawodnik</b>'}<span>${natFl(nat)} ${esc(natN(nat))}</span><span><small>WIEK</small> ${p.age}</span><span><small>WZROST</small> ${p.h} cm</span></div></div>`;
      head=head.slice(0,rI)+info+head.slice(spI);}
    const tmsg=ui.tmsg?`<div class="tmsg ${ui.tmsg.ok?'ok':'no'}">${esc(ui.tmsg.t)}</div>`:'';
    return head+h.slice(i0,tabsE)+tmsg+kProfile(p,act)+'</div></div>';}catch(e){console.error(e);return h;}};}
