// ================= TWARZE (malowany portret, generowany z id; v254) =================
const SKINS=['#f6dcc6','#efcdb0','#e6bd99','#dcac84','#c9966b','#b47d55','#9a6443','#7d4e33','#5f3a26','#47291b'];
const HAIR_PICK=['#16110e','#2b1d15','#43301f','#5e4129','#7f5a37','#a8804e','#cfa96a','#e2c68f','#8a3b1c','#b5561f','#9ca3af','#d8dadf','#e9e4d0'];
const EYEC=['#4a2c17','#6b4423','#3e6c99','#5d8a5b','#7a8590','#2a1a10'];
const FACE_SHAPES=[[21.4,31.5,0.66],[22.6,32,0.76],[24,31.5,0.86]];
const HAIR_N=14,BEARD_N=7,NOSE_N=4,MOUTH_N=4,EYE_N=3;
const HAIR_NAMES=['Łysy','Na zero','Krótka','Z przedziałkiem','Zaczes do góry','Kręcone','Afro','Twisty','Warkoczyki','Długie','Grzywka','Irokez','Kok','Falowane'];
const BEARD_NAMES=['Brak','Kilkudniowy','Krótka broda','Kozia bródka','Wąsy','Pełna broda','Wąsy z bródką'];
// karnacja i kolor włosów według kraju (grupy)
const NAT_GRP={PL:'n',DE:'n',NL:'n',BE:'n',FI:'n',CZ:'n',SI:'n',UA:'n',RS:'n',BG:'n',RU:'n',SE:'n',NO:'n',DK:'n',EE:'n',LV:'n',LT:'n',SK:'n',HR:'n',AT:'n',CH:'n',HU:'n',
  IT:'s',ES:'s',PT:'s',GR:'s',AR:'s',TR:'m',IR:'m',EG:'m',TN:'m',DZ:'m',MA:'m',QA:'m',
  BR:'x',CU:'x',US:'x',FR:'x',CA:'x',VE:'x',DO:'x',PR:'x',CO:'x',
  JP:'a',CN:'a',KR:'a',TH:'a',
  NG:'b',CM:'b',SN:'b',KE:'b',GH:'b',CI:'b'};
const SKIN_W={n:[22,26,22,13,7,4,3,2,1,0],s:[6,14,22,22,16,9,5,3,2,1],m:[3,8,16,22,22,14,8,4,2,1],x:[6,10,13,13,12,11,11,10,8,6],a:[10,22,26,20,12,6,3,1,0,0],b:[0,0,1,2,4,8,16,24,24,21]};
function lkI(v,n){v=Number(v);return Number.isInteger(v)&&v>=0&&v<n?v:null;}
function strSeed(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function wPick(r,arr,w){let t=w.reduce((a,b)=>a+b,0),x=r()*t;for(let i=0;i<arr.length;i++){x-=w[i];if(x<=0)return arr[i];}return arr[arr.length-1];}
function wIdx(r,w){let t=w.reduce((a,b)=>a+b,0),x=r()*t;for(let i=0;i<w.length;i++){x-=w[i];if(x<=0)return i;}return w.length-1;}
const hexRgb=c=>{const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255];};
const shd=(c,f)=>`rgb(${hexRgb(c).map(v=>Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f)))).join(',')})`;
const mix=(a,b,t)=>{const A=hexRgb(a),B=hexRgb(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`;};
let FACE_UID=0;
function faceSvg(seed,o){
  o=o||{};const L=o.look&&typeof o.look==='object'?lookMigr(o.look):{};const OUT=o.out;const r=mulberry32(strSeed(seed));const size=o.size||48;const age=o.age||25;const jersey=o.color||'#3b82f6';
  const grp=NAT_GRP[o.nat]||(o.nat?'s':'n');
  // ---- losowanie cech (zawsze w tej samej kolejności — stabilny wygląd dla danego id) ----
  let skinI=wIdx(r,SKIN_W[grp]);const dk=skinI>=6;
  const HCW=grp==='n'?[10,16,18,16,12,10,8,5,2,3,0,0,0]:grp==='a'?[60,30,6,2,1,0,0,0,0,0,0,0,0]:dk?[70,22,6,1,0,0,0,0,0,0,0,0,0]:[24,28,22,12,6,3,2,1,1,1,0,0,0];
  let hcI=wIdx(r,HCW);if(age>=42&&r()<(age-38)/28)hcI=age>=56?11:10;
  if(o.kind==='player'&&age<30&&r()<0.05)hcI=r()<0.6?12:9;// farbowane: platyna albo rudy
  let ecI=dk||grp==='a'?(r()<0.85?0:5):wIdx(r,[22,20,22,16,12,8]);
  let shp=wIdx(r,[3,4,3]);const fwJ=r()*1.6-0.8,fhJ=r()*1.6-0.8;
  const HW=dk?[4,20,12,2,3,6,10,12,10,2,6,8,1,4]:grp==='a'?[2,8,18,14,10,4,0,0,0,6,18,4,3,13]:[3,10,20,14,14,9,1,1,1,5,10,4,4,8];
  let hair=age>=48&&r()<0.3?(r()<0.5?0:1):wIdx(r,HW);
  let beard=o.kind==='junior'?(r()<0.06?1:0):wIdx(r,age>=30?[28,22,14,8,6,14,8]:[44,26,10,6,3,6,5]);
  let nose=wIdx(r,dk?[2,3,5,1]:grp==='m'||grp==='s'?[3,4,2,3]:[4,5,2,2]);
  let mouth=wIdx(r,dk?[3,6,1,2]:[5,3,4,3]);
  let eye=wIdx(r,grp==='a'?[2,1,5]:[5,3,3]);
  const band=o.kind==='player'&&r()<0.12;
  let eyeDx=10.4+r()*1.4,eyeY0=-2.2+r()*2.2,ew=7.8+r()*1.2,ehF=0.37+r()*0.08,tilt=(r()-0.5)*1.4;
  let browT=1.1+r()*1.3,browArch=r()*2.2,noseL=r(),mouthW=6.6+r()*1.6,lipF=r();
  // ---- wygląd z kreatora nadpisuje losowanie ----
  if(OUT)Object.assign(OUT,{skin:skinI,hc:hcI,ec:ecI,shape:shp,hair,beard,nose,mouth,eye});
  {let v;if((v=lkI(L.skin,SKINS.length))!=null)skinI=v;if((v=lkI(L.hc,HAIR_PICK.length))!=null)hcI=v;if((v=lkI(L.ec,EYEC.length))!=null)ecI=v;if((v=lkI(L.shape,3))!=null)shp=v;
   if((v=lkI(L.hair,HAIR_N))!=null)hair=v;if((v=lkI(L.beard,BEARD_N))!=null)beard=v;if((v=lkI(L.nose,NOSE_N))!=null)nose=v;if((v=lkI(L.mouth,MOUTH_N))!=null)mouth=v;if((v=lkI(L.eye,EYE_N))!=null)eye=v;}
  // ---- twarz kobieca: delikatniejsze rysy, bez zarostu, kobiece fryzury (0 długie, 1 bob, 2 kucyk, 3 kok), rzęsy, cieńsze brwi, pełniejsze usta, kolczyki ----
  const FEM=!!o.fem;let fst=0;
  if(FEM){beard=0;shp=Math.min(shp,1);nose=r()<0.6?0:3;mouth=r()<0.5?1:0;fst=L.fem!=null?L.fem:wIdx(r,[5,3,3,2]);browT*=0.5;browArch+=0.9;ew*=1.06;ehF+=0.03;mouthW*=0.93;lipF=Math.max(lipF,0.6);if(hcI===12&&r()<0.5)hcI=1;}
  const skin=SKINS[skinI],hairC=HAIR_PICK[hcI],eyeC=EYEC[ecI];
  const grey=hcI>=10&&hcI<=11;
  const [fw0,fh0,jw]=FACE_SHAPES[shp];const fw=(fw0+fwJ)*(FEM?0.95:1),fh=(fh0+fhJ)*(FEM?0.97:1);const cx=50,cy=47,top=cy-fh;const jawW=fw*jw*(FEM?0.86:1),chin=(3+jw*3)*(FEM?0.7:1);
  const U='f'+strSeed(seed)%99999+'_'+(++FACE_UID);
  const skL=shd(skin,1.1),skD=shd(skin,0.8),skDD=shd(skin,0.62),skR=mix(skin,'#c0574a',0.22);
  const hD=grey?shd(hairC,0.78):shd(hairC,0.55),hL=grey?shd(hairC,1.08):shd(hairC,1.5);
  const kit=o.kit||(typeof KIT_BY_COLOR!=='undefined'&&KIT_BY_COLOR[jersey])||null;
  const dark=c=>shd(c,0.78);
  const head=`M${cx-fw+0.6} ${cy-9} C${cx-fw-0.6} ${top-3.5} ${cx+fw+0.6} ${top-3.5} ${cx+fw-0.6} ${cy-9} C${cx+fw+0.4} ${cy+2} ${cx+jawW+1.4} ${cy+fh*0.5} ${cx+jawW} ${cy+fh*0.62} C${cx+jawW-1.6} ${cy+fh*0.86} ${cx+chin+2.6} ${cy+fh} ${cx} ${cy+fh} C${cx-chin-2.6} ${cy+fh} ${cx-jawW+1.6} ${cy+fh*0.86} ${cx-jawW} ${cy+fh*0.62} C${cx-jawW-1.4} ${cy+fh*0.5} ${cx-fw-0.4} ${cy+2} ${cx-fw+0.6} ${cy-9}Z`;
  const eyeY=cy+eyeY0;
  let s=`<svg class="face" viewBox="0 0 100 100" width="${size}" height="${size}"><defs><clipPath id="c${U}">${o.bare?'<rect x="-20" y="-20" width="140" height="120"/>':'<circle cx="50" cy="50" r="50"/>'}</clipPath><clipPath id="hd${U}"><path d="${head}"/></clipPath>
   <filter id="bl${U}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.3"/></filter><filter id="bs${U}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".7"/></filter>
   <linearGradient id="sk${U}" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="${skL}"/><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${skD}"/></linearGradient>
   <linearGradient id="h${U}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${hL}"/><stop offset=".5" stop-color="${hairC}"/><stop offset="1" stop-color="${hD}"/></linearGradient>
   <pattern id="st${U}" width="2.6" height="2.3" patternUnits="userSpaceOnUse" patternTransform="rotate(23)"><circle cx=".5" cy=".6" r=".38" fill="${hD}"/><circle cx="1.8" cy="1.1" r=".3" fill="${hD}"/><circle cx="1.1" cy="1.9" r=".34" fill="${hD}"/></pattern><pattern id="bd${U}" width="1.6" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(${-6+r()*12})"><path d="M.4 0 Q.9 2 .5 4" stroke="${hD}" stroke-width=".5" fill="none" opacity=".75"/><path d="M1.2 0 Q1.5 2 1.1 4" stroke="${hL}" stroke-width=".35" fill="none" opacity=".45"/></pattern>
   <pattern id="sn${U}" width="3" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${-12+r()*10})"><path d="M.5 0 Q1.4 3 .6 6" stroke="${hL}" stroke-width=".45" fill="none" opacity=".55"/><path d="M2 0 Q2.8 3 2.1 6" stroke="${hD}" stroke-width=".5" fill="none" opacity=".6"/></pattern>
   <pattern id="cu${U}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.15" fill="none" stroke="${hL}" stroke-width=".45" opacity=".55"/><circle cx="3" cy="3" r="1.15" fill="none" stroke="${hD}" stroke-width=".55" opacity=".7"/></pattern>
   <linearGradient id="j${U}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset=".65" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
   <radialGradient id="b${U}" cx="45%" cy="35%" r="75%"><stop offset="0" stop-color="${o.bg?o.bg:'#3a4558'}"/><stop offset="1" stop-color="${o.bg?o.bg:'#161d2b'}"/></radialGradient>
   <radialGradient id="ir${U}" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="${shd(eyeC,1.35)}"/><stop offset=".7" stop-color="${eyeC}"/><stop offset="1" stop-color="${shd(eyeC,0.55)}"/></radialGradient></defs><g clip-path="url(#c${U})">`;
  s+=`${o.bare?'':`<rect width="100" height="100" fill="url(#b${U})"/>`}<g transform="translate(50 50) scale(1.24) translate(-50 -47)">`;
  // ---- włosy z tyłu (długie, kok, afro, twisty) ----
  const HF=`url(#h${U})`;
  if(FEM){const Lb=fst===0?cy+fh+17:cy+fh*0.72;
    if(fst<=1)s+=`<path d="M${cx-fw-4.5} ${cy-6} Q${cx-fw-8} ${top-7} ${cx} ${top-7} Q${cx+fw+8} ${top-7} ${cx+fw+4.5} ${cy-6} L${cx+fw+6} ${Lb} Q${cx+fw} ${Lb+3} ${cx+fw-7} ${Lb-3} L${cx-fw+7} ${Lb-3} Q${cx-fw} ${Lb+3} ${cx-fw-6} ${Lb}Z" fill="${HF}"/><path d="M${cx-fw-4.5} ${cy-6} L${cx-fw-6} ${Lb} L${cx+fw+6} ${Lb} L${cx+fw+4.5} ${cy-6}Z" fill="url(#sn${U})" opacity=".55"/>`;
    if(fst===2)s+=`<path d="M${cx+fw-2} ${top+6} Q${cx+fw+12} ${top+10} ${cx+fw+8} ${cy+fh*0.9} Q${cx+fw+4} ${cy+fh*0.6} ${cx+fw+1} ${top+12}Z" fill="${HF}"/><path d="M${cx+fw-2} ${top+6} Q${cx+fw+12} ${top+10} ${cx+fw+8} ${cy+fh*0.9} Q${cx+fw+4} ${cy+fh*0.6} ${cx+fw+1} ${top+12}Z" fill="url(#sn${U})" opacity=".6"/>`;
    if(fst===3)s+=`<ellipse cx="${cx}" cy="${top-3}" rx="8" ry="6.5" fill="${HF}"/><ellipse cx="${cx}" cy="${top-3}" rx="8" ry="6.5" fill="url(#sn${U})" opacity=".7"/>`;}
  if(!FEM&&hair===9)s+=`<path d="M${cx-fw-4} ${cy-6} Q${cx-fw-7} ${top-6} ${cx} ${top-6} Q${cx+fw+7} ${top-6} ${cx+fw+4} ${cy-6} L${cx+fw+5} ${cy+fh*0.95} Q${cx+fw} ${cy+fh+5} ${cx+fw-6} ${cy+fh*0.8} L${cx-fw+6} ${cy+fh*0.8} Q${cx-fw} ${cy+fh+5} ${cx-fw-5} ${cy+fh*0.95}Z" fill="${HF}"/><path d="M${cx-fw-4} ${cy-6} L${cx-fw-5} ${cy+fh*0.95} L${cx+fw+5} ${cy+fh*0.95} L${cx+fw+4} ${cy-6}Z" fill="url(#sn${U})" opacity=".6"/>`;
  if(!FEM&&hair===6)s+=`<ellipse cx="${cx}" cy="${top+9}" rx="${fw+10}" ry="${fh*0.72}" fill="${HF}"/><ellipse cx="${cx}" cy="${top+9}" rx="${fw+10}" ry="${fh*0.72}" fill="url(#cu${U})"/>`;
  if(!FEM&&hair===12)s+=`<ellipse cx="${cx+2}" cy="${top-4}" rx="7" ry="5.5" fill="${HF}"/><ellipse cx="${cx+2}" cy="${top-4}" rx="7" ry="5.5" fill="url(#sn${U})"/>`;
  if(!FEM&&hair===7){let tw='';for(let i=0;i<17;i++){const a=-1+i/8,x=cx+a*(fw+2.5);tw+=`<path d="M${x.toFixed(1)} ${top+5} Q${(x+a*3).toFixed(1)} ${cy-2} ${(x+a*4.5).toFixed(1)} ${(cy+3+Math.abs(a)*3).toFixed(1)}"/>`;}s+=`<g stroke="${hD}" stroke-width="4.2" stroke-linecap="round" fill="none">${tw}</g><g stroke="${hairC}" stroke-width="3" stroke-linecap="round" fill="none">${tw}</g><g stroke="url(#cu${U})" stroke-width="3" stroke-linecap="round" fill="none">${tw}</g>`;}
  // ---- ubranie ----
  const shirt='M4 100 Q8 78 31 74 Q50 82 69 74 Q92 78 96 100Z';let postNeck='';
  if(o.kind==='coach'&&o.outfit&&o.outfit!=='suit'&&typeof coachOutfitSvg==='function'){const r2=coachOutfitSvg(o.outfit,jersey,U,shirt,dark);s+=r2.body;postNeck=r2.neck;}
  else if(o.kind==='coach'||o.kind==='staff'){s+=`<path d="M6 100 Q10 79 31 75 L50 85 L69 75 Q90 79 94 100Z" fill="${o.kind==='coach'?'#1f2937':'#334155'}"/><path d="M6 100 Q10 79 31 75 L50 85 L69 75 Q90 79 94 100Z" fill="url(#j${U})"/>${FEM?`<path d="M40 76 L50 93 L60 76Z" fill="#f3e9e6"/><path d="M44 79 Q50 86 56 79" stroke="#e5c07b" stroke-width=".7" fill="none"/><circle cx="50" cy="85.5" r="1.2" fill="#e5c07b"/>`:`<path d="M42 77 L50 93 L58 77 L50 83Z" fill="#f8fafc"/><path d="M48 83 L52 83 L53 97 L50 100 L47 97Z" fill="${jersey}"/>`}<path d="M31 75 L44 97 M69 75 L56 97" stroke="#0005" stroke-width="1.2"/>`;}
  else{const k=kit||{p:'plain',a:jersey,b:dark(jersey),c:'r'};s+=`<defs><clipPath id="k${U}"><path d="${shirt}"/></clipPath></defs><path d="${shirt}" fill="${k.a}"/><g clip-path="url(#k${U})">`;
    const b=k.b;s+=({v:[26,40,54,68].map(x=>`<rect x="${x}" y="70" width="6" height="30" fill="${b}"/>`).join(''),h:`<rect x="0" y="88" width="100" height="7" fill="${b}"/>`,hoops:`<rect x="0" y="82" width="100" height="4" fill="${b}"/><rect x="0" y="91" width="100" height="4" fill="${b}"/>`,sash:`<path d="M20 74 L30 74 L64 100 L50 100Z" fill="${b}"/>`,half:`<rect x="50" y="70" width="50" height="30" fill="${b}"/>`,side:`<rect x="6" y="70" width="16" height="30" fill="${b}"/><rect x="78" y="70" width="16" height="30" fill="${b}"/>`})[k.p]||'';
    s+=`<rect x="0" y="70" width="100" height="30" fill="url(#j${U})"/></g>`+(k.c==='v'?`<path d="M38 75 L50 87 L62 75" fill="none" stroke="${k.b}" stroke-width="3"/>`:`<path d="M38 75 Q50 85 62 75" fill="none" stroke="${k.b}" stroke-width="3"/>`);}
  // ---- szyja ----
  const nw=jawW*0.62;
  s+=`<path d="M${cx-nw} ${cy+fh*0.55} L${cx-nw-1} ${cy+fh+8} Q${cx} ${cy+fh+13} ${cx+nw+1} ${cy+fh+8} L${cx+nw} ${cy+fh*0.55}Z" fill="${skD}"/><path d="M${cx-nw} ${cy+fh*0.7} Q${cx} ${cy+fh+6} ${cx+nw} ${cy+fh*0.7} L${cx+nw} ${cy+fh+2} Q${cx} ${cy+fh+5} ${cx-nw} ${cy+fh+2}Z" fill="${skDD}" opacity=".55" filter="url(#bs${U})"/>`;
  if(postNeck)s+=postNeck;
  if(FEM&&fst===0)for(const g of [-1,1])s+=`<path d="M${cx+g*(fw+4.5)} ${cy-4} Q${cx+g*(fw+7)} ${cy+fh*0.6} ${cx+g*(fw+5)} ${cy+fh+15} L${cx+g*(fw-1.5)} ${cy+fh+12} Q${cx+g*(fw+0.5)} ${cy+fh*0.5} ${cx+g*(fw-1)} ${cy-4}Z" fill="${HF}"/><path d="M${cx+g*(fw+4.5)} ${cy-4} Q${cx+g*(fw+7)} ${cy+fh*0.6} ${cx+g*(fw+5)} ${cy+fh+15} L${cx+g*(fw-1.5)} ${cy+fh+12} Q${cx+g*(fw+0.5)} ${cy+fh*0.5} ${cx+g*(fw-1)} ${cy-4}Z" fill="url(#sn${U})" opacity=".6"/>`;
  // ---- uszy ----
  for(const g of [-1,1]){const ex=cx+g*(fw-0.6);s+=`<path d="M${ex} ${cy-6} Q${ex+g*5.2} ${cy-8} ${ex+g*4.6} ${cy} Q${ex+g*4} ${cy+7} ${ex+g*0.4} ${cy+7}Z" fill="${g>0?skD:skin}"/><path d="M${ex+g*1} ${cy-4.5} Q${ex+g*3.6} ${cy-5.6} ${ex+g*3.2} ${cy} Q${ex+g*2.6} ${cy+3.4} ${ex+g*1.4} ${cy+3.8}" stroke="${skDD}" stroke-width=".9" fill="none" opacity=".75"/>`;}
  if(FEM&&fst!==0)for(const g of [-1,1])s+=`<circle cx="${cx+g*(fw+2.2)}" cy="${cy+8.2}" r="1.25" fill="#e5c07b"/><circle cx="${cx+g*(fw+1.9)}" cy="${cy+7.8}" r=".45" fill="#fff" opacity=".7"/>`;
  // ---- głowa i cieniowanie (miękkie, rozmyte) ----
  s+=`<path d="${head}" fill="url(#sk${U})"/><g clip-path="url(#hd${U})"><g filter="url(#bl${U})">`;
  s+=`<ellipse cx="${cx+fw*0.92}" cy="${cy+3}" rx="${fw*0.5}" ry="${fh*1.1}" fill="${skDD}" opacity=".7"/><ellipse cx="${cx+fw*0.55}" cy="${cy+13}" rx="${fw*0.35}" ry="6" fill="${skDD}" opacity=".35"/>`;
  s+=`<ellipse cx="${cx-fw*0.95}" cy="${cy+3}" rx="${fw*0.28}" ry="${fh}" fill="${skDD}" opacity=".25"/>`;
  if(FEM)for(const g of [-1,1])s+=`<ellipse cx="${cx+g*(fw*0.55)}" cy="${cy+7}" rx="4.6" ry="2.6" fill="#e0707a" opacity=".28"/>`;
  s+=`<ellipse cx="${cx-3}" cy="${top+9}" rx="${fw*0.6}" ry="6" fill="${skL}" opacity=".55"/>`;
  for(const g of [-1,1]){s+=`<ellipse cx="${cx+g*eyeDx}" cy="${eyeY-0.6}" rx="${ew*0.75}" ry="3.6" fill="${skDD}" opacity="${g>0?.5:.38}"/>`;
    s+=`<ellipse cx="${cx+g*(fw*0.62)}" cy="${cy+10.5}" rx="4.5" ry="3" fill="${skDD}" opacity="${g>0?.42:.22}"/>`;
    s+=`<ellipse cx="${cx+g*(fw*0.5)}" cy="${cy+5.5}" rx="5" ry="3" fill="${g<0?skL:skR}" opacity="${g<0?.5:.25}"/>`;}
  s+=`<path d="M${cx-jawW+1} ${cy+fh*0.62} C${cx-jawW+2} ${cy+fh*0.9} ${cx-4} ${cy+fh+1} ${cx} ${cy+fh+1} C${cx+4} ${cy+fh+1} ${cx+jawW-2} ${cy+fh*0.9} ${cx+jawW-1} ${cy+fh*0.62}" stroke="${skDD}" stroke-width="4.5" fill="none" opacity=".45"/>`;
  // nos: cień boczny, grzbiet, czubek
  const ny=cy+7.5+noseL*1.8,nW=[3.1,3.6,4.5,3.5][nose];
  s+=`<path d="M${cx+1.4} ${eyeY+1} L${cx+2.6} ${ny-1} L${cx+nW+1} ${ny+1.5}" stroke="${skDD}" stroke-width="3" fill="none" opacity=".75"/><path d="M${cx-1.6} ${eyeY+1.5} L${cx-2.4} ${ny}" stroke="${skDD}" stroke-width="1.6" fill="none" opacity=".3"/><ellipse cx="${cx-0.6}" cy="${ny-4}" rx="1.1" ry="4.5" fill="${skL}" opacity=".55"/><ellipse cx="${cx}" cy="${ny+3.6}" rx="${nW+1.5}" ry="1.6" fill="${skDD}" opacity=".6"/>`;
  // usta: rynienka i cień pod wargą
  const my=cy+15.5+noseL*1.2;s+=`<ellipse cx="${cx}" cy="${my-2.6}" rx="1.6" ry="1.6" fill="${skD}" opacity=".5"/><ellipse cx="${cx}" cy="${my+4.4}" rx="${mouthW*0.6}" ry="1.4" fill="${skDD}" opacity=".45"/><ellipse cx="${cx-1}" cy="${cy+fh-4}" rx="3.6" ry="2.2" fill="${skL}" opacity=".45"/>`;
  s+=`</g>`;
  // ---- zarost (pod rysami twarzy) ----
  const bArea=(full)=>`M${cx-fw+1.4} ${cy+(full?-3:3)} C${cx-fw+1} ${cy+fh*0.55} ${cx-jawW-1} ${cy+fh*0.7} ${cx-chin-3} ${cy+fh+(full?3.5:0.8)} Q${cx} ${cy+fh+(full?5.5:2.2)} ${cx+chin+3} ${cy+fh+(full?3.5:0.8)} C${cx+jawW+1} ${cy+fh*0.7} ${cx+fw-1} ${cy+fh*0.55} ${cx+fw-1.4} ${cy+(full?-3:3)} L${cx+fw-4} ${cy+5} Q${cx+fw*0.55} ${cy+10} ${cx+mouthW+3} ${my-1} Q${cx} ${my-4.5} ${cx-mouthW-3} ${my-1} Q${cx-fw*0.55} ${cy+10} ${cx-fw+4} ${cy+5}Z`;
  const mus=`M${cx-mouthW-1.6} ${my+0.6} Q${cx-mouthW} ${my-3.6} ${cx} ${my-3.4} Q${cx+mouthW} ${my-3.6} ${cx+mouthW+1.6} ${my+0.6} Q${cx+mouthW-0.5} ${my-1.2} ${cx} ${my-1.1} Q${cx-mouthW+0.5} ${my-1.2} ${cx-mouthW-1.6} ${my+0.6}Z`;
  const gt=`M${cx-mouthW+0.6} ${my+2.6} Q${cx} ${my+1.4} ${cx+mouthW-0.6} ${my+2.6} Q${cx+mouthW*0.7} ${cy+fh+2.6} ${cx} ${cy+fh+3.2} Q${cx-mouthW*0.7} ${cy+fh+2.6} ${cx-mouthW+0.6} ${my+2.6}Z`;
  if(beard===1)s+=`<path d="${bArea(false)}" fill="${hD}" opacity="${dk?.22:.2}" filter="url(#bl${U})"/><path d="${bArea(false)}" fill="url(#st${U})" opacity="${dk?.4:.45}"/><path d="${mus}" fill="url(#st${U})" opacity=".55"/>`;
  if(beard===2||beard===5){const fl=beard===5;s+=`<path d="${bArea(fl)}" fill="${hairC}" opacity="${fl?.95:.82}" filter="url(#bs${U})"/><path d="${bArea(fl)}" fill="url(#bd${U})" opacity=".9"/><path d="${mus}" fill="${hairC}"/><path d="${mus}" fill="url(#bd${U})"/>`;}
  if(beard===3||beard===6)s+=`<path d="${gt}" fill="${hairC}" opacity=".92" filter="url(#bs${U})"/><path d="${gt}" fill="url(#bd${U})"/>`;
  if(beard===4||beard===6)s+=`<path d="${mus}" fill="${hairC}" opacity=".95"/><path d="${mus}" fill="url(#bd${U})"/>`;
  s+=`</g>`;
  // ---- oczy ----
  for(const g of [-1,1]){const ex=cx+g*eyeDx,ey=eyeY+g*tilt*0.25,eh=ew*ehF*(eye===1?1.15:eye===2?0.82:1);const a=ew/2;
    const shape=`M${ex-a} ${ey+0.4} Q${ex-a*0.3} ${ey-eh*1.25} ${ex+a*0.35} ${ey-eh*1.05} Q${ex+a*0.85} ${ey-eh*0.7} ${ex+a} ${ey+0.1} Q${ex+a*0.2} ${ey+eh*0.95} ${ex-a} ${ey+0.4}Z`;
    const sh2=g<0?shape:shape.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m0,x,y)=>`${(2*ex-+x).toFixed(2)} ${y}`);
    const id=`e${g<0?'l':'r'}${U}`;
    s+=`<defs><clipPath id="${id}"><path d="${sh2}"/></clipPath></defs><path d="${sh2}" fill="#efe9e2"/><g clip-path="url(#${id})"><circle cx="${ex}" cy="${ey-0.15}" r="${eh*1.05}" fill="url(#ir${U})"/><circle cx="${ex}" cy="${ey-0.15}" r="${eh*0.45}" fill="#0a0806"/><circle cx="${ex+0.9}" cy="${ey-1}" r="${eh*0.22}" fill="#fff" opacity=".85"/><rect x="${ex-a}" y="${ey-eh*1.3}" width="${ew}" height="${eh*0.75}" fill="${skDD}" opacity=".35"/></g>`;
    const up=sh2.split(' Q').slice(0,3).join(' Q');// górna krawędź
    s+=`<path d="${sh2.replace(/Z$/,'')}" fill="none" stroke="#1f140e" stroke-width=".45" opacity=".6"/><path d="M${ex-g*a} ${ey+0.4} Q${ex-g*a*0.3} ${ey-eh*1.25} ${ex+g*a*0.35} ${ey-eh*1.05} Q${ex+g*a*0.85} ${ey-eh*0.7} ${ex+g*a} ${ey+0.1}" fill="none" stroke="#1a110c" stroke-width="1.15" stroke-linecap="round"/>`;
    if(FEM)s+=`<path d="M${ex-g*a} ${ey+0.4} Q${ex-g*a*0.3} ${ey-eh*1.25} ${ex+g*a*0.35} ${ey-eh*1.05} Q${ex+g*a*0.85} ${ey-eh*0.7} ${ex+g*a*1.08} ${ey-0.3}" fill="none" stroke="#120a06" stroke-width="1.15" stroke-linecap="round"/><path d="M${ex+g*a*1.02} ${ey-0.2} l${g*1.7} -1.3 M${ex+g*a*0.78} ${ey-eh*0.78} l${g*1.3} -1.7 M${ex+g*a*0.45} ${ey-eh*1.02} l${g*0.7} -1.8" stroke="#120a06" stroke-width=".55" stroke-linecap="round"/>`;
    if(eye!==2||age>35)s+=`<path d="M${ex-g*a*0.85} ${ey-eh*1.2} Q${ex} ${ey-eh*2.1} ${ex+g*a*0.95} ${ey-eh*0.95}" fill="none" stroke="${skDD}" stroke-width=".7" opacity=".7"/>`;
    s+=`<path d="M${ex-g*a*0.9} ${ey+eh*0.75} Q${ex} ${ey+eh*1.35} ${ex+g*a*0.9} ${ey+eh*0.45}" fill="none" stroke="${skDD}" stroke-width=".5" opacity=".55"/>`;
    // brwi: kształt i pojedyncze włoski
    const by=ey-eh-3.2-browArch*0.3,bc=grey?'#8b8f96':hD;
    s+=`<path d="M${ex-g*(a+1.2)} ${by+1.4} Q${ex-g*0.5} ${by-browArch-0.6} ${ex+g*(a+1.6)} ${by+0.6+browArch*0.4} L${ex+g*(a+1.4)} ${by+0.6+browArch*0.4+browT*0.5} Q${ex-g*0.5} ${by-browArch+browT} ${ex-g*(a+1.2)} ${by+1.4+browT}Z" fill="${bc}" opacity=".92"/>`;
    for(let i=0;i<5;i++){const t=i/4,bx=ex-g*(a+1)+g*t*(2*a+2.4);s+=`<path d="M${bx} ${by+1.6-browArch*Math.sin(t*3.14)*0.8+browT*0.6} l${g*1.3} -${1.2+browT*0.4}" stroke="${bc}" stroke-width=".35" opacity=".8"/>`;}}
  // ---- nos: skrzydełka i nozdrza ----
  s+=`<path d="M${cx-nW} ${ny+2.2} Q${cx-nW-1.4} ${ny+3.4} ${cx-nW+0.2} ${ny+4.2} M${cx+nW} ${ny+2.2} Q${cx+nW+1.4} ${ny+3.4} ${cx+nW-0.2} ${ny+4.2}" stroke="${skDD}" stroke-width="1.15" fill="none" stroke-linecap="round"/><ellipse cx="${cx-nW*0.5}" cy="${ny+3.9}" rx="1.35" ry=".7" fill="${shd(skin,0.38)}"/><ellipse cx="${cx+nW*0.5}" cy="${ny+3.9}" rx="1.35" ry=".7" fill="${shd(skin,0.38)}"/><path d="M${cx-nW*0.6} ${ny+4.6} Q${cx} ${ny+5.6} ${cx+nW*0.6} ${ny+4.6}" stroke="${skDD}" stroke-width=".6" fill="none" opacity=".6"/>`;
  if(nose===3)s+=`<path d="M${cx+0.4} ${eyeY+3} Q${cx+2.2} ${ny-2} ${cx+1} ${ny+2}" stroke="${skDD}" stroke-width=".7" fill="none" opacity=".6"/>`;
  // ---- usta ----
  const mw=mouthW*[1,1.05,0.95,1.08][mouth],ut=[1.5,2.1,1,1.6][mouth]*(0.85+lipF*0.3),lt=[2.2,3,1.4,2.1][mouth]*(0.85+lipF*0.3),sm=mouth===3?1.2:0;
  const lipU=FEM?mix(shd(skin,0.75),'#a8384a',dk?0.3:0.55):mix(shd(skin,0.78),'#9a4a44',dk?0.15:0.32),lipL=FEM?mix(shd(skin,0.88),'#c4505e',dk?0.28:0.5):mix(shd(skin,0.9),'#b35f55',dk?0.12:0.3);
  if(beard!==4&&beard!==6||true){
    s+=`<path d="M${cx-mw} ${my-sm} Q${cx-mw*0.5} ${my-ut} ${cx-0.8} ${my-ut*0.7} Q${cx} ${my-ut*0.5} ${cx+0.8} ${my-ut*0.7} Q${cx+mw*0.5} ${my-ut} ${cx+mw} ${my-sm} Q${cx} ${my+0.5} ${cx-mw} ${my-sm}Z" fill="${lipU}"/>`;
    s+=`<path d="M${cx-mw+0.6} ${my-sm+0.2} Q${cx} ${my+lt+0.6-sm*0.3} ${cx+mw-0.6} ${my-sm+0.2} Q${cx} ${my+0.6} ${cx-mw+0.6} ${my-sm+0.2}Z" fill="${lipL}"/><ellipse cx="${cx-0.6}" cy="${my+lt*0.45}" rx="${mw*0.35}" ry=".55" fill="#fff" opacity=".18"/>`;
    s+=`<path d="M${cx-mw-0.3} ${my-sm-0.1} Q${cx-mw*0.4} ${my+0.5} ${cx} ${my+0.3} Q${cx+mw*0.4} ${my+0.5} ${cx+mw+0.3} ${my-sm-0.1}" stroke="${shd(skin,0.38)}" stroke-width=".85" fill="none" stroke-linecap="round"/>`;}
  // ---- zmarszczki ----
  if(age>=33){const op=Math.min(.6,(age-30)/35);s+=`<g stroke="${skDD}" fill="none" stroke-width=".6" opacity="${op}"><path d="M${cx-eyeDx-ew*0.6} ${eyeY+0.8} l-2.4 1.2 M${cx-eyeDx-ew*0.6} ${eyeY+2.2} l-2 1.6 M${cx+eyeDx+ew*0.6} ${eyeY+0.8} l2.4 1.2 M${cx+eyeDx+ew*0.6} ${eyeY+2.2} l2 1.6 M${cx-8} ${top+9} q8 -2 16 0 M${cx-6} ${top+12} q6 -1.4 12 0 M${cx-nW-1.6} ${ny+2} Q${cx-mw-2} ${my-1} ${cx-mw-1.4} ${my+2.6} M${cx+nW+1.6} ${ny+2} Q${cx+mw+2} ${my-1} ${cx+mw+1.4} ${my+2.6}"/></g>`;}
  // ---- włosy z przodu ----
  const hl=top+10.5+r()*1.5;// linia włosów
  const cap=(lift,hlY,sideY)=>`M${cx-fw-0.8} ${sideY} C${cx-fw-1.6} ${top-lift-2} ${cx+fw+1.6} ${top-lift-2} ${cx+fw+0.8} ${sideY} L${cx+fw-1.2} ${sideY+1} C${cx+fw-2} ${hlY-6} ${cx+fw*0.55} ${hlY} ${cx} ${hlY} C${cx-fw*0.55} ${hlY} ${cx-fw+2} ${hlY-6} ${cx-fw+1.2} ${sideY+1}Z`;
  const tex=(p,t,op)=>`<path d="${p}" fill="url(#${t}${U})" opacity="${op}"/>`;
  const H=[];
  H[0]=grey||age>30?`<path d="${cap(0,top+5,cy-4)}" fill="url(#st${U})" opacity=".25"/>`:'';
  {const p=cap(0.5,hl,cy-5);H[1]=`<path d="${p}" fill="${hairC}" opacity=".55" filter="url(#bs${U})"/>`+tex(p,'st',.8);}
  {const p=cap(2.5,hl-0.5,cy-6);H[2]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.7)+`<path d="M${cx-fw*0.7} ${hl+0.5} Q${cx-fw*0.3} ${hl-2} ${cx} ${hl-0.6} Q${cx+fw*0.35} ${hl-2.2} ${cx+fw*0.75} ${hl+0.4}" stroke="${hD}" stroke-width=".8" fill="none" opacity=".6"/>`;}
  {const p=`M${cx-fw-1} ${cy-5} C${cx-fw-2} ${top-6} ${cx+fw+2} ${top-6} ${cx+fw+1} ${cy-5} L${cx+fw-1.4} ${cy-4} C${cx+fw-2} ${hl-5} ${cx+fw*0.4} ${hl-1} ${cx-fw*0.25} ${hl-4} Q${cx-fw*0.6} ${hl+1} ${cx-fw+1.4} ${cy-4}Z`;H[3]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.75)+`<path d="M${cx-fw*0.3} ${top+0.5} Q${cx-fw*0.28} ${top+3} ${cx-fw*0.25} ${hl-4}" stroke="${shd(skin,0.85)}" stroke-width=".9" opacity=".8" fill="none"/>`;}
  {const p=`M${cx-fw-1} ${cy-5} C${cx-fw-2} ${top-5} ${cx-fw*0.5} ${top-10} ${cx} ${top-10} C${cx+fw*0.6} ${top-11} ${cx+fw+2} ${top-6} ${cx+fw+1} ${cy-5} L${cx+fw-1.4} ${cy-4} C${cx+fw-2} ${hl-5} ${cx+fw*0.5} ${hl-1} ${cx} ${hl-1} C${cx-fw*0.5} ${hl-1} ${cx-fw+2} ${hl-5} ${cx-fw+1.4} ${cy-4}Z`;H[4]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.75)+`<path d="M${cx-fw*0.5} ${hl-2} Q${cx-2} ${top-10} ${cx+fw*0.55} ${top-5}" stroke="${hL}" stroke-width="1" fill="none" opacity=".45"/>`;}
  {const side=cap(0.5,hl+0.5,cy-5);let tp='';for(let i=0;i<16;i++){const a=i/15;const x=cx-fw*0.85+a*fw*1.7,y=top-1.5-Math.sin(a*3.14)*4.5+(i%2)*1.6;tp+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.4+(i%3)*0.6).toFixed(1)}"/>`;}
    H[5]=`<path d="${side}" fill="${hairC}" opacity=".6" filter="url(#bs${U})"/><g fill="${HF}">${tp}</g><g fill="url(#cu${U})">${tp}</g>`;}
  {const p=`M${cx-fw-1} ${cy-3} C${cx-fw-9} ${top-4} ${cx-fw} ${top-13} ${cx} ${top-13} C${cx+fw} ${top-13} ${cx+fw+9} ${top-4} ${cx+fw+1} ${cy-3} L${cx+fw-1.4} ${cy-4} C${cx+fw-2} ${hl-5} ${cx+fw*0.5} ${hl} ${cx} ${hl} C${cx-fw*0.5} ${hl} ${cx-fw+2} ${hl-5} ${cx-fw+1.4} ${cy-4}Z`;H[6]=`<path d="${p}" fill="${HF}"/>`+tex(p,'cu',.9);}
  {const p=cap(3,hl,cy-5);const tw=st=>{let o='';for(let i=0;i<14;i++){const a=i/13;const x=cx-fw*0.9+a*fw*1.8;o+=`<path d="M${x.toFixed(1)} ${(hl+1).toFixed(1)} Q${(x+(a-0.5)*2).toFixed(1)} ${(top+3).toFixed(1)} ${(x+(a-0.5)*5).toFixed(1)} ${(top-1+Math.abs(a-0.5)*5).toFixed(1)}" stroke="${st}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;}return o;};
    H[7]=`<path d="${p}" fill="${HF}"/>${tw(hairC)}<g opacity=".7">${tw(`url(#cu${U})`)}</g>`;}
  {const p=cap(0.6,hl,cy-5);let rows='';for(let i=0;i<7;i++){const x=cx-fw*0.8+i*fw*0.27;rows+=`<path d="M${x.toFixed(1)} ${(hl+0.5).toFixed(1)} Q${(x+(x-cx)*0.08).toFixed(1)} ${(top+2).toFixed(1)} ${(x+(x-cx)*0.25).toFixed(1)} ${(top+0.5).toFixed(1)}" stroke="${hL}" stroke-width=".9" fill="none" opacity=".55" stroke-dasharray="1.4 .9"/>`;}
    H[8]=`<defs><clipPath id="cr${U}"><path d="${p}"/></clipPath></defs><path d="${p}" fill="${hairC}" opacity=".92"/><g clip-path="url(#cr${U})">${rows}</g>`;}
  {const p=`M${cx-fw-4} ${cy+8} C${cx-fw-7} ${top-6} ${cx+fw+7} ${top-6} ${cx+fw+4} ${cy+8} L${cx+fw} ${cy+6} C${cx+fw-1} ${hl-6} ${cx+fw*0.4} ${hl-2} ${cx+2} ${hl-3} Q${cx-fw*0.5} ${hl+2} ${cx-fw} ${cy+6}Z`;H[9]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.8);}
  {const p=cap(2,hl+3.2,cy-5);H[10]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.8)+`<path d="M${cx-fw*0.75} ${hl+3} L${cx+fw*0.75} ${hl+3}" stroke="${hD}" stroke-width="1.1" opacity=".7"/>`;}
  {const side=cap(0.2,hl+1,cy-5);const p=`M${cx-6} ${hl} C${cx-7} ${top-6} ${cx+7} ${top-6} ${cx+6} ${hl} Z`;H[11]=`<path d="${side}" fill="${hairC}" opacity=".35" filter="url(#bs${U})"/><path d="M${cx-7} ${hl+1} Q${cx-8} ${top-9} ${cx} ${top-10} Q${cx+8} ${top-9} ${cx+7} ${hl+1} Q${cx} ${hl-2} ${cx-7} ${hl+1}Z" fill="${HF}"/>`+tex(`M${cx-7} ${hl+1} Q${cx-8} ${top-9} ${cx} ${top-10} Q${cx+8} ${top-9} ${cx+7} ${hl+1}Z`,'sn',.7);}
  {const p=cap(1,hl-1,cy-5);H[12]=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.75);}
  {const p=`M${cx-fw-2.5} ${cy+1} C${cx-fw-5} ${top-6} ${cx+fw+5} ${top-6} ${cx+fw+2.5} ${cy+1} L${cx+fw-0.6} ${cy-1} C${cx+fw-1} ${hl-4} ${cx+fw*0.5} ${hl+1} ${cx} ${hl-1} C${cx-fw*0.45} ${hl+2} ${cx-fw+1} ${hl-4} ${cx-fw+0.6} ${cy-1}Z`;H[13]=`<path d="${p}" fill="${HF}"/>`+tex(p,'cu',.55)+tex(p,'sn',.4);}
  if(FEM){const p=fst<=1?`M${cx-fw-1.2} ${cy-1} C${cx-fw-2.5} ${top-6} ${cx+fw+2.5} ${top-6} ${cx+fw+1.2} ${cy-1} L${cx+fw-0.8} ${cy} C${cx+fw-1.2} ${hl-3} ${cx+fw*0.35} ${hl-3} ${cx-fw*0.15} ${hl+3.5} Q${cx-fw*0.6} ${hl+6} ${cx-fw+0.8} ${cy+1}Z`
      :`M${cx-fw-0.8} ${cy-5} C${cx-fw-1.6} ${top-3} ${cx+fw+1.6} ${top-3} ${cx+fw+0.8} ${cy-5} L${cx+fw-1.2} ${cy-4} C${cx+fw-2} ${hl-7} ${cx+fw*0.4} ${hl-1.5} ${cx+0.5} ${hl-2.5} C${cx-fw*0.4} ${hl-1.5} ${cx-fw+2} ${hl-7} ${cx-fw+1.2} ${cy-4}Z`;
    s+=`<path d="${p}" fill="${HF}"/>`+tex(p,'sn',.75)+(fst>=2?`<path d="M${cx+0.5} ${hl-2.3} Q${cx+1} ${top+2} ${cx} ${top-1}" stroke="${hD}" stroke-width=".7" fill="none" opacity=".6"/>`:'');}
  else s+=H[hair]||'';
  if(false)s+=`<path d="M${cx-fw-1} ${top+13} Q${cx} ${top+7} ${cx+fw+1} ${top+13} L${cx+fw+1} ${top+17} Q${cx} ${top+11} ${cx-fw-1} ${top+17}Z" fill="${o.bandColor||'#f8fafc'}"/>`;
  s+=`</g></g></svg>`;
  return s;
}
function pFace(p,size){const t=p.tm>=0?TEAMS[p.tm]:null;const kit=t&&typeof teamKit==='function'?teamKit(p.tm).h:null;return faceSvg(p.id,{size:size||36,age:p.age,color:t?t.color:'#64748b',kit,kind:p.jr?'junior':'player',nat:typeof pNat==='function'?pNat(p):p.nat});}
function sFace(st,size){return faceSvg(st.id,{size:size||40,age:st.age,color:TEAMS[SAVE.team].color,kind:'staff'});}
// stary wygląd trenera (przed v254) przeliczony na nowe listy
function lookMigr(L){if(!L||L.v2)return L;const M={hair:[0,1,2,3,4,5,9,11],hc:[0,1,2,3,4,6,9,10,11],skin:[0,1,2,4,5,7,8],ec:[0,2,3,4,5]};const o=Object.assign({},L,{v2:1});for(const k in M)if(o[k]!=null&&M[k][o[k]]!=null)o[k]=M[k][o[k]];return o;}
