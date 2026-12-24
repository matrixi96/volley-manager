// ================= WIDOK HALI (canvas) =================
const MV={W:680,H:440,SC:20};MV.CX=340;MV.CY=222;MV.X0=MV.CX-9*MV.SC;MV.Y0=MV.CY-4.5*MV.SC;
const MV_ROWS=[2,3,4,5,7];
const ZXY=[[2.6,7.4],[7.6,7.4],[7.6,4.5],[7.6,1.6],[2.6,1.6],[2.6,4.5]];
function mvP(x,y){return [MV.X0+x*MV.SC,MV.Y0+y*MV.SC];}
function gl(i,x,y){return i===0?[x,y]:[18-x,9-y];}
function isFrontZ(z){return z>=1&&z<=3;}
// system 5-1 — stałe strefy w obronie (po zagrywce): druga linia: libero/środkowy → 5, rozgrywający/atakujący → 1, przyjmujący → 6;
// pierwsza linia: rozgrywający/atakujący → 2 (prawa), przyjmujący → 4 (lewa), środkowy → 3
function defZone(o){if(isFrontZ(o.zone))return (o.role==='R'||o.role==='A')?2:o.role==='P'?4:3;
  return (o.role==='L'||o.role==='S')?5:(o.role==='R'||o.role==='A')?1:6;}
function defY(o){return {1:7.4,2:7.4,3:4.5,4:1.6,5:1.6,6:4.5}[defZone(o)];}
// ---- frekwencja meczu ----
function matchCrowd(m){const c=m.ctx;if(!c)return;const home=c.h;const L=infraOf(home).hala;const rep=SAVE.ai[home].rep;
  const k=c.kind==='spar'?0.35:c.kind==='po'?1.5:1;
  m.hallLv=L;m.cap=HALA_CAP[L-1];m.homeIdx=home;m.att=typeof crowdFor==='function'?crowdFor(home,k).att:Math.min(m.cap,Math.round((1400+rep*25)*(1+0.05*(L-1))*(0.85+R()*0.3)*k));m.mid=m.mid||('m'+Math.floor(R()*1e9));}
// ---- formacja przed zagrywką ----
// przyjęcie w systemie 5-1 — zgodne z przepisami o ustawieniu (bez błędu ustawienia), klucz: strefa rozgrywającego → {strefa:[x,y]}
// x: 0 = linia końcowa, 9 = siatka; y: 0 = lewa strona (strefy 4/5), 9 = prawa (strefy 2/1)
// RECV (ustawienie przyjęcia 5-1) jest w engine.js — silnik wybiera przyjmującego według tych samych pozycji
function formation(m){
  const out=[];
  for(let i=0;i<2;i++){const sv=m.serving===i;const oc=onCourt(m.sides[i],sv);const loc=[];
    for(const e of oc){let [x,y]=ZXY[e.zone];const fr=isFrontZ(e.zone);
      if(sv){if(e.zone===0){x=-1.3;y=7.4;}else if(fr)x=8.0;else x=3.3;}
      else{if(e.role==='R')x=fr?8.1:6.3,y=fr?y:8.0;else if(e.role==='L'||e.role==='P')x=fr?5.1:3.6;else x=fr?8.1:1.9;}
      loc.push({id:e.p.id,i,role:e.role,p:e.p,zone:e.zone,slot:e.slot,x,y});}
    const stz=(loc.find(o=>o.role==='R')||{}).zone;const RT=!sv&&stz!=null?RECV[stz+1]:null;
    if(RT){for(const o of loc){const q=RT[o.zone+1];o.x=q[0];o.y=q[1];}}
    else if(!sv){const rec=loc.filter(o=>o.role==='L'||(o.role==='P'&&o.x<6)).sort((a,b)=>a.y-b.y);const lanes=rec.length>=3?[1.8,4.5,7.1]:[2.8,6.3];rec.slice(0,lanes.length).forEach((o,k)=>{o.y=lanes[k];});}
    for(const o of loc){const [X,Y]=gl(i,o.x,o.y);o.x=X;o.y=Y;out.push(o);}}
  return out;}
// ---- trybuny (cache) ----
function standsCanvas(m){
  if(ui._stand&&ui._stand.mid===m.mid)return ui._stand.cv;
  const dpr=Math.min(2,window.devicePixelRatio||1);const cv=document.createElement('canvas');cv.width=MV.W*dpr;cv.height=MV.H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
  const r=mulberry32(strSeed(m.mid));const lv=m.hallLv||1,rows=MV_ROWS[lv-1],sp=11;
  const home=TEAMS[m.homeIdx!=null?m.homeIdx:m.sides[0].team.idx],away=TEAMS[m.homeIdx===m.sides[0].team.idx?m.sides[1].team.idx:m.sides[0].team.idx];
  g.fillStyle='#161c28';g.fillRect(0,0,MV.W,MV.H);
  const fx0=MV.X0-3*MV.SC,fx1=MV.X0+21*MV.SC,fy0=MV.Y0-3*MV.SC,fy1=MV.Y0+12*MV.SC;
  const seats=[];
  for(let k=0;k<rows;k++){for(let x=fx0+6;x<fx1-4;x+=sp){seats.push([x,fy0-9-k*sp,0]);seats.push([x,fy1+9+k*sp,1]);}
    if(lv>=3)for(let y=fy0+6;y<fy1-4;y+=sp){seats.push([fx0-9-k*sp,y,2]);seats.push([fx1+9+k*sp,y,3]);}}
  // tło trybun
  g.fillStyle='#232b3b';const pad=rows*sp+6;g.fillRect(fx0,fy0-pad,fx1-fx0,pad-2);g.fillRect(fx0,fy1+2,fx1-fx0,pad-2);if(lv>=3){g.fillRect(fx0-pad,fy0,pad-2,fy1-fy0);g.fillRect(fx1+2,fy0,pad-2,fy1-fy0);}
  const fill=m.att/(m.cap||1);const awaySide=m.homeIdx===m.sides[0].team.idx?(lv>=3?3:1):(lv>=3?2:1);
  for(const s of seats){const occ=r()<fill;let col='#2f394c';
    if(occ){const isAway=lv>=3?s[2]===awaySide:(s[2]===1&&s[0]>(m.homeIdx===m.sides[0].team.idx?fx1-120:fx0)&&s[0]<(m.homeIdx===m.sides[0].team.idx?fx1:fx0+120));
      col=isAway?(r()<0.8?away.color:'#e5e7eb'):(r()<0.85?home.color:'#e5e7eb');}
    g.fillStyle=col;g.beginPath();g.arc(s[0],s[1],3.5,0,7);g.fill();}
  // parkiet
  const FL=typeof v3dFloor==='function'?v3dFloor(m):['#2f5f8f','#c9773a'];g.fillStyle=FL[0];g.fillRect(fx0,fy0,fx1-fx0,fy1-fy0);
  g.fillStyle=FL[1];g.fillRect(MV.X0,MV.Y0,18*MV.SC,9*MV.SC);
  g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(MV.X0,MV.Y0,18*MV.SC,9*MV.SC);
  g.beginPath();g.moveTo(MV.X0+6*MV.SC,MV.Y0);g.lineTo(MV.X0+6*MV.SC,MV.Y0+9*MV.SC);g.moveTo(MV.X0+12*MV.SC,MV.Y0);g.lineTo(MV.X0+12*MV.SC,MV.Y0+9*MV.SC);g.stroke();
  // ławki
  g.fillStyle='#0f1520';g.fillRect(MV.X0+1*MV.SC,fy1-14,5*MV.SC,8);g.fillRect(MV.X0+12*MV.SC,fy1-14,5*MV.SC,8);
  g.font='600 10px system-ui,sans-serif';g.textAlign='center';g.fillStyle='#ffffffb0';g.fillText(m.sides[0].team.short,MV.X0+3.5*MV.SC,fy1-17);g.fillText(m.sides[1].team.short,MV.X0+14.5*MV.SC,fy1-17);
  MV.FY1=fy1;ui._stand={mid:m.mid,cv};return cv;}
// ---- rysowanie ----
function mvView(cv){const w=cv.clientWidth||MV.W;return w<600?{x:MV.X0-3.4*MV.SC,y:MV.Y0-3*MV.SC-30,w:24.8*MV.SC,h:15*MV.SC+60}:{x:0,y:0,w:MV.W,h:MV.H};}
function drawHall(m,scene,ball,flash){
  const cv=document.getElementById('mcv');if(!cv||!cv.getContext)return;const dpr=Math.min(2,window.devicePixelRatio||1);
  const v=mvView(cv);cv.style.aspectRatio=v.w+'/'+v.h;const cw=Math.round((cv.clientWidth||MV.W)*dpr),ch=Math.round(cw*v.h/v.w);
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;}const z=cw/v.w;
  const g=cv.getContext('2d');g.setTransform(z,0,0,z,-v.x*z,-v.y*z);
  g.drawImage(standsCanvas(m),0,0,MV.W,MV.H);
  // siatka
  g.fillStyle='#e5e7eb';g.fillRect(MV.CX-2,MV.Y0-14,4,9*MV.SC+28);g.fillStyle='#111';g.fillRect(MV.CX-5,MV.Y0-18,10,6);g.fillRect(MV.CX-5,MV.Y0+9*MV.SC+12,10,6);
  const [c0,c1]=kitColors(m);
  const ord=scene.slice().sort((a,b)=>a.y-b.y);
  for(const o of ord){const [x,y]=mvP(o.x,o.y);const j=o.j||0;
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+2,y+5,11,5,0,0,7);g.fill();
    const tc=o.i===0?c0:c1,col=o.role==='L'?libColor(tc,o.i===0?c1:c0):tc;const ink=lum(col)>0.6?'#111827':'#fff';
    const R0=11+j*2,yy=y-j*11;
    if(o.hl){g.strokeStyle='#ffb020';g.lineWidth=3;g.beginPath();g.arc(x,yy,R0+3,0,7);g.stroke();}
    g.fillStyle=col;g.beginPath();g.arc(x,yy,R0,0,7);g.fill();if(typeof kitDot==='function')kitDot(g,x,yy,R0,o.role==='L'?'L'+tc:tc);g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.stroke();
    g.fillStyle=ink;g.font='700 11px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(o.p.num,x,yy+0.5);if(typeof cfState==='function'){const cs=cfState(o.p);if(cs){g.save();g.strokeStyle=cs<0?'#ef4444':'#fb923c';g.lineWidth=3;g.setLineDash(cs<0?[4,3]:[]);g.beginPath();g.arc(x,yy,R0+4,0,7);g.stroke();g.setLineDash([]);g.fillStyle=cs<0?'#ef4444':'#fb923c';g.beginPath();g.arc(x+R0,yy-R0,6.5,0,7);g.fill();g.fillStyle='#fff';g.font='700 9px system-ui,sans-serif';g.textBaseline='middle';g.fillText(cs<0?'▼':'▲',x+R0,yy-R0+0.5);g.restore();}}
    g.font='600 9px system-ui,sans-serif';g.fillStyle='#fff';g.textBaseline='top';g.fillText(typeof mvNameFit==='function'?mvNameFit(g,o,x,y,ord):(o.p.last.length>9?o.p.last.slice(0,8)+'.':o.p.last),x,y+13);
    const tch=ui._touch;if(tch&&tch.id===o.id&&performance.now()-tch.t0<1100){const a=1-Math.max(0,(performance.now()-tch.t0-700)/400);g.globalAlpha=a;g.strokeStyle='#fde047';g.lineWidth=3;g.beginPath();g.arc(x,yy,R0+4,0,7);g.stroke();
      const bx2=x+13,by2=yy-17;g.fillStyle=tch.n==='B'?'#38bdf8':'#fde047';g.beginPath();g.arc(bx2,by2,8.5,0,7);g.fill();g.fillStyle='#111';g.font='900 11px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(tch.n,bx2,by2+0.5);g.globalAlpha=1;g.textBaseline='top';}
    const en=o.p.en==null?100:o.p.en;g.fillStyle='#00000080';g.fillRect(x-10,y+24,20,3);g.fillStyle=en>75?'#22c55e':en>55?'#eab308':'#ef4444';g.fillRect(x-10,y+24,20*en/100,3);}
  if(ball){const [bx,by]=mvP(ball.x,ball.y);g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(bx,by,5.5,2.8,0,0,7);g.fill();
    const yy=by-ball.h*10,rr=5+ball.h*0.9;g.fillStyle='#fff7d6';g.beginPath();g.arc(bx,yy,rr,0,7);g.fill();g.lineWidth=1.4;g.strokeStyle='#1d4ed8';g.beginPath();g.arc(bx,yy,rr*0.62,0.4,2.6);g.stroke();g.strokeStyle='#eab308';g.beginPath();g.arc(bx,yy,rr*0.62,3.5,5.8);g.stroke();}
  if(flash){g.font='800 30px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(flash.t).width+40;g.fillStyle=flash.w===0?'#16a34ae6':'#dc2626e6';g.fillRect(MV.CX-w/2,MV.CY-26,w,52);g.fillStyle='#fff';g.fillText(flash.t,MV.CX,MV.CY+1);}
}
function staticBall(m,scene){const s=scene.find(o=>o.i===m.serving&&o.zone===0);return s?{x:s.x+(m.serving===0?0.35:-0.35),y:s.y,h:2.2}:null;}
// ================= WIDOK 3D (tylko PC) =================
// Moduł 3D (Three.js + modele zawodników) wczytuje się dopiero po włączeniu widoku 3D, z folderu 3d/.
const V3D={mod:null,p:null,err:null};
if(ui.v3d==null){try{ui.v3d=localStorage.getItem('vm_v3d2')!=='0';}catch(e){ui.v3d=true;}}
function v3dCan(){try{return matchMedia('(pointer:fine)').matches&&innerWidth>=900&&!!window.WebGLRenderingContext;}catch(e){return false;}}
function v3dOn(){return !!ui.v3d&&v3dCan()&&ui.mview!=='klasyczny'&&!V3D.err;}
function v3dToggle(){ui.v3d=!ui.v3d;try{localStorage.setItem('vm_v3d2',ui.v3d?'1':'0');}catch(e){}render();}
function v3dLoad(){if(V3D.mod)return Promise.resolve(V3D.mod);if(!V3D.p)V3D.p=import('./3d/m3d.js?v=__APPV__').then(async x=>{const M=x.default;await M.init(new URL('./3d/',location.href).href);V3D.mod=M;return M;}).catch(e=>{V3D.err=e;console.error(e);render();});return V3D.p;}
function v3dHex(c,f){const n=parseInt(c.slice(1),16);const r=Math.round((n>>16)*f),g=Math.round((n>>8&255)*f),b=Math.round((n&255)*f);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
function v3dKits(m){const kc=kitColors(m);return [0,1].map(i=>{const j=kc[i],lb=libColor(j,kc[1-i]);return {jersey:j,shorts:lum(j)>0.75?'#1f2937':v3dHex(j,0.38),lib:lb,ink:lum(j)>0.6?'#111827':'#ffffff',libInk:lum(lb)>0.6?'#111827':'#ffffff'};});}
function v3dList(m,sc){const K=v3dKits(m);return sc.map(o=>({id:String(o.id),i:o.i,role:o.role,num:o.p.num,last:o.p.last,h:(o.p.h||195)/100,x:o.x,y:o.y,slot:o.slot,kit:K[o.i],look:v3dLook(o.p),build:v3dBuild(o.p,o.role)}));}
function v3dBench(m,sc){const K=v3dKits(m);const on=new Set(sc.map(o=>String(o.id)));if(m._ref==null)m._ref=Math.floor(Math.random()*1e9);
  return {refSeed:m._ref,teams:[0,1].map(i=>{const sd=m.sides[i];const res=sd.pl.filter(p=>!on.has(String(p.id))).slice(0,7).map(p=>({id:String(p.id),num:p.num,last:p.last,look:v3dLook(p),build:v3dBuild(p),h:(p.h||195)/100,role:sd.libero&&sd.libero.id===p.id?'L':'X'}));
    return {i,kit:K[i],coachKit:{jersey:v3dHex(K[i].jersey,0.45),shorts:'#1f2937',lib:'#1f2937',num:'#ffffff',libNum:'#ffffff'},coachLook:v3dCoachLook(sd.team),res};})};}
function v3dSb(m){const T=m.sides.map(x=>x.team);const kc=kitColors(m);const w0=m.sets.filter(x=>x[0]>x[1]).length,w1=m.sets.length-w0;return {n0:T[0].short,n1:T[1].short,c0:kc[0],c1:kc[1],p0:m.score[0],p1:m.score[1],set:m.setNo||m.sets.length+1,s0:w0,s1:w1};}
// zagrywka z wyskoku w 3D: ty = rodzaj z silnika (0 flot, 1 flot z wyskoku, 2 z wyskoku) — obraz zgadza się z opisem akcji
function v3dJump(ev){const s=ev&&ev.seq&&ev.seq[0];return !!s&&s.k==='srv'&&(s.ty||0)>=1;}
// zmiany zawodników w 3D: porównanie składu na boisku z poprzednim widokiem (zmiany libero pomijane)
function v3dSubs(m,list,M,then){const mk=m.sides.map(x=>x.team.name).join('|');const pv=V3D.prev&&V3D.prev.mk===mk?V3D.prev.list:null;V3D.prev={mk,list};if(!pv)return then();
  const jobs=[];for(const i of [0,1]){const a=pv.filter(o=>o.i===i),b=list.filter(o=>o.i===i);const outs=a.filter(o=>o.role!=='L'&&!b.some(x=>x.id===o.id)),ins=b.filter(o=>o.role!=='L'&&!a.some(x=>x.id===o.id));
    for(const n of ins){let bo=n.slot!=null?outs.find(o=>o.slot===n.slot):null;if(!bo&&outs.length===1&&ins.length===1)bo=outs[0];if(bo){outs.splice(outs.indexOf(bo),1);jobs.push({i,out:bo,inn:Object.assign({},n,{x:bo.x,y:bo.y})});}}}// ta sama pozycja w ustawieniu (slot), niezależnie od rotacji
  if(!jobs.length||jobs.length>3)return then();
  let cur=pv.slice();const an=ANT;const next=()=>{if(an!==ANT)return;const j=jobs.shift();if(!j){then();return;}
    M.sub({pre:cur,out:j.out.id,inP:j.inn,i:j.i,done:()=>{cur=cur.map(o=>o.id===j.out.id?Object.assign({},j.inn,{x:j.out.x,y:j.out.y}):o);next();}});};next();}
function v3dPlay(m,pre,ev,steps,label,sf,done){const M=V3D.mod,an=ANT;const srv=ev.seq[0]&&ev.seq[0].k==='srv'?String(ev.seq[0].id):null;const so=pre.find(o=>String(o.id)===srv);
  const kc=kitColors(m);
  M.bench(v3dBench(m,pre));
  v3dSubs(m,v3dList(m,pre),M,()=>{if(an!==ANT)return;const sT=srv?(pre.find(o=>String(o.id)===srv)||{}).i:null;const dl=typeof sndServeWhistle==='function'?sndServeWhistle(m,sT!=null&&typeof M.allow==='function'?d=>M.allow(sT,d):null):0;if(typeof SND!=='undefined'&&SND.q)SND.q.l=srv?(v3dJump(ev)?1.5:1.3):0.4;const rep=typeof v3dWantRep==='function'&&v3dWantRep(m,ev);const emo=v3dEmo(m,ev,rep);setTimeout(()=>an!==ANT?0:M.play({pre:v3dList(m,pre),emo,onShot:id=>v3dLow(m,id,ev),srv,jump:v3dJump(ev),spin:(ev.seq[0]&&ev.seq[0].ty)||0,big:v3dBig(m,ev),setEnd:!!(ev.setEnd||m.over),replay:rep,onReplay:typeof v3dOnRep==='function'?v3dOnRep:null,steps:steps.map(x=>Object.assign({},x,{id:x.id!=null?String(x.id):null,moves:x.moves.map(v=>Object.assign({},v,{id:String(v.id)}))})),winner:ev.winner,label,wcol:kc[ev.winner],sig:{type:ev.type,how:((ev.seq||[]).find(x=>x.srv)||{}).how||null},short:ui.speed<1600,sb:v3dSb(m),
    onPh:t=>{try{if(typeof sndPhShow==='function')sndPhShow(t);else{const e=document.getElementById('mph');if(e&&t)e.textContent=t;}if(typeof sndPh==='function')sndPh(t,label);}catch(x){console.error(x);}},paused:()=>!!m.paused,done:()=>{try{if(typeof sndDone==='function')sndDone();}catch(x){console.error(x);}done();}}),dl);});}
// ważna piłka: końcówka seta (wynik sprzed akcji)
function v3dBig(m,ev){const p=m._pre&&m._pre.score||m.score;const t=(m._pre&&m._pre.setNo||m.setNo)>=5?14:24;return Math.max(p[0],p[1])>=t;}
function v3dStatic(m){const el=document.getElementById('m3d');if(!el)return;
  v3dLoad().then(M=>{if(!M||!document.getElementById('m3d'))return;const box=document.getElementById('m3d');box.classList.add('on');if(typeof v3dView==='function')v3dView();if(typeof v3dHall==='function'&&M.hall)try{M.hall(v3dHall(m));}catch(e){console.error(e);}M.mount(box);const cv=document.getElementById('mcv');if(cv)cv.style.display='none';
    if(ui.to&&!M.busy()){const back=ui.to.returning||!ui.to.end;const sc=back?formation(m):benchScene(m,formation(m));M.idle({pre:v3dList(m,sc),srv:null,huddle:!back,sb:v3dSb(m)});return;}
    M.bench(v3dBench(m,formation(m)));
    {const kc=kitColors(m);const hs=m.homeIdx!=null?(m.sides[0].team.idx===m.homeIdx?0:1):0;M.crowd({fill:m.cap?Math.max(0.12,Math.min(0.97,(m.att||0)/m.cap)):0.85,c0:kc[hs],c1:kc[1-hs],homeSide:hs});}
    if(!m.animating&&!M.busy()){const sc=formation(m);const sv=sc.find(o=>o.zone===0&&o.i===m.serving);const LL=v3dList(m,sc);v3dSubs(m,LL,M,()=>{if(M.busy())return;M.idle({pre:LL,srv:sv&&!m.over?String(sv.id):null,sb:v3dSb(m)});
      if(!m.rallies&&!m.over&&!m.score[0]&&!m.score[1]&&(m.setNo||1)===1&&ui.v3dGr!==m&&typeof M.greet==='function'){ui.v3dGr=m;M.greet({pre:v3dList(m,sc),sb:v3dSb(m)});}});}});}
function drawHallStatic(){const m=ui.match;if(!m||ui.mview==='klasyczny'||!document.getElementById('mcv'))return;
  if(v3dOn())v3dStatic(m);
  if(ui.to&&ui.to.scene){drawHall(m,ui.to.scene,null,null);return;}
  const sc=formation(m);ui._scene=sc;drawHall(m,sc,m.over?null:staticBall(m,sc),null);
  const cv=document.getElementById('mcv');cv.onclick=e=>{const r=cv.getBoundingClientRect();const v=mvView(cv);const x=v.x+(e.clientX-r.left)*v.w/r.width,y=v.y+(e.clientY-r.top)*v.h/r.height;
    let best=null,bd=22;for(const o of ui._scene){if(o.i!==0)continue;const [px,py]=mvP(o.x,o.y);const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=o;}}
    if(best&&!m.over)selSub(best.slot==='L'?'L':best.slot);};}
// ---- obrona „diament” (schematy blok–obrona). Układ dla ataku z lewego skrzydła rywala (blok na naszej prawej, prosta = strefa 1); [odległość od siatki, od lewej linii bocznej]
function ebDef(bset,trip,tip,z6){
  if(trip)return {cross:[5.2,1.0],z6:[8.3,3.4],line:tip?[3.6,7.2]:[6.0,7.7]};
  if(bset===2)return {cross:[4.5,1.8],z6:[7.5,2.9],line:tip?[6.8,7.9]:[2.8,6.8],off:tip?[2.0,6.2]:[3.1,2.0]};
  if(bset===0)return {cross:[4.4,1.6],z6:[7.6,5.9],line:[6.8,8.3],off:[1.8,5.4]};
  return {cross:[4.5,1.8],z6:z6==='line'?[7.4,6.0]:[8.3,2.6],line:[6.7,8.2],off:tip?[2.0,6.0]:[2.2,5.0]};}
// ---- animacja akcji ----
// R1 bez zamiany: atakujący nabiega lewym torem, przyjmujący z pierwszej linii prawym
function laneS(o,sw){return sw&&isFrontZ(o.zone)&&(o.role==='A'||o.role==='P')?(o.role==='A'?1.3:7.8):lane(o);}
function lane(o){if(o.role==='A')return 7.8;if(o.role==='S')return 4.1;if(o.role==='P')return isFrontZ(o.zone)?1.3:4.6;return 4.5;}
// gdzie leci atak (strona broniąca: x od linii końcowej 0…9 do siatki, y w poprzek 0…9); al = tor atakującego (jego y)
function mvShot(d,sh,al,on){const yl=9-al;const eL=yl<4.5?0:9,eC=9-eL;const toE=(e,w)=>e?9-w:w;const r=R;
  if(d==='tip')return sh==='roll'?[3.4+r()*2.2,clamp(yl+(r()-0.5)*3.4,0.4,8.6)]:[6.2+r()*1.5,clamp(yl+(r()-0.5)*2,0.4,8.6)];
  if(d==='line'){if(sh==='corner'){const bl=on&&r()<0.5,sl=on&&!bl;return [bl?0.04:0.15+r()*1.3,sl?toE(eL,0.04):toE(eL,0.12+r()*1.1)];}
    if(sh==='short')return [3.4+r()*2.4,toE(eL,0.15+r()*1.3)];return [0.5+r()*3.2,clamp(yl+(r()-0.5)*1.8,0.3,8.7)];}
  if(d==='cross'){if(sh==='sharp')return [5.4+r()*1.9,on?toE(eC,0.04):toE(eC,0.15+r()*1.1)];
    if(sh==='deep')return [on?0.04:0.15+r()*1.5,toE(eC,0.2+r()*3.4)];
    if(sh==='seam')return [2.4+r()*1.8,toE(eC,2.2+r()*1.8)];return [1+r()*3.6,toE(eC,0.6+r()*3.8)];}
  if(sh==='seam')return [2.6+r()*2.2,r()<0.5?2.4+r()*1.2:5.4+r()*1.2];
  if(d==='midS')return [0.8+r()*3.2,3.4+r()*2.2];if(d==='midL')return [0.8+r()*3.4,0.4+r()*2.4];if(d==='midR')return [0.8+r()*3.4,6.2+r()*2.4];
  return [0.6+r()*7.2,0.6+r()*7.8];}
function hallAnim(m,pre,ev,done){
  const cv=document.getElementById('mcv');if(!cv||!ev.seq||!ev.seq.length){done();return;}
  const P={};for(const o of pre)P[o.id]=Object.assign({},o,{j:0});const scene=Object.values(P);
  const side=i=>scene.filter(o=>o.i===i);
  const sf=ui.speed>=1600?1.25:0.95;
  const steps=[];const sv0=ev.seq[0]&&ev.seq[0].k==='srv'?P[ev.seq[0].id]:null;let ball=sv0?{x:sv0.x+(sv0.i===0?0.35:-0.35),y:sv0.y,h:2.2}:(staticBall(m,pre)||{x:9,y:4.5,h:2});
  const mvTo=(o,lx,ly,j)=>{const [X,Y]=gl(o.i,lx,ly);return {id:o.id,x:X,y:Y,j:j||0};};
  const loc=o=>o.i===0?[o.x,o.y]:[18-o.x,9-o.y];
  const dia=i=>!((m.sides[i].tactics||{}).dsys===1);const diaPos=(o,i)=>{const z=defZone(o);return z===6?[2.0,4.5]:[4.5,z===5?1.5:7.5];};
  const baseDef=(i,moves)=>{for(const o of side(i)){const fr=isFrontZ(o.zone);if(!fr&&dia(i)){const q=diaPos(o,i);moves.push(mvTo(o,q[0],q[1]));continue;}moves.push(mvTo(o,fr?8.2:2.9,defY(o)));}};
  const cur={};for(const o of scene)cur[o.id]=[o.x,o.y];const cx=o=>cur[o.id][0],cy=o=>cur[o.id][1];
  // gdzie zawodnik naprawdę jest w danej chwili (biegnie ok. 4,6 m/s) — wystawa czeka, aż rozgrywający dobiegnie
  let clk=0;const est={};for(const o of scene)est[o.id]=[o.x,o.y,0,o.x,o.y];
  const estAt=(id,t)=>{const e=est[id];const d=Math.hypot(e[3]-e[0],e[4]-e[1]),k=d?Math.min(1,(t-e[2])*4.6/d):1;return [e[0]+(e[3]-e[0])*k,e[1]+(e[4]-e[1])*k];};
  const seq=ev.seq;let lastDumpY=null,lastOverY=null,lastOverS=null,p1k=0,lateId=null,lastAtt=null,lastK='srv',lastLy=4.5,lastAttD=null,setQ=0,lastMix=null,lastSq=0.7,tSide=null,tCnt=0;
  const shotLoc=s2=>mvShot(s2.tip||s2.d==='tip'?'tip':(s2.d||lastAttD),s2.sh||'n',lastLy,!!s2.ln);
  // punkt skończonego ataku: z kilku możliwych miejsc w danym kierunku wybiera to najdalej od obrońców (atakujący szuka dziury)
  const killLoc=(s2,i)=>{let best=null,bd=-1;for(let n=0;n<3;n++){const q=shotLoc(s2);const [X,Y]=gl(i,q[0],q[1]);let md=9;for(const b of side(i))md=Math.min(md,Math.hypot(cx(b)-X,cy(b)-Y));if(md>bd){bd=md;best=q;}}return best;};
  for(let t=1;t<seq.length;t++){const s=seq[t];const o=s.id?P[s.id]:null;const moves=[];let to,peak=0,dur=700,ph='',kk=null,kid=null;
    if(s.k==='rec'||s.k==='ace'){const rs=s.s,ss=1-rs;baseDef(ss,moves);
      const st=side(rs).find(x=>x.role==='R');if(st&&(!o||st.id!==o.id))moves.push(mvTo(st,8.2,5.8));
      for(const b of side(rs)){if(b===o||b===st||b.role==='L'||!isFrontZ(b.zone))continue;const lx=b.i===0?cx(b):18-cx(b),ly=b.i===0?cy(b):9-cy(b);if(lx<6.8)continue;
        const nx=b.role==='S'?6.5+R()*0.3:5.8+R()*0.4,ny=b.role==='S'?clamp(ly,3.4,5.6):ly<3?0.8+R()*0.4:ly>6?7.8+R()*0.4:ly;moves.push(mvTo(b,nx,ny));}
      // skrót: przyjmujący wychodzi do przodu (ok. 2,5 m od siatki)
      let ox=cx(o),oy=cy(o);if(s.z==='short'){[ox,oy]=gl(o.i,6.0+R()*1.2,(o.i===0?cy(o):9-cy(o))+(R()-0.5)*1.6);moves.push({id:o.id,x:ox,y:oy});}
      else if(!(s.k==='ace'&&!s.sh)){// zagrywka rzadko trafia idealnie w przyjmującego: krok w bok, do przodu albo do tyłu
        const [lx0,ly0]=o.i===0?[ox,oy]:[18-ox,9-oy];const [nx,ny]=gl(o.i,clamp(lx0+(R()-0.55)*(s.k==='ace'?2.8:2.2),-0.6,6.5),clamp(ly0+(R()-0.5)*(s.k==='ace'?3:2.4),0.2,8.8));ox=nx;oy=ny;moves.push({id:o.id,x:ox,y:oy});}
      if(s.k==='ace'&&!s.sh){// piłka spada obok przyjmującego – nikt jej nie dotyka
        let best=null,bd=-1;for(let n=0;n<4;n++){const ln=s.ln||R()<0.06;let qx=0.3+R()*6.2,qy=0.3+R()*8.4;if(ln){if(R()<0.5)qx=0.04;else qy=R()<0.5?0.04:8.96;}const [X,Y]=gl(rs,qx,qy);let md=9;for(const b of side(rs))md=Math.min(md,Math.hypot(cx(b)-X,cy(b)-Y));if(md>bd){bd=md;best=[X,Y];}}
        const [lx,ly]=best;const vx=lx-ox,vy=ly-oy,dd=Math.hypot(vx,vy)||1;const rr=Math.min(dd-0.5,1.8);moves.push({id:o.id,x:ox+vx/dd*rr,y:oy+vy/dd*rr});to={x:lx,y:ly,h:0};ph=s.z==='short'?'As — skrót za siatkę':'As — piłka nie do przyjęcia';}
      else{to={x:ox,y:oy,h:0.9};ph=s.k==='ace'?'Zagrywka — przyjęcie nieudane':s.z==='short'?'Zagrywka — skrót':'Zagrywka';}
      {const ty=(seq[0]&&seq[0].ty)||0;// lot zgodny z prawdziwą zagrywką: flot ok. 1 s, flot z wyskoku 0,85 s, z wyskoku 0,57 s (przy tempie 1x)
      const SP=s.z==='short'?[2.1,1150]:[[1.55,1060],[1.05,900],[0.62,600]][ty];peak=SP[0];dur=SP[1];if(ph==='Zagrywka')ph=['Zagrywka (flot)','Zagrywka (flot z wyskoku)','Zagrywka z wyskoku'][ty];}}
    else if(s.k==='mix'){const i=s.s;const [X,Y]=gl(i,s.px??7,s.py??4.5);(s.ids||[]).forEach((id,k)=>{if(P[id])moves.push({id,x:X+(k?0.7:0),y:Y+(k?0.35:0)});});to={x:X,y:Y,h:s.srv?0:0.9};peak=s.srv?4.3:1.6;dur=s.srv?1050:900;ph=s.srv?'As — zagrywka między dwóch przyjmujących':'Nieporozumienie!';if(s.srv)baseDef(1-s.s,moves);lastMix=[s.px??7,s.py??4.5];}
    else if(s.k==='dump'){moves.push({id:o.id,x:cx(o),y:cy(o),j:0.7});to={x:cx(o),y:cy(o),h:3.0};dur=300;peak=0.3;ph='Kiwka rozgrywającego!';lastDumpY=o.i===0?cy(o):9-cy(o);}
    else if(s.k==='over'){const os=1-s.s;const nx=seq[t+1];let lx=7.6+R()*0.9,ly=1.2+R()*6.6,h=2.9;
      // piłka leci prosto do tego, kto ją dobije (on podchodzi pod siatkę), albo na siatkę, gdzie dwóch walczy o nią
      if(nx&&nx.k==='att'&&nx.ovp&&P[nx.id]){const ak=P[nx.id];lx=8.3;ly=laneS(ak,0);h=3.2;moves.push(mvTo(ak,lx,ly,0));}
      else if(nx&&nx.k==='joust'){lx=8.85;h=2.75;const a1=P[nx.ids[0]],a2=P[nx.ids[1]];if(a1)moves.push(mvTo(a1,8.55,9-ly,0));if(a2)moves.push(mvTo(a2,8.55,ly,0));}
      const [X,Y]=gl(os,lx,ly);to={x:X,y:Y,h};dur=1000;peak=1.5;ph='Piłka przechodząca!';lastOverY=ly;lastOverS=os;}
    else if(s.k==='joust'){const y0=lastOverY??4.5;const a1=P[s.ids[0]],a2=P[s.ids[1]];if(a1)moves.push(mvTo(a1,8.6,9-y0,1));if(a2)moves.push(mvTo(a2,8.6,y0,1));const wn=s.w===s.s?a1:a2;const [X,Y]=gl(1-s.s,8.95,y0);to={x:X,y:Y,h:2.7};dur=820;peak=0.1;ph='Walka nad siatką!';if(wn){kk='att';kid=wn.id;}}
    else if(s.k==='set'){const i=s.s;const real=o.role==='R';let tx,ty;p1k=s.p1k?1:0;lateId=s.late||null;
      if(s.px!=null&&!s.mix){[tx,ty]=gl(i,s.px,s.py);moves.push({id:o.id,x:tx,y:ty});}else if(real){[tx,ty]=gl(i,8.2,5.8);moves.push({id:o.id,x:tx,y:ty});}else{tx=cx(o);ty=cy(o);}
      if(!real){const st=side(i).find(x=>x.role==='R');if(st){
        // rozgrywający nie zdążył: biegnie do piłki, ale zatrzymuje się ok. 1,5 m przed nią, z dala od toru ataku
        const lc=(X,Y)=>i===0?[X,Y]:[18-X,9-Y];const [sx,sy]=lc(cx(st),cy(st));const bx=s.px!=null?s.px:lc(tx,ty)[0],by=s.px!=null?s.py:lc(tx,ty)[1];
        const nx=seq[t+1];let hx=8.3,hy=4.5;if(nx&&(nx.k==='att'||nx.k==='free')&&P[nx.id]){const h=P[nx.id];hx=nx.k==='free'?7.4:isFrontZ(h.zone)?8.3:6.0;hy=laneS(h,p1k);}
        const segD=(x,y)=>{const ax=hx-bx,ay=hy-by,L=ax*ax+ay*ay||1;const u=clamp(((x-bx)*ax+(y-by)*ay)/L,0,1);return Math.hypot(x-(bx+ax*u),y-(by+ay*u));};
        let best=null,bs=-1;for(let a=0;a<16;a++){const ang=a/16*Math.PI*2;const x=clamp(bx+Math.cos(ang)*2.5,0.5,7.2),y=clamp(by+Math.sin(ang)*2.5,0.5,8.5);const sc=segD(x,y)-Math.hypot(x-sx,y-sy)*0.15;if(sc>bs){bs=sc;best=[x,y];}}
        moves.push(mvTo(st,best[0],best[1]));}}
      for(const a of side(i)){if(a.id===o.id||a.role==='R')continue;const fr=isFrontZ(a.zone);if(!fr&&a.role!=='A'&&a.role!=='P'){moves.push(mvTo(a,2.6,defY(a)));continue;}moves.push(mvTo(a,a.id===lateId?(fr?3.6:2.4):(fr?5.6:3.9),laneS(a,p1k)));}
      const d=side(1-i);for(const b of d){const fr=isFrontZ(b.zone);if((b.role==='L'||!fr)&&dia(1-i)){const q=diaPos(b,1-i);moves.push(mvTo(b,q[0],q[1]));}else if(b.role==='L'||!fr)moves.push(mvTo(b,defZone(b)===6?2.2:3.0,defY(b)));else moves.push(mvTo(b,8.4,defY(b)));}
      to={x:tx,y:ty,h:2.4};peak=lastK==='rec'?1.9:lastK==='dig'?2.2:1.2;dur=lastK==='rec'?1180:lastK==='dig'?1240:950;if(s.run===2||s.alt){dur+=260;peak+=0.7;}{const q=estAt(o.id,clk),T=Math.hypot(tx-q[0],ty-q[1])/5.4+0.42;if(T>dur*0.00095){const k=T/(dur*0.00095);dur*=k;peak=Math.min(4.2,peak*k*k);}}setQ=s.late?1:s.mix||s.alt||s.run===2?2:s.run?1:0;ph=s.late&&P[s.late]?`${P[s.late].p.last} nie zdążył do ataku`:s.mix?'Ratunkowa piłka':s.alt&&!real?'Rozgrywający nie zdążył — wystawia kolega':s.run===2?'Rozgrywający goni piłkę':lastK==='rec'?(s.run?'Przyjęcie niedokładne':'Przyjęcie'):lastK==='dig'?'Obrona':'Piłka po bloku';}
    else if(s.k==='att'||s.k==='free'){const i=s.s;const fr=isFrontZ(o.zone);const ly=s.cb==='slide'?7.7:s.cb==='pipe'?4.5:laneS(o,p1k);const fb=s.k==='free',tip=s.d==='tip';
      const hit=mvTo(o,fb?7.4:fr?8.3:6.0,ly,fb?0:tip?0.6:1);moves.push(hit);lastLy=ly;
      if(!fb)for(const a of side(i)){if(a.id===o.id||a.id===lateId||a.role==='L'||a.role==='R'||!isFrontZ(a.zone))continue;moves.push(mvTo(a,8.2,laneS(a,p1k),0.5));}if(lateId&&P[lateId]){const lt=P[lateId];moves.push(mvTo(lt,6.4,clamp(ly+(ly<4.5?1.1:-1.1),0.6,8.4)));}p1k=0;lateId=null;
      const [hx,hy]=[hit.x,hit.y];const d=1-i;const w=s.w||'M';const bset=w==='M'?1:((m.sides[d].tactics||{})[w==='L4'?'blkR':'blkL']??1);
      const lz=w==='L4'?1:5;const bsh=bset===0?-0.5:bset===2?0.5:0;
      const dt=m.sides[d].tactics||{};const trip=!!s.tr;
      const opp=fb?[]:s.bl?s.bl.map(id=>P[id]).filter(Boolean):side(d).filter(b=>isFrontZ(b.zone)&&b.role!=='L').sort((a,b)=>Math.abs(cy(a)-hy)-Math.abs(cy(b)-hy)).slice(0,o.role==='S'?1:trip?3:2);
      // blokujący ustawiają się obok siebie wokół linii ataku, bez zamiany miejscami (kolejność jak w pierwszej linii)
      if(opp.length){const ly2=9-ly;const n=opp.length;const out=ly2<4.5?-1:1;const c=clamp(ly2+out*bsh+(n>1&&w!=='M'?-out*0.42*(n-1):0),0.6+0.42*(n-1),8.4-0.42*(n-1));
        const ys=[];for(let k=0;k<n;k++)ys.push(c+(k-(n-1)/2)*0.85);const loc=b=>d===0?cy(b):9-cy(b);
        opp.slice().sort((a,b)=>loc(a)-loc(b)).forEach((b,k)=>moves.push(mvTo(b,8.5,ys[k],1)));}
      // obrona wg ustawienia bloku: strefa 6 zawsze głęboko, obrońca prostej wg bloku
      const dsys=dt.dsys||0;const tipOn=!!dt[w==='M'?'tipM':w==='L4'?'tipR':'tipL'];
      const EB=w!=='M'&&dsys===0&&!fb?ebDef(bset,trip,tipOn,s.z6):null;const ebM=(o,q)=>mvTo(o,9-q[0],w==='L4'?q[1]:9-q[1]);
      side(d).filter(b=>!opp.includes(b)&&!isFrontZ(b.zone)).forEach(b=>{const z=defZone(b);const zy=z===5?1:z===1?8:4.5;
        if(fb){moves.push(mvTo(b,z===6?3.3:3.8,z===5?1.8:z===1?7.2:4.5));return;}
        if(EB){const q=EB[z===6?'z6':z===lz?'line':'cross'];moves.push(ebM(b,q));return;}
        if(w==='M'){const bm=dt.blkM??1;const pos=bm===0?{5:[3.2,1.3],6:[1.4,6.2],1:[3.2,7.7]}:bm===2?{5:[5.6,1.8],6:[2.2,5.7],1:[3.8,7.9]}:bm===3?{5:[3.6,0.9],6:[2.7,3.4],1:[5.6,7.2]}:{5:[3.6,1.2],6:[2.4,4.5],1:[3.8,7.8]};const q=pos[z]||[3.2,zy];moves.push(mvTo(b,q[0],q[1]));}
        else if(z===6){const cz=lz===5?1:5;// 6: plecy strefy obrony prostej albo skos bliżej obrońcy skosu
          if(s.z6==='rot')moves.push(mvTo(b,0.9,lz===5?0.9:8.1));// obrona rotacyjna: za plecy obrońcy prostej, który wyszedł pod blok
          else if(s.z6==='line')moves.push(mvTo(b,0.9,lz===5?2.6:6.4));else if(s.z6==='cross')moves.push(mvTo(b,2.2,cz===5?2.9:6.1));else moves.push(mvTo(b,1.3,4.5));}
        else if(z===lz&&bset===2)moves.push(mvTo(b,6.0,z===5?1.7:7.3));
        else if(z===lz&&bset===0)moves.push(mvTo(b,2.4,z===5?0.6:8.4));
        else if(z===lz)moves.push(mvTo(b,2.8,z===5?0.8:8.2));
        else if(s.z6==='rot')moves.push(mvTo(b,1.9,z===5?2.7:6.3));// obrońca skosu przesuwa się w miejsce szóstki
        else moves.push(mvTo(b,2.3,z===5?1.5:7.5));});
      side(d).filter(b=>!opp.includes(b)&&isFrontZ(b.zone)).forEach(b=>{const dy=defY(b);moves.push(EB&&EB.off?ebM(b,EB.off):w!=='M'&&!fb?mvTo(b,6.1,dy<3?3.1:dy>6?5.9:4.5):w==='M'&&!fb?mvTo(b,tipOn?7.0:6.8,dy<3?(tipOn?3.0:2.0):dy>6?(tipOn?6.0:7.0):4.5):mvTo(b,6.3,dy<3?0.9:dy>6?8.1:4.5));});
      to={x:hx,y:hy,h:fb?2.6:3.4};
      // wystawa: szybka do środka, normalna na skrzydło, wysoka z trudnej piłki (sekundy przy tempie 1x; wysokość wynika z czasu lotu)
      {const T=fb?1.05:s.cb==='slide'?0.66:s.cb==='x'?0.62:o.role==='S'?0.5:setQ===2?1.4:setQ===1?1.18:s.cb==='pipe'?0.84:!fr?0.95:0.97;dur=T/0.95*1000;peak=fb?1.2:Math.max(0.2,1.226*T*T-0.05);}ph=fb?'Piłka sytuacyjna':o.role==='R'?'Wystawa':'Rozegranie';lastAtt=o;lastAttD=fb?'free':s.d;
      if(s.ml&&P[s.ml])moves.push(mvTo(P[s.ml],6.9,clamp(9-ly+(9-ly<4.5?1.2:-1.2),1.5,7.5),0));// środkowy spóźniony do bloku: asekuruje kiwkę
      if(s.ml)ph=s.mc?'Środkowy w ciemno — pojedynczy blok':'Zmylony środkowy — pojedynczy blok';
      if(s.ovp){peak=0.15;dur=320;to={x:hx,y:hy,h:3.2};}
      if(s.cb)ph=({slide:'Przesuwka!',pipe:'Pipe — atak z szóstej strefy',x:'Kombinacja X',decoy:'Fałszywy najazd środkowego'})[s.cb]+(s.ml?' — pojedynczy blok':'');if(s.ovp)ph='Dobicie piłki przechodzącej';}
    else if(s.k==='blk'){to={x:cx(o),y:cy(o),h:3.0};dur=190;ph=s.tool?'Obicie bloku!':'Blok!';}
    else if(s.k==='whistle'){const i=s.s;const [X,Y]=s.why==='net'?gl(i,7.6+R()*0.8,1+R()*7):gl(i,2+R()*4,1+R()*7);to={x:X,y:Y,h:0};dur=s.why==='net'?420:520;peak=s.why==='net'?0.3:0.5;ph=s.why==='net'?'Gwizdek! Blokujący dotknął siatki':'Gwizdek! Atak z drugiej linii sprzed linii 3 m';}
    else if(s.k==='dig'){let dx,dy;if(s.free||s.cov||!(s.d||s.tip)){const sp=s.free?0.5:1.4;dx=(R()-0.5)*sp;dy=(R()-0.5)*sp;}
        else{const q=s.dump?[6.6+R()*1.6,clamp(9-(lastDumpY??4.5)+(R()-0.5)*2.6,0.5,8.5)]:shotLoc(s);const [X,Y]=gl(s.s,q[0],q[1]);const vx=X-cx(o),vy=Y-cy(o),dd=Math.hypot(vx,vy)||1;
          // zwykła obrona (odbicie jak przy przyjęciu, krok do piłki) albo — rzadziej, przy trudnych zagraniach — obrona w rzucie (pad)
          const hard=['sharp','corner','roll','seam'].includes(s.sh)||s.dump;const dive=dd>1.2&&R()<(hard?0.5:0.22);
          const reach=dive?Math.max(1.25,Math.min(dd,s.tip?2.6:2.1)*(0.8+R()*0.2)):Math.min(dd,0.9)*(0.7+R()*0.3);dx=vx/dd*reach;dy=vy/dd*reach;if(dive)moves.push({id:o.id,x:cx(o)+dx,y:cy(o)+dy,j:0});}
      if(!moves.length)moves.push({id:o.id,x:cx(o)+dx,y:cy(o)+dy});const far=Math.hypot(dx,dy)>1.1;to={x:cx(o)+dx,y:cy(o)+dy,h:s.free?0.85:far?0.2:0.35};dur=s.free?900:s.tip?640:s.cov?520:345;peak=s.free?2.6:s.tip?1.4:s.cov?1.1:0;ph=s.free?'Przebicie':s.dump?'Kiwka rozgrywającego — obrona':s.tip?'Kiwka — obrona':s.cov?'Asekuracja!':Math.hypot(dx,dy)>1.1?'Obrona w rzucie!':'Atak — obrona';}
    else if(s.k==='floor'){const i=s.s;let lx,ly;if(s.mix&&lastMix){lx=lastMix[0]+(R()-0.5)*0.6;ly=lastMix[1]+(R()-0.5)*0.6;}else if(s.blk){lx=7.4+R()*0.8;ly=lastAtt?lastLy+(R()-0.5):4.5;}else if(s.dump){lx=6.3+R()*2.1;ly=clamp(9-(lastDumpY??4.5)+(R()-0.5)*3.2,0.4,8.6);}else if(s.jst){lx=7.6+R()*0.9;ly=clamp((i===lastOverS?(lastOverY??4.5):9-(lastOverY??4.5))+(R()-0.5)*1.2,0.4,8.6);}else if((s.d||s.tip)&&lastAtt){[lx,ly]=killLoc(s,i);}else if(s.tip){lx=6.4+R()*1.2;ly=9-lastLy+(R()-0.5)*1.6;}else if(s.d==='line'){lx=0.5+R()*2.6;ly=clamp(9-lastLy+(R()-0.5)*1.2,0.3,8.7);}else if(s.d==='cross'){lx=1+R()*3.2;ly=clamp(lastLy+(R()-0.5)*1.8,0.3,8.7);}else if(s.d==='midS'){lx=0.8+R()*3;ly=3.6+R()*1.8;}else if(s.d==='midL'){lx=1+R()*3;ly=0.6+R()*2;}else if(s.d==='midR'){lx=1+R()*3;ly=6.4+R()*2;}else{lx=0.6+R()*7.2;ly=0.6+R()*7.8;}const [X,Y]=gl(i,lx,ly);to={x:X,y:Y,h:0};
      if(!s.blk&&!s.mix){// najbliższy obrońca rzuca się do piłki, ale nie sięga
        let nb=null,nd=1e9;for(const b of side(i)){const dd=Math.hypot(cx(b)-X,cy(b)-Y);if(dd<nd){nd=dd;nb=b;}}
        if(nb&&nd>0.6&&nd<2.6&&R()<0.35){const f=Math.max(0,(nd-0.7)/nd);moves.push({id:nb.id,x:cx(nb)+(X-cx(nb))*f,y:cy(nb)+(Y-cy(nb))*f});}}
      dur=s.blk?470:s.tip?640:345;peak=s.tip?1.2:0;ph=s.mix?'Piłka spada między zawodnikami':s.blk?'Blok punktowy':s.dump?'Kiwka rozgrywającego — punkt!':s.jst?'Walka nad siatką — punkt!':s.ovp?'Dobicie — punkt!':s.ln?'Piłka w linię — punkt!':s.sh==='roll'?'Plasowanie za blok — punkt':s.sh==='sharp'?'Ostry skos — punkt':s.sh==='corner'?'W róg boiska — punkt':s.sh==='seam'?'Między obrońców — punkt':s.sh==='short'&&s.d==='line'?'Krótko po prostej — punkt':s.tip?'Kiwka — punkt':s.d==='line'?'Po prostej — punkt':s.d==='cross'?'Po skosie — punkt':s.d==='midS'?'Prosto przez środek — punkt':s.d==='midL'||s.d==='midR'?'Ze środka po skosie — punkt':'Atak — punkt';}
    else if(s.k==='out'){const i=s.s;const how=s.how||(R()<0.6?'long':'wide');let lx=how==='long'?-1.3:1+R()*6,ly=how==='long'?1+R()*7:(R()<0.5?-0.8:9.8);if(s.srv&&s.nr){const ds=0.06+R()*0.2;if(how==='long')lx=-ds;else ly=ly<0?-ds:9+ds;}
      if(s.d&&s.d!=='tip'&&!s.tool){const q=mvShot(s.d,s.sh||'n',lastLy,false);const ds=s.nr?0.06+R()*0.22:0.4+R()*1.2;const yl=9-lastLy;const eY=(s.d==='line')===(yl<4.5)?0:9;
        if(how==='long'){lx=-ds;ly=clamp(q[1],0.3,8.7);}else{ly=eY?9+ds:-ds;lx=clamp(q[0],0.5,8.5);}}const [X,Y]=gl(i,lx,ly);to={x:X,y:Y,h:0};
      const srv=lastK==='srv';dur=srv?[1080,920,620][(seq[0]&&seq[0].ty)||0]:s.tool?620:370;peak=srv?[1.7,1.25,0.8][(seq[0]&&seq[0].ty)||0]:s.tool?1.6:0.25;ph=s.tool?'Piłka po bloku w aucie — punkt!':s.nr?'Aut o centymetry!':(srv?'Zagrywka w aut':'Atak w aut')+(how==='long'?' (za linią końcową)':' (obok boiska)');}
    else if(s.k==='net'){const srv=lastK==='srv';const fromLeft=srv?(1-s.s)===0:(1-s.s)===0;to={x:9+(fromLeft?-0.25:0.25),y:1+R()*7,h:1.7};dur=srv?[620,540,380][(seq[0]&&seq[0].ty)||0]:300;peak=srv?[0.7,0.5,0.2][(seq[0]&&seq[0].ty)||0]:0;ph=srv?'Zagrywka w siatkę — piłka nie przeszła na drugą stronę':'Atak w siatkę';}
    else continue;
    for(const mv of moves){if(est[mv.id]){const q=estAt(mv.id,clk);est[mv.id]=[q[0],q[1],clk,mv.x,mv.y];}cur[mv.id]=[mv.x,mv.y];}clk+=Math.max(0.18,dur*0.00095);
    let touch=null;if((['rec','dig','set','att','free','dump','over'].includes(s.k)||(s.k==='ace'&&s.sh))&&s.id){if(s.s!==tSide){tSide=s.s;tCnt=0;}tCnt++;touch={id:s.id,n:tCnt};}else if(s.k==='blk'&&s.id){touch={id:s.id,n:'B'};tSide=s.s;tCnt=0;}
    steps.push({to,peak,dur:dur*sf,moves,ph,touch,k:kk||(s.k==='dump'?'att':s.k),id:kid||s.id,s});lastK=s.k;
    if(s.k==='net')steps.push({to:{x:to.x+(to.x<9?-0.5:0.5),y:to.y,h:0},peak:0,dur:320*sf,moves:[],ph});
    if(s.k==='ace'&&s.sh){const rs=s.s;const lx=R()<0.5?-1.2:2+R()*5,ly=lx<0?2+R()*5:(cy(o)<4.5?-1:10);const [X,Y]=gl(rs,lx,ly);steps.push({to:{x:X,y:Y,h:0},peak:2.2,dur:700*sf,moves:[],ph:'Przyjęcie poza boisko — as!'});}}
  const sErr=(ev.seq||[]).find(x=>x.srv);const label={ace:'AS!',block:'BLOK!',kill:'PUNKT',serr:sErr?(sErr.how==='net'?'ZAGRYWKA W SIATKĘ':'ZAGRYWKA W AUT'):'BŁĄD ZAGRYWKI',attErr:'BŁĄD ATAKU',setErr:'BŁĄD',mix:'NIEPOROZUMIENIE',blockout:'PO BLOKU!',netTouch:'SIATKA W BLOKU!',f3m:'BŁĄD 3 M'}[ev.type]||'PUNKT';
  if(ev.close&&steps.length)steps[steps.length-1].ph=ev.callIn?'Sędzia: piłka w boisku!':'Sędzia: aut!';
  try{if(typeof sndSteps==='function')sndSteps(m,ev,steps,!!(v3dOn()&&V3D.mod));}catch(e){}
  if(v3dOn()&&V3D.mod){v3dPlay(m,pre,ev,steps,label,sf,done);return;}
  let k=0;const an=ANT;const phEl=()=>document.getElementById('mph');
  const run=()=>{if(an!==ANT)return;if(!document.getElementById('mcv')){done();return;}
    if(k>=steps.length){if(phEl()&&steps.length)phEl().textContent=steps[steps.length-1].ph;try{if(typeof sndFin2d==='function')sndFin2d();}catch(e){}drawHall(m,scene,ball,{t:label,w:ev.winner});const wEnd=()=>m.paused?setTimeout(wEnd,100):done();setTimeout(wEnd,ui.speed>=1600?750:560);return;}
    if(k===0){try{if(typeof sndEv2d==='function')sndEv2d(0);}catch(e){}}
    const st=steps[k++];const from={...ball};const fromP={};for(const o of scene)fromP[o.id]=[o.x,o.y];const tgt={};for(const mv of st.moves)tgt[mv.id]=mv;
    if(phEl()&&k<steps.length&&st.ph!==steps[steps.length-1].ph)phEl().textContent=st.ph;let el=0,last=null;
    const fr=now=>{if(an!==ANT)return;if(last!=null&&!m.paused)el+=now-last;last=now;const t=Math.min(1,el/st.dur),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      ball={x:from.x+(st.to.x-from.x)*t,y:from.y+(st.to.y-from.y)*t,h:from.h+(st.to.h-from.h)*t+st.peak*4*t*(1-t)};
      for(const o of scene){const mv=tgt[o.id];if(!mv){o.j=0;continue;}const f=fromP[o.id];o.x=f[0]+(mv.x-f[0])*e;o.y=f[1]+(mv.y-f[1])*e;o.j=mv.j?Math.sin(Math.PI*Math.min(1,t*1.15))*mv.j:0;}
      if(t>=1&&st.touch)ui._touch={id:st.touch.id,n:st.touch.n,t0:performance.now()};if(t>=1){try{if(typeof sndEv2d==='function')sndEv2d(k);}catch(e){}}drawHall(m,scene,ball,null);if(t<1)requestAnimationFrame(fr);else run();};
    requestAnimationFrame(fr);};
  {const dl=typeof sndServeWhistle==='function'?sndServeWhistle(m):0;if(dl)setTimeout(run,dl);else run();}
}
