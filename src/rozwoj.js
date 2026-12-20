// ================= RAPORT ROZWOJU ZAWODNIKÓW (Trening → Rozwój) =================
// SAVE.dev = {s:{pid:[[data, ocena], …]}} — miesięczne zdjęcia ocen zawodników klubu (do 24); p.dj = {d, r} — ocena w dniu przyjścia do klubu
const DVL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function DEV(){const D=SAVE.dev||(SAVE.dev={s:{}});if(!D.b0)D.b0={};return D;}
// dokładna ocena: umiejętności razem z postępem treningowym (ułamki punktów), z jednym miejscem po przecinku
function ratingF(p){if(p.czy==null||p.kiw==null||p.kom==null||p.prw==null)ensAttrs(p);const pos=p.pos;const w=WEIGHTS[pos];let s=0,t=0;for(const k in w){s+=(p[k]+((p.xp&&p.xp[k])||0))*w[k];t+=w[k];}
  let r=s/t-posOff(pos)+2.5;if(pos!=='L')r+=(p.h-HEIGHT[pos][0]-6)*0.05;return Math.round(clamp(r*5,1,100)*10)/10;}
function attrF(p,k){return (p[k]||0)+((p.xp&&p.xp[k])||0);}
// punkt odniesienia na początek sezonu (dla zawodników klubu): dokładna ocena i umiejętności
function devBase(force){const D=DEV();const n=S()?S().n:0;if(D.sn!==n||force){D.sn=n;D.b0={};}for(const p of devPlayers(true))if(!D.b0[p.id]){const a={};for(const k of ALL_KEYS)a[k]=Math.round(attrF(p,k)*100)/100;D.b0[p.id]={r:ratingF(p),a};}}
{const _ns=newSeason;newSeason=function(){const r=_ns.apply(this,arguments);try{if(SAVE.team!=null&&SAVE.world)devBase(true);}catch(e){console.error(e);}return r;};}
function devPlayers(jr){if(SAVE.team==null)return [];return W().players.filter(p=>(p.tm===SAVE.team&&(jr||!p.jr))||(p.loan&&p.loan.from===SAVE.team));}
function devSnap(d){const D=DEV();const ids=new Set();for(const p of devPlayers(true)){ids.add(p.id);const a=D.s[p.id]||(D.s[p.id]=[]);if(a.length&&a[a.length-1][0]===d)continue;a.push([d,ratingF(p)]);if(a.length>24)a.splice(0,a.length-24);if(!p.dj)p.dj={d,r:ratingF(p)};}
  devBase();const B=DEV().b0;
  for(const id in D.s)if(!ids.has(id))delete D.s[id];for(const id in B)if(!ids.has(id))delete B[id];}
{const _mn=monthly;monthly=function(d){const r=_mn.apply(this,arguments);try{if(SAVE.team!=null&&SAVE.world){devSnap(d);devMail(d);}}catch(e){console.error(e);}return r;};}
{const _mp=movePlayer;movePlayer=function(p,tm){const r=_mp.apply(this,arguments);try{if(SAVE.team!=null&&tm===SAVE.team&&S()){p.dj={d:today(),r:ratingF(p)};devBase();}}catch(e){}return r;};}
// ocena zawodnika na początku okresu
const DEV_P=[['m1','Ostatni miesiąc','Last month',30],['m3','Ostatnie 3 miesiące','Last 3 months',91],['sez','Ten sezon','This season',0],['klub','Od przyjścia do klubu','Since joining',-1]];
function devFrom(p,per){const P=DEV_P.find(x=>x[0]===per)||DEV_P[2];
  const b=DEV().b0[p.id];
  if(per==='sez')return b?{r:b.r,d:null,exact:true}:{r:baseRating(p),d:null,exact:false};
  if(per==='klub'){if(p.dj)return {r:p.dj.r,d:p.dj.d,exact:true};return b?{r:b.r,d:null,exact:false}:{r:baseRating(p),d:null,exact:false};}
  const lim=addDays(today(),-P[3]);const a=(DEV().s[p.id]||[]).filter(x=>x[0]<=lim);if(a.length)return {r:a[a.length-1][1],d:a[a.length-1][0],exact:true};
  const a0=DEV().s[p.id]||[];if(a0.length)return {r:a0[0][1],d:a0[0][0],exact:false};return b?{r:b.r,d:null,exact:false}:{r:baseRating(p),d:null,exact:false};}
// największe zmiany umiejętności od początku sezonu
function devAttrUp(p,n){const b=DEV().b0[p.id];const base=b?b.a:p.base;if(!base)return [];const ks=ALL_KEYS.filter(k=>base[k]!=null&&p[k]!=null);
  return ks.map(k=>[k,Math.round((attrF(p,k)-base[k])*10)/10]).filter(x=>Math.abs(x[1])>=0.1).sort((a,b)=>b[1]-a[1]).slice(0,n||3);}
function devNote(p,d){const r=rating(p),pot=p.pot||r;const sh=typeof plShare==='function'?plShare(p):null;
  if(p.inj>=14)return DVL('długa kontuzja','long injury');
  if(d>=2)return p.age<=21?DVL('świetny rozwój — wielki talent','excellent progress — big talent'):DVL('świetny rozwój','excellent progress');
  if(d>=0.5)return pot-r<=2?DVL('blisko szczytu możliwości','close to his ceiling'):DVL('dobry kierunek','good direction');
  if(d<=-1)return p.age>=30?DVL('regres — wiek','decline — age'):DVL('regres — sprawdź obciążenia i morale','decline — check load and morale');
  if(pot-r>=6&&sh!=null&&sh<0.3&&p.age<=23)return DVL('stoi w miejscu — mało gry, rozważ wypożyczenie','stalling — little game time, consider a loan');
  if(pot-r<=1)return DVL('osiągnął swój potencjał','reached his potential');return DVL('bez większych zmian','no big change');}
function devRows(per,jr){return devPlayers(jr).map(p=>{const f=devFrom(p,per);const r=ratingF(p);return {p,r0:f.r,r,d:Math.round((r-f.r)*10)/10,f};}).sort((a,b)=>b.d-a.d||b.r-a.r);}
function dv1(v){return (Math.round(v*10)/10).toFixed(1).replace('.',LANG==='en'?'.':',');}
function devSign(d){return (d>0?'+':d<0?'−':'')+dv1(Math.abs(d));}
function devTile(x){const p=x.p;return `<div class="dvt ${x.d>0?'g':x.d<0?'r':''}" onclick="openPop('${p.id}')">${pFace(p,46)}<div><b>${esc(p.first[0])}. ${esc(p.last)}</b><small>${POS_SHORT[p.pos]} · ${p.age} ${DVL('l.','y.')}</small><small>${dv1(x.r0)} → <b>${dv1(x.r)}</b></small></div><em>${devSign(x.d)}</em></div>`;}
function devView(){try{devBase();}catch(e){}const per=ui.dvP||'sez';const jr=!!ui.dvJ;const rows=devRows(per,jr);const P=DEV_P.find(x=>x[0]===per);
  const up=rows.filter(x=>x.d>=0.1).slice(0,3),down=rows.filter(x=>x.d<=-0.1).slice(-3).reverse();const avg=rows.length?rows.reduce((a,x)=>a+x.d,0)/rows.length:0;
  const head=`<div class="card"><div class="row wrap" style="gap:8px;align-items:center"><h2 style="margin:0">${DVL('Rozwój zawodników','Player development')}</h2>${tipQ(DVL('Zmiana ogólnej oceny zawodnika w wybranym okresie. Dane miesięczne zbierają się od tej wersji gry — wcześniej liczy się od początku sezonu.','Change in overall rating over the period. Monthly data is collected from this version on — before that, from the start of the season.'))}<span class="sp"></span>
   <div class="seg">${DEV_P.map(x=>`<button class="${per===x[0]?'on':''}" onclick="ui.dvP='${x[0]}';render()">${DVL(x[1],x[2])}</button>`).join('')}</div>
   <label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" ${jr?'checked':''} onchange="ui.dvJ=this.checked;render()"> ${DVL('z juniorami','with juniors')}</label></div>
   <div class="dvsum"><div><small>${DVL('Średnia zmiana w drużynie','Average change')}</small><b class="${avg>=0.1?'good':avg<=-0.1?'bad':''}">${devSign(avg)}</b></div>
    <div><small>${DVL('Rozwija się','Improving')}</small><b class="good">${rows.filter(x=>x.d>=0.1).length}</b></div><div><small>${DVL('Bez zmian','No change')}</small><b>${rows.filter(x=>Math.abs(x.d)<0.1).length}</b></div><div><small>${DVL('Regres','Declining')}</small><b class="bad">${rows.filter(x=>x.d<=-0.1).length}</b></div></div></div>`;
  const tiles=`<div class="dvrow"><div class="card"><h3>📈 ${DVL('Najszybciej się rozwijają','Fastest improvers')}</h3>${up.length?up.map(devTile).join(''):`<p class="small mut">${DVL('Jeszcze nikt — postępy widać po kilku tygodniach treningów.','Nobody yet — progress shows after a few weeks of training.')}</p>`}</div>
    <div class="card"><h3>📉 ${DVL('Regres','Declining')}</h3>${down.length?down.map(devTile).join(''):`<p class="small mut">${DVL('Nikt nie traci formy umiejętności.','Nobody is declining.')}</p>`}</div></div>`;
  const tb=`<div class="card"><div class="tw"><table><thead><tr><th class="l">${DVL('Zawodnik','Player')}</th><th>${DVL('Poz.','Pos.')}</th><th>${DVL('Wiek','Age')}</th><th title="${DVL('Ocena na początku okresu','Rating at the start of the period')}">${DVL('Było','Was')}</th><th>${DVL('Jest','Now')}</th><th>${DVL('Zmiana','Change')}</th><th class="l">${DVL('Największe postępy w sezonie','Biggest gains this season')}</th><th>${DVL('Potencjał','Potential')}</th><th class="l">${DVL('Uwagi asystenta','Assistant notes')}</th></tr></thead><tbody>
   ${rows.map(x=>{const p=x.p;const ups=devAttrUp(p,3);return `<tr class="clickrow" onclick="openPop('${p.id}')"><td class="l">${esc(p.first[0])}. <b>${esc(p.last)}</b>${p.jr?` <small class="mut">U20</small>`:''}${p.loan&&p.loan.from===SAVE.team?` <small class="mut">${DVL('wypożyczony','on loan')}</small>`:''}</td><td>${pTag(p.pos)}</td><td>${p.age}</td><td>${dv1(x.r0)}${x.f.exact?'':'<small class="mut">*</small>'}</td><td><b>${dv1(x.r)}</b></td>
     <td class="${x.d>=0.1?'good':x.d<=-0.1?'bad':'mut'}"><b>${x.d>=0.1?'▲':x.d<=-0.1?'▼':'►'} ${devSign(x.d)}</b></td><td class="l">${ups.length?ups.map(([k,v])=>`<span class="trt ${v>0?'tu-up':'tu-dn'}">${attrSh(k)} ${devSign(v)}</span>`).join(''):'<span class="mut">—</span>'}</td>
     <td>${typeof yPotStars==='function'?yPotStars(p):''}</td><td class="l small">${esc(devNote(p,x.d))}</td></tr>`;}).join('')}</tbody></table></div>
   ${rows.some(x=>!x.f.exact)?`<p class="small mut">* ${DVL('brak danych z początku okresu — porównanie od pierwszego dostępnego zapisu.','no data from the start of the period — compared with the earliest record.')}</p>`:''}</div>`;
  return head+tiles+tb;}
TRV_TABS.splice(4,0,['roz','Rozwój']);
{const _tv=trainingView;trainingView=function(){if((ui.trT||'ov')!=='roz')return _tv.apply(this,arguments);
  const bar=`<div class="subtabs trtabs">${TRV_TABS.map(([k,l])=>`<button class="${k==='roz'?'on':''}" onclick="ui.trT='${k}';render()">${l}</button>`).join('')}</div>`;return bar+devView();};}
// raz w miesiącu: krótka wiadomość od asystenta
function devMail(d){if(+d.slice(8,10)!==1)return;const rows=devRows('m1',true).filter(x=>x.f.exact);if(rows.length<3)return;const up=rows.filter(x=>x.d>=0.2).slice(0,3);const down=rows.filter(x=>x.d<=-0.2).slice(-2);if(!up.length&&!down.length)return;
  const asy=SAVE.staff&&SAVE.staff.asy;const from=asy?`${asy.first[0]}. ${asy.last} (${DVL('asystent','assistant')})`:DVL('Sztab szkoleniowy','Coaching staff');
  sendMail({cat:'trening',from,t:DVL('Raport rozwoju: kto robi największe postępy','Development report: who is improving most'),s:up.length?up.map(x=>`${x.p.last} ${devSign(x.d)}`).join(', '):DVL('W tym miesiącu bez postępów.','No progress this month.'),
    b:{type:'dev',up:up.map(x=>[x.p.id,x.r0,x.r]),down:down.map(x=>[x.p.id,x.r0,x.r])},ic:'📈'});}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){if(!m.b||m.b.type!=='dev')return _mb.apply(this,arguments);const b=m.b;
  const li=a=>a.map(([id,r0,r])=>{const P=PLAYERS[id];if(!P)return '';const p=P.p;return `<div class="dvt ${r>r0?'g':'r'}" onclick="openPop('${id}')">${pFace(p,40)}<div><b>${esc(p.first)} ${esc(p.last)}</b><small>${POS_SHORT[p.pos]} · ${p.age} ${DVL('l.','y.')}</small><small>${dv1(r0)} → <b>${dv1(r)}</b></small></div><em>${devSign(Math.round((r-r0)*10)/10)}</em></div>`;}).join('');
  return `<p class="mtext">${DVL('Podsumowanie ostatniego miesiąca: zmiany ogólnej oceny zawodników klubu (z juniorami).','Last month: changes in the overall rating of club players (with juniors).')}</p>
   ${b.up.length?`<h3>📈 ${DVL('Najszybciej się rozwijają','Fastest improvers')}</h3>${li(b.up)}`:''}${b.down.length?`<h3>📉 ${DVL('Regres','Declining')}</h3>${li(b.down)}`:''}
   <div class="mact"><button class="ghost" onclick="ui.trT='roz';go('trening')">${DVL('Pełny raport rozwoju','Full development report')}</button></div>`;};}
