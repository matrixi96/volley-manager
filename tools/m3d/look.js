// Wygląd postaci zgodny z portretem na karcie: karnacja, włosy, zarost. Bez tekstur z zewnątrz —
// skóra, usta, zarost i pasma włosów liczą się w shaderze z położenia punktu w pozie spoczynkowej (vBind, metry, y w górę, z do przodu).
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, MeshStandardMaterial, SkinnedMesh, Vector3 } from 'three';

const NOISE = `
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
function patch(m, key, uniforms, pars, body, rough) {
  m.userData.u = uniforms;
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind=position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBind;' + NOISE + pars)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + body);
    if (rough) sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough);
  };
  return m;
}

// punkty odniesienia na głowie — raz dla każdego modelu
const marks = new Map();
export function faceMarks(root, body) {
  if (marks.has(body)) return marks.get(body);
  const pos = (n) => root.getObjectByName(n).geometry.attributes.position;
  const box = (a, f) => {
    let lo = [9, 9, 9], hi = [-9, -9, -9];
    for (let i = 0; i < a.count; i++) {
      const p = [a.getX(i), a.getY(i), a.getZ(i)];
      if (f && !f(p)) continue;
      for (let c = 0; c < 3; c++) (lo[c] = Math.min(lo[c], p[c])), (hi[c] = Math.max(hi[c], p[c]));
    }
    return [lo, hi];
  };
  const [el, eh] = box(pos('eyes'), (p) => p[0] > 0), [tl, th] = box(pos('teeth')), B = pos('body');
  const top = box(B)[1][1], eye = [(el[0] + eh[0]) / 2, (el[1] + eh[1]) / 2, eh[2]];
  const my = (tl[1] + th[1]) / 2 - 0.004;
  const mz = box(B, (p) => Math.abs(p[1] - my) < 0.012 && Math.abs(p[0]) < 0.012)[1][2];
  const back = box(B, (p) => p[1] > top - 0.12)[0][2];
  const m = { top, eye, my, mz, mid: (back + eye[2]) / 2 - 0.004 };
  marks.set(body, m);
  return m;
}

// ---- skóra ----
const SKIN_PARS = `
uniform vec3 uSkin,uHairC,uEye;uniform vec4 uHead;uniform vec2 uMouth;uniform float uBeard,uScalp,uSeed,uLine,uRoot;
float hairLine(vec3 p){float zr=p.z-uHead.y;float d=mix(uLine,.150,smoothstep(.052,.012,zr));d=mix(d,.196,smoothstep(-.012,-.05,zr));
 float ear=smoothstep(.066,.074,abs(p.x))*smoothstep(-.035,-.022,zr)*(1.-smoothstep(.016,.03,zr));return mix(d,.104,ear);}`;
const SKIN_BODY = `{
 vec3 p=vBind;float ax=abs(p.x);float up=p.y-uEye.y;float fr=smoothstep(-.03,.03,p.z-uHead.y);
 float lum=dot(uSkin,vec3(.3,.6,.1));float pale=smoothstep(.12,.55,lum);
 vec3 c=uSkin*(.955+.09*vn(p*34.+uSeed))*(.975+.05*vn(p*300.));
 c=mix(c,c*vec3(1.1,.86,.82),.35*vn(p*7.+uSeed*3.)*pale);
 float cheek=exp(-(pow((ax-.05)/.021,2.)+pow((up+.045)/.024,2.)))*fr;
 float nose=exp(-(pow(ax/.017,2.)+pow((up+.05)/.017,2.)))*smoothstep(uMouth.y-.012,uMouth.y+.008,p.z);
 float ear=smoothstep(.071,.082,ax)*(1.-smoothstep(.028,.05,abs(up+.012)));
 float kn=smoothstep(.5,.9,vn(p*vec3(60.,18.,60.)))*0.;
 c=mix(c,c*vec3(1.1,.74,.70),clamp(cheek*.45+nose*.5+ear*.5+kn,0.,1.)*(.35+.65*pale));
 float orb=exp(-(pow((ax-uEye.x)/.021,2.)+pow((up+.001)/.0135,2.)))*fr;c*=mix(vec3(1.),vec3(.80,.71,.70),orb*.75);
 float under=exp(-(pow((ax-uEye.x)/.017,2.)+pow((up+.021)/.006,2.)))*fr;c*=1.-.10*under;
 // usta
 float my=p.y-uMouth.x;float bow=.0022*cos(ax*150.);float lh=my>0.?.0072+bow:.0088;float lx=ax/.0265;
 float lip=(1.-smoothstep(.72,1.05,lx*lx+pow(my/lh,2.)))*smoothstep(uMouth.y-.034,uMouth.y-.016,p.z);
 c=mix(c,mix(c*vec3(1.02,.66,.64),vec3(.36,.10,.10),.22),lip*.72);
 c*=1.-.45*(1.-smoothstep(.0004,.0019,abs(my+.0004)))*(1.-smoothstep(.022,.029,ax))*smoothstep(uMouth.y-.04,uMouth.y-.02,p.z);
 // zarost
 if(uBeard>.5&&up<.01&&up>-.2){float n=vn(p*vec3(620.,260.,620.)),m2=vn(p*70.);
  float t=clamp((ax-.026)/.046,0.,1.);float edge=uMouth.x+.007+t*t*.062+(m2-.5)*.006;
  float jaw=(1.-smoothstep(edge-.007,edge+.004,p.y))*smoothstep(uMouth.x-.088,uMouth.x-.066,p.y+(m2-.5)*.012)*smoothstep(-.012,.012,p.z-uHead.y+.028-ax*.0);
  float mu=(1.-smoothstep(.030,.037,ax))*smoothstep(uMouth.x+.0035,uMouth.x+.007,p.y)*(1.-smoothstep(uMouth.x+.020,uMouth.x+.0265,p.y+ax*.12))*fr;
  float go=(1.-smoothstep(.020,.028,ax))*(1.-smoothstep(uMouth.x-.009,uMouth.x-.005,p.y))*smoothstep(uMouth.x-.07,uMouth.x-.05,p.y)*fr;
  float side=(1.-smoothstep(.0265,.033,ax))*smoothstep(.024,.027,ax)*(1.-step(uMouth.x+.012,p.y))*smoothstep(uMouth.x-.04,uMouth.x-.02,p.y)*fr;
  float a=0.,k=.0;
  if(uBeard<1.5){a=max(jaw,mu);k=.34;}else if(uBeard<2.5){a=max(jaw,mu);k=.80;}else if(uBeard<3.5){a=go;k=.86;}
  else if(uBeard<4.5){a=mu;k=.9;}else if(uBeard<5.5){a=max(jaw,mu);k=.93;}else{a=max(max(go,mu),side);k=.88;}
  a*=1.-lip;float dens=uBeard<1.5?mix(.35,1.25,step(.52,n)):mix(.72,1.1,n);
  c=mix(c,uHairC*(.55+.95*n)*(.8+.45*m2)+c*(uBeard<1.5?.12:.05),clamp(a*k*dens,0.,.95));}
 // skóra głowy i nasada włosów
 {float d=uHead.x-p.y;float hl=hairLine(p)+(vn(p*150.)-.5)*.012;float a=1.-smoothstep(hl-.014,hl+.004,d);float n=vn(p*vec3(520.,300.,520.));
  c=mix(c,uHairC*uRoot*(.7+.6*n),clamp(a*uScalp*(uScalp>.6?mix(.75,1.15,n):1.),0.,.95));
  // łysina odbija światło, a pod skórą widać cień odrastających włosów
  c*=1.-.1*a*step(uScalp,.45);}
 diffuseColor.rgb=c;}`;
const SKIN_ROUGH = `{float up=vBind.y-uEye.y;float t=smoothstep(.02,.05,up)*step(up,.12)+.6*exp(-(pow(vBind.x/.012,2.)+pow((up+.045)/.03,2.)));roughnessFactor=mix(.60,.44,clamp(t,0.,1.)*step(-.2,up));}`;
// jasna skóra w mocnym świetle hali traci kolor, więc dostaje trochę ciepła
function litSkin(hex) {
  const c = new Color(hex), k = Math.max(0, Math.min(1, (c.r * 0.3 + c.g * 0.6 + c.b * 0.1 - 0.2) / 0.4));
  return c.setRGB(c.r * (1 - 0.1 * k), c.g * (1 - 0.23 * k), c.b * (1 - 0.32 * k));
}
// włosy przy skórze są ciemniejsze niż ich końce; bez tego jasny blondyn ostrzyżony na zero wygląda jak łysy manekin
function rootShade(look) {
  if (look.style > 1) return 1;
  const c = new Color(look.hair), l = c.r * 0.3 + c.g * 0.6 + c.b * 0.1;
  return look.style === 1 ? 1 - 0.5 * Math.min(1, l / 0.3) : 0.75;
}
export function skinMaterial(look, mk, seed) {
  const u = {
    uSkin: { value: litSkin(look.skin) },
    uHairC: { value: new Color(look.hair) },
    uEye: { value: new Vector3(...mk.eye) },
    uHead: { value: { x: mk.top, y: mk.mid, z: 0, w: 0, isVector4: true } },
    uMouth: { value: { x: mk.my, y: mk.mz, isVector2: true } },
    uBeard: { value: look.beard || 0 },
    uScalp: { value: SCALP[look.style] ?? 0.55 },
    uSeed: { value: (seed % 97) / 7 },
    uLine: { value: LINE[look.style] ?? 0.055 },
    uRoot: { value: rootShade(look) },
  };
  return patch(new MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), 'gsSkin', u, SKIN_PARS, SKIN_BODY, SKIN_ROUGH);
}

// ---- włosy: 14 fryzur z portretów ----
// 0 łysy, 1 na zero, 2 krótka, 3 przedziałek, 4 zaczes, 5 kręcone, 6 afro, 7 twisty, 8 warkoczyki, 9 długie, 10 grzywka, 11 irokez, 12 kok, 13 falowane
const SCALP = [0.34, 0.95, 0.6, 0.55, 0.6, 0.7, 0.8, 0.85, 0.85, 0.5, 0.5, 0.72, 0.8, 0.55];
const LINE = [0.055, 0.056, 0.052, 0.05, 0.048, 0.05, 0.05, 0.05, 0.05, 0.05, 0.06, 0.05, 0.05, 0.05];
const MESH = { 2: 3, 3: 0, 4: 2, 10: 1, 13: 0 }; // fryzury z gotowych siatek modelu
const HAIR_PARS = 'uniform vec3 uHairC;uniform vec4 uHead;uniform float uCurl;';
const HAIR_BODY = `{
 vec3 q=vec3(vBind.x,uHead.x-vBind.y,vBind.z-uHead.y);float a=atan(q.x,q.z+.02);
 float s=vn(vec3(a*30.,length(q.xz)*40.,q.y*12.)),f=vn(vec3(a*95.,q.y*22.,length(q.xz)*110.)),g=vn(vec3(a*230.,q.y*40.,length(q.xz)*240.));
 float k=uCurl>.5?vn(vBind*150.)*.45+vn(vBind*300.)*.55:s*.4+f*.35+g*.25;
 k=uCurl>.5?k*.62+.24:clamp((k-.5)*1.7+.5,0.,1.);
 diffuseColor.rgb=uHairC*(.34+1.15*k);
 diffuseColor.rgb*=mix(.72,1.08,smoothstep(.16,.02,q.y));}`;
const HAIR_ROUGH = 'roughnessFactor=uCurl>.5?.9:.62;';
export function hairMaterial(look, mk, curl) {
  const u = { uHairC: { value: new Color(look.hair).multiplyScalar(look.style === 1 ? rootShade(look) * 1.25 : 1) }, uHead: { value: { x: mk.top, y: mk.mid, z: 0, w: 0, isVector4: true } }, uCurl: { value: curl ? 1 : 0 } };
  return patch(new MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, side: DoubleSide }), 'gsHair', u, HAIR_PARS, HAIR_BODY, HAIR_ROUGH);
}
// powłoka z włosów: skóra głowy odsunięta o grubość liczoną w każdym wierzchołku (na brzegach wchodzi pod skórę, więc krawędź jest gładka)
function shell(bodyMesh, thick, material) {
  const g = bodyMesh.geometry, P = g.attributes.position, N = g.attributes.normal, I = (g.userData.full || g.index).array;
  const t = new Float32Array(P.count);
  for (let i = 0; i < P.count; i++) t[i] = thick(P.getX(i), P.getY(i), P.getZ(i));
  const map = new Map(), idx = [];
  const use = (v) => (map.has(v) ? map.get(v) : (map.set(v, map.size), map.size - 1));
  for (let k = 0; k < I.length; k += 3) if (t[I[k]] > 0 || t[I[k + 1]] > 0 || t[I[k + 2]] > 0) idx.push(use(I[k]), use(I[k + 1]), use(I[k + 2]));
  if (!idx.length) return null;
  const o = new BufferGeometry(), vs = [...map.keys()], pos = [];
  for (const v of vs) {
    const h = t[v] > 0 ? t[v] : -0.004;
    pos.push(P.getX(v) + N.getX(v) * h, P.getY(v) + N.getY(v) * h, P.getZ(v) + N.getZ(v) * h);
  }
  o.setAttribute('position', new Float32BufferAttribute(pos, 3));
  for (const n of ['skinIndex', 'skinWeight']) {
    const a = g.attributes[n], arr = new a.array.constructor(vs.length * 4);
    vs.forEach((v, i) => arr.set(a.array.subarray(v * 4, v * 4 + 4), i * 4));
    o.setAttribute(n, new BufferAttribute(arr, 4, a.normalized));
  }
  o.setIndex(idx);
  o.computeVertexNormals();
  const m = new SkinnedMesh(o, material);
  m.bind(bodyMesh.skeleton, bodyMesh.bindMatrix);
  m.frustumCulled = false;
  m.castShadow = false;
  m.receiveShadow = true;
  return m;
}
const smooth = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const wob = (x, y, z, f) => Math.sin(x * f + 1.3) * Math.sin(y * f * 1.1 + 0.4) * Math.sin(z * f * 0.93 + 2.1);
// 1 wewnątrz linii włosów, 0 poza nią (ten sam kształt co w shaderze skóry)
function scalpMask(mk, line, x, y, z) {
  const d = mk.top - y, zr = z - mk.mid, ax = Math.abs(x);
  let l = line + (0.15 - line) * smooth(0.052, 0.012, zr);
  l += (0.196 - l) * smooth(-0.012, -0.05, zr);
  const ear = smooth(0.066, 0.074, ax) * smooth(-0.035, -0.022, zr) * (1 - smooth(0.016, 0.03, zr));
  l += (0.104 - l) * ear;
  return 1 - smooth(l - 0.022, l + 0.002, d);
}
// dodaje fryzurę i zarost do postaci; zwraca siatki do ustawienia poziomu szczegółowości
export function dressHead(root, bodyMesh, look, mk) {
  const out = [];
  const st = look.style ?? 2, use = MESH[st];
  const mats = hairMaterial(look, mk, false);
  for (let i = 0; i < 4; i++) {
    const h = root.getObjectByName('hair_' + i);
    if (!h) continue;
    h.visible = i === use;
    h.material = mats;
  }
  const line = LINE[st] ?? 0.05;
  const mask = (x, y, z) => scalpMask(mk, line, x, y, z);
  let f = null, curl = false;
  // na zero: cienka warstwa krótkich włosów, żeby głowa miała włosy także w zarysie
  if (st === 1) (f = (x, y, z) => mask(x, y, z) * (0.0032 + 0.0012 * smooth(0.1, 0.01, mk.top - y))), (curl = true);
  if (st === 5) (f = (x, y, z) => mask(x, y, z) * (0.017 + 0.009 * smooth(0.12, 0.02, mk.top - y) + 0.006 * wob(x, y, z, 190))), (curl = true);
  if (st === 6) (f = (x, y, z) => mask(x, y, z) * (0.046 + 0.018 * smooth(0.14, 0, mk.top - y) + 0.004 * wob(x, y, z, 230))), (curl = true);
  if (st === 7) (f = (x, y, z) => mask(x, y, z) * (0.012 + 0.012 * Math.max(0, wob(x, y, z, 260)) + 0.008 * smooth(0.1, 0.01, mk.top - y))), (curl = true);
  if (st === 8) f = (x, y, z) => mask(x, y, z) * (0.004 + 0.006 * Math.abs(Math.sin(x * 210)));
  if (st === 9) f = (x, y, z) => Math.max(mask(x, y, z), smooth(-0.005, -0.03, z - mk.mid) * (1 - smooth(0.22, 0.27, mk.top - y))) * (0.016 + 0.005 * Math.sin(x * 160));
  if (st === 11) f = (x, y, z) => mask(x, y, z) * (0.001 + 0.03 * (1 - smooth(0.014, 0.026, Math.abs(x))));
  if (st === 12) f = (x, y, z) => mask(x, y, z) * (0.006 + 0.034 * (1 - smooth(0.012, 0.03, Math.hypot(x, z - mk.mid + 0.045, (mk.top - y - 0.012) * 0.6))));
  if (f) {
    const m = shell(bodyMesh, f, curl ? hairMaterial(look, mk, true) : mats);
    if (m) (m.userData.hair = true), root.add(m), out.push(m);
  }
  if (look.beard === 5 || look.beard === 2) {
    const full = look.beard === 5;
    const b = shell(
      bodyMesh,
      (x, y, z) => {
        const ax = Math.abs(x), t = Math.max(0, Math.min(1, (ax - 0.026) / 0.046)), edge = mk.my - 0.002 + t * t * 0.055;
        if (y > edge || y < mk.my - 0.082 || z < mk.mid - 0.012) return 0;
        const lip = 1 - smooth(0.018, 0.03, Math.hypot(ax * 0.75, (y - mk.my) * 1.6));
        const w = smooth(edge, edge - 0.02, y) * smooth(mk.my - 0.082, mk.my - 0.06, y) * (1 - lip) * smooth(mk.mid - 0.012, mk.mid + 0.012, z);
        return w * (full ? 0.0085 : 0.0035) * (1 + 0.35 * wob(x, y, z, 330));
      },
      mats,
    );
    if (b) root.add(b), out.push(b);
  }
  return out;
}

// ---- koszulka: nadruk, lamówka przy dekolcie i rękawach, drobny splot materiału ----
export function shirtMaterial(map, trim) {
  const m = new MeshStandardMaterial({ map, roughness: 0.74 });
  const u = { uTrim: { value: new Color(trim) } };
  m.userData.u = u;
  m.customProgramCacheKey = () => 'gsShirt';
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aEdge;varying float vEdge;varying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge=aEdge;vBind=position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vEdge;varying vec3 vBind;uniform vec3 uTrim;' + NOISE)
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb=mix(uTrim,diffuseColor.rgb,smoothstep(.0125,.0145,vEdge));diffuseColor.rgb*=.93+.10*vn(vBind*vec3(14.,9.,14.))+.03*vn(vBind*520.);');
  };
  return m;
}
