// Golden Set — obiekty klubu w 3D (three.js). Budowane narzędziem: node tools/obiekty/build.mjs → obiekty/i3d.js
// API: init() → {mount(el,data,onPick), update(data), view(mode), dispose()}
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

let PATHS=null,R=null,SC=null,CAM=null,CTL=null,EL=null,LBL=null,RAF=0,PICK=null,DATA=null,GROUPS={},RO=null,ANIM=[],T0=0;
// ---- plan miasta: siatka ulic, każdy obiekt na własnej działce (kwartale) z dojściem do ulicy ----
const XS=[-210,-135,-60,70,145,220],ZS=[-155,-88,-15,75,130,195];// linie siatki (wewnętrzne = ulice)
const RW=10,SW=3,EDGE=RW/2+SW;// szerokość jezdni i chodnika
const RX=XS.slice(1,-1),RZ=ZS.slice(1,-1);// ulice biegnące wzdłuż z (stałe x) i wzdłuż x (stałe z)
// działka: [x0,x1,z0,z1] (granice kwartału bez ulic) + cofnięcie od ulicy (front od strony -z)
function cell(i,j){return [XS[i]+(i>0?EDGE:0),XS[i+1]-(i<XS.length-2?EDGE:0),ZS[j]+(j>0?EDGE:0),ZS[j+1]-(j<ZS.length-2?EDGE:0)];}
const PLOT={hala:[...cell(2,2),14],tren:[...cell(1,2),8],akad:[...cell(3,2),8],park:[...cell(1,1),6],med:[...cell(3,1),8],odn:[...cell(2,3),6],
  sied:(c=>[c[0],(c[0]+c[1])/2-3,c[2],c[3],8])(cell(2,1)),sklep:(c=>[(c[0]+c[1])/2+3,c[1],c[2],c[3],8])(cell(2,1))};
// ---- tekstury z płótna ----
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
let rs=7;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
const TX={};
function textures(){if(TX.grass)return TX;
  TX.grass=ctex(256,256,(g,w,h)=>{g.fillStyle='#5d7f3a';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=rnd();g.fillStyle=v<.5?`rgba(40,70,20,${.25*rnd()})`:`rgba(140,170,80,${.2*rnd()})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*3);}},[40,40]);
  TX.asph=ctex(128,128,(g,w,h)=>{g.fillStyle='#3d4046';g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){g.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},.05)`;g.fillRect(rnd()*w,rnd()*h,1,1);}},[8,8]);
  TX.pave=ctex(128,128,(g,w,h)=>{g.fillStyle='#bdb6a8';g.fillRect(0,0,w,h);g.strokeStyle='rgba(0,0,0,.12)';for(let i=0;i<=w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}},[10,10]);
  TX.brick=ctex(256,128,(g,w,h)=>{g.fillStyle='#8a4b34';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=10)for(let x=((y/10)%2)*14;x<w;x+=28){g.fillStyle=`rgb(${140+rnd()*30|0},${70+rnd()*20|0},${50+rnd()*15|0})`;g.fillRect(x+1,y+1,26,8);}},[3,2]);
  TX.court=ctex(512,256,(g,w,h)=>{g.fillStyle='#2b6cb0';g.fillRect(0,0,w,h);g.fillStyle='#d9822b';g.fillRect(56,40,400,176);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(56,40,400,176);g.beginPath();g.moveTo(256,40);g.lineTo(256,216);g.stroke();g.beginPath();g.moveTo(189,40);g.lineTo(189,216);g.moveTo(323,40);g.lineTo(323,216);g.stroke();});
  TX.pitch=ctex(256,160,(g,w,h)=>{g.fillStyle='#2f8f46';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.strokeRect(14,14,w-28,h-28);g.beginPath();g.moveTo(w/2,14);g.lineTo(w/2,h-14);g.stroke();g.beginPath();g.arc(w/2,h/2,18,0,7);g.stroke();});
  return TX;}
const M={};
function mat(k,o){if(M[k])return M[k];M[k]=new THREE.MeshStandardMaterial(o);return M[k];}
function mats(club){const t=textures();
  M.club=new THREE.MeshStandardMaterial({color:club,roughness:.5,metalness:.2});M.clubE=new THREE.MeshStandardMaterial({color:club,emissive:club,emissiveIntensity:.55,roughness:.4});
  mat('wall',{color:'#d8d4cc',roughness:.85});mat('wallD',{color:'#9aa1a9',roughness:.8});mat('dark',{color:'#2b2f36',roughness:.7});mat('roof',{color:'#c7ccd2',roughness:.55,metalness:.45});
  mat('glass',{color:'#7fb3d5',roughness:.08,metalness:.65,transparent:true,opacity:.82});mat('glassD',{color:'#35566e',roughness:.1,metalness:.7});
  mat('white',{color:'#f1f1ee',roughness:.6});mat('red',{color:'#d92b2b',roughness:.5,emissive:'#5a0b0b'});mat('brick',{map:t.brick,roughness:.9});mat('wood',{color:'#9c6b3c',roughness:.8});
  mat('water',{color:'#2ea3d8',roughness:.05,metalness:.2,transparent:true,opacity:.9});mat('pave',{map:t.pave,roughness:.95});mat('asph',{map:t.asph,roughness:.95});mat('line',{color:'#f4f1e6',roughness:.8});
  mat('court',{map:t.court,roughness:.7});mat('pitch',{map:t.pitch,roughness:.9});mat('seat',{color:club,roughness:.6});mat('seatB',{color:'#3a3f47',roughness:.6});
  mat('trunk',{color:'#6b4a2e',roughness:.9});mat('leaf1',{color:'#4f7d2c',roughness:.85,flatShading:true});mat('leaf2',{color:'#3f6b24',roughness:.85,flatShading:true});mat('ghost',{color:'#ffd24a',transparent:true,opacity:.35,roughness:.4,emissive:'#ffb020',emissiveIntensity:.4});}
// ---- klocki ----
function box(G,w,h,d,m,x,y,z,o){o=o||{};const geo=o.r?new RoundedBoxGeometry(w,h,d,2,o.r):new THREE.BoxGeometry(w,h,d);const me=new THREE.Mesh(geo,m);me.position.set(x,y+h/2,z);me.castShadow=o.cs!==false;me.receiveShadow=true;if(o.roof)me.userData.roof=1;G.add(me);return me;}
function cyl(G,rt,rb,h,m,x,y,z,seg){const me=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||12),m);me.position.set(x,y+h/2,z);me.castShadow=true;me.receiveShadow=true;G.add(me);return me;}
function plane(G,w,d,m,x,y,z){const me=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);me.rotation.x=-Math.PI/2;me.position.set(x,y,z);me.receiveShadow=true;G.add(me);return me;}
// okna: pas szyb na ścianie (front/back + boki)
function windows(G,w,d,y,h,x,z,m,cols){const t=.12;cols=cols||Math.max(2,Math.round(w/3.2));const gw=w/cols;
  for(let i=0;i<cols;i++){box(G,gw*.78,h,t,m,x-w/2+gw*(i+.5),y,z-d/2-t/2,{cs:false});box(G,gw*.78,h,t,m,x-w/2+gw*(i+.5),y,z+d/2+t/2,{cs:false});}
  const rows=Math.max(1,Math.round(d/3.2)),gd=d/rows;for(let i=0;i<rows;i++){box(G,t,h,gd*.78,m,x-w/2-t/2,y,z-d/2+gd*(i+.5),{cs:false});box(G,t,h,gd*.78,m,x+w/2+t/2,y,z-d/2+gd*(i+.5),{cs:false});}}
function sign(G,text,col,x,y,z,w,ry){const t=ctex(512,128,(g,W,H)=>{g.fillStyle=col;g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='bold 74px Barlow, Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H/2+4);});
  const m=new THREE.MeshStandardMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.35});const me=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),m);me.position.set(x,y,z);me.rotation.y=ry||0;G.add(me);return me;}
// ---- budynki ----
function hala(L,d){const G=new THREE.Group();if(!L)return plot(36,28);const W=38+L*9,D=28+L*6,H=10+L*1.8;
  // podest i plac przed halą
  box(G,W+16,.3,D+14,M.pave,0,0,4,{cs:false});
  // ściany: dół w kolorze klubu, środek przeszklony, góra jasna
  const walls=(y,h,m,t)=>{box(G,W,h,t,m,0,y,-D/2+t/2);box(G,W,h,t,m,0,y,D/2-t/2);box(G,t,h,D,m,-W/2+t/2,y,0);box(G,t,h,D,m,W/2-t/2,y,0);};
  walls(.3,3.2,M.club,.8);walls(3.5,H-6.4,M.glassD,.4);walls(H-2.9,3.2,M.wall,.8);box(G,W,.3,D,M.wall,0,H+.25,0,{roof:true});
  for(let i=0;i<=Math.round(W/6);i++){const x=-W/2+i*W/Math.round(W/6);box(G,.5,H-6.4,.6,M.wallD,x,3.5,-D/2,{cs:false});box(G,.5,H-6.4,.6,M.wallD,x,3.5,D/2,{cs:false});}
  // pas LED
  {const t=.3;box(G,W+.2,.5,t,M.clubE,0,H-3.4,-D/2-.05,{cs:false});box(G,W+.2,.5,t,M.clubE,0,H-3.4,D/2+.05,{cs:false});box(G,t,.5,D+.2,M.clubE,-W/2-.05,H-3.4,0,{cs:false});box(G,t,.5,D+.2,M.clubE,W/2+.05,H-3.4,0,{cs:false});}
  // dach łukowy
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(D*.62,D*.62,W+1,40,1,false,Math.PI/2-Math.PI*.29,Math.PI*.58),M.roof);roof.material.side=THREE.DoubleSide;
  roof.rotation.set(0,0,Math.PI/2);roof.position.set(0,H-.3-D*.62*Math.cos(Math.PI*.29),0);roof.castShadow=true;roof.userData.roof=1;G.add(roof);
  const rg=new THREE.Group();rg.userData.roof=1;G.add(rg);
  // wejście z daszkiem
  box(G,14,4.5,1.2,M.glass,0,.3,-D/2-.6,{cs:false});box(G,18,.5,6,M.club,0,4.8,-D/2-3);for(const s of [-1,1])cyl(G,.25,.25,4.5,M.dark,s*8,.3,-D/2-5.5,8);
  sign(G,(d.short||'KLUB').toUpperCase(),d.color,0,H-4.8,-D/2-.35,Math.min(22,W*.4),Math.PI);
  // wnętrze: boisko i trybuny
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W-2,D-2),M.court);fl.rotation.x=-Math.PI/2;fl.position.set(0,.36,0);fl.receiveShadow=true;G.add(fl);
  const rows=2+L;for(let r=0;r<rows;r++){const y=.4+r*.9,off=r*1.6;box(G,W-10-off*0,.9,1.4,r%2?M.seat:M.seatB,0,y,-D/2+3+off,{cs:false});box(G,W-10,.9,1.4,r%2?M.seat:M.seatB,0,y,D/2-3-off,{cs:false});}
  // VIP i sektor gości
  if(d.inf.vip)box(G,10,2.4,3,M.glass,W/2-8,H-6.5,D/2-2.5,{cs:false});
  if(d.inf.gosc)box(G,9,.9,4,mat('gosc',{color:'#9b3a30'}),-W/2+7,.4,0,{cs:false});
  if(d.inf.gastro){box(G,5,3,4,M.wall,W/2+5,.3,-D/2+6);box(G,5.4,.4,4.6,mat('gas',{color:'#e2603a'}),W/2+5,3.3,-D/2+6);}
  return G;}
function tren(L){const G=new THREE.Group();if(!L)return plot(30,18);const W=26+L*6,D=16+L*2,H=7+L*.6;
  box(G,W,H,D,M.wall,0,0,0);windows(G,W,D,1.2,2.6,0,0,M.glass);
  // dach szedowy
  const n=Math.max(3,Math.round(W/7));for(let i=0;i<n;i++){const x=-W/2+W/n*(i+.5);const sh=new THREE.Mesh(new THREE.BoxGeometry(W/n*.96,.4,D+.6),M.roof);sh.position.set(x,H+.9,0);sh.rotation.z=.25;sh.castShadow=true;sh.userData.roof=1;G.add(sh);
    const gl=new THREE.Mesh(new THREE.BoxGeometry(.2,1.8,D),M.glass);gl.position.set(x+W/n*.42,H+.9,0);gl.userData.roof=1;G.add(gl);}
  box(G,W-1,.3,D-1,M.roof,0,H,0,{roof:true});
  // boiska treningowe obok
  for(let i=0;i<Math.min(L,3);i++)plane(G,18,10,M.court,-W/2+10+i*20,.05,D/2+8);
  return G;}
function med(L){const G=new THREE.Group();if(!L)return plot(18,14);const W=14+L*2.5,D=12+L,H=4+L*1.6;
  box(G,W,H,D,M.white,0,0,0,{r:.4});windows(G,W,D,1,H-2,0,0,M.glass);box(G,W+.4,.5,D+.4,M.wallD,0,H,0);
  box(G,1,3,.3,M.red,0,H+.5,-D/2+1.2);box(G,3,1,.3,M.red,0,H+1.5,-D/2+1.2);
  box(G,6,3,2,M.glass,0,0,-D/2-1);return G;}
function odn(L){const G=new THREE.Group();if(!L)return plot(18,14);const W=14+L*2,D=11+L,H=4+L*.8;
  box(G,W,H,D,mat('tealW',{color:'#d6efe9',roughness:.7}),0,0,0,{r:.3});windows(G,W,D,.9,H-2,0,0,M.glass);box(G,W+1,.4,D+1,mat('teal',{color:'#14b8a6',roughness:.5}),0,H,0);
  // basen
  box(G,10+L,.35,6+L*.5,M.pave,W/2+8,0,0,{cs:false});plane(G,8+L,4.4+L*.5,M.water,W/2+8,.42,0);
  if(L>=3)for(let i=0;i<3;i++)cyl(G,.15,.15,2.2,M.dark,W/2+4+i*3,.35,-4);
  return G;}
function sied(L,d){const G=new THREE.Group();if(!L)return plot(16,14);const W=14+L,D=12,fl=1+L,H=fl*3.4;
  box(G,W,H,D,M.glassD,0,0,0);for(let f=0;f<=fl;f++)box(G,W+.3,.35,D+.3,M.wall,0,f*3.4-.2,0,{cs:false});
  for(let i=0;i<=4;i++){box(G,.4,H,.4,M.wall,-W/2+i*W/4,0,-D/2,{cs:false});box(G,.4,H,.4,M.wall,-W/2+i*W/4,0,D/2,{cs:false});}
  box(G,W*.5,.6,D*.5,M.dark,0,H,0,{roof:true});sign(G,(d.short||'KLUB').toUpperCase(),d.color,0,H+1.6,-D/2-.05,8,Math.PI);
  return G;}
function akad(L){const G=new THREE.Group();if(!L)return plot(22,14);const W=18+L*3,D=12+L,H=3.6*Math.min(3,1+Math.ceil(L/2));
  box(G,W,H,D,M.brick,0,0,0);windows(G,W,D,1,2,0,0,M.glass);if(H>4)windows(G,W,D,4.6,2,0,0,M.glass);
  const r=new THREE.Mesh(new THREE.CylinderGeometry(.1,D*.6,3,4),mat('roofR',{color:'#6b3a2a',roughness:.8}));r.scale.set(W/D*1.1,1,1);r.rotation.y=Math.PI/4;r.position.set(0,H+1.5,0);r.castShadow=true;r.userData.roof=1;G.add(r);
  plane(G,24,14,M.pitch,0,.05,D/2+10);for(const s of [-1,1])box(G,.2,2,.2,M.white,s*9,0,D/2+10,{cs:false});
  return G;}
function sklep(L,d){const G=new THREE.Group();if(!L)return plot(12,10);const W=8+L*2,D=7+L,H=3.6;
  box(G,W,H,D,M.wall,0,0,0);box(G,W*.8,2.4,.15,M.glass,0,.3,-D/2-.08,{cs:false});
  const aw=new THREE.Mesh(new THREE.BoxGeometry(W*.9,.15,2.2),M.club);aw.position.set(0,2.9,-D/2-1);aw.rotation.x=-.25;aw.castShadow=true;G.add(aw);
  sign(G,'SKLEP',d.color,0,H+.9,-D/2-.05,6,Math.PI);box(G,W+.3,.3,D+.3,M.wallD,0,H,0);return G;}
function park(L){const G=new THREE.Group();const n=Math.max(1,L||1);const W=22+n*4,D=18+n*4;plane(G,W,D,M.asph,0,.04,0);
  const cols=['#c0392b','#2c3e50','#ecf0f1','#7f8c8d','#2980b9','#16a085','#f1c40f','#8e44ad','#111'];
  const body=new THREE.BoxGeometry(2,.9,4.2),cab=new THREE.BoxGeometry(1.8,.7,2.2);
  for(let r=0;r*6<D-6;r++)for(let c=0;c*2.8<W-4;c++){const x=-W/2+2.5+c*2.8,z=-D/2+3.5+r*6;plane(G,.12,4.6,M.line,x-1.4,.06,z);if(rnd()<.22)continue;
    const m=mat('car'+(c+r)%cols.length,{color:cols[(c*7+r*3)%cols.length],roughness:.35,metalness:.5});const b=new THREE.Mesh(body,m);b.position.set(x,.55,z);b.castShadow=true;G.add(b);const k=new THREE.Mesh(cab,M.glassD);k.position.set(x,1.3,z+.2);G.add(k);}
  return G;}
function plot(w,d){const G=new THREE.Group();plane(G,w,d,mat('dirt',{color:'#8b7355',roughness:1}),0,.04,0);for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]])box(G,.2,1.2,.2,mat('pole',{color:'#f59e0b'}),x*w/2,0,z*d/2,{cs:false});G.userData.plot=1;return G;}
const B={hala,tren,med,odn,sied,akad,sklep,park};
// ---- otoczenie: drogi, drzewa, latarnie ----
function world(){const G=new THREE.Group();const W0=XS[0],W1=XS[XS.length-1],Z0=ZS[0],Z1=ZS[ZS.length-1];
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(W1-W0+40,Z1-Z0+40),M.grass||(M.grass=new THREE.MeshStandardMaterial({map:textures().grass,roughness:1})));gr.rotation.x=-Math.PI/2;gr.position.set((W0+W1)/2,0,(Z0+Z1)/2);gr.receiveShadow=true;G.add(gr);
  const pl=(w,d,m,x,y,z)=>{const me=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);me.rotation.x=-Math.PI/2;me.position.set(x,y,z);me.receiveShadow=true;G.add(me);return me;};
  const curb=mat('curb',{color:'#9a968e',roughness:.9});
  // jezdnie (pełna długość) — skrzyżowania to zwykły asfalt
  for(const z of RZ)pl(W1-W0,RW,M.asph,(W0+W1)/2,.03,z);for(const x of RX)pl(RW,Z1-Z0,M.asph,x,.031,(Z0+Z1)/2);
  // odcinki między skrzyżowaniami: chodniki z krawężnikiem, linia środkowa, przejścia dla pieszych
  const segs=(lines,a0,a1)=>{const pts=[a0,...lines,a1];const out=[];for(let i=0;i<pts.length-1;i++)out.push([pts[i]+(i>0?RW/2:0),pts[i+1]-(i<pts.length-2?RW/2:0),i>0,i<pts.length-2]);return out;};
  const dash=new THREE.PlaneGeometry(3.2,.25),dashZ=new THREE.PlaneGeometry(.25,3.2),zeb=new THREE.PlaneGeometry(.7,RW*.8),zebZ=new THREE.PlaneGeometry(RW*.8,.7);
  const put=(geo,x,z)=>{const me=new THREE.Mesh(geo,M.line);me.rotation.x=-Math.PI/2;me.position.set(x,.05,z);G.add(me);};
  for(const z of RZ)for(const [a,b,ca,cb] of segs(RX,W0,W1)){const L=b-a,c=(a+b)/2;
    for(const s of [-1,1]){const me=new THREE.Mesh(new THREE.BoxGeometry(L,.18,SW),M.pave);me.position.set(c,.09,z+s*(RW/2+SW/2));me.receiveShadow=true;G.add(me);
      const k=new THREE.Mesh(new THREE.BoxGeometry(L,.24,.3),curb);k.position.set(c,.12,z+s*(RW/2+.15));G.add(k);}
    for(let x=a+(ca?6:2);x<b-(cb?6:2);x+=8)put(dash,x+1.6,z);
    for(const [e,dir] of [[a,1],[b,-1]])if((dir>0&&ca)||(dir<0&&cb))for(let t=0;t<4;t++)put(zebZ,e+dir*(1.2+t*1.1),z);}
  for(const x of RX)for(const [a,b,ca,cb] of segs(RZ,Z0,Z1)){const L=b-a,c=(a+b)/2;
    for(const s of [-1,1]){const me=new THREE.Mesh(new THREE.BoxGeometry(SW,.18,L),M.pave);me.position.set(x+s*(RW/2+SW/2),.091,c);me.receiveShadow=true;G.add(me);
      const k=new THREE.Mesh(new THREE.BoxGeometry(.3,.24,L),curb);k.position.set(x+s*(RW/2+.15),.12,c);G.add(k);}
    for(let z=a+(ca?6:2);z<b-(cb?6:2);z+=8)put(dashZ,x,z+1.6);
    for(const [e,dir] of [[a,1],[b,-1]])if((dir>0&&ca)||(dir<0&&cb))for(let t=0;t<4;t++)put(zeb,x,e+dir*(1.2+t*1.1));}
  // latarnie na chodnikach
  const lampM=mat('lamp',{color:'#fff7d6',emissive:'#fff2b0',emissiveIntensity:.6});
  for(const z of RZ)for(let x=W0+12;x<W1-8;x+=26){if(RX.some(r=>Math.abs(r-x)<RW))continue;for(const s of [-1,1]){cyl(G,.12,.15,6,M.dark,x,0,z+s*(RW/2+SW-.6));box(G,.5,.2,1.6,lampM,x,6,z+s*(RW/2+SW-1.2),{cs:false});}}
  for(const x of RX)for(let z=Z0+12;z<Z1-8;z+=26){if(RZ.some(r=>Math.abs(r-z)<RW))continue;for(const s of [-1,1]){cyl(G,.12,.15,6,M.dark,x+s*(RW/2+SW-.6),0,z);box(G,1.6,.2,.5,lampM,x+s*(RW/2+SW-1.2),6,z,{cs:false});}}
  // zabudowa miejska w pozostałych kwartałach (bloki i kamienice) — kwartały klubu są puste
  const club=new Set(['1,1','2,1','3,1','1,2','2,2','3,2','2,3']);const parkC=new Set(['1,3','3,3']);
  const facade=['#c9b8a0','#d7cfc2','#a9b4bf','#c4a88a','#b8bfa6','#d9c6b0','#9ea8b3'].map((c,i)=>mat('fac'+i,{color:c,roughness:.85}));const roofM=mat('roofC',{color:'#4b4f57',roughness:.8});const winM=mat('winC',{color:'#2c3e50',roughness:.2,metalness:.5});
  const trees=[];
  for(let i=0;i<XS.length-1;i++)for(let j=0;j<ZS.length-1;j++){const key=i+','+j;if(club.has(key))continue;const [x0,x1,z0,z1]=cell(i,j);
    if(parkC.has(key)){// skwer z alejką
      pl(x1-x0-4,3,M.pave,(x0+x1)/2,.06,(z0+z1)/2);pl(3,z1-z0-4,M.pave,(x0+x1)/2,.061,(z0+z1)/2);
      for(let t=0;t<14;t++)trees.push([x0+4+rnd()*(x1-x0-8),z0+4+rnd()*(z1-z0-8)]);continue;}
    const nx=Math.max(1,Math.round((x1-x0)/36)),nz=Math.max(1,Math.round((z1-z0)/36));const cw=(x1-x0)/nx,cd=(z1-z0)/nz;
    for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){if(rnd()<.18){trees.push([x0+cw*(a+.5),z0+cd*(b+.5)]);continue;}const w=cw*(.55+rnd()*.3),dd=cd*(.5+rnd()*.3),h=6+rnd()*18;const x=x0+cw*(a+.5),z=z0+cd*(b+.5);
      box(G,w,h,dd,facade[Math.floor(rnd()*facade.length)],x,0,z);box(G,w+.4,.6,dd+.4,roofM,x,h,z,{cs:false});
      const fl=Math.floor(h/3.2);for(let f=0;f<fl;f++){box(G,w*.86,1.2,.1,winM,x,1.2+f*3.2,z-dd/2-.06,{cs:false});box(G,w*.86,1.2,.1,winM,x,1.2+f*3.2,z+dd/2+.06,{cs:false});}}}
  // drzewa przy ulicach (na pasie zieleni za chodnikiem) + w skwerach; nigdy na jezdni ani na działkach klubu
  const plots=Object.values(PLOT);const free=(x,z)=>!plots.some(p=>x>p[0]-1&&x<p[1]+1&&z>p[2]-1&&z<p[3]+1)&&!RX.some(r=>Math.abs(x-r)<EDGE+1.5)&&!RZ.some(r=>Math.abs(z-r)<EDGE+1.5);
  for(const z of RZ)for(let x=W0+5;x<W1-5;x+=13)for(const s of [-1,1]){const tz=z+s*(EDGE+2.2);if(!RX.some(r=>Math.abs(x-r)<EDGE+3))trees.push([x,tz,1]);}
  const trunkG=new THREE.CylinderGeometry(.25,.35,2.4,6),crownG=new THREE.IcosahedronGeometry(2.2,0);const N=trees.length;const ti=new THREE.InstancedMesh(trunkG,M.trunk,N),ci=new THREE.InstancedMesh(crownG,M.leaf1,N),cj=new THREE.InstancedMesh(crownG,M.leaf2,N);
  let k=0,c1=0,c2=0;const m=new THREE.Matrix4();for(const [x,z,st] of trees){if(!st&&!free(x,z))continue;if(st&&plots.some(p=>x>p[0]+1&&x<p[1]-1&&z>p[2]+1&&z<p[3]-1))continue;const s=.7+rnd()*.6;
    m.compose(new THREE.Vector3(x,1.2*s,z),new THREE.Quaternion(),new THREE.Vector3(s,s,s));ti.setMatrixAt(k++,m);m.compose(new THREE.Vector3(x,3.6*s,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,rnd()*3,0)),new THREE.Vector3(s,s*1.15,s));if(k%2)ci.setMatrixAt(c1++,m);else cj.setMatrixAt(c2++,m);}
  ti.count=k;ci.count=c1;cj.count=c2;for(const im of [ti,ci,cj]){im.castShadow=true;im.receiveShadow=true;G.add(im);}
  return G;}
// ---- scena ----
function build(d){for(const k in GROUPS){SC.remove(GROUPS[k]);}GROUPS={};rs=7;
  if(PATHS){SC.remove(PATHS);}PATHS=new THREE.Group();SC.add(PATHS);
  for(const k in B){const L=d.inf[k]||0;const lv=d.prev===k?L+1:L;const G=B[k](lv,d);place(G,k);G.userData.key=k;G.traverse(o=>{o.userData.key=k;});
    if(d.prev===k)G.traverse(o=>{if(o.isMesh&&!G.userData.plot)o.material=o.material;});SC.add(G);GROUPS[k]=G;}
  roofs(d.roof);labels(d);}
// ustawia budynek na działce: wyśrodkowany w poziomie, front cofnięty od ulicy; za duży — pomniejszony; dojście/wjazd do ulicy
function place(G,k){const P=PLOT[k];const [x0,x1,z0,z1,sb]=P;const bb=new THREE.Box3().setFromObject(G);const bw=bb.max.x-bb.min.x,bd=bb.max.z-bb.min.z;
  const sc=Math.min(1,(x1-x0-6)/bw,(z1-z0-sb-4)/bd);G.scale.setScalar(sc);
  const cx=(bb.min.x+bb.max.x)/2*sc;const fx=(x0+x1)/2-cx;const fz=z0+sb-bb.min.z*sc;G.position.set(fx,0,fz);
  // dojście od frontu budynku do chodnika (hala: szeroki plac, parking: wjazd asfaltowy)
  const front=z0+sb,ww=k==='hala'?22:k==='park'?8:5;const len=sb+SW+.2;const m=k==='park'?M.asph:M.pave;
  const pm=new THREE.Mesh(new THREE.PlaneGeometry(ww,len),m);pm.rotation.x=-Math.PI/2;pm.position.set((x0+x1)/2,.07,front-len/2+.2);pm.receiveShadow=true;PATHS.add(pm);
  if(k==='hala'){for(const s of [-1,1]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,7,8),M.dark);f.position.set((x0+x1)/2+s*13,3.5,front-sb*.45);f.castShadow=true;PATHS.add(f);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6),M.club);fl.position.set((x0+x1)/2+s*13+1.3,6.1,front-sb*.45);fl.material.side=THREE.DoubleSide;PATHS.add(fl);}}}
function roofs(on){for(const k in GROUPS)GROUPS[k].traverse(o=>{if(o.userData&&o.userData.roof)o.visible=on!==false;});}
function labels(d){if(!LBL)return;LBL.innerHTML='';for(const k in B){if(k==='park')continue;const L=d.inf[k]||0;const n=d.names[k]||k;const el=document.createElement('button');el.className='i3l'+(d.sel===k?' on':'');el.style.setProperty('--c',d.cols[k]||'#888');
  el.innerHTML=`<b>${n}</b><small>${'★'.repeat(L)}<i>${'★'.repeat(Math.max(0,(d.max[k]||5)-L))}</i></small>`;el.onclick=e=>{e.stopPropagation();PICK&&PICK(k);};el.dataset.k=k;LBL.appendChild(el);}}
const tmpV=new THREE.Vector3(),box3=new THREE.Box3();
function placeLabels(){if(!LBL||!CAM)return;const W=EL.clientWidth,H=EL.clientHeight;for(const el of LBL.children){const G=GROUPS[el.dataset.k];if(!G)continue;box3.setFromObject(G);tmpV.set((box3.min.x+box3.max.x)/2,box3.max.y+2,(box3.min.z+box3.max.z)/2).project(CAM);
  const vis=tmpV.z<1;el.style.display=vis?'':'none';el.style.transform=`translate(-50%,-100%) translate(${(tmpV.x*.5+.5)*W}px,${(-tmpV.y*.5+.5)*H}px)`;}}
function loop(){if(!EL||!document.body.contains(EL)){RAF=0;return;}RAF=requestAnimationFrame(loop);CTL.update();R.render(SC,CAM);placeLabels();}
function resize(){if(!EL||!R)return;const w=EL.clientWidth,h=EL.clientHeight;R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();}
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();
function mount(el,d,onPick){PICK=onPick;
  // ponowne podpięcie po przerysowaniu ekranu: ta sama scena, nowy kontener
  if(R){EL=el;el.appendChild(R.domElement);el.appendChild(LBL);if(RO){RO.disconnect();RO.observe(el);}resize();update(d);if(!RAF)loop();return;}
  EL=el;DATA=d;mats(d.color);
  R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(R.domElement);R.domElement.className='i3c';LBL=document.createElement('div');LBL.className='i3ls';el.appendChild(LBL);
  SC=new THREE.Scene();SC.background=new THREE.Color('#9cc7e6');SC.fog=new THREE.Fog('#b9d6ea',300,620);
  CAM=new THREE.PerspectiveCamera(38,1,1,1500);CAM.position.set(-150,190,-250);
  SC.add(new THREE.HemisphereLight('#dfefff','#5a6b3a',.85));const sun=new THREE.DirectionalLight('#fff3dd',2.2);sun.position.set(-120,180,-90);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-250;sc.right=250;sc.top=230;sc.bottom=-230;sc.far=600;sun.shadow.bias=-.0004;sun.shadow.normalBias=.4;SC.add(sun);
  SC.add(world());build(d);
  CTL=new OrbitControls(CAM,R.domElement);CTL.enableDamping=true;CTL.dampingFactor=.08;CTL.maxPolarAngle=Math.PI*.46;CTL.minDistance=25;CTL.maxDistance=520;CTL.target.set(0,0,10);CTL.screenSpacePanning=false;
  let down=null;R.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
  R.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=R.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,CAM);
    const hit=ray.intersectObjects(Object.values(GROUPS),true).find(h=>h.object.visible);if(hit&&hit.object.userData.key&&PICK)PICK(hit.object.userData.key);});
  RO=new ResizeObserver(resize);RO.observe(el);resize();if(d.sel)focus(d.sel,true);loop();}
function focus(k,jump){const G=GROUPS[k];if(!G)return;box3.setFromObject(G);const c=box3.getCenter(new THREE.Vector3());const s=box3.getSize(new THREE.Vector3()).length();
  const dir=CAM.position.clone().sub(CTL?CTL.target:c).normalize();CTL.target.copy(c);CAM.position.copy(c.clone().add(dir.multiplyScalar(Math.max(45,s*1.4))));}
function update(d){if(!SC)return;const old=DATA;DATA=d;if(d.color!==old.color)mats(d.color);if(JSON.stringify(d.inf)!==JSON.stringify(old.inf)||d.prev!==old.prev||d.color!==old.color)build(d);else{roofs(d.roof);labels(d);}if(d.sel&&d.sel!==old.sel)focus(d.sel);}
function view(m){if(!CTL)return;if(m==='all'||m==='reset'){CTL.target.set(0,0,10);CAM.position.set(-150,190,-250);}else if(m==='in'){const k=DATA&&DATA.sel||'hala';focus(k);const c=CTL.target;CAM.position.set(c.x-30,c.y+40,c.z-34);}}
function dispose(){cancelAnimationFrame(RAF);RAF=0;if(RO){RO.disconnect();RO=null;}if(CTL){CTL.dispose();CTL=null;}if(R){R.dispose();R.domElement.remove();R=null;}if(LBL){LBL.remove();LBL=null;}SC=null;GROUPS={};}
export default {init:async()=>({mount,update,view,dispose,mounted:()=>!!R&&!!EL&&document.body.contains(EL)})};
