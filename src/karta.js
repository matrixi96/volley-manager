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
