// ================= MECZ 3D: PEŁNY EKRAN (tryb TV), KAMERY, POWTÓRKI, WYGLĄD ZAWODNIKÓW =================
// Obraz i ruch liczy moduł 3d/m3d.js (źródła: tools/m3d). Tutaj jest tylko to, co gra mu podaje, i nakładka na ekranie.
const TV_CAMS=[['auto',ZL('Realizator','Director')],['main',ZL('Główna','Main')],['end',ZL('Zza linii','Baseline')],['net',ZL('Przy siatce','Net')]];
function tvOn(){const m=ui.match;return !!(m&&!m.over&&ui.tab==='mecz'&&ui.view!=='post'&&!ui.start&&v3dOn()&&(ui.tv==null?uiPref('tv','1')==='1':ui.tv));}
function tvSet(on){ui.tv=!!on;uiPrefSet('tv',on?'1':'0');ui.fmPanel=null;render();}
function tvCam(){const k=uiPref('v3cam','auto');const i=TV_CAMS.findIndex(x=>x[0]===k);uiPrefSet('v3cam',TV_CAMS[(i+1)%TV_CAMS.length][0]);v3dView();render();}
// ustawienia widoku przekazywane do modułu 3D
function v3dView(){const M=V3D.mod;if(!M)return;try{M.view({tv:tvOn(),mode:uiPref('v3cam','auto'),nums:uiPref('v3num','on'),word:ZL('POWTÓRKA','REPLAY')});const q=uiPref('v3q','auto');if(V3D.q!==q){V3D.q=q;M.quality(q,uiPref('v3qa','high'),l=>uiPrefSet('v3qa',l));}}catch(e){console.error(e);}}
function v3dCrest(t,z){try{return crestSvg(t.name,t.short,t.color,z,t.idx!=null&&t.idx>=0?crestOf(t.idx):0);}catch(e){return '';}}
// ---- tablica wyników w stylu transmisji (klasa fmtop: po punkcie podmienia ją sound.js) ----
function tvTop(m){const kc=kitColors(m);const cell=i=>{const t=m.sides[i].team;const srv=m.serving===i;
    return `<div class="tvt"><i style="background:${kc[i]}"></i>${v3dCrest(t,26)}<b>${esc(t.short)}</b><span class="tvsv ${srv?'on':''}"></span><span class="tvst">${m.setsWon[i]}</span><strong>${m.score[i]}</strong></div>`;};
  const sv=m.sides[m.serving].slots&&onCourt(m.sides[m.serving],true).find(e=>e.zone===0);
  return `<div class="fmtop tvtop"><div class="tvsb">${cell(0)}${cell(1)}</div><div class="tvset">${ZL('SET','SET')} ${m.setNo}${m.sets.length?` <span>${m.sets.map(s=>s[0]+':'+s[1]).join(' · ')}</span>`:''}${sv?`<span class="tvserv">${ZL('Zagrywa','Serving')}: <b>${sv.p.num} ${esc(sv.p.last)}</b></span>`:''}</div></div>`;}
function tvBar(m){const a=m.sides[0];const sp=SET_SPEEDS;const cur=sp.findIndex(x=>x[0]===ui.speed);const nxt=sp[(Math.max(0,cur)+1)%sp.length][0];
  const P=(k,l)=>`<button class="ghost sm ${ui.fmPanel===k?'on':''}" onclick="ui.fmPanel=ui.fmPanel==='${k}'?null:'${k}';render()">${l}</button>`;const cam=(TV_CAMS.find(x=>x[0]===uiPref('v3cam','auto'))||TV_CAMS[0])[1];
  return `<div class="tvbar">${ui.fmPanel==='shout'?shoutBar(m):''}<div class="tvrow">
   ${ui.to?`<button class="btn go" onclick="endTimeout()">↩ ${ZL('Wracamy na boisko','Back on court')}</button>`:`<button class="btn ${m.paused?'go':''}" onclick="togglePause()">${m.paused?ZL('▶ Graj','▶ Play'):ZL('⏸ Pauza','⏸ Pause')}</button>`}
   <button class="ghost sm tobtn ${ui.toReq?'on':''}" ${a.to<=0||ui.to?'disabled':''} onclick="myTimeout()">⏱ ${ui.toReq?ZL('Czas po akcji…','Time-out next…'):ZL('Czas','Time-out')+` (${a.to})`}</button>
   ${P('shout','🗣 '+ZL('Okrzyk','Shout'))}<i class="tvsep"></i>${P('tac','📋 '+ZL('Taktyka','Tactics'))}${P('subs','🔁 '+ZL('Zmiany','Subs'))}${P('stats','📊 '+ZL('Statystyki','Stats'))}${P('tvas','💬 '+ZL('Asystent','Assistant'))}<i class="tvsep"></i>
   <button class="ghost sm" onclick="setSpeed(${nxt})">⏩ ${ui.imp?'1x':cur>=0?sp[cur][1]:'1x'}</button><button class="ghost sm ${ui.imp?'on':''}" onclick="toggleImp()">⚡ ${ZL('Tylko ważne','Key rallies')}</button>
   <button class="ghost sm" onclick="tvCam()">🎥 ${cam}</button>${P('more','⋯')}<button class="ghost sm" onclick="tvSet(false)" title="Esc">▦ ${ZL('Panele','Panels')}</button></div></div>`;}
// panel „Asystent” na pełnym ekranie: zamiast samych słupków rywala — mapa kierunków jego ataku i mapa rozegrania
function tvAnalyst(m){let h=fmAnalyst(m);try{const sk=anaSkill();const bars=anaBars(m,1,anaData(m,1));
    const maps=oppDirMap(m)+(sk>=9?setDistMap(m,1):`<div class="small mut dmh">${ZL('Rozegranie rywala pokaże dobry analityk (od 9/20). Zatrudnisz go w zakładce Sztab.','A good analyst (9/20 or better) will show the opponent’s setting. Hire one on the Staff screen.')}</div>`);
    h=h.replace(/<div class="small mut"[^>]*>Mapy ataków i rozegrania: pod dynamiką meczu\.<\/div>/,'');
    return h.includes(bars)?h.replace(bars,()=>maps):h+`<div class="card fmw">${maps}</div>`;}catch(e){console.error(e);return h;}}
function tvDrawer(m,sub){const box=(h,w)=>h?`<aside class="tvdr ${w||''}">${h}</aside>`:'';
  if(ui.talk)return box(talkCard(m),'wide');
  if(ui.to&&ui.to.kind==='set')return box(`<div class="card talk"><div class="row"><h3 style="margin:0">🔄 ${ZL(`Przerwa po ${ui.to.setNo}. secie`,`Break after set ${ui.to.setNo}`)}</h3><span class="sp"></span><button class="ghost" onclick="ui.talk=true;render()">🗣️ ${ZL('Przemowa','Team talk')}</button></div>${setSummary(m)}${setLuPanel(m)}</div>`,'wide');
  const k=ui.fmPanel;if(ui.subSel!==null&&ui.subSel!==undefined&&ui.subSel!=='srv'&&sub&&k!=='subs')return box(`${fmStrip(m)}${fmBench(m)}<div class="fmsub">${sub}</div>`,'wide');
  if(k==='subs')return box(`${sub?`<div class="fmsub">${sub}</div>`:''}${fmStrip(m)}${fmBench(m)}`,'wide');
  if(k==='tvas')return box(`${fmAssistant(m)}${tvAnalyst(m)}`,'tvana');
  if(k&&k!=='shout')return box(`${fmPanel(m)}${k==='stats'?fmPlayerStats(m,0)+fmPlayerStats(m,1)+fmMomentum(m):''}`,'wide');
  return '';}
function tvView(m,sub){const ch=typeof chCard==='function'?chCard(m):'';
  return `<div class="tvroot" id="tvroot"><canvas id="mcv" class="mcv" style="display:none"></canvas><div id="m3d" class="m3d"><span class="m3dload">${ZL('Wczytywanie widoku 3D…','Loading the 3D view…')}</span></div>${tvTop(m)}
   ${toBanner(m)}${ch?`<div class="tvch">${ch}</div>`:''}<div class="tvcap"><span class="mcom ${m.comm&&m.comm.w!=null?(m.comm.w===0?'me':'op'):''}">${m.comm?esc(m.comm.t):''}</span><span id="mph" class="mph">${ui.to?ZL('Czas','Time-out'):ZL('Przed zagrywką','Before the serve')}</span></div>
   ${tvDrawer(m,sub)}${tvBar(m)}<button class="tvskip" id="tvskip" onclick="v3dSkip()">⏭ ${ZL('Pomiń powtórkę (spacja)','Skip replay (space)')}</button></div>`;}
{const _fl3=fmLiveView;fmLiveView=function(sub){const m=ui.match;if(!tvOn())return _fl3.apply(this,arguments);return withPre(m,()=>tvView(m,sub));};}
{const _ft=fmTop;fmTop=function(m){if(tvOn())return tvTop(m);const h=_ft.apply(this,arguments);if(m.over||!v3dOn())return h;return h.replace('<div class="fmtr2">',`<div class="fmtr2"><button class="ghost sm" onclick="tvSet(true)">📺 ${ZL('Pełny ekran','Full screen')}</button>`);};}
// przewinięcie wysuniętego panelu zostaje po odświeżeniu ekranu
{const _r=render;render=function(){const d=document.querySelector('.tvdr');const y=d?d.scrollTop:0;const r=_r.apply(this,arguments);try{const on=!!document.getElementById('tvroot');document.body.classList.toggle('tvm',on);const e=document.querySelector('.tvdr');if(e&&y)e.scrollTop=y;tvWake();if(V3D.mod)v3dView();}catch(e){console.error(e);}return r;};}
// pasek sterowania chowa się po 3 s bez ruchu myszy
let TV_T=null;
function tvWake(){document.body.classList.remove('tvidle');clearTimeout(TV_T);if(!document.body.classList.contains('tvm'))return;TV_T=setTimeout(()=>{const m=ui.match;if(m&&!m.paused&&!ui.fmPanel&&!ui.to&&!ui.chq&&!document.querySelector('.tvbar:hover'))document.body.classList.add('tvidle');},3000);}
if(document.addEventListener){document.addEventListener('mousemove',tvWake,{passive:true});
  document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;
    if(e.code==='Space'&&v3dSkip()){e.preventDefault();e.stopImmediatePropagation();return;}
    if(!document.body.classList.contains('tvm')||ui.card||document.querySelector('.modal'))return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(ui.fmPanel||ui.subSel!=null){ui.fmPanel=null;ui.subSel=null;render();}else tvSet(false);}
    else if(e.key==='c'||e.key==='C'){e.preventDefault();tvCam();}},true);}
// ---- powtórki ----
// kiedy powtórka: ostatnia piłka seta zawsze; as, blok i długa wymiana — najwyżej raz na 5 punktów
function v3dWantRep(m,ev){if(uiPref('v3rep','1')!=='1'||ui.speed<800||ev.pend)return false;const n=m.rallies||0;const set=ev.setEnd||m.over;const last=m._repN;
  const sq=ev.seq||[];const long=sq.filter(x=>x.k==='att').length>=3;const hot=ev.type==='ace'||ev.type==='block'||long;if(!(set&&ev.type!=='serr')&&(!hot||(last!=null&&n-last<5&&n>=last)))return false;m._repN=n;return true;}
// jak ważny był punkt: 0 — zwykły, 1 — zbliżenie na atakującego, 2 — as, blok, długa wymiana, piłka setowa albo seria punktów, 3 — koniec seta
function v3dEmo(m,ev,rep){const w=ev.winner;const k=m._stk&&m._stk[0]===w?m._stk[1]+1:1;m._stk=[w,k];const n=m.rallies||0;
  if(uiPref('v3emo','1')!=='1')return 0;if(ev.setEnd||m.over)return 3;const err=/err|f3m|net/i.test(ev.type||'');const long=(ev.seq||[]).filter(x=>x.k==='att').length>=3;
  // as i blok zawsze; przy powtórce wystarczy samo zbliżenie, żeby przerwa nie była za długa
  if(!err&&(ev.type==='ace'||ev.type==='block'||long)||v3dBig(m,ev)||(k>=4&&k%2===0)){m._emoN=n;return rep?1:2;}
  if(!err&&(ui.speed>=1600||m._emoN==null||n-m._emoN>=3||n<m._emoN)){m._emoN=n;return 1;}
  return 0;}
// budowa ciała od -1 (szczupły) do 1 (masywny): pozycja na boisku + cechy własne zawodnika + wiek
function v3dBuild(p,role){const r=role&&role!=='X'?role:p.pos;const base={S:0.45,A:0.35,P:0,R:-0.15,L:-0.45}[r]||0;const own=(strSeed('bud'+p.id)%101)/100-0.5;
  return Math.max(-1,Math.min(1,Math.round((base+own*1.3+(p.age<=20?-0.4:p.age>=31?0.15:0))*2)/2));}
// podpis pod zbliżeniem: numer, nazwisko i co zawodnik zrobił w tym meczu
function v3dLow(m,id,ev){let e=document.getElementById('tvlow');if(!id||!document.body.classList.contains('tvm')){if(e)e.remove();return;}
  let i=-1,p=null;for(const s of [0,1])for(const q of m.sides[s].pl)if(String(q.id)===String(id)){i=s;p=q;}if(!p||/err|f3m|net/i.test(ev.type||''))return;
  const st=p.st||{},pts=(st.kill||0)+(st.ace||0)+(st.blk||0);const nth=(n,pl,en)=>LANG==='en'?`${n} ${en}${n===1?'':'s'} in the match`:`${n}. ${pl} w meczu`;
  const t=ev.type==='ace'?nth(st.ace||1,'as','ace'):ev.type==='block'?nth(st.blk||1,'punktowy blok','kill block'):LANG==='en'?`${pts} point${pts===1?'':'s'} in the match`:`${pts} ${pts===1?'punkt':pts%10>=2&&pts%10<=4&&(pts%100<12||pts%100>14)?'punkty':'punktów'} w meczu`;
  const root=document.getElementById('tvroot');if(!root)return;if(!e){e=document.createElement('div');e.id='tvlow';e.className='tvlow';root.appendChild(e);}
  e.style.setProperty('--c',kitColors(m)[i]);e.innerHTML=`<b>${esc(p.num)}</b><div><strong>${esc((p.first?p.first+' ':'')+p.last)}</strong><span>${esc(t)}</span></div>`;}
function v3dOnRep(on){document.body.classList.toggle('v3rep',!!on);}
// wideoweryfikacja: po zgłoszeniu challenge'u miejsce upadku piłki z bliska
{const _cd=chDecide;chDecide=function(use){const r=_cd.apply(this,arguments);try{const M=V3D.mod;if(use&&M&&M.again&&v3dOn()&&ui.match&&!ui.match.over&&!ui.to)M.again('floor',v3dOnRep,()=>{if(ui.match&&!ui.match.animating&&V3D.mod)v3dStatic(ui.match);});}catch(e){console.error(e);}return r;};}
function v3dSkip(){try{return !!(V3D.mod&&V3D.mod.skip&&V3D.mod.skip());}catch(e){return false;}}
// ---- wygląd postaci: ten sam co na portrecie (karnacja, włosy, zarost) ----
const M3L={};
function v3dLookOf(k,seed,o){if(M3L[k])return M3L[k];const out={};try{faceSvg(seed,Object.assign({size:10,out},o));}catch(e){return null;}return M3L[k]={tone:out.skin,skin:SKINS[out.skin],hair:HAIR_PICK[out.hc],style:out.hair,beard:out.beard};}
function v3dLook(p){return p?v3dLookOf(p.id+'|'+p.age,p.id,{age:p.age,kind:p.jr?'junior':'player',nat:pNat(p)}):null;}
function v3dCoachLook(t){try{const c=SAVE.coach;if(!c||!t||t.idx!==SAVE.team)return null;const L=lookFull(c.face,c.look,coachAge(c));return {tone:L.skin,skin:SKINS[L.skin],hair:HAIR_PICK[L.hc],style:L.hair,beard:L.beard};}catch(e){return null;}}
// ---- sponsorzy: Twój klub ma swoich, rywale stałych, wymyślonych ----
function v3dSpons(ti){if(ti==null||ti<0)return {main:'',list:[]};const r=mulberry32(strSeed('v3sp'+ti));const nm=()=>SP_A[Math.floor(r()*SP_A.length)]+' '+SP_B[Math.floor(r()*SP_B.length)];const gen=[];while(gen.length<7){const n=nm();if(!gen.includes(n))gen.push(n);}
  if(ti!==SAVE.team)return {main:gen[0],list:gen};const A=SPN().act.filter(c=>c&&c.n);const by=k=>A.filter(c=>c.cat===k).map(c=>c.n);const main=by('main')[0]||by('tit')[0]||'';
  return {main,list:[...new Set([...by('tit'),...by('main'),...by('tech'),...by('mid'),...by('small')])]};}
function v3dCrestUrl(t){let s=v3dCrest(t,128);if(!s)return '';if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);}
const M3C={};
{const _k=v3dKits;v3dKits=function(m){const K=_k.apply(this,arguments);try{m.sides.forEach((sd,i)=>{const t=sd.team;const k=t.idx+'|'+(m.ctx&&m.ctx.kind==='nt'?t.name:'');if(!M3C[k]||M3C[k].d!==today())M3C[k]={d:today(),crest:v3dCrestUrl(t),sponsor:m.ctx&&m.ctx.kind==='nt'?'':v3dSpons(t.idx).main};K[i].crest=M3C[k].crest;K[i].sponsor=M3C[k].sponsor;});}catch(e){console.error(e);}return K;};}
// ---- hala gospodarza: wielkość z poziomu hali, barwy, flagi, sponsorzy na bandach ----
// podłoga: [wokół boiska, boisko]. Hala ma swój stały zestaw barw, a inny bierze tylko wtedy, gdy któraś koszulka zlałaby się z boiskiem
const FLOORS=[['#1f5c9e','#cf6f33'],['#1d5f63','#cf7a3c'],['#2a3f63','#cf7a3c'],['#1c4272','#4a93c9'],['#123f3a','#46a18c'],['#2b2150','#8468c0'],['#7a2f36','#cfa06a']];
function labOf(c){let h=String(c||'#888888').slice(1);if(h.length<6)h=h.split('').slice(0,3).map(x=>x+x).join('');const n=parseInt(h.slice(0,6),16)||0;const [r,g,b]=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v>.04045?Math.pow((v+.055)/1.055,2.4):v/12.92;});
  const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;const x=f((.4124*r+.3576*g+.1805*b)/.95047),y=f(.2126*r+.7152*g+.0722*b),z=f((.0193*r+.1192*g+.9505*b)/1.08883);return [116*y-16,500*(x-y),200*(y-z)];}
function labD(a,b){const p=labOf(a),q=labOf(b);return Math.hypot((p[0]-q[0])*.8,p[1]-q[1],p[2]-q[2]);}
// koszulki: obie drużyny (bez libero, który i tak jest jeden)
function floorPick(home,shirts){const own=home!=null&&home>=0?strSeed('floor'+home)%3:0;const ord=[own,...FLOORS.keys()].filter((x,i,a)=>a.indexOf(x)===i);
  const score=k=>Math.min(...shirts.map(c=>Math.min(labD(c,FLOORS[k][1]),labD(c,FLOORS[k][0])*1.7)));
  let best=ord[0],bs=-1;for(const k of ord){const v=score(k);if(v>=45)return FLOORS[k];if(v>bs){bs=v;best=k;}}return FLOORS[best];}
function v3dFloor(m){try{return floorPick(m.homeIdx,kitPick(m).k.map(k=>k.a));}catch(e){return FLOORS[0];}}
function v3dHall(m){const h=m.homeIdx!=null&&m.homeIdx>=0?TEAMS[m.homeIdx]:null;const hs=h&&m.sides[1].team.idx===m.homeIdx?1:0;const sp=h?v3dSpons(m.homeIdx):{main:'',list:[]};const lv=m.hallLv||1;const own=h&&typeof teamKit==='function'?teamKit(m.homeIdx).h:null;
  return {kind:!h||lv>=4?'big':lv>=3?'mid':'small',color:h?h.color:'#1e4fa8',color2:own?own.b:'#ffffff',short:h?h.short:'',crest:h?v3dCrestUrl(h):'',ads:sp.list.length?sp.list:v3dSpons(9001).list,sponsor:sp.main,homeSide:hs,neutral:!h,floor:v3dFloor(m)};}
// ---- ustawienia ----
function v3dSetRows(){const v=typeof v3dCan!=='function'||v3dCan();if(!v)return '';const P=(k,o,d)=>setSeg(`setPref('${k}',#);ui.tv=null;${k==='v3q'?"uiPrefSet('v3qa','high');":''}v3dView()`,o,uiPref(k,d));const OO=[['1',_t('Wł.')],['0',_t('Wył.')]];
  return `${setRow(ZL('Jakość 3D','3D quality'),P('v3q',[['auto',ZL('Automatyczna','Automatic')],['low',ZL('Niska','Low')],['mid',ZL('Średnia','Medium')],['high',ZL('Wysoka','High')]],'auto'),ZL('Automatyczna sama schodzi niżej, gdy obraz przestaje być płynny.','Automatic steps down on its own when the picture stops being smooth.'))}
  ${setRow(ZL('Mecz na pełnym ekranie','Full-screen match'),P('tv',OO,'1'),ZL('Mecz zaczyna się jak transmisja w telewizji. Esc wraca do paneli.','The match starts like a TV broadcast. Esc returns to the panels.'))}
  ${setRow(ZL('Kamera','Camera'),P('v3cam',TV_CAMS,'auto'),ZL('Realizator sam wybiera ujęcia. W trakcie meczu kamerę zmienia też klawisz C.','The director picks the shots. During a match the C key also changes the camera.'))}
  ${setRow(ZL('Powtórki','Replays'),P('v3rep',OO,'1'),ZL('Po asach, blokach i długich wymianach, najwyżej raz na pięć punktów. Spacja pomija.','After aces, blocks and long rallies, at most once every five points. Space skips.'))}
  ${setRow(ZL('Zbliżenia po punktach','Close-ups after points'),P('v3emo',OO,'1'),ZL('Radość zawodników, ławki i trybun po asach, blokach i ważnych piłkach. Wyłączone — mecz idzie szybciej.','Players, bench and crowd celebrating after aces, blocks and big points. Off: the match runs faster.'))}
  ${setRow(ZL('Numery nad zawodnikami','Numbers above players'),P('v3num',[['on',_t('Wł.')],['off',_t('Wył.')]],'on'))}`;}
// ---- wygląd nakładki ----
(function(){const s=document.createElement('style');s.textContent=`
body.tvm{overflow:hidden}
.tvroot{position:fixed;inset:0;z-index:30;background:#05070d;overflow:hidden;color:#f3f5f8}
.tvroot .m3d{position:absolute;inset:0;width:100%;height:100%;margin:0;border-radius:0;aspect-ratio:auto}
.tvtop{position:absolute;left:28px;top:24px;display:flex;flex-direction:column;align-items:flex-start;gap:0;padding:0;margin:0;background:none;border:0;z-index:2;font-family:var(--fc,inherit)}
.tvsb{background:#0b1018f0;border-radius:4px;overflow:hidden;box-shadow:0 6px 24px #0007}
.tvt{display:grid;grid-template-columns:6px 34px 62px 14px 26px 46px;align-items:center;height:38px;font-size:19px;border-bottom:1px solid #ffffff14}.tvt:last-child{border:0}
.tvt i{height:100%}.tvt svg,.tvt img{margin:auto;display:block}.tvt b{letter-spacing:.04em}.tvt strong{background:#f5c518;color:#14100a;height:100%;display:flex;align-items:center;justify-content:center;font-size:22px;font-variant-numeric:tabular-nums}
.tvlow{position:absolute;left:28px;bottom:104px;z-index:6;display:flex;align-items:stretch;background:#0b1220e6;color:#fff;border-left:6px solid var(--c);border-radius:4px;overflow:hidden;animation:tvlow .28s ease-out;pointer-events:none}.tvlow b{font-size:34px;line-height:1;padding:14px 14px;background:#ffffff14;display:flex;align-items:center}.tvlow div{padding:9px 18px 10px 14px}.tvlow strong{display:block;font-size:21px;line-height:1.2}.tvlow span{font-size:15px;color:#cbd5e1}@keyframes tvlow{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}
.tvst{text-align:center;color:#aeb7c4;font-size:17px}.tvsv{width:8px;height:8px;border-radius:50%}.tvsv.on{background:#f5c518}
.tvset{background:#0b1018d9;color:#c9d1dc;font-size:13px;font-weight:600;padding:4px 10px;border-radius:0 0 4px 4px;margin-top:1px;display:flex;gap:12px}.tvset span{color:#8f9bab;font-weight:500}.tvset .tvserv b{color:#f3f5f8}
.tvcap{position:absolute;left:0;right:0;bottom:92px;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;transition:bottom .25s;text-align:center;padding:0 24px}
.tvidle .tvcap{bottom:28px}
.tvcap .mcom{font-size:21px;font-weight:700;background:#0b1018d9;padding:7px 18px;border-radius:4px;max-width:900px}.tvcap .mcom:empty{display:none}.tvcap .mcom.me{color:#ffd166}.tvcap .mcom.op{color:#fca5a5}
.tvcap .mph{position:static;margin:0;padding:3px 10px;border:0;background:#0b1018a6;border-radius:3px;font-size:14px;font-weight:600;color:#d5dbe4;display:inline-block}
.tvbar{position:absolute;left:0;right:0;bottom:0;padding:34px 24px 18px;background:linear-gradient(transparent,#05070de0);transition:opacity .25s,transform .25s;display:flex;flex-direction:column;align-items:center;gap:8px;z-index:3}
.tvidle .tvbar{opacity:0;transform:translateY(20px);pointer-events:none}.tvidle .tvroot{cursor:none}
.tvrow{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}.tvrow .btn{min-width:120px}.tvrow .btn.go{background:var(--good);color:#06210f}.tvrow .ghost{background:#1b222ee6;border-color:#ffffff22;color:#eef1f5}.tvrow .ghost.on{background:#f5c518;color:#14100a;border-color:#f5c518}.tvsep{width:1px;height:22px;background:#ffffff2e}
.tvbar .shbar{background:#0b1018e6;padding:8px 14px;border-radius:4px}
.tvdr{position:absolute;right:0;top:0;bottom:0;width:min(420px,92vw);background:#0f141df2;border-left:1px solid #ffffff1f;overflow-y:auto;padding:18px 16px 90px;z-index:4;box-shadow:-20px 0 50px #0006}.tvdr.wide{width:min(640px,94vw)}
.tvdr .card{margin:0 0 12px}.tvdr .fmstrip{display:grid;grid-template-columns:repeat(3,1fr)}.tvdr .fmsi{grid-column:1/-1}
.tvroot:has(.tvdr) .tvbar{right:min(420px,92vw)}.tvroot:has(.tvdr.wide) .tvbar{right:min(640px,94vw)}.tvroot:has(.tvdr) .tvcap{right:min(420px,92vw)}.tvroot:has(.tvdr.wide) .tvcap{right:min(640px,94vw)}
.tvch{position:absolute;left:50%;transform:translateX(-50%);top:24px;z-index:5;max-width:760px;width:calc(100% - 560px);min-width:420px}
.tvroot .tobanner{position:absolute;left:50%;transform:translateX(-50%);top:24px;margin:0;z-index:2}
.tvroot:has(.tvdr) .tobanner{left:calc((100% - min(420px,92vw)) / 2)}.tvroot:has(.tvdr.wide) .tobanner{left:calc((100% - min(640px,94vw)) / 2)}
.tvskip{display:none;position:absolute;right:28px;top:24px;z-index:3;background:#0b1018d9;color:#fff;border:1px solid #ffffff33;border-radius:4px;padding:8px 14px;font-weight:600}.v3rep .tvskip{display:block}
@media (max-width:1200px){.tvrow .ghost{padding:6px 8px;font-size:12.5px}}
@media (prefers-reduced-motion:reduce){.tvbar,.tvcap{transition:none}}`;document.head.appendChild(s);})();
