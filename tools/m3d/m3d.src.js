// Mecz 3D Golden Set. Budowanie: patrz build.mjs w tym folderze.
// Układ: x od 0 do 18 wzdłuż boiska, y w górę, z od 0 do 9 w poprzek, siatka na x = 9.
import { runFeet, HIT, JUMP, LAG, RUNUP, clasp, pathAt, platformPoint, stepFeet } from './ruchy.js';
import {
  Vector3,
  MeshStandardMaterial,
  Color,
  Mesh,
  Quaternion,
  MeshBasicMaterial,
  BoxGeometry,
  PlaneGeometry,
  Float32BufferAttribute,
  Matrix4,
  InstancedBufferAttribute,
  SRGBColorSpace,
  Scene,
  HemisphereLight,
  DirectionalLight,
  RepeatWrapping,
  InstancedMesh,
  DoubleSide,
  BufferGeometry,
  WebGLRenderTarget,
  WebGLRenderer,
  PCFShadowMap,
  ACESFilmicToneMapping,
  NoToneMapping,
  Fog,
  PMREMGenerator,
  PerspectiveCamera,
  SpotLight,
  CanvasTexture,
  NoColorSpace,
  CylinderGeometry,
  SphereGeometry,
  MeshPhysicalMaterial,
  Uint16BufferAttribute,
  SkinnedMesh,
  Group,
  BufferAttribute,
  AnimationMixer,
  OrthographicCamera,
  InstancedBufferGeometry,
  Vector2,
  ShaderMaterial,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { posOn, runTo, smoothPose, spinBall, bounce } from './motion.js';
import { makeHall } from './hall.js';
import { fitShorts, closeSeams } from './shorts.js';
import { faceMarks, skinMaterial, dressHead, shirtMaterial } from './look.js';
import { JOY_ARMS, JOY_BODY, reactions } from './joy.js';
import { view, SHOTS, heroShot, heroCam, story, AFTER, sideShot, sideCam } from './director.js';
import { buildStep, buildGeometry, headScale } from './sylwetka.js';
import { QUALITY, loadLod, prepareBody, setLevels, shirtLevels, attach, pickLevel } from './lod.js';

var lerp = (n, e, t) => n + (e - n) * t;
var clamp = (n, e, t) => Math.max(e, Math.min(t, n));
var easeInOut = (n) => (n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2);
var rngState = 7;
var rng = () => (rngState = (rngState * 16807) % 2147483647) / 2147483647;
var glCanvas = document.createElement('canvas');
glCanvas.className = 'm3dgl';
var hudCanvas = document.createElement('canvas');
hudCanvas.className = 'm3dov';
var hud = hudCanvas.getContext('2d');
glCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
hudCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
var renderer = new WebGLRenderer({
  canvas: glCanvas,
  antialias: true,
});
var quality = QUALITY.high;
var pixelRatio = () => Math.min(quality.pr, devicePixelRatio || 1);
renderer.setPixelRatio(pixelRatio());
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
renderer.outputColorSpace = SRGBColorSpace;
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
var scene = new Scene();
scene.background = new Color(329485);
scene.fog = new Fog(329485, 40, 90);
var pmrem = new PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
var camera = new PerspectiveCamera(38, 16 / 9, 0.1, 220);
var viewW = 0;
var viewH = 0;
function resizeView() {
  let n = glCanvas.parentElement;
  if (!n) {
    return;
  }
  let e = n.clientWidth || 800;
  let t = n.clientHeight || 450;
  if (e === viewW && t === viewH) {
    return;
  }
  viewW = e;
  viewH = t;
  renderer.setSize(e, t, false);
  let i = pixelRatio();
  hudCanvas.width = e * i;
  hudCanvas.height = t * i;
  camera.aspect = e / t;
  camera.updateProjectionMatrix();
}
var sky = new HemisphereLight(13621503, 2760728, 0.55);
scene.add(sky);
var sun = new DirectionalLight(16774114, 2.4);
sun.position.set(14, 30, 12);
sun.target.position.set(9, 0, 4.5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -15,
  right: 15,
  top: 11,
  bottom: -11,
  near: 5,
  far: 70,
});
sun.shadow.bias = -3e-4;
sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);
for (let [n, e] of [
  [3, -3],
  [15, -3],
  [3, 12],
  [15, 12],
]) {
  let t = new SpotLight(16773590, 38, 40, 0.6, 0.8, 1.6);
  t.position.set(n, 14, e);
  t.target.position.set(lerp(n, 9, 0.5), 0, 4.5);
  scene.add(t, t.target);
}
function canvasTexture(n, e, t, i) {
  let s = document.createElement('canvas');
  s.width = n;
  s.height = e;
  t(s.getContext('2d'), n, e);
  let r = new CanvasTexture(s);
  r.colorSpace = SRGBColorSpace;
  r.anisotropy = 8;
  if (i) {
    r.wrapS = r.wrapT = RepeatWrapping;
  }
  r.userData.canvas = s;
  return r;
}
var mat = (n, e = {}) =>
  new MeshStandardMaterial(
    Object.assign(
      {
        color: n,
        roughness: 0.8,
      },
      e,
    ),
  );
function addBox(n, e, t, i, s, r, o, a = scene) {
  let l = new Mesh(new BoxGeometry(n, e, t), i);
  l.position.set(s, r, o);
  l.castShadow = false;
  l.receiveShadow = true;
  a.add(l);
  return l;
}
var floorGrain = canvasTexture(
  512,
  512,
  (n, e, t) => {
    n.fillStyle = '#808080';
    n.fillRect(0, 0, e, t);
    for (let i = 0; i < 9e3; i++) {
      let s = 110 + Math.random() * 40;
      n.fillStyle = `rgb(${s},${s},${s})`;
      n.fillRect(Math.random() * e, Math.random() * t, 1 + Math.random() * 2, 1);
    }
  },
  true,
);
floorGrain.repeat.set(12, 6);
floorGrain.colorSpace = NoColorSpace;
// rysunek podłogi, płytka 4 × 4 m: w małej sali klepki parkietu, w większych gładka wykładzina z lekkim śladem użytkowania
var floorPlank = canvasTexture(
  1024,
  1024,
  (n, e, t) => {
    let r = mulberry(11);
    let rows = 36;
    let h = t / rows;
    for (let y = 0; y < rows; y++) {
      let x = -r() * 420;
      while (x < e) {
        let w = 190 + r() * 260;
        let v = 224 + r() * 31;
        n.fillStyle = `rgb(${v},${v - 3},${v - 7})`;
        n.fillRect(x, y * h, w, h);
        n.fillStyle = 'rgba(60,40,20,.05)';
        for (let k = 0; k < 5; k++) {
          n.fillRect(x, y * h + r() * h, w, 1);
        }
        n.fillStyle = 'rgba(40,25,10,.28)';
        n.fillRect(x, y * h, 1.5, h);
        x += w;
      }
      n.fillStyle = 'rgba(40,25,10,.2)';
      n.fillRect(0, y * h, e, 1.2);
    }
  },
  true,
);
var floorSport = canvasTexture(
  1024,
  1024,
  (n, e, t) => {
    let r = mulberry(5);
    n.fillStyle = '#f6f6f6';
    n.fillRect(0, 0, e, t);
    for (let k = 0; k < 70; k++) {
      let x = r() * e;
      let y = r() * t;
      let q = 60 + r() * 170;
      let g = n.createRadialGradient(x, y, 0, x, y, q);
      let c = k % 2 ? '255,255,255' : '205,205,205';
      g.addColorStop(0, `rgba(${c},.16)`);
      g.addColorStop(1, `rgba(${c},0)`);
      n.fillStyle = g;
      n.fillRect(x - q, y - q, 2 * q, 2 * q);
    }
    // smugi po butach
    for (let k = 0; k < 26; k++) {
      n.strokeStyle = 'rgba(70,70,70,.09)';
      n.lineWidth = 1.5 + r() * 2.5;
      n.beginPath();
      let x = r() * e;
      let y = r() * t;
      n.moveTo(x, y);
      n.quadraticCurveTo(x + r() * 50 - 25, y + r() * 50 - 25, x + r() * 90 - 45, y + r() * 90 - 45);
      n.stroke();
    }
  },
  true,
);
function mulberry(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
var matGround = mat(1185830, {
  roughness: 0.9,
});
addBox(90, 0.1, 70, matGround, 9, -0.05, 4.5);
// mapa ziarna ma średnio 0,5, więc rzeczywista chropowatość to połowa tej liczby;
// specularIntensity gasi białe plamy od reflektorów, a odbicie lamp, band i trybun daje obraz hali (hallShine)
var floorMat = (color, su, sv) => {
  let maps = [floorPlank, floorSport].map((t) => {
    let c = t.clone();
    c.repeat.set(su / 4, sv / 4);
    c.needsUpdate = true;
    return c;
  });
  let m = new MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0, roughnessMap: floorGrain, specularIntensity: 0.3, map: maps[1] });
  m.userData.maps = maps;
  return m;
};
var matOut = floorMat(2055326, 26, 17);
var floorOut = addBox(26, 0.004, 17, matOut, 9, 0.002, 4.5);
var matCourt = floorMat(13594419, 18, 9);
addBox(18, 0.004, 9, matCourt, 9, 0.006, 4.5);
var matLine = new MeshStandardMaterial({
  color: 16777215,
  roughness: 0.5,
});
for (let [n, e, t, i] of [
  [0, 4.5, 0.05, 9.05],
  [18, 4.5, 0.05, 9.05],
  [9, 0, 18.05, 0.05],
  [9, 9, 18.05, 0.05],
  [9, 4.5, 0.05, 9],
  [6, 4.5, 0.05, 9],
  [12, 4.5, 0.05, 9],
]) {
  addBox(t, 0.004, i, matLine, n, 0.01, e);
}
var tmpM4 = new Matrix4();
var tmpQ = new Quaternion();
var ONE = new Vector3(1, 1, 1);
var tmpV = new Vector3();
var crowd = null;
function tickCrowd(n) {
  if (crowd) {
    crowd.tick(n);
  }
}
var boardTex = canvasTexture(512, 256, () => {});
var matBoard = new MeshBasicMaterial({
  map: boardTex,
});
// hala gospodarza; przebudowa tylko wtedy, gdy zmieni się opis (nowy mecz)
var hall = null;
var hallKey = '';
function setHall(cfg) {
  const key = JSON.stringify(cfg);
  if (hall && key === hallKey) {
    return;
  }
  hallKey = key;
  if (hall) {
    hall.dispose();
  }
  hall = makeHall(cfg, matBoard);
  hall.cfg = cfg;
  scene.add(hall.root);
  const [col, warm] = cfg.floor || ['#1f5c9e', '#cf6f33'];
  matOut.color.set(col);
  matCourt.color.set(warm);
  hallShine(cfg.kind);
  scene.background.set(cfg.kind === 'small' ? '#2a3038' : '#05070d');
  scene.fog.color.copy(scene.background);
  sky.intensity = cfg.kind === 'small' ? 0.85 : cfg.kind === 'big' ? 0.45 : 0.55;
  if (crowd) {
    crowd.fill();
  }
}
// obraz hali odbity w podłodze: jedno zdjęcie dookoła po zbudowaniu hali, rozmyte tak jak chropowatość podłogi
var shine = null;
function hallShine(kind) {
  let tmp = new Scene();
  tmp.background = scene.background;
  tmp.add(new HemisphereLight(0xdfe8f5, 0x30363f, 0.9));
  tmp.add(hall.root);
  let lamps = hall.lamps;
  let c = lamps.color.clone();
  lamps.color.multiplyScalar(5);
  let old = shine;
  shine = pmrem.fromScene(tmp, 0.012, 0.1, 120, { size: 256, position: new Vector3(9, 1.6, 4.5) });
  lamps.color.copy(c);
  scene.add(hall.root); // wraca z tymczasowej sceny na swoje miejsce
  if (old) {
    old.dispose();
  }
  for (let m of [matOut, matCourt]) {
    m.envMap = shine.texture;
    m.envMapIntensity = kind === 'small' ? 3.2 : 5.5;
    m.map = m.userData.maps[kind === 'small' ? 0 : 1];
    m.needsUpdate = true;
  }
}
var lastScore = '';
function drawScoreboard(n) {
  let e = JSON.stringify(n);
  if (e === lastScore) {
    return;
  }
  lastScore = e;
  let t = boardTex.userData.canvas.getContext('2d');
  t.fillStyle = '#04060b';
  t.fillRect(0, 0, 512, 256);
  t.strokeStyle = '#ffb020';
  t.lineWidth = 6;
  t.strokeRect(6, 6, 500, 244);
  t.font = '900 46px system-ui,Arial';
  t.textAlign = 'center';
  t.textBaseline = 'middle';
  t.fillStyle = n.c0 || '#38bdf8';
  t.fillText(n.n0 || '', 110, 70, 170);
  t.fillStyle = n.c1 || '#facc15';
  t.fillText(n.n1 || '', 402, 70, 170);
  t.fillStyle = '#fff';
  t.font = '900 96px system-ui,Arial';
  t.fillText((n.p0 ?? 0) + ' : ' + (n.p1 ?? 0), 256, 150);
  t.font = '700 28px system-ui,Arial';
  t.fillStyle = '#94a3b8';
  t.fillText('SET ' + (n.set || 1) + '   ' + (n.s0 ?? 0) + ':' + (n.s1 ?? 0), 256, 222);
  boardTex.needsUpdate = true;
}
var netTexture = canvasTexture(
  1024,
  128,
  (n, e, t) => {
    n.clearRect(0, 0, e, t);
    n.strokeStyle = '#0d0d0d';
    n.lineWidth = 2.2;
    for (let i = 0; i <= e; i += 13) {
      n.beginPath();
      n.moveTo(i, 0);
      n.lineTo(i, t);
      n.stroke();
    }
    for (let i = 0; i <= t; i += 13) {
      n.beginPath();
      n.moveTo(0, i);
      n.lineTo(e, i);
      n.stroke();
    }
  },
  true,
);
netTexture.repeat.set(1.94, 1);
var matNet = new MeshStandardMaterial({
  map: netTexture,
  transparent: true,
  alphaTest: 0.3,
  side: DoubleSide,
  roughness: 0.9,
});
var net = new Mesh(new PlaneGeometry(9.9, 0.95), matNet);
net.position.set(9, 1.905, 4.5);
net.rotation.y = Math.PI / 2;
net.castShadow = true;
scene.add(net);
var matTape = mat(16119285, {
  roughness: 0.6,
});
addBox(0.03, 0.07, 9.95, matTape, 9, 2.4, 4.5);
addBox(0.03, 0.05, 9.95, matTape, 9, 1.44, 4.5);
for (let n of [0, 9]) {
  for (let e = 0; e < 18; e++) {
    let t = addBox(0.02, 0.1, 0.02, mat(e % 2 ? 16777215 : 15680580), 9, 1.5 + e * 0.1, n);
    t.castShadow = true;
  }
}
var matPost = mat(12633808, {
  metalness: 0.6,
  roughness: 0.35,
});
for (let n of [-1, 10]) {
  let e = new Mesh(new CylinderGeometry(0.06, 0.06, 2.6, 16), matPost);
  e.position.set(9, 1.3, n);
  e.castShadow = true;
  scene.add(e);
}
{
  let n = mat(3884894, {
    metalness: 0.4,
    roughness: 0.5,
  });
  let e = mat(5661306);
  for (let [t, i] of [
    [-0.3, -0.3],
    [0.3, -0.3],
    [-0.3, 0.3],
    [0.3, 0.3],
  ]) {
    addBox(0.05, 1.38, 0.05, n, 9 + t, 0.69, -1.62 + i);
  }
  addBox(0.75, 0.06, 0.75, e, 9, 1.38, -1.62);
  addBox(0.75, 0.04, 0.04, n, 9, 2.15, -1.27);
  addBox(0.04, 0.8, 0.04, n, 8.64, 1.78, -1.27);
  addBox(0.04, 0.8, 0.04, n, 9.36, 1.78, -1.27);
  for (let t = 0; t < 4; t++) {
    addBox(0.6, 0.04, 0.2, e, 9, 0.3 + t * 0.3, -2.05 - t * 0);
  }
  addBox(0.04, 1.4, 0.04, n, 8.7, 0.7, -2.12);
  addBox(0.04, 1.4, 0.04, n, 9.3, 0.7, -2.12);
}
for (let n of [4.5, 13.5]) {
  addBox(4, 0.44, 0.45, mat(2831429), n, 0.22, -2.6);
  addBox(4, 0.6, 0.08, mat(2831429), n, 0.5, -2.85);
}
var ballTexture = canvasTexture(512, 256, (n, e, t) => {
  let i = ['#f5c518', '#1d4ed8', '#f8fafc'];
  for (let s = 0; s < 6; s++) {
    n.fillStyle = i[s % 3];
    n.beginPath();
    n.moveTo(0, (s * t) / 6);
    for (let r = 0; r <= e; r += 8) {
      n.lineTo(r, (s * t) / 6 + Math.sin((r / e) * Math.PI * 4) * 14);
    }
    n.lineTo(e, t);
    n.lineTo(0, t);
    n.fill();
  }
});
var ball = new Mesh(
  new SphereGeometry(0.105, 32, 20),
  new MeshStandardMaterial({
    map: ballTexture,
    roughness: 0.45,
  }),
);
ball.castShadow = true;
scene.add(ball);
// ślad piłki: wstążka zwrócona do kamery, z ostatnich 0,2 s lotu (tak samo długa przy 30 i przy 144 klatkach)
var TRAIL_N = 24;
var TRAIL_T = 0.2;
var trailGeo = new BufferGeometry();
trailGeo.setAttribute('position', new Float32BufferAttribute(new Float32Array(TRAIL_N * 6), 3));
trailGeo.setAttribute('color', new Float32BufferAttribute(new Float32Array(TRAIL_N * 8), 4));
{
  let idx = [];
  for (let k = 0; k < TRAIL_N - 1; k++) {
    idx.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2);
  }
  trailGeo.setIndex(idx);
}
var trail = new Mesh(
  trailGeo,
  new MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    toneMapped: false,
  }),
);
trail.frustumCulled = false;
scene.add(trail);
var vT = new Vector3();
var vU = new Vector3();
function drawTrail() {
  let P = trailGeo.attributes.position;
  let C = trailGeo.attributes.color;
  let n = trailPts.length;
  let far = camera.position.distanceTo(ball.position);
  let base = 0.075 * ball.scale.x;
  for (let k = 0; k < TRAIL_N; k++) {
    let p = trailPts[Math.min(k, n - 1)];
    let q = trailPts[Math.min(k + 1, n - 1)];
    let o = q === p && n > 1 ? trailPts[n - 2] : p;
    vT.set(q.p[0] - o.p[0], q.p[1] - o.p[1], q.p[2] - o.p[2]);
    let speed = vT.length() / Math.max(1e-4, q.t - o.t);
    vU.set(camera.position.x - p.p[0], camera.position.y - p.p[1], camera.position.z - p.p[2]);
    vT.cross(vU).normalize();
    let age = clamp(1 - (clock - p.t) / TRAIL_T, 0, 1);
    let w = base * (0.25 + 0.75 * age);
    P.setXYZ(k * 2, p.p[0] + vT.x * w, p.p[1] + vT.y * w, p.p[2] + vT.z * w);
    P.setXYZ(k * 2 + 1, p.p[0] - vT.x * w, p.p[1] - vT.y * w, p.p[2] - vT.z * w);
    // wolna piłka (wystawa) prawie nie zostawia śladu, mocny atak wyraźny; z bliska ślad znika
    let a = age * age * clamp((speed - 4) / 14, 0, 1) * 0.55 * clamp((far - 4) / 8, 0, 1);
    C.setXYZW(k * 2, 1, 0.96, 0.8, a);
    C.setXYZW(k * 2 + 1, 1, 0.96, 0.8, a);
  }
  P.needsUpdate = true;
  C.needsUpdate = true;
}
var trailPts = [];
var gltf = new GLTFLoader();
var baseUrl = './';
function loadGlb(n) {
  return new Promise((e, t) => gltf.load(baseUrl + n, e, undefined, t));
}
var HAIR_COLORS = [1841431, 2957078, 4862498, 7031342, 9268040, 13148517];
var vtx = new Vector3();
function skinnedPositions(n) {
  let e = n.geometry.attributes.position;
  let t = e.count;
  let i = new Float32Array(t * 3);
  n.skeleton.update();
  for (let s = 0; s < t; s++) {
    vtx.fromBufferAttribute(e, s);
    n.applyBoneTransform(s, vtx);
    vtx.applyMatrix4(n.matrixWorld);
    i[s * 3] = vtx.x;
    i[s * 3 + 1] = vtx.y;
    i[s * 3 + 2] = vtx.z;
  }
  return i;
}
function buildOverlay(n, e, t, i, s, r) {
  let o = n.geometry;
  let a = o.userData.full ? o.userData.full.array : o.index ? o.index.array : null; /* pełna lista trójkątów, bez uproszczeń */
  let l = o.attributes.position;
  let c = o.attributes.normal;
  let h = o.attributes.skinIndex;
  let u = o.attributes.skinWeight;
  let d = a ? a.length / 3 : l.count / 3;
  let f = [];
  let _ = [];
  let y = [];
  let m = [];
  let p = (v, S) => (a ? a[v * 3 + S] : v * 3 + S);
  for (let v = 0; v < d; v++) {
    let S = p(v, 0);
    let E = p(v, 1);
    let g = p(v, 2);
    let x = (e[S * 3] + e[E * 3] + e[g * 3]) / 3;
    let L = (e[S * 3 + 1] + e[E * 3 + 1] + e[g * 3 + 1]) / 3;
    let A = (e[S * 3 + 2] + e[E * 3 + 2] + e[g * 3 + 2]) / 3;
    if (r) {
      let P = [e[S * 3 + 1], e[E * 3 + 1], e[g * 3 + 1]];
      if (Math.max(...P) <= r.lo || Math.min(...P) >= r.hi) {
        continue;
      }
    }
    let C = t(x, L, A);
    if (C === false || C == null) {
      continue;
    }
    let R = [S, E, g].map((P) => ({
      y: e[P * 3 + 1],
      q: new Vector3().fromBufferAttribute(l, P),
      n: new Vector3().fromBufferAttribute(c, P),
      v: P,
    }));
    if (r) {
      let P = (N, z, D) => {
        let K = [];
        for (let k = 0; k < N.length; k++) {
          let q = N[k];
          let j = N[(k + 1) % N.length];
          let de = z(q.y);
          let ae = z(j.y);
          if (de) {
            K.push(q);
          }
          if (de !== ae) {
            let Z = (D - q.y) / (j.y - q.y);
            K.push({
              y: D,
              q: q.q.clone().lerp(j.q, Z),
              n: q.n.clone().lerp(j.n, Z),
              v: Z < 0.5 ? q.v : j.v,
            });
          }
        }
        return K;
      };
      R = P(R, (N) => N >= r.lo, r.lo);
      if (R.length >= 3) {
        R = P(R, (N) => N <= r.hi, r.hi);
      }
    }
    if (R.length < 3) {
      continue;
    }
    let O = typeof C == 'number' ? C : i;
    for (let P = 1; P + 1 < R.length; P++) {
      for (let N of [R[0], R[P], R[P + 1]]) {
        let z = N.n.clone().normalize();
        let D = N.v;
        f.push(N.q.x + z.x * O, N.q.y + z.y * O, N.q.z + z.z * O);
        _.push(z.x, z.y, z.z);
        y.push(h.getX(D), h.getY(D), h.getZ(D), h.getW(D));
        m.push(u.getX(D), u.getY(D), u.getZ(D), u.getW(D));
      }
    }
  }
  let T = new BufferGeometry();
  T.setAttribute('position', new Float32BufferAttribute(f, 3));
  T.setAttribute('normal', new Float32BufferAttribute(_, 3));
  T.setAttribute('skinIndex', new Uint16BufferAttribute(y, 4));
  T.setAttribute('skinWeight', new Float32BufferAttribute(m, 4));
  let w = new SkinnedMesh(T, s);
  w.bind(n.skeleton, n.bindMatrix);
  w.castShadow = false;
  w.frustumCulled = false;
  return w;
}
var bodyGlbs = [];
var clips = [];
var clipByName = {};
var clipCache = {};
function clipsForBody(n, e) {
  if (clipCache[n]) {
    return clipCache[n];
  }
  let t = 0;
  e.traverse((l) => {
    if (l.userData && l.userData.legDy) {
      t = l.userData.legDy;
    }
  });
  if (!t) {
    return (clipCache[n] = clips);
  }
  let i = e.getObjectByName('pelvis');
  e.updateMatrixWorld(true);
  let s = new Quaternion();
  let r = new Vector3();
  let o = new Vector3();
  i.parent.matrixWorld.decompose(o, s, r);
  let a = new Vector3(0, 1, 0).applyQuaternion(s.invert()).multiplyScalar(t / r.y);
  return (clipCache[n] = clips.map((l) => {
    let c = l.clone();
    for (let h of c.tracks) {
      if (/pelvis\.position$/.test(h.name)) {
        let u = h.values;
        for (let d = 0; d < u.length; d += 3) {
          u[d] += a.x;
          u[d + 1] += a.y;
          u[d + 2] += a.z;
        }
      }
    }
    return c;
  }));
}
// Odległość wierzchołków koszulki od dekoltu i rękawów (z niej powstaje kolorowa lamówka).
// Koszulka to dwa zszyte płaty (przód i tył) o własnej grubości: brzeg płatu to ostra krawędź,
// a otwór na szyję lub rękę jest tam, gdzie drugi płat jest daleko.
var shirtEdges = new Map();
function shirtEdge(mesh, body) {
  if (shirtEdges.has(body)) {
    return shirtEdges.get(body);
  }
  const g = mesh.geometry;
  const P = g.attributes.position.array;
  const count = P.length / 3;
  const I = (g.userData.full || g.index).array;
  const panel = Array.from({ length: count }, (_, v) => v);
  const root = (v) => {
    while (panel[v] !== v) {
      panel[v] = panel[panel[v]];
      v = panel[v];
    }
    return v;
  };
  const at = (v) => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]];
  const gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const sides = new Map();
  let lo = 1e9;
  for (let k = 0; k < I.length; k += 3) {
    const [a, b, c] = [I[k], I[k + 1], I[k + 2]];
    const [p, q, r] = [at(a), at(b), at(c)];
    const u = q.map((x, i) => x - p[i]);
    const w = r.map((x, i) => x - p[i]);
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const len = Math.hypot(...n) || 1;
    panel[root(a)] = root(b);
    panel[root(b)] = root(c);
    lo = Math.min(lo, p[1], q[1], r[1]);
    for (const [x, y] of [[a, b], [b, c], [c, a]]) {
      const key = Math.min(x, y) * 65536 + Math.max(x, y);
      sides.set(key, [...(sides.get(key) || []), n.map((t) => t / len)]);
    }
  }
  const sharp = [];
  for (const [key, n] of sides) {
    if (n.length === 2 && n[0][0] * n[1][0] + n[0][1] * n[1][1] + n[0][2] * n[1][2] < 0.5) {
      sharp.push([Math.floor(key / 65536), key % 65536]);
    }
  }
  const rim = [...new Set(sharp.flat())];
  const open = new Set(
    rim.filter((v) => {
      const p = at(v);
      return (
        p[1] > lo + 0.36 &&
        (p[1] > lo + 0.45 || Math.abs(p[0]) > 0.1) &&
        !rim.some((o) => root(o) !== root(v) && gap(at(o), p) < 0.012)
      );
    }),
  );
  const cuts = sharp.filter(([a, b]) => open.has(a) || open.has(b)).map(([a, b]) => [at(a), at(b)]);
  const out = new Float32Array(count);
  for (let v = 0; v < count; v++) {
    const p = at(v);
    let best = 9;
    for (const [a, b] of cuts) {
      const e = b.map((x, i) => x - a[i]);
      const t = Math.max(0, Math.min(1, e.reduce((m, x, i) => m + x * (p[i] - a[i]), 0) / (e.reduce((m, x) => m + x * x, 0) || 1)));
      best = Math.min(best, gap(p, a.map((x, i) => x + e[i] * t)));
    }
    out[v] = best;
  }
  shirtEdges.set(body, out);
  return out;
}
// Siatka koszulki z układem nadruku `uv` dookoła tułowia. Trójkąty przecinające szew dostają drugi komplet wierzchołków (u + 1).
function shirtGeometry(mesh, body, uv) {
  const src = mesh.geometry;
  const lists = shirtLevels(body, mesh.name) || [(src.userData.full || src.index).array];
  const count = src.attributes.position.count;
  const twin = new Map();
  const wrap = (v) => {
    if (uv[v * 2] >= 0.5) {
      return v;
    }
    if (!twin.has(v)) {
      twin.set(v, count + twin.size);
    }
    return twin.get(v);
  };
  const out = lists.map((l) => {
    const r = Array.from(l);
    for (let k = 0; k < r.length; k += 3) {
      const u = [uv[r[k] * 2], uv[r[k + 1] * 2], uv[r[k + 2] * 2]];
      if (Math.max(...u) - Math.min(...u) > 0.5) {
        for (let c = 0; c < 3; c++) {
          r[k + c] = wrap(r[k + c]);
        }
      }
    }
    return r;
  });
  const edge = shirtEdge(mesh, body);
  const g = new BufferGeometry();
  const from = [...Array(count).keys(), ...twin.keys()];
  for (const name of ['position', 'normal', 'skinIndex', 'skinWeight']) {
    const a = src.attributes[name];
    const arr = new a.array.constructor(from.length * a.itemSize);
    from.forEach((v, i) => {
      for (let c = 0; c < a.itemSize; c++) {
        arr[i * a.itemSize + c] = a.array[v * a.itemSize + c];
      }
    });
    g.setAttribute(name, new BufferAttribute(arr, a.itemSize, a.normalized));
  }
  const u2 = new Float32Array(from.length * 2);
  from.forEach((v, i) => {
    u2[i * 2] = uv[v * 2] + (i >= count ? 1 : 0);
    u2[i * 2 + 1] = uv[v * 2 + 1];
  });
  g.setAttribute('uv', new BufferAttribute(u2, 2));
  g.setAttribute('aEdge', new BufferAttribute(Float32Array.from(from, (v) => edge[v]), 1));
  setLevels(g, out);
  return g;
}
// wygląd dla postaci bez portretu (kibice, sędziowie)
function randomLook(n) {
  let r = hash(n.key + 'look') >>> 0;
  let tone = [0, 1, 1, 2, 2, 3, 3, 4, 6, 8][r % 10];
  let hc = tone >= 6 ? [0, 1][(r >>> 4) % 2] : [0, 1, 1, 2, 3, 4, 5, 6][(r >>> 4) % 8];
  return { tone, skin: SKIN_TONES[tone], hair: HAIR_TONES[hc], style: [2, 2, 3, 4, 10, 3, 13, 4][(r >>> 8) % 8], beard: [0, 0, 0, 1, 1, 2, 5][(r >>> 12) % 7] };
}
var SKIN_TONES = ['#f6dcc6', '#efcdb0', '#e6bd99', '#dcac84', '#c9966b', '#b47d55', '#9a6443', '#7d4e33', '#5f3a26', '#47291b'];
var HAIR_TONES = ['#16110e', '#2b1d15', '#43301f', '#5e4129', '#7f5a37', '#a8804e', '#cfa96a'];
// model głowy pasujący do karnacji
function bodyFor(look, r) {
  let tone = look ? look.tone : 2;
  let list = tone >= 6 ? [1, 1, 3] : tone >= 4 ? [3, 5, 2] : [0, 2, 4, 5, 3];
  return list[r % list.length];
}
async function buildFigure(n) {
  let e = bodyGlbs[n.body];
  let t = cloneSkinned(e.scene);
  n.look = n.look || randomLook(n);
  let mk = faceMarks(e.scene, n.body);
  n.parts = []; /* [siatka, najniższy poziom, na którym ją widać] */
  n.skel = null;
  let i = new Group();
  i.add(t);
  scene.add(i);
  let s = n.kit;
  let r = n.role === 'L';
  t.traverse((R) => {
    if (!R.isMesh) {
      return;
    }
    let O = R.name;
    if (R.isSkinnedMesh && /^body$|t_shirt|short|jeans/.test(O)) {
      R.geometry = buildGeometry(R, n.body, buildStep(n.build));
    }
    R.castShadow = /^body$|t_shirt|short|jeans|shoes|^hair/.test(O);
    R.receiveShadow = true;
    R.frustumCulled = false;
    attach(R, n);
    if (R.isSkinnedMesh) {
      // wszystkie części postaci korzystają z jednego szkieletu (mniej liczenia i jedna tekstura kości)
      n.skel = n.skel || R.skeleton;
      R.skeleton = n.skel;
    }
    if (/^teeth$|^tongue$/.test(O)) {
      R.visible = false;
    } else if (O === 'eyelashes') {
      n.parts.push([R, 0]);
    } else if (/^eyes$|^brows$/.test(O)) {
      n.parts.push([R, 1]);
    }
    if (!/t_shirt/.test(O)) {
      if (/short|jeans/.test(O)) {
        R.material = new MeshStandardMaterial({
          color: s.shorts,
          roughness: 0.75,
        });
      } else {
        if (/shoes/.test(O)) {
          R.material = R.material.clone();
          R.material.color = new Color(n.pants && n.kit && n.kit.pattern === 'ref' ? 724242 : n.team ? 3159100 : 15922424);
        } else {
          if (O === 'body') {
            R.material = skinMaterial(n.look, mk, hash(n.key));
          } else if (O === 'eyes') {
            R.material = R.material.clone();
            R.material.emissive = new Color(0xffffff);
            R.material.emissiveMap = R.material.map;
            R.material.emissiveIntensity = 0.16;
            R.material.roughness = 0.25;
          } else if (O === 'brows') {
            R.material = R.material.clone();
            R.material.color = new Color(n.look.hair).multiplyScalar(0.7);
          }
        }
      }
    }
  });
  t.updateMatrixWorld(true);
  let o = t.getObjectByName('body');
  let a = skinnedPositions(o);
  let l = o.matrixWorld.clone();
  let c = -1e9;
  let h = 1e9;
  for (let R = 1; R < a.length; R += 3) {
    c = Math.max(c, a[R]);
    h = Math.min(h, a[R]);
  }
  t.traverse((R) => {
    if (R.isSkinnedMesh && /shoes/.test(R.name)) {
      let O = skinnedPositions(R);
      for (let P = 1; P < O.length; P += 3) {
        h = Math.min(h, O[P]);
      }
    }
  });
  let u = n.height / (c - h);
  t.scale.setScalar(u);
  t.position.y = -h * u;
  t.updateMatrixWorld(true);
  for (let R of dressHead(t, o, n.look, mk)) {
    R.castShadow = !!R.userData.hair;
    attach(R, n);
  }
  let v = t.getObjectByName('spine_03');
  let S = new Vector3();
  v.getWorldPosition(S);
  t.traverse((R) => {
    if (!R.isSkinnedMesh || !/t_shirt/.test(R.name)) {
      return;
    }
    let P = skinnedPositions(R);
    let N = P.length / 3;
    let z = 1e9;
    let D = -1e9;
    let K = 0;
    let k = 0;
    for (let le = 0; le < N; le++) {
      let B = P[le * 3 + 1];
      z = Math.min(z, B);
      D = Math.max(D, B);
      let G = Math.hypot(P[le * 3] - S.x, P[le * 3 + 2] - S.z);
      if (Math.abs(B - S.y) < 0.06 * u && G < 0.25 * u) {
        K += G;
        k++;
      }
    }
    let q = 2 * Math.PI * (k ? K / k : 0.15 * u);
    let j = D - z;
    let de = new Float32Array(N * 2);
    for (let le = 0; le < N; le++) {
      let B = Math.atan2(P[le * 3] - S.x, -(P[le * 3 + 2] - S.z));
      de[le * 2] = 0.5 - B / (2 * Math.PI);
      de[le * 2 + 1] = (P[le * 3 + 1] - z) / j;
    }
    R.geometry = shirtGeometry(R, n.body, de);
    let ae = s.sharp && quality !== QUALITY.low ? 2048 : 1024;
    let Z = ae / 2;
    let se = ae / q / (Z / j);
    let Me = '#' + new Color(r ? s.lib : s.jersey).getHexString();
    // rezerwowi dostają komplet z gry, w którym kolor napisów nazywa się „ink”
    let Ce = (r ? s.libNum || s.libInk : s.num || s.ink) || '#ffffff';
    let ue = (le) => (1 - (le - z) / j) * Z;
    let Ne = canvasTexture(ae, Z, (le) => {
      le.fillStyle = Me;
      le.fillRect(0, 0, ae, Z);
      let B = (r ? s.libPattern : s.pattern) || 'plain';
      let G = (r ? s.libTrim : s.trim) || Ce;
      let ee = Z / j;
      let re = ue(S.y);
      let we = (Ae, je, Be, ke) => {
        for (let Te of [0, ae, -ae]) {
          le.fillRect(Ae * ae + Te, je, Be, ke);
        }
      };
      le.fillStyle = G;
      if (B === 'v') {
        for (let Ae = 0; Ae < 14; Ae++) {
          we(Ae / 14 + 1 / 28 - 0.012, 0, 0.024 * ae, Z);
        }
      } else if (B === 'h') {
        we(0, re - 0.055 * u * ee, ae, 0.11 * u * ee);
      } else if (B === 'hoops') {
        for (let Ae = 0; Ae < 4; Ae++) {
          we(0, re + (0.02 + Ae * 0.11) * u * ee, ae, 0.05 * u * ee);
        }
      } else if (B === 'half') {
        we(0, 0, ae / 2, Z);
      } else if (B === 'side') {
        for (let Ae of [0.25, 0.75]) {
          we(Ae - 0.035, 0, 0.07 * ae, Z);
        }
      } else if (B === 'ref') {
        for (let Ae of [0.25, 0.75]) {
          we(Ae - 0.008, 0, 0.016 * ae, Z);
        }
        le.fillRect(0, 0, ae, 0.05 * u * ee);
        le.fillStyle = Me;
        le.fillRect(0, 0.05 * u * ee - Math.max(2, 0.006 * u * ee), ae, Math.max(2, 0.006 * u * ee));
        le.fillStyle = G;
        for (let Ae of [0, ae]) {
          let je = 0.075 * ae + Ae;
          let Be = ue(S.y - 0.1 * u);
          let ke = 0.05 * u * ee * se;
          let Te = 0.065 * u * ee;
          le.beginPath();
          le.moveTo(je - ke / 2, Be - Te / 2);
          le.lineTo(je + ke / 2, Be - Te / 2);
          le.lineTo(je + ke / 2, Be + Te * 0.1);
          le.lineTo(je, Be + Te / 2);
          le.lineTo(je - ke / 2, Be + Te * 0.1);
          le.closePath();
          le.fill();
          le.strokeStyle = '#e5c34a';
          le.lineWidth = Math.max(1.5, 0.004 * u * ee);
          le.stroke();
          le.fillStyle = '#e5c34a';
          le.beginPath();
          le.arc(je, Be - Te * 0.02, ke * 0.18, 0, Math.PI * 2);
          le.fill();
          le.fillStyle = G;
        }
      } else if (B === 'sash') {
        // szarfa tylko z przodu: plecy zostają gładkie pod nazwisko i numer
        for (let Ae of [0]) {
          for (let je of [0, ae, -ae]) {
            le.beginPath();
            let Be = Ae * ae + je;
            le.moveTo(Be - 0.12 * ae, 0);
            le.lineTo(Be - 0.05 * ae, 0);
            le.lineTo(Be + 0.13 * ae, Z);
            le.lineTo(Be + 0.06 * ae, Z);
            le.closePath();
            le.fill();
          }
        }
      }
      // jak w przepisach: nazwisko i numer leżą na gładkim polu, wzór koszulki kończy się przy jego brzegu
      let ink = Ce;
      if (String(n.num) !== '' && !['plain', 'side', 'ref'].includes(B)) {
        let field = (u0, top, bottom, width) => {
          let w = width * u * ee * se;
          let y0 = ue(S.y + top * u);
          let h = ue(S.y + bottom * u) - y0;
          let q = 0.035 * u * ee;
          le.fillStyle = Me;
          for (let k of [0, 1, -1]) {
            let x0 = (u0 + k) * ae - w / 2;
            le.beginPath();
            le.roundRect(x0, y0, w, h, [q * se, q * se, q * se, q * se].map((v) => Math.min(v, h / 2)));
            le.fill();
          }
        };
        if (B !== 'sash') {
          field(0.5, 0.092, -0.25, 0.3);
        }
        if (B === 'v' || B === 'hoops') {
          field(0, 0.022, -0.158, 0.24);
        }
      }
      // napis wyśrodkowany w punkcie (u, wysokość); `max` — najwięcej metrów szerokości, dłuższe nazwiska się zwężają
      let text = (txt, u0, y, size, weight, max, color) => {
        let px = size * u * (Z / j);
        let lim = max * u * (Z / j);
        for (let k of [0, 1, -1]) {
          le.save();
          le.translate((u0 + k) * ae, ue(y));
          le.scale(se, 1);
          le.font = weight + ' ' + px + 'px "Barlow Condensed",system-ui,Arial';
          le.textAlign = 'center';
          le.textBaseline = 'middle';
          if (B !== 'plain' && B !== 'side' && B !== 'ref') {
            le.lineWidth = px * (u0 === 0 ? 0.3 : 0.14);
            le.strokeStyle = Me;
            le.lineJoin = 'round';
            le.strokeText(txt, 0, 0, lim);
          }
          le.fillStyle = color || ink;
          le.fillText(txt, 0, 0, lim);
          le.restore();
        }
      };
      if (String(n.num) !== '') {
        text(n.name.toUpperCase(), 0.5, S.y + 0.048 * u, 0.062, 700, 0.27);
        text(String(n.num), 0.5, S.y - 0.085 * u, 0.2, 800, 0.3);
        text(String(n.num), 0, S.y - 0.095 * u, 0.1, 800, 0.2);
        if (s.sponsor) {
          text(s.sponsor.toUpperCase(), 0, S.y - 0.012 * u, 0.05, 700, 0.25);
          text(s.sponsor.toUpperCase(), 0.5, S.y - 0.215 * u, 0.04, 700, 0.24);
        }
      }
    });
    if (s.crest && String(n.num) !== '') {
      let im = new Image();
      im.onload = () => {
        let le = Ne.userData.canvas.getContext('2d');
        let hh = 0.07 * u * (Z / j);
        let w = hh * 1.06 * se;
        for (let k of [0, 1]) {
          le.drawImage(im, (0.078 + k) * ae - w / 2, ue(S.y + 0.062 * u) - hh / 2, w, hh);
        }
        Ne.needsUpdate = true;
      };
      im.src = s.crest;
    }
    Ne.wrapS = RepeatWrapping;
    Ne.anisotropy = 8;
    R.material = shirtMaterial(Ne, (r ? s.libTrim : s.trim) || Ce);
  });
  t.updateMatrixWorld(true);
  let E = (R) => (R - t.position.y) / u;
  {
    let R = null;
    let O = null;
    t.traverse((P) => {
      if (P.isSkinnedMesh && /short|jeans/.test(P.name)) {
        if (/_ext/.test(P.name)) {
          O = P;
        } else {
          R = P;
        }
      }
    });
    if (O) {
      O.visible = !n.pants;
    }
    if (R && (!O || n.pants)) {
      let P = skinnedPositions(R);
      let N = 1e9;
      for (let k = 1; k < P.length; k += 3) {
        N = Math.min(N, P[k]);
      }
      let z = E(N);
      let D = z - 0.15;
      if (n.pants) {
        let k = new Vector3();
        t.getObjectByName('foot_l').getWorldPosition(k);
        D = E(k.y) + 0.07;
      }
      let K = buildOverlay(o, a, (k, q, j) => (Math.abs(k) < 0.32 ? 0.016 : false), 0.016, R.material, {
        lo: D,
        hi: z + 0.05,
        M: l,
      });
      t.add(K);
    }
  }
  if (n.collar) {
    let R = new Vector3();
    t.getObjectByName('neck_01').getWorldPosition(R);
    let O = R.x / u;
    let P = E(R.y);
    let N = R.z / u;
    let z = new MeshStandardMaterial({
      color: n.collar,
      roughness: 0.7,
      side: DoubleSide,
    });
    t.add(
      buildOverlay(o, a, (D, K, k) => (Math.hypot(D - O, k - N) < 0.11 ? 0.02 : false), 0.02, z, {
        lo: P - 0.03,
        hi: P + 0.035,
        M: l,
      }),
    );
  }
  let g = new MeshStandardMaterial({
    color: 1316380,
    roughness: 0.65,
  });
  let x = ['l', 'r'].map((R) => t.getObjectByName('kneepad_' + R));
  if (x[0] && x[1]) {
    for (let R of x) {
      R.visible = !n.pants;
      R.material = g;
    }
  } else if (!n.pants) {
    for (let R of ['l', 'r']) {
      let O = new Vector3();
      t.getObjectByName('calf_' + R).getWorldPosition(O);
      let P = O.x / u;
      let N = E(O.y);
      let z = buildOverlay(o, a, (D, K, k) => (Math.abs(D - P) < 0.14 ? 0.018 : false), 0.018, g, {
        lo: N - 0.1,
        hi: N + 0.085,
        M: l,
      });
      t.add(z);
    }
  }
  t.updateMatrixWorld(true);
  {
    let R = 1e9;
    n.footD = [];
    for (let P of ['l', 'r']) {
      let N = new Vector3();
      let z = new Vector3();
      t.getObjectByName('foot_' + P).getWorldPosition(N);
      t.getObjectByName('ball_' + P).getWorldPosition(z);
      R = Math.min(R, N.y);
      let D = z.sub(N).normalize();
      n.footD.push([D.z, D.y, -D.x]);
    }
    n.footY = R;
    let O = (P) => {
      let N = new Vector3();
      t.getObjectByName(P).getWorldPosition(N);
      return N;
    };
    n.Lt = O('thigh_l').distanceTo(O('calf_l'));
    n.Ls = O('calf_l').distanceTo(O('foot_l'));
    n.hipW = Math.abs(O('thigh_l').x - O('thigh_r').x) / 2;
    n.pelvisH = O('pelvis').y;
    n.armL = O('upperarm_l').distanceTo(O('lowerarm_l')) + O('lowerarm_l').distanceTo(O('hand_l'));
    n.shW = O('upperarm_l').distanceTo(O('upperarm_r')) / 2;
    n.Lu = O('upperarm_l').distanceTo(O('lowerarm_l'));
    n.Lf = O('lowerarm_l').distanceTo(O('hand_l'));
  }
  n.fingers = [];
  for (let R of ['thumb', 'index', 'middle', 'ring', 'pinky']) {
    for (let O of ['01', '02', '03']) {
      for (let P of ['l', 'r']) {
        let N = t.getObjectByName(R + '_' + O + '_' + P);
        if (N) {
          n.fingers.push([N, N.quaternion.clone(), R === 'thumb']);
        }
      }
    }
  }
  let L = new AnimationMixer(t);
  let A = {};
  for (let R of clipsForBody(n.body, t)) {
    let O = L.clipAction(R);
    O.play();
    O.enabled = true;
    O.setEffectiveWeight(0);
    A[R.name] = O;
  }
  let C = (R) => t.getObjectByName(R);
  Object.assign(n, {
    wrap: i,
    root: t,
    mixer: L,
    acts: A,
    w: {},
    bones: {
      ua: [C('upperarm_l'), C('upperarm_r')],
      la: [C('lowerarm_l'), C('lowerarm_r')],
      ha: [C('hand_l'), C('hand_r')],
      sp2: C('spine_02'),
      sp3: C('spine_03'),
      spine: [C('spine_01'), C('spine_02'), C('spine_03')],
      neck: C('neck_01'),
      head: C('Head'),
      pelvis: C('pelvis'),
      fing: [C('middle_01_l'), C('middle_01_r')],
      thumb: [C('thumb_01_l'), C('thumb_01_r')],
      clav: [C('clavicle_l'), C('clavicle_r')],
      th: [C('thigh_l'), C('thigh_r')],
      ca: [C('calf_l'), C('calf_r')],
      ft: [C('foot_l'), C('foot_r')],
      ball: [C('ball_l'), C('ball_r')],
    },
    armW: 0,
    armPose: null,
    ik: {},
    lt: null,
    vx: 0,
    vz: 0,
    loco: 0,
    k: u,
  });
  n.bones.head.scale.setScalar(headScale(n.height));
}
var ARM_POSES = {
  set: (n) => [
    [0.36, 0.8, 0.42 * n],
    [0.42, 0.66, -0.62 * n],
  ],
  setRel: (n) => [
    [0.42, 0.88, 0.2 * n],
    [0.5, 0.86, 0.05 * n],
  ],
  block: (n) => [
    [0.34, 0.94, 0.08 * n],
    [0.45, 0.89, 0.02 * n],
  ],
  bready: (n) => [
    [0.55, -0.15, 0.45 * n],
    [0.3, 0.94, -0.08 * n],
  ],
  swingup: (n) => [
    [0.62, 0.78, 0.08 * n],
    [0.6, 0.8, 0.05 * n],
  ],
  runback: (n) => [
    [-0.72, -0.66, 0.18 * n],
    [-0.8, -0.55, 0.15 * n],
  ],
  cock: (n) =>
    n > 0
      ? [
          [-0.42, 0.72, 0.55],
          [-0.82, 0.2, -0.5],
        ]
      : [
          [0.55, 0.83, -0.12],
          [0.6, 0.8, -0.05],
        ],
  load: (n) =>
    n > 0
      ? [
          [-0.42, 0.72, 0.55],
          [-0.82, 0.2, -0.5],
        ]
      : [
          [0.55, 0.83, -0.12],
          [0.6, 0.8, -0.05],
        ],
  hit: (n) =>
    n > 0
      ? [
          [0.3, 0.95, 0.1],
          [0.45, 0.89, 0.05],
        ]
      : [
          [0.55, -0.1, -0.45],
          [0.75, 0.2, -0.6],
        ],
  follow: (n) =>
    n > 0
      ? [
          [0.55, -0.62, -0.3],
          [0.35, -0.85, -0.42],
        ]
      : [
          [0.25, -0.9, -0.25],
          [0.75, -0.25, 0.4],
        ],
  tipload: (n) =>
    n > 0
      ? [
          [0.25, 0.96, 0.12],
          [0.35, 0.75, -0.1],
        ]
      : [
          [0.5, 0.86, -0.12],
          [0.55, 0.83, -0.05],
        ],
  tip: (n) =>
    n > 0
      ? [
          [0.3, 0.95, 0.1],
          [0.4, 0.92, 0.02],
        ]
      : [
          [0.5, 0.5, -0.3],
          [0.6, 0.6, -0.2],
        ],
  dig: (n) => [
    [0.62, -0.72, 0.28 * n],
    [0.86, -0.42, -0.3 * n],
  ],
  digD: (n) => [
    [0.62, -0.72, 0.28 * n],
    [0.86, -0.42, -0.3 * n],
  ],
  digS: (n) => [
    [0.62, -0.72, 0.28 * n],
    [0.86, -0.42, -0.3 * n],
  ],
  lunge: (n) => [
    [0.78, -0.55, 0.22 * n],
    [0.95, -0.22, -0.12 * n],
  ],
  defready: (n) => [
    [0.22, -0.52, 0.82 * n],
    [0.62, -0.3, 0.72 * n],
  ],
  deff: (n) => [
    [0.4, -0.87, 0.3 * n],
    [0.72, -0.6, 0.1 * n],
  ],
  ready: (n) => [
    [0.45, -0.82, 0.35 * n],
    [0.85, 0.1, 0.15 * n],
  ],
  tossR: (n) =>
    n > 0
      ? [
          [0.45, 0.88, 0.12],
          [0.4, 0.91, 0.05],
        ]
      : [
          [0.1, -0.98, -0.15],
          [0.3, -0.9, 0],
        ],
  toss: (n) =>
    n > 0
      ? [
          [-0.35, 0.42, 0.84],
          [-0.15, 0.97, -0.2],
        ]
      : [
          [0.45, 0.88, -0.1],
          [0.4, 0.91, 0],
        ],
  cheer: (n) => [
    [0.12, 0.96, 0.25 * n],
    [0.08, 0.98, 0.15 * n],
  ],
  five: (n) =>
    n > 0
      ? [
          [0.6, 0.76, 0.25],
          [0.52, 0.85, -0.08],
        ]
      : [
          [0.05, -0.98, 0.18 * n],
          [0.3, -0.94, 0.1 * n],
        ],
  fiveUp: (n) =>
    n > 0
      ? [
          [0.12, 0.6, 0.79],
          [-0.25, 0.96, 0.1],
        ]
      : [
          [0.05, -0.98, 0.18 * n],
          [0.3, -0.94, 0.1 * n],
        ],
  ...JOY_ARMS,
  huddle: (n) => [
    [0.38, 0.1, 0.92 * n],
    [0.5, -0.15, 0.85 * n],
  ],
  handsIn: (n) => [
    [0.82, -0.3, 0.2 * n],
    [0.9, 0.05, -0.42 * n],
  ],
  handsUp: (n) => [
    [0.12, 0.96, 0.25 * n],
    [0.08, 0.98, 0.15 * n],
  ],
  clapO: (n) => [
    [0.4, -0.6, 0.7 * n],
    [0.85, 0.3, 0.42 * n],
  ],
  clapC: (n) => [
    [0.45, -0.62, 0.64 * n],
    [0.6, 0.42, -0.68 * n],
  ],
  setLoad: (n) => [
    [0.3, 0.52, 0.5 * n],
    [0.36, 0.68, -0.64 * n],
  ],
  rise: (n) => [
    [0.55, -0.83, 0.15 * n],
    [0.3, -0.95, 0.05 * n],
  ],
  dive: (n) => [
    [0.9, 0.35, 0.15 * n],
    [0.95, 0.25, 0.05 * n],
  ],
  shakeR: (n) =>
    n > 0
      ? [
          [0.3, -0.3, 0.9],
          [0.42, -0.05, 0.9],
        ]
      : [
          [0.05, -0.98, -0.15],
          [0.2, -0.97, -0.1],
        ],
  jholds: (n) => [
    [0.6, -0.75, 0.25 * n],
    [0.75, 0.45, -0.45 * n],
  ],
  jtoss: (n) =>
    n > 0
      ? [
          [0.62, 0.78, 0.12],
          [0.6, 0.8, 0.02],
        ]
      : [
          [-0.25, -0.92, -0.12 * n],
          [-0.2, -0.95, 0],
        ],
  holdball: (n) =>
    n > 0
      ? [
          [0.25, 0.55, 0.8],
          [0.15, 0.95, -0.25],
        ]
      : [
          [0.45, -0.85, 0.1 * n],
          [0.95, 0.2, -0.2 * n],
        ],
  floattoss: (n) =>
    n > 0
      ? [
          [-0.3, 0.4, 0.87],
          [-0.62, 0.72, -0.3],
        ]
      : [
          [0.45, 0.88, -0.1],
          [0.4, 0.91, 0],
        ],
  floathit: (n) =>
    n > 0
      ? [
          [0.45, 0.88, 0.05],
          [0.55, 0.83, 0],
        ]
      : [
          [0.3, -0.9, -0.2 * n],
          [0.4, -0.9, 0],
        ],
  floatfol: (n) =>
    n > 0
      ? [
          [0.75, -0.4, 0],
          [0.85, -0.3, 0],
        ]
      : [
          [0.2, -0.95, 0.15 * n],
          [0.3, -0.94, 0.1 * n],
        ],
  dive2: (n) => [
    [0.9, 0.35, 0.15 * n],
    [0.95, 0.25, 0.05 * n],
  ],
};
var vA = new Vector3();
var vB = new Vector3();
var vC = new Vector3();
var vD = new Vector3();
var qA = new Quaternion();
var qB = new Quaternion();
var qC = new Quaternion();
function aimBone(n, e, t, i) {
  if (i <= 0.001) {
    return;
  }
  n.updateWorldMatrix(true, false);
  e.updateWorldMatrix(false, false);
  n.getWorldPosition(vA);
  e.getWorldPosition(vB);
  vC.subVectors(vB, vA).normalize();
  vD.copy(t).normalize();
  qA.setFromUnitVectors(vC, vD);
  n.getWorldQuaternion(qB);
  let s = qA.multiply(qB);
  n.parent.getWorldQuaternion(qC);
  qC.invert();
  let r = qC.multiply(s);
  n.quaternion.slerp(r, i);
  n.updateMatrixWorld(true);
}
var ikA = new Vector3();
var ikB = new Vector3();
var ikC = new Vector3();
var ikD = new Vector3();
var ikE = new Vector3();
function legIK(n, e, t, i, s) {
  twoBoneIK(n.bones.th[e], n.bones.ca[e], n.bones.ft[e], n.Lt, n.Ls, t, i, s);
}
function twoBoneIK(n, e, t, i, s, r, o, a) {
  n.getWorldPosition(ikA);
  ikD.subVectors(r, ikA);
  let l = ikD.length();
  l = clamp(l, Math.abs(i - s) + 0.001, (i + s) * 0.999);
  ikD.normalize();
  let c = (i * i - s * s + l * l) / (2 * l);
  let h = Math.sqrt(Math.max(0, i * i - c * c));
  ikE.copy(o).addScaledVector(ikD, -o.dot(ikD)).normalize();
  ikC.copy(ikA).addScaledVector(ikD, c).addScaledVector(ikE, h);
  ikB.copy(ikA).addScaledVector(ikD, l);
  aimBone(n, e, vC.subVectors(ikC, ikA).clone(), a);
  e.getWorldPosition(ikC);
  aimBone(e, t, vC.subVectors(ikB, ikC).clone(), a);
}
function twistTo(n, e, t, i, s) {
  if (s <= 0.001) {
    return;
  }
  n.getWorldPosition(vA);
  t.getWorldPosition(vB);
  let r = vB.sub(vA);
  r.addScaledVector(e, -r.dot(e));
  let o = i.clone().addScaledVector(e, -i.dot(e));
  if (r.lengthSq() < 1e-8 || o.lengthSq() < 1e-8) {
    return;
  }
  r.normalize();
  o.normalize();
  let a = Math.atan2(e.dot(new Vector3().crossVectors(r, o)), r.dot(o));
  rotateWorld(n, e, a * s);
}
function rotateWorld(n, e, t) {
  if (Math.abs(t) < 1e-4) {
    return;
  }
  n.getWorldQuaternion(qB);
  qA.setFromAxisAngle(e, t);
  let i = qA.multiply(qB);
  n.parent.getWorldQuaternion(qC);
  qC.invert();
  n.quaternion.copy(qC.multiply(i));
  n.updateMatrixWorld(true);
}
var fromFacing = (n, e) => {
  let t = n.face;
  let i = Math.cos(t);
  let s = -Math.sin(t);
  let r = Math.sin(t);
  let o = Math.cos(t);
  return new Vector3(e[0] * i + e[2] * r, e[1], e[0] * s + e[2] * o);
};
var UP = new Vector3(0, 1, 0);
function poseOf(n, e, t) {
  return poseAt(n, e, t);
}
var BODY_POSES = {
  deff: {
    lean: 0.72,
    c: 0.95,
    wd: 0.38,
    st: 0.04,
    aL: [0.55, 0.2, 0.9],
    aR: [0.55, 0.2, 0.9],
    kick: 0,
    fc: 0.45,
    sp: 0.2,
    wr: 0.3,
  },
  defready: {
    lean: 0.42,
    c: 0.62,
    wd: 0.2,
    aL: [0.55, 0.95, 0.45, -0.4],
    aR: [0.55, 0.95, 0.45, -0.4],
    kick: 0,
    fc: 0.3,
    sp: 0.35,
    wr: 0.2,
  },
  lunge: {
    lean: 0.72,
    c: 0.88,
    wd: 0.22,
    st: 0.6,
    aL: [1, -0.14, 0.04],
    aR: [1, -0.14, 0.04],
    kick: 0,
    fc: 0.12,
    sp: 0,
    wr: -1.2,
  },
  digS: {
    lean: 0.5,
    c: 0.7,
    wd: 0.3,
    st: 0.2,
    aL: [1, -0.14, 0.04],
    aR: [1, -0.14, 0.04],
    kick: 0,
    fc: 0.12,
    sp: 0,
    wr: -1.2,
  },
  dive2: {
    lean: 0.12,
    c: 0.05,
    bp: 1.32,
    dr: 0.74,
    aL: [2.95, 0.22, 0.08],
    aR: [2.95, 0.22, 0.08],
    kick: 0.1,
    fc: 0.1,
    sp: 0.25,
    wr: 2.6,
  },
  rise: {
    lean: 0.35,
    c: 0.85,
    bp: 0.55,
    dr: 0.28,
    aL: [1.25, 0.35, 0.35],
    aR: [1.25, 0.35, 0.35],
    kick: 0,
    fc: 0.2,
    sp: 0.3,
    wr: 0.6,
  },
  tipload: {
    lean: -0.15,
    c: 0.08,
    aL: [2.6, 0.15, 0.3],
    aR: [2.85, 0.12, 0.75, 0.2],
    kick: 0.35,
    fc: 0.3,
    sp: 0.45,
    wr: 2.9,
    tw: -0.25,
  },
  tip: {
    lean: 0.05,
    c: 0.1,
    aL: [2.2, 0.2, 0.4],
    aR: [3.05, 0.08, 0.05, 0.1],
    kick: 0.3,
    fc: 0.15,
    sp: 0.5,
    wr: 3.2,
    tw: 0.1,
  },
  jholds: {
    lean: 0.05,
    c: 0.1,
    aL: [1.05, 0.05, 1.15, 0.6],
    aR: [1.05, 0.05, 1.15, 0.6],
    kick: 0,
    fc: 0.55,
    sp: 0.3,
    wr: 1.3,
  },
  jtoss: {
    lean: 0.02,
    c: 0.15,
    aL: [0.5, 0.2, 0.6],
    aR: [2.45, 0.15, 0.2],
    kick: 0,
    fc: 0.1,
    sp: 0.25,
    wr: 2.9,
  },
  holdball: {
    lean: 0.05,
    c: 0.1,
    aL: [1.05, 0.05, 1.15, 0.6],
    aR: [1.05, 0.05, 1.15, 0.6],
    kick: 0,
    fc: 0.55,
    sp: 0.3,
    wr: 1.3,
  },
  floattoss: {
    lean: -0.05,
    c: 0.12,
    st: 0.2,
    aL: [2.3, 0.1, 0.25],
    aR: [2.2, 0.85, 1.95, 0.35],
    kick: 0,
    fc: 0.15,
    sp: 0.3,
    wr: 2.7,
    tw: -0.45,
  },
  floathit: {
    lean: 0.12,
    c: 0.1,
    st: 0.42,
    aL: [1, 0.25, 0.9],
    aR: [2.65, 0.1, 0.04],
    kick: 0,
    fc: 0.05,
    sp: 0.15,
    wr: 3.1,
    tw: 0.15,
  },
  floatfol: {
    lean: 0.18,
    c: 0.12,
    st: 0.42,
    aL: [0.8, 0.25, 0.9],
    aR: [2.25, 0.1, 0.06],
    kick: 0,
    fc: 0.1,
    sp: 0.15,
    wr: 3,
    tw: 0.12,
  },
  swingup: {
    lean: -0.1,
    c: 0.05,
    aL: [2.8, 0.2, 0.3],
    aR: [2.95, 0.2, 0.3],
    kick: 0.1,
    fc: 0.2,
    sp: 0.2,
    wr: 2.6,
  },
  cock: {
    lean: -0.32,
    c: 0.1,
    aL: [2.75, 0.12, 0.15],
    aR: [2.3, 0.9, 2, 0.4],
    kick: 0.45,
    fc: 0.25,
    sp: 0.2,
    wr: 2.6,
    tw: -0.62,
  },
  follow: {
    lean: 0.55,
    c: 0.3,
    aL: [0.9, -0.1, 1.4],
    aR: [0.7, -0.35, 0.35],
    kick: 0.25,
    fc: 0.3,
    sp: 0.1,
    wr: 1.2,
    tw: 0.5,
  },
  tossR: {
    lean: -0.05,
    c: 0.18,
    aL: [0.5, 0.2, 0.6],
    aR: [2.45, 0.15, 0.2],
    kick: 0,
    fc: 0.1,
    sp: 0.25,
    wr: 2.9,
  },
  bready: {
    lean: 0.12,
    c: 0.32,
    aL: [1.75, 0.25, 1.75],
    aR: [1.75, 0.25, 1.75],
    kick: 0,
    fc: 0.15,
    sp: 0.3,
    wr: 2.4,
  },
  setRel: {
    lean: -0.1,
    c: 0.06,
    aL: [2.8, 0.25, 0.35, 0.45],
    aR: [2.8, 0.25, 0.35, 0.45],
    kick: 0,
    fc: 0.15,
    sp: 0.45,
    wr: 2.7,
  },
  walk: {
    lean: 0.03,
    c: 0.05,
    aL: [0, 0, 0],
    aR: [0, 0, 0],
    kick: 0,
    fc: 0.45,
    sp: 0,
    wr: 0,
  },
  shakeR: {
    lean: 0.05,
    c: 0.06,
    aL: [0, 0, 0],
    aR: [0, 0, 0],
    kick: 0,
    fc: 0.45,
    sp: 0,
    wr: 0,
  },
  stand: {
    lean: 0.05,
    c: 0.08,
    aL: [0.1, 0.12, 0.25],
    aR: [0.1, 0.12, 0.25],
    kick: 0,
    fc: 0.45,
    sp: 0.05,
    wr: 0,
  },
  ready: {
    lean: 0.38,
    c: 0.42,
    aL: [0.55, 0.2, 0.9],
    aR: [0.55, 0.2, 0.9],
    kick: 0,
    fc: 0.55,
    sp: 0.1,
    wr: 0.3,
  },
  digD: {
    st: 0.08,
    lean: 0.5,
    c: 0.9,
    wd: 0.38,
    aL: [1.05, -0.12, 0.05],
    aR: [1.05, -0.12, 0.05],
    kick: 0,
    fc: 0.12,
    sp: 0,
    wr: -1.2,
  },
  dig: {
    st: 0.3,
    lean: 0.5,
    c: 0.66,
    aL: [1.05, -0.12, 0.05],
    aR: [1.05, -0.12, 0.05],
    kick: 0,
    fc: 0.12,
    sp: 0,
    wr: -1.2,
  },
  dive: {
    st: 0.8,
    lean: 1,
    c: 0.55,
    aL: [1.6, 0.3, 0.05],
    aR: [1.6, 0.3, 0.05],
    kick: 0.6,
    fc: 0.1,
    sp: 0.05,
    wr: -1.2,
  },
  set: {
    lean: -0.08,
    c: 0.22,
    aL: [2.68, 0.44, 1.5, 0.9],
    aR: [2.68, 0.44, 1.5, 0.9],
    kick: 0,
    fc: 0.65,
    sp: 0.55,
    wr: 2.3,
  },
  block: {
    lean: -0.04,
    c: 0.05,
    aL: [3, 0.06, 0.08],
    aR: [3, 0.06, 0.08],
    kick: 0,
    fc: 0.05,
    sp: 0.45,
    wr: 3.1,
  },
  load: {
    lean: -0.25,
    c: 0.35,
    aL: [2.5, 0.2, 0.4],
    aR: [3.6, 0.25, 1.5],
    kick: 0.5,
    fc: 0.2,
    sp: 0.2,
    wr: 2.6,
    tw: -0.55,
  },
  hit: {
    lean: 0.12,
    c: 0.12,
    aL: [1.6, 0.2, 0.6],
    aR: [2.95, 0.15, 0.05],
    kick: 0.35,
    fc: 0.15,
    sp: 0.15,
    wr: 3.1,
    tw: 0.3,
  },
  runback: {
    lean: 0.45,
    c: 0.45,
    aL: [-0.9, 0.15, 0.3],
    aR: [-0.9, 0.15, 0.3],
    kick: 0,
    fc: 0.45,
    sp: 0.05,
    wr: 0,
  },
  toss: {
    lean: -0.12,
    c: 0.2,
    aL: [2.9, 0.15, 0.1],
    aR: [3.5, 0.3, 1.3],
    kick: 0,
    fc: 0.25,
    sp: 0.2,
    wr: 2.9,
    tw: -0.4,
  },
  cheer: {
    lean: -0.1,
    c: 0.1,
    aL: [2.9, 0.7, 0.2],
    aR: [2.9, 0.7, 0.2],
    kick: 0,
    fc: 1.55,
    sp: 0,
    wr: 1.5,
  },
};
Object.assign(BODY_POSES, {
  five: {
    lean: 0.05,
    c: 0.12,
  },
  fiveUp: {
    lean: 0,
    c: 0.16,
  },
  hips: {
    lean: 0.16,
    c: 0.04,
  },
  huddle: {
    lean: 0.45,
    c: 0.32,
    wd: 0.1,
  },
  handsIn: {
    lean: 0.55,
    c: 0.38,
    wd: 0.1,
  },
  handsUp: {
    lean: -0.08,
    c: 0.1,
  },
  clap: {
    lean: 0.12,
    c: 0.12,
    wd: 0.1,
  },
});
Object.assign(BODY_POSES, JOY_BODY);
var bodyPose = (n) => BODY_POSES[n] || BODY_POSES.ready;
function legDirs(n, e, t) {
  let i = t.tuck || 0;
  let s = (t.st || 0) * (e < 0 ? 1 : -0.55);
  let r = n + (e > 0 ? (t.kick || 0) * 0.6 : (t.kick || 0) * 0.2) + i * 0.55 + s + (t.sh || 0) * e;
  let o = Math.max(0.05, 2 * n + i + (s > 0 ? s * 0.9 : 0));
  let a = 0.06 + (t.wd || 0) * 0.6;
  return [
    [Math.sin(r), -Math.cos(r), a * e],
    [Math.sin(r - o), -Math.cos(r - o), 0.03 * e],
  ];
}
var qYaw = new Quaternion();
var qPitch = new Quaternion();
var AXIS_X = new Vector3(1, 0, 0);
var vDive = new Vector3();
function platformArms(n, e, t) {
  let i = e.clone().normalize();
  {
    let y = fromFacing(n, [1, 0, 0]);
    let m = fromFacing(n, [0, 0, 1]);
    let p = i.dot(y);
    let T = i.dot(m);
    let w = i.y;
    let v = clamp(T, -0.05, 0.05);
    i.copy(y).multiplyScalar(Math.max(0.3, p)).addScaledVector(m, v).addScaledVector(UP, w).normalize();
  }
  let s = new Vector3();
  let r = new Vector3();
  n.bones.ua[0].getWorldPosition(s);
  n.bones.ua[1].getWorldPosition(r);
  let o = r.clone().sub(s).normalize();
  let a = new Vector3(i.x, 0, i.z).normalize();
  for (let y = 0; y < 2; y++) {
    let m = y ? 1 : -1;
    aimBone(n.bones.clav[y], n.bones.ua[y], o.clone().multiplyScalar(m).addScaledVector(a, 0.55).addScaledVector(UP, 0.05).normalize(), t * 0.9);
  }
  n.bones.ua[0].getWorldPosition(s);
  n.bones.ua[1].getWorldPosition(r);
  let l = s.clone().add(r).multiplyScalar(0.5);
  let c = s.distanceTo(r) / 2;
  let h = n.Lu + n.Lf;
  i.addScaledVector(o, -i.dot(o) * 0.9).normalize();
  let u = new Vector3().crossVectors(o, i).normalize();
  let d = (0.985 * h) ** 2;
  let f = 1e9;
  for (let y of [s, r]) {
    let m = i.dot(y.clone().sub(l));
    let p = m * m - (c * c - d);
    if (p > 0) {
      f = Math.min(f, m + Math.sqrt(p));
    }
  }
  if (f > 1e8) {
    f = Math.sqrt(Math.max(0.01, d - c * c));
  }
  let _ = l.clone().addScaledVector(i, f);
  for (let y = 0; y < 2; y++) {
    let m = y ? 1 : -1;
    let p = _.clone()
      .addScaledVector(o, 0.022 * m)
      .addScaledVector(u, y ? 0.01 : -0.01);
    twoBoneIK(
      n.bones.ua[y],
      n.bones.la[y],
      n.bones.ha[y],
      n.Lu,
      n.Lf,
      p,
      u
        .clone()
        .negate()
        .addScaledVector(o, 0.25 * m)
        .normalize(),
      t,
    );
    let T = i
      .clone()
      .multiplyScalar(0.9)
      .addScaledVector(u, -0.25)
      .addScaledVector(o, -0.22 * m)
      .normalize();
    aimBone(n.bones.ha[y], n.bones.fing[y], T, t);
    n.bones.ha[y].getWorldPosition(vA);
    n.bones.fing[y].getWorldPosition(vB);
    let w = vB.clone().sub(vA).normalize();
    twistTo(
      n.bones.ha[y],
      w,
      n.bones.thumb[y],
      u
        .clone()
        .addScaledVector(i, 0.5)
        .addScaledVector(o, -0.2 * m)
        .normalize(),
      t,
    );
  }
}
var mixDirs = (n, e, t) => n.map((i, s) => i.map((r, o) => lerp(r, e[s][o], t)));
var runCadence = (v) => 1.15 + 0.08 * v; /* pełnych cykli biegu na sekundę */
function poseActor(n, e, t, i, s, r) {
  let o = poseOf(n, e, t);
  let a = 0;
  let l = null;
  let c = 0;
  if (e && e.jump) {
    for (let [B, G, ee] of e.jump) {
      let re = ee < 0.2 ? 0.12 : 0.28;
      if (t >= B - re && t < B) {
        l = 'pre';
        c = (t - (B - re)) / re;
      }
      if (t >= B && t <= G) {
        let we = (t - B) / (G - B);
        a = ee * 4 * we * (1 - we);
        l = 'air';
        c = we;
      }
      if (t > G && t < G + (ee < 0.2 ? 0.15 : 0.35)) {
        l = 'land';
        c = (t - G) / (ee < 0.2 ? 0.15 : 0.35);
      }
    }
  }
  for (let [B, G] of hops) {
    if (n.team === G && !l && t < tPoint && t > B - 0.2 && t < B - 0.02) {
      a = Math.max(a, 0.07 * Math.sin(((t - (B - 0.2)) / 0.18) * Math.PI));
    }
  }
  let h = e && e.dive && e.dive.find((B) => t >= B[0] && t < B[1]);
  let u = 0;
  let d = null;
  if (h) {
    let B = t - h[0];
    let G = Math.max(0.35, h[1] - h[0] - 0.62);
    let ee = 1.36;
    if (B < 0.3) {
      u = ee * easeInOut(B / 0.3);
      d = 'fall';
    } else if (B < 0.62) {
      u = ee;
      d = 'slide';
    } else {
      let re = clamp((B - 0.62) / G, 0, 1);
      u = ee * (1 - easeInOut(clamp(re * 1.15, 0, 1)));
      d = 'rise';
    }
    o = d === 'rise' ? 'rise' : 'dive';
  }
  n.th = lerp(n.th || 0, u, Math.min(1, i * 20));
  if (!h && n.th < 0.01) {
    n.th = 0;
  }
  let f = n.th > 0.02;
  let _ = Math.hypot(n.vx, n.vz);
  let y = Math.cos(n.face);
  let m = -Math.sin(n.face);
  let p = n.vx * y + n.vz * m;
  let T = o === 'walk' || o === 'shakeR';
  let w = f ? 0 : clamp(T ? (_ - 0.15) / 0.45 : (_ - 0.7) / 2.2, 0, 1);
  if (!T && _ > 0.3 && _ < 3.4) {
    let side = 1 - Math.min(1, Math.abs(p) / _);
    w *= 1 - 0.85 * side * clamp((3.4 - _) / 0.8, 0, 1);
  }
  let v = {};
  let S = (B, G) => {
    v[B] = (v[B] || 0) + G;
  };
  let E = (e && e.acl && e.acl.find((B) => clipByName[B[1]] && t >= B[0] && t < (B[2] ?? B[0]) + clipByName[B[1]].duration)) || null;
  // po odbiciu, gdy zawodnik już biegnie dalej, nagrany ruch ustępuje biegowi
  if (E && HIT[E[1]] && a <= 0 && t - (E[2] ?? E[0]) > HIT[E[1]].t + 0.3 && (E[3] || Math.hypot(n.vx, n.vz) > 1)) {
    E[3] = 1;
    E = null;
  }
  if (E) {
    S(E[1], 1);
  } else {
    if (l === 'air' && (o === 'cheer' || o === 'handsUp')) {
      S('NinjaJump_Idle_Loop', 1);
    } else {
      if (l || f) {
        S('Idle_Loop', 1);
      } else {
        if (w > 0.02) {
          // klip biegu ma krok na ok. 7 m/s; przy wolniejszym biegu zmniejszamy zamach nóg, żeby stopy nie ślizgały się po parkiecie
          let amp = T ? 1 : Math.pow(clamp(_ / (runCadence(_) * 6.4), 0.2, 1), 0.85);
          S(T ? 'Walk_Loop' : 'Jog_Fwd_Loop', w * amp);
          S('Idle_Loop', w * (1 - amp));
        }
        S(o === 'cheer' ? 'Yes' : 'Idle_Loop', 1 - w);
      }
    }
  }
  for (let B of new Set([...Object.keys(n.w), ...Object.keys(v)])) {
    let G = n.w[B] || 0;
    let ee = v[B] || 0;
    let re = lerp(G, ee, Math.min(1, i * (E ? 40 : 12)));
    if (re < 0.002 && ee === 0) {
      delete n.w[B];
    } else {
      n.w[B] = re;
    }
  }
  n.loco = (n.loco || 0) + i * (T ? _ / 1.42 : runCadence(_)) * (p < -0.3 ? -1 : 1);
  n.gait = { ok: !f && !l && !E && !T && !h, cad: runCadence(_) };
  let g = clipByName;
  for (let B in n.acts) {
    let G = n.acts[B];
    let ee = n.w[B] || 0;
    G.setEffectiveWeight(ee);
    if (ee <= 0) {
      continue;
    }
    let re = g[B].duration;
    let we;
    if (/^VB_/.test(B)) {
      we = E && E[1] === B ? clamp(t - (E[2] ?? E[0]), 0, re - 0.001) : re - 0.001;
    } else {
      if (B === 'Jog_Fwd_Loop' || B === 'Sprint_Loop' || B === 'Walk_Loop') {
        we = (((n.loco % 1) + 1) % 1) * re;
      } else {
        if (B === 'NinjaJump_Idle_Loop') {
          we = 0.3 + c * 0.6;
        } else {
          if (B === 'Yes') {
            we = (r * 0.9 + n.num * 0.3) % re;
          } else {
            we = (r * 0.6 + n.num * 0.37) % re;
          }
        }
      }
    }
    G.time = we;
  }
  n.mixer.update(0);
  {
    let B = {
      block: 1,
      bready: 0.95,
      set: 0.62,
      setRel: 1,
      five: 1,
      fiveUp: 1,
      handsIn: 1,
      handsUp: 1,
      cheer: 0.95,
      dive: 0.95,
      rise: 1,
      huddle: 0.95,
      clap: 1,
      hit: 0.95,
      cock: 0.95,
      tip: 1,
      tipload: 1,
      swingup: 0.9,
      dig: 0.25,
      digS: 0.25,
    };
    if (!(E && (n.w[E[1]] || 0) > 0.6)) {
      let G = B[o] ?? 0.82;
      n.fo = lerp(n.fo ?? G, G, Math.min(1, i * 12));
      for (let [ee, re] of n.fingers) {
        ee.quaternion.slerp(re, n.fo);
      }
    }
  }
  n.wrap.position.set(n.x, 0, n.z);
  n.wrap.rotation.set(0, Math.PI / 2 + n.face, 0);
  n.wrap.updateMatrixWorld(true);
  if (E && (n.w[E[1]] || 0) > 0.6) {
    n.pf = [null, null];
    n.stp = [null, null];
    n.y = a;
    n.wrap.position.y = a;
    n.wrap.updateMatrixWorld(true);
    let B = 0;
    let G = (ee, re) => {
      ee.getWorldPosition(vA);
      B = Math.max(B, re - vA.y);
    };
    for (let ee = 0; ee < 2; ee++) {
      G(n.bones.ball[ee], 0.035);
      G(n.bones.ft[ee], n.footY - 0.01);
    }
    if (B > 5e-4) {
      n.wrap.position.y += B;
      n.wrap.updateMatrixWorld(true);
    }
    if (a <= 0 && B <= 5e-4) {
      // niższe sylwetki: stopa, na której stoi zawodnik, ma dotykać parkietu
      let lo = 9;
      for (let ee = 0; ee < 2; ee++) {
        n.bones.ball[ee].getWorldPosition(vA);
        lo = Math.min(lo, vA.y - 0.035);
      }
      if (lo > 0.002) {
        n.wrap.position.y -= Math.min(lo, 0.06);
        n.wrap.updateMatrixWorld(true);
      }
    }
    if (/Pass|Dig|Set/.test(E[1])) {
      stepFeet(n, i, n.cfE !== E, fromFacing(n, [1, 0, 0]), legIK);
      n.cfE = E;
    }
    if (E[1] === 'VB_Pass' || E[1] === 'VB_Dig') {
      clasp(n, twoBoneIK);
    }
    turnPalm(n, E[1], t - (E[2] ?? E[0]));
    return;
  }
  let x = bodyPose(o);
  let L = x.c;
  let A = x.lean;
  let C = {
    wd: x.wd,
    st: x.st,
    kick: 0,
    tuck: 0,
  };
  let R = 0;
  let O = 0;
  if (o === 'set' && e && e.pose) {
    let B = e.pose.find((G) => G[2] === 'set' && t >= G[0] && t < G[1]);
    if (B) {
      R = clamp((t - (B[1] - 0.38)) / 0.38, 0, 1);
      L = lerp(0.3, 0.56, easeInOut(R));
      A = lerp(0.02, 0.08, R);
      C.st = 0.8;
      C.wd = 0.15;
    }
  }
  if (o === 'setRel' && e && e.pose) {
    let B = e.pose.find((G) => G[2] === 'setRel' && t >= G[0] && t < G[1]);
    if (B) {
      O = clamp((t - B[0]) / 0.18, 0, 1);
      L = lerp(0.56, 0, easeInOut(O));
      A = e.bset && t < e.bset[1] ? -0.06 - 0.34 * easeInOut(O) : lerp(0.08, 0.14, easeInOut(O));
      C.st = 0.8;
      C.wd = 0.15;
      if (!l) {
        a += 0.07 * Math.sin(O * Math.PI * 0.5) * clamp(1 - (t - B[0] - 0.3) / 0.2, 0, 1);
      }
    }
  }
  if (l === 'pre') {
    L = e.jump.some((B) => B[2] < 0.2 && t < B[0]) ? 0.35 : 0.72;
    A = L > 0.5 ? 0.42 : 0.15;
  } else {
    if (l === 'air') {
      C.kick = x.kick || 0;
      C.tuck = o === 'block' || o === 'bready' ? 0.05 : o === 'cheer' || o === 'handsUp' || o === 'five' ? 0.25 : 0.45;
      L = Math.min(L, 0.12);
    } else {
      if (l === 'land') {
        L = lerp(0.62, L, c);
        A = lerp(0.3, A, c);
      }
    }
  }
  if (o === 'dig' || o === 'digS' || o === 'digD') {
    let B = (touches.find((ee) => ee[2] === n.key && Math.abs(ee[0] - t) < 0.8) || [t + 1])[0];
    let G = t - B;
    if (o === 'digD') {
      L = G < 0 ? 0.9 : lerp(0.9, 0.5, easeInOut(clamp((G - 0.1) / 0.45, 0, 1)));
      A = G < 0 ? 0.5 : lerp(0.5, 0.3, easeInOut(clamp((G - 0.1) / 0.45, 0, 1)));
      C.wd = 0.38;
      C.st = 0.08;
    } else {
      L = G < 0 ? 0.62 : lerp(0.62, 0.14, easeInOut(clamp(G / 0.36, 0, 1)));
      A = G < 0 ? 0.32 : lerp(0.32, 0.12, easeInOut(clamp(G / 0.36, 0, 1)));
      C.wd = 0.3;
      C.st = 0;
    }
  }
  if (o === 'dive') {
    let B = h ? t - h[0] : 1;
    L = B < 0.3 ? lerp(0.78, 0.12, easeInOut(B / 0.3)) : 0.12;
    A = 0;
  }
  if (o === 'rise') {
    L = 0.85;
    A = 0.5;
  }
  let N = !l && o !== 'dive' ? w * (o === 'digD' || o === 'deff' ? 0.3 : 1) : 0;
  n._mv = w;
  n._c = L;
  A = lerp(A, 0.18, N);
  n.c = lerp(n.c ?? L, L, Math.min(1, i * (l || R || O ? 18 : 10)));
  n.torL = lerp(n.torL || 0, A, Math.min(1, i * 10));
  n.legW = lerp(n.legW || 0, o === 'dive' || (l === 'air' && (o === 'cheer' || o === 'handsUp')) ? 0 : 1 - N, Math.min(1, i * 14));
  for (let B of ['wd', 'st', 'kick', 'tuck']) {
    n['o_' + B] = lerp(n['o_' + B] || 0, C[B] || 0, Math.min(1, i * 14));
  }
  n.torS = lerp(n.torS || 0, x.tw || 0, Math.min(1, i * 12));
  let z = d === 'fall';
  if (n.th > 0 || z) {
    qYaw.setFromAxisAngle(UP, Math.PI / 2 + n.face);
    qPitch.setFromAxisAngle(AXIS_X, n.th);
    n.wrap.quaternion.copy(qYaw).multiply(qPitch);
    let B = n.th / 1.36;
    let G = lerp(n.pelvisH * 0.62, 0.17, Math.pow(B, 1.1));
    tmpV.set(0, n.pelvisH, 0).applyQuaternion(n.wrap.quaternion);
    n.wrap.position.set(n.x - tmpV.x, G - tmpV.y, n.z - tmpV.z);
    n.wrap.updateMatrixWorld(true);
  }
  let D = fromFacing(n, [0, 0, 1]);
  rotateWorld(n.bones.pelvis, D, -n.torL);
  for (let B of n.bones.spine) {
    rotateWorld(B, UP, n.torS / 3);
  }
  let K = o;
  if (l === 'pre' && !e.jump.some((B) => B[2] < 0.2 && t < B[0] + 0.01)) {
    K = 'runback';
  }
  if (l === 'pre' && (o === 'five' || o === 'fiveUp')) {
    K = 'fiveUp';
  }
  let k = ARM_POSES[K];
  if (K === 'huddle' || K === 'handsIn') {
    let B = 9;
    for (let G of actors) {
      if (G !== n && G.team === n.team && G.wrap.visible) {
        B = Math.min(B, Math.hypot(G.x - n.x, G.z - n.z));
      }
    }
    if (B > 1.3 || _ > 0.6) {
      k = null;
    }
  }
  if (o === 'set') {
    k = (B) => mixDirs(ARM_POSES.set(B), ARM_POSES.setLoad(B), R);
  }
  if (o === 'setRel') {
    k = (B) => mixDirs(ARM_POSES.setLoad(B), ARM_POSES.setRel(B), O);
  }
  {
    let B = {
      swingup: ['runback', 0.1],
      cock: ['swingup', 0.1],
      tipload: ['swingup', 0.1],
      hit: ['cock', 0.05],
      tip: ['tipload', 0.06],
      follow: ['hit', 0.16],
    }[K];
    if (B && e && e.pose) {
      let G = e.pose.find((ee) => ee[2] === K && t >= ee[0] && t < ee[1]);
      if (G && t - G[0] < B[1]) {
        let ee = easeInOut((t - G[0]) / B[1]);
        let re = ARM_POSES[B[0]];
        let we = ARM_POSES[K];
        k = (Oe) => mixDirs(re(Oe), we(Oe), ee);
      }
    }
  }
  if (o === 'jtoss' && e && e.pose) {
    let B = e.pose.find((G) => G[2] === 'jtoss' && t >= G[0] && t < G[1]);
    if (B) {
      let G = easeInOut(clamp((t - B[0]) / 0.17, 0, 1));
      k = (ee) => mixDirs(ARM_POSES.jholds(ee), ARM_POSES.jtoss(ee), G);
    }
  }
  if (o === 'floattoss' || o === 'floathit' || o === 'floatfol') {
    let B = e.pose.find((G) => G[2] === o && t >= G[0] && t < G[1]);
    if (B) {
      let G = t - B[0];
      if (o === 'floattoss') {
        let ee = easeInOut(clamp(G / 0.28, 0, 1));
        k = (re) => mixDirs(ARM_POSES.holdball(re), ARM_POSES.floattoss(re), ee);
      } else if (o === 'floathit') {
        let ee = easeInOut(clamp(G / 0.15, 0, 1));
        k = (re) => mixDirs(ARM_POSES.floattoss(re), ARM_POSES.floathit(re), ee);
      } else {
        let ee = easeInOut(clamp(G / 0.25, 0, 1));
        k = (re) => mixDirs(ARM_POSES.floathit(re), ARM_POSES.floatfol(re), ee);
      }
    }
  }
  if (o === 'fist') {
    let B = 0.5 + 0.5 * Math.sin(t * 11);
    k = (G) => mixDirs(ARM_POSES.fistDn(G), ARM_POSES.fistUp(G), B);
  } else if (o === 'roar') {
    let B = 0.5 + 0.5 * Math.sin(t * 7);
    k = (G) => mixDirs(ARM_POSES.roar(G), ARM_POSES.roar2(G), B);
  }
  if (o === 'clap') {
    let B = 0.5 + 0.5 * Math.sin(t * 13);
    k = (G) => mixDirs(ARM_POSES.clapO(G), ARM_POSES.clapC(G), B);
  }
  let q = ['ready', 'defready', 'stand', 'bready', 'deff'].includes(K);
  let j = o === 'dive' ? 1 : k ? (q ? 1 - w : 1) : 0;
  n.armW = lerp(n.armW, j, Math.min(1, i * (['hit', 'follow', 'block', 'swingup', 'runback', 'five', 'fiveUp', 'dive'].includes(K) ? 22 : 12)));
  if (k && o !== 'dive') {
    n.armFn = k;
  }
  if (o === 'dive') {
    vDive.set(0, 1, 0).applyQuaternion(n.wrap.quaternion);
    let B = fromFacing(n, [1, 0, 0]);
    let G = h ? t - h[0] : 1;
    let ee = new Vector3(s.p[0], s.p[1], s.p[2]);
    let re = h && h[3] ? h[3] : 0;
    let we = B.clone();
    we.y = 0;
    we.normalize();
    let Oe = UP.clone().negate();
    let $e = we.clone().addScaledVector(Oe, 0.12);
    n.bones.head.getWorldPosition(vA);
    if (G < 0.45 && ee.distanceTo(vA) < 1.8) {
      $e = ee.clone().sub(vA);
      $e.y = 0;
      $e.normalize();
      $e.y = -0.18;
      $e.normalize();
    }
    for (let [Te, ht] of [
      [0, -1],
      [1, 1],
    ]) {
      let V;
      let It;
      if (re && ht !== re) {
        V = Oe.clone()
          .multiplyScalar(d === 'fall' ? 0.35 : 0.8)
          .addScaledVector(we, 0.75)
          .addScaledVector(D, 0.18 * ht)
          .normalize();
        It = we
          .clone()
          .multiplyScalar(0.85)
          .addScaledVector(Oe, 0.2)
          .addScaledVector(D, -0.35 * ht)
          .normalize();
      } else {
        V = $e
          .clone()
          .addScaledVector(D, (re ? 0.04 : 0.07) * ht)
          .normalize();
        It = $e
          .clone()
          .addScaledVector(D, (re ? 0 : -0.04) * ht)
          .normalize();
      }
      aimBone(n.bones.ua[Te], n.bones.la[Te], V, n.armW);
      aimBone(n.bones.la[Te], n.bones.ha[Te], It, n.armW);
      aimBone(n.bones.ha[Te], n.bones.fing[Te], It.clone().addScaledVector(UP, -0.12).normalize(), n.armW);
      n.bones.ha[Te].getWorldPosition(vA);
      n.bones.fing[Te].getWorldPosition(vB);
      twistTo(
        n.bones.ha[Te],
        vB.clone().sub(vA).normalize(),
        n.bones.thumb[Te],
        D.clone().multiplyScalar(-ht).addScaledVector(UP, 0.3).normalize(),
        n.armW,
      );
    }
    let Ae = vDive.clone().negate();
    let je = h && G < 0.32 ? 1 - easeInOut(G / 0.32) : 0;
    let Be = B.clone();
    Be.y = 0;
    Be.normalize();
    let ke = UP.clone().negate();
    for (let Te = 0; Te < 2; Te++) {
      let ht = Te ? 1 : -1;
      let V = Ae.clone()
        .addScaledVector(D, 0.12 * ht)
        .normalize();
      let It = Ae.clone()
        .addScaledVector(UP, 0.22)
        .addScaledVector(D, 0.06 * ht)
        .normalize();
      if (je > 0) {
        let at = Te === 0 ? Be.clone().multiplyScalar(0.95).addScaledVector(ke, 0.3) : Be.clone().multiplyScalar(-0.3).addScaledVector(ke, 0.9);
        let ve = Te === 0 ? ke.clone().addScaledVector(Be, -0.12) : Be.clone().multiplyScalar(-0.9).addScaledVector(ke, 0.3);
        V.lerp(at.addScaledVector(D, 0.1 * ht).normalize(), je).normalize();
        It.lerp(ve.normalize(), je).normalize();
      }
      if (h && G > 0.16 && d !== 'rise') {
        let at = easeInOut(clamp((G - 0.16) / 0.16, 0, 1));
        V.lerp(
          Be.clone()
            .multiplyScalar(-0.95)
            .addScaledVector(ke, 0.22)
            .addScaledVector(D, 0.1 * ht)
            .normalize(),
          at,
        ).normalize();
      }
      if (h && G > 0.22) {
        let at = easeInOut(clamp((G - 0.22) / 0.2, 0, 1)) * (d === 'rise' ? 0 : 1);
        It.lerp(
          Ae.clone()
            .multiplyScalar(0.45)
            .addScaledVector(UP, Te === 0 ? 0.9 : 0.6)
            .normalize(),
          at,
        ).normalize();
        V.addScaledVector(D, 0.08 * ht * at).normalize();
      }
      aimBone(n.bones.th[Te], n.bones.ca[Te], V, 1);
      aimBone(n.bones.ca[Te], n.bones.ft[Te], It, 1);
      aimBone(n.bones.ft[Te], n.bones.ball[Te], Ae.clone().addScaledVector(UP, -0.25).normalize(), 1);
      let mt = h && G < 0.34 ? 1 - easeInOut(clamp((G - 0.14) / 0.2, 0, 1)) : 0;
      if (mt > 0) {
        n.bones.th[Te].getWorldPosition(vA);
        let at = vA
          .clone()
          .addScaledVector(Be, Te === 0 ? 0.3 : -0.6)
          .addScaledVector(D, 0.06 * ht);
        at.y = 0.15;
        legIK(
          n,
          Te,
          at,
          Be.clone()
            .addScaledVector(UP, Te === 0 ? 0.3 : -0.5)
            .normalize(),
          mt,
        );
        aimBone(
          n.bones.ft[Te],
          n.bones.ball[Te],
          Be.clone()
            .multiplyScalar(Te === 0 ? 1 : 0.3)
            .addScaledVector(ke, Te === 0 ? 0.25 : 0.9)
            .normalize(),
          mt,
        );
      }
    }
  } else if (o === 'rise' && n.armW > 0.01) {
    let B = fromFacing(n, [1, 0, 0]);
    for (let G = 0; G < 2; G++) {
      let ee = G ? 1 : -1;
      n.bones.ua[G].getWorldPosition(vA);
      let re = new Vector3(vA.x, 0.06, vA.z).addScaledVector(B, 0.12).addScaledVector(D, 0.12 * ee);
      twoBoneIK(
        n.bones.ua[G],
        n.bones.la[G],
        n.bones.ha[G],
        n.Lu,
        n.Lf,
        re,
        D.clone().multiplyScalar(ee).addScaledVector(UP, -0.3).negate().multiplyScalar(-1),
        n.armW,
      );
    }
  } else if ((o === 'dig' || o === 'digS' || o === 'digD') && n.armW > 0.01) {
    let B = (touches.find((we) => we[2] === n.key && Math.abs(we[0] - t) < 0.8) || [t + 1])[0];
    let G = t - B;
    let ee;
    if (G < -0.2) {
      ee = [0.9, -0.44];
    } else if (G < 0) {
      let we = easeInOut((G + 0.2) / 0.2);
      ee = [lerp(0.9, 0.89, we), lerp(-0.44, -0.46, we)];
    } else {
      let we = easeInOut(clamp(G / 0.34, 0, 1));
      ee = o === 'digD' ? [lerp(0.89, 0.95, we), lerp(-0.46, -0.3, we)] : [lerp(0.89, 1, we), lerp(-0.46, -0.06, we)];
    }
    let re = fromFacing(n, [ee[0], ee[1], 0]);
    if (G > -0.35 && G < 0.06) {
      let we = new Vector3();
      n.bones.ua[0].getWorldPosition(we);
      n.bones.ua[1].getWorldPosition(vB);
      let Oe = we.add(vB).multiplyScalar(0.5);
      let Ae = new Vector3(s.p[0], s.p[1] - 0.13, s.p[2]).sub(Oe);
      let je = Math.hypot(Ae.x, Ae.z);
      if (Ae.y > -0.75 * je) {
        Ae.y = -0.75 * je;
      }
      Ae.normalize();
      let Be = clamp((G + 0.35) / 0.2, 0, 1) * clamp((0.06 - G) / 0.06, 0, 1);
      re = re.clone().lerp(Ae, Be).normalize();
    }
    platformArms(n, re, n.armW);
  } else if (n.armW > 0.01 && n.armFn) {
    for (let [B, G] of [
      [0, -1],
      [1, 1],
    ]) {
      let [ee, re] = n.armFn(G);
      aimBone(n.bones.ua[B], n.bones.la[B], fromFacing(n, ee), n.armW);
      aimBone(n.bones.la[B], n.bones.ha[B], fromFacing(n, re), n.armW);
    }
  }
  let de = 0;
  n.bk = lerp(n.bk || 0, de, Math.min(1, i * 14));
  if (n.bk > 0.02) {
    for (let [B, G] of [
      [0, -1],
      [1, 1],
    ]) {
      aimBone(n.bones.ha[B], n.bones.fing[B], fromFacing(n, [-0.3, 0.72, -0.62 * G]), n.bk * 0.9);
    }
  }
  if (o === 'block' && n.armW > 0.01) {
    let B = fromFacing(n, [1, 0, 0]);
    let G = new Vector3();
    let ee = new Vector3();
    n.bones.ua[0].getWorldPosition(G);
    n.bones.ua[1].getWorldPosition(ee);
    let re = G.clone().add(ee).multiplyScalar(0.5);
    let we = n.Lu + n.Lf;
    for (let Oe = 0; Oe < 2; Oe++) {
      let $e = Oe ? 1 : -1;
      let Ae = re
        .clone()
        .addScaledVector(UP, we * 0.8)
        .addScaledVector(B, we * 0.55)
        .addScaledVector(D, 0.13 * $e);
      twoBoneIK(n.bones.ua[Oe], n.bones.la[Oe], n.bones.ha[Oe], n.Lu, n.Lf, Ae, D.clone().multiplyScalar($e).addScaledVector(B, -0.5), n.armW);
      n.bones.la[Oe].getWorldPosition(vA);
      n.bones.ha[Oe].getWorldPosition(vB);
      let je = vB.clone().sub(vA).normalize();
      aimBone(
        n.bones.ha[Oe],
        n.bones.fing[Oe],
        je
          .clone()
          .addScaledVector(B, 0.5)
          .addScaledVector(D, 0.22 * $e)
          .normalize(),
        n.armW,
      );
      n.bones.ha[Oe].getWorldPosition(vA);
      n.bones.fing[Oe].getWorldPosition(vB);
      let Be = vB.clone().sub(vA).normalize();
      twistTo(n.bones.ha[Oe], Be, n.bones.thumb[Oe], D.clone().multiplyScalar(-$e), n.armW);
    }
  }
  if (o === 'set' || o === 'setRel') {
    let B = fromFacing(n, [1, 0, 0]);
    n.bones.head.getWorldPosition(vA);
    let G = e && e.pose && e.pose.find((ke) => ke[2] === o && t >= ke[0] && t < ke[1]);
    let ee = o === 'set' && G ? clamp((t - G[0]) / 0.28, 0, 1) : 1;
    let re = vA.clone().addScaledVector(UP, 0.26).addScaledVector(B, 0.13);
    let we = new Vector3(s.p[0], s.p[1], s.p[2]);
    let Oe = we.distanceTo(re);
    if (o === 'set' && Oe < 0.5) {
      re.lerp(we, clamp(1 - Oe / 0.5, 0, 1) * 0.5);
    }
    let $e = e && e.bset && t >= e.bset[0] && t < e.bset[1];
    let Ae = UP.clone()
      .multiplyScalar($e ? 0.85 : 0.93)
      .addScaledVector(B, $e ? -0.55 : 0.37)
      .normalize();
    let je = o === 'setRel' ? easeInOut(O) : 0;
    if (o === 'setRel') {
      n.bones.ua[0].getWorldPosition(vB);
      let ke = new Vector3();
      n.bones.ua[1].getWorldPosition(ke);
      let ht = vB
        .add(ke)
        .multiplyScalar(0.5)
        .addScaledVector(Ae, (n.Lu + n.Lf) * 0.97)
        .addScaledVector(UP, 0.06);
      re.lerp(ht, je);
    } else {
      re.addScaledVector(UP, -0.05 * R);
    }
    let Be = (o === 'setRel' ? 1 - clamp((t - (G ? G[0] : t) - 0.32) / 0.16, 0, 1) : 1) * easeInOut(ee);
    n.sk = lerp(n.sk || 0, Be, Math.min(1, i * 18));
    if (n.sk > 0.01) {
      let ke = B.clone().negate();
      for (let Te = 0; Te < 2; Te++) {
        let ht = Te ? 1 : -1;
        let V = re
          .clone()
          .addScaledVector(D, (0.085 + 0.09 * je) * ht)
          .addScaledVector(UP, -0.075 * (1 - je))
          .addScaledVector(B, -0.05 * (1 - je));
        twoBoneIK(
          n.bones.ua[Te],
          n.bones.la[Te],
          n.bones.ha[Te],
          n.Lu,
          n.Lf,
          V,
          D.clone().multiplyScalar(ht).addScaledVector(B, 0.25).addScaledVector(UP, 0.05).normalize(),
          n.sk,
        );
        {
          let mt = UP.clone()
            .multiplyScalar(0.85)
            .addScaledVector(D, -0.22 * ht)
            .addScaledVector(B, 0.12)
            .normalize();
          let at = Ae.clone()
            .addScaledVector($e ? ke : B, 0.35)
            .addScaledVector(D, -0.08 * ht)
            .normalize();
          aimBone(n.bones.ha[Te], n.bones.fing[Te], mt.lerp(at, je).normalize(), n.sk);
        }
        n.bones.ha[Te].getWorldPosition(vA);
        n.bones.fing[Te].getWorldPosition(vB);
        let It = vB.clone().sub(vA).normalize();
        twistTo(
          n.bones.ha[Te],
          It,
          n.bones.thumb[Te],
          D.clone()
            .multiplyScalar(-ht)
            .addScaledVector(ke, 0.25 * (1 - je))
            .addScaledVector($e ? ke : B, 0.45 * je)
            .addScaledVector(UP, 0.1)
            .normalize(),
          n.sk,
        );
      }
    }
  } else {
    n.sk = lerp(n.sk || 0, 0, Math.min(1, i * 12));
  }
  let ae = 0;
  if (!n.pf) {
    n.pf = [null, null];
  }
  if (!n.stp) {
    n.stp = [null, null];
  }
  let Z = !!n._reset;
  n._reset = false;
  if (n.legW > 0.01 && o !== 'dive') {
    if (l === 'air') {
      n.pf = [null, null];
      n.stp = [null, null];
      for (let [B, G] of [
        [0, -1],
        [1, 1],
      ]) {
        let [ee, re] = legDirs(n.c, G, {
          wd: n.o_wd,
          st: 0,
          kick: n.o_kick,
          tuck: n.o_tuck,
        });
        aimBone(n.bones.th[B], n.bones.ca[B], fromFacing(n, ee), n.legW);
        aimBone(n.bones.ca[B], n.bones.ft[B], fromFacing(n, re), n.legW);
        let we = n.footD[B];
        aimBone(n.bones.ft[B], n.bones.ball[B], fromFacing(n, [we[0] * 0.6, we[1] - 0.5, we[2]]), n.legW);
      }
    } else {
      ae = (n.Lt + n.Ls) * (1 - Math.cos(n.c)) * n.legW;
      if (n.th > 0 || z) {
        n.wrap.position.y -= 0;
      } else {
        n.wrap.position.y = -ae;
        n.wrap.updateMatrixWorld(true);
      }
      let B = n.legW < 0.6 || n.th > 0.3;
      for (let [G, ee] of [
        [0, -1],
        [1, 1],
      ]) {
        let re = (n.o_st || 0) * (ee < 0 ? 0.32 : -0.12);
        let we = fromFacing(n, [0.04 + re - Math.sin(n.th || 0) * 0.62, 0, ee * (n.hipW * 1.25 + (n.o_wd || 0) * 0.3 + n.c * 0.12)]);
        let Oe = new Vector3(n.x + we.x, n.footY, n.z + we.z);
        let $e = Oe.clone();
        $e.x += n.vx * 0.12;
        $e.z += n.vz * 0.12;
        if (!n.pf[G] || B || Z) {
          n.pf[G] = Oe.clone();
          n.stp[G] = null;
        }
        let Ae = n.pf[G];
        if (n.stp[G]) {
          let ke = n.stp[G];
          ke.u += i / ke.d;
          ke.to.copy($e);
          let Te = easeInOut(clamp(ke.u, 0, 1));
          Ae = ke.from.clone().lerp(ke.to, Te);
          Ae.y += Math.sin(Math.PI * clamp(ke.u, 0, 1)) * ke.h;
          if (ke.u >= 1) {
            n.pf[G] = ke.to.clone();
            n.pf[G].y = n.footY;
            n.stp[G] = null;
            Ae = n.pf[G];
          }
        } else {
          let ke = Math.hypot(n.pf[G].x - Oe.x, n.pf[G].z - Oe.z);
          let Te = n.stp[1 - G];
          if ((ke > 0.17 && !Te) || ke > 0.5) {
            n.stp[G] = {
              from: n.pf[G].clone(),
              to: $e.clone(),
              u: 0,
              d: clamp(0.2 - _ * 0.02, 0.13, 0.2),
              h: 0.05 + Math.min(0.06, ke * 0.12),
            };
          }
        }
        let je = fromFacing(n, [1, 0, ee * (o === 'dig' || o === 'digS' ? 0.5 : 0.25)]);
        legIK(n, G, Ae, je, n.legW);
        let Be = n.footD[G];
        aimBone(n.bones.ft[G], n.bones.ball[G], fromFacing(n, [Be[0], Be[1], Be[2] + ee * 0.15]), n.legW);
      }
    }
  } else {
    n.pf = [null, null];
    n.stp = [null, null];
  }
  n.y = a;
  if (n.th <= 0 && !z) {
    n.wrap.position.y = -ae + a;
    n.wrap.updateMatrixWorld(true);
  }
  {
    let B = 0;
    let G = (ee, re) => {
      ee.getWorldPosition(vA);
      if (re - vA.y > B) {
        B = re - vA.y;
        n._nb = ee.name;
      }
    };
    for (let ee = 0; ee < 2; ee++) {
      G(n.bones.ball[ee], 0.035);
      G(n.bones.ft[ee], n.footY - 0.01);
      G(n.bones.ca[ee], 0.075);
      G(n.bones.ha[ee], o === 'dive' || o === 'rise' ? 0 : 0.045);
    }
    G(n.bones.head, 0.14);
    G(n.bones.pelvis, 0.13);
    n._need = B;
    if (B > 5e-4) {
      n.wrap.position.y += B;
      n.wrap.updateMatrixWorld(true);
    }
  }
  let se = n.lookAt || s.p;
  let Me = n.bones.head;
  Me.getWorldPosition(vA);
  vC.set(se[0] - vA.x, se[1] - vA.y, se[2] - vA.z);
  let ue = ((Math.atan2(-vC.z, vC.x) - n.face + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  ue = clamp(ue, -1, 1);
  n.lookY = lerp(n.lookY || 0, ue, Math.min(1, i * 8));
  rotateWorld(Me, UP, n.lookY * 0.6);
  let Ne = n.torL * 0.6;
  if (o === 'hips') {
    Ne -= 0.45;
  }
  if (x.neck) {
    Ne += x.neck;
  }
  if (o === 'set' || o === 'setRel') {
    Ne += 0.3;
  }
  if (o === 'dig' || o === 'digS' || o === 'digD') {
    Ne += 0.2;
  }
  if (n.th > 0) {
    Ne += n.th * 0.55;
  }
  let le = n.bones.neck;
  rotateWorld(le, D, Ne);
}
// Zawodnicy tej samej drużyny omijają się: patrzymy 0,8 s naprzód po zaplanowanych torach
// i zawczasu odsuwamy obu w bok od miejsca, w którym by się zderzyli. Kto właśnie gra piłkę, nie ustępuje.
var AHEAD = [0, 0.07, 0.14, 0.21, 0.28, 0.36, 0.44, 0.53, 0.63, 0.75];
var passing = new Map();
function keepApart(n, e) {
  for (let [k, q] of passing) {
    if (n - q.t > 0.35 || n < q.t - 0.01) {
      passing.delete(k);
    }
  }
  let list = actors.filter((o) => o.wrap.visible && plan[o.key]);
  let info = list.map((o) => {
    let p = plan[o.key];
    let pose = (p.pose || []).find((q) => n >= q[0] - 0.15 && n < q[1]);
    // kto za chwilę zagra piłkę, biegnie dokładnie po swoim torze
    let lock = touches.some((q) => q[2] === o.key && q[0] - n > -0.2 && q[0] - n < 0.65);
    let busy =
      lock ||
      (p.dive || []).some((q) => n > q[0] - 0.3 && n < q[1]) ||
      (pose && /block|swingup|hit|follow|five|huddle|hands/.test(pose[2]));
    // obok siebie z zamiaru: podwójny blok, przybijanie piątek
    let tight = !!pose && /block|five|huddle|hands/.test(pose[2]);
    let at = AHEAD.map((t) => trackAt(p.mv, n + t));
    let net = o.team === 0 ? 1 : -1;
    // ile można się przesunąć w stronę siatki, nie dotykając jej
    let room = Math.max(0, Math.min(...at.map((q) => (9 - q[0]) * net)) - 0.6);
    return { o, busy, lock, tight, at, net, room, x: 0, z: 0 };
  });
  // kilka przejść, bo ustąpienie jednemu może zbliżyć do trzeciego
  let pairs = info.flatMap((a, i) => info.slice(i + 1).map((b) => [a, b]));
  for (let turn = 0; turn < 5; turn++) {
    for (let [a, b] of pairs) {
      let sx = b.x - a.x;
      let sz = b.z - a.z;
      if (a.o.team !== b.o.team || (a.tight && b.tight) || (a.lock && b.lock)) {
        continue;
      }
      let d = 9;
      let t = 0;
      AHEAD.forEach((_, q) => {
        let r = Math.hypot(b.at[q][0] - a.at[q][0] + sx, b.at[q][1] - a.at[q][1] + sz);
        if (r < d) {
          d = r;
          t = q;
        }
      });
      // względny ruch w chwili największego zbliżenia; przy mijaniu liczy się tylko odstęp w poprzek biegu
      let p = Math.max(0, t - 1);
      let q = Math.min(AHEAD.length - 1, t + 1);
      let rx = b.at[t][0] - a.at[t][0] + sx;
      let rz = b.at[t][1] - a.at[t][1] + sz;
      let vx = (b.at[q][0] - a.at[q][0] - b.at[p][0] + a.at[p][0]) / (AHEAD[q] - AHEAD[p]);
      let vz = (b.at[q][1] - a.at[q][1] - b.at[p][1] + a.at[p][1]) / (AHEAD[q] - AHEAD[p]);
      let v = Math.hypot(vx, vz);
      let min = 0.6 + clamp(v / 14, 0, 0.35);
      let dx = rx / (d || 1);
      let dz = rz / (d || 1);
      let mem = passing.get(a.o.key + '|' + b.o.key);
      if (v > 1.5) {
        let along = (rx * vx + rz * vz) / v;
        if (d > min + Math.abs(along) && !(mem && d < 1.4)) {
          continue;
        }
        // strona mijania: raz wybrana zostaje do końca spotkania, inaczej obaj „tańczyliby” w lewo i w prawo
        dx = -vz / v;
        dz = vx / v;
        if (mem && dx * mem.x + dz * mem.z < 0) {
          [dx, dz] = [-dx, -dz];
        }
        d = rx * dx + rz * dz;
        // zapamiętana strona nie obowiązuje, gdy tory i tak rozchodzą się wyraźnie drugą stroną
        let plain = (rx - sx) * dx + (rz - sz) * dz;
        if (mem ? plain < -0.22 : d < 0) {
          [dx, dz, d] = [-dx, -dz, -d];
        }
      } else if (d < 0.05) {
        [dx, dz] = mem ? [mem.x, mem.z] : [0, 1];
      }
      if (d > min) {
        continue;
      }
      passing.set(a.o.key + '|' + b.o.key, { x: dx, z: dz, t: n });
      let need = (min - d) * 0.8;
      let fa = a.lock ? 0 : b.lock ? 1 : a.busy === b.busy ? 0.5 : a.busy ? 0 : 1;
      // kto stoi przy siatce, nie ma gdzie ustąpić, więc brakującą część bierze ten dalszy od niej
      let toNet = need * Math.abs(dx);
      let ra = Math.max(0, a.room - a.x * a.net);
      let rb = Math.max(0, b.room - b.x * b.net);
      if (!b.lock && -dx * a.net > 0 && toNet * fa > ra) {
        fa = ra / toNet;
      } else if (!a.lock && dx * b.net > 0 && toNet * (1 - fa) > rb) {
        fa = 1 - rb / toNet;
      }
      a.x -= dx * need * fa;
      a.z -= dz * need * fa;
      b.x += dx * need * (1 - fa);
      b.z += dz * need * (1 - fa);
    }
  }
  let k = 1 - Math.exp(-e * 13);
  for (let { o, x, z, net, room } of info) {
    if (x * net > room) {
      x = net * room;
    }
    o.ax = lerp(o.ax || 0, clamp(x, -1.5, 1.5), k);
    o.az = lerp(o.az || 0, clamp(z, -1.5, 1.5), k);
  }
}
var NET_GAP = 0.3; // najmniejsza odległość środka ciała od siatki
var NET_TOP = 2.43;
var vNet = new Vector3();
var vElb = new Vector3();
// Ręce nie przechodzą przez siatkę. Nad taśmą wolno sięgnąć na drugą stronę (blok, dokończenie ataku);
// im niżej dłoń, tym bliżej własnej strony musi być.
function netArms(o) {
  let side = o.team === 0 ? 1 : -1;
  if ((9 - o.x) * side > 1.4) {
    return;
  }
  o.wrap.updateMatrixWorld(true);
  for (let p of [0, 1]) {
    for (let pass = 0; pass < 2; pass++) {
      let over = 0;
      for (let q of [o.bones.la[p], o.bones.ha[p], o.bones.fing[p]]) {
        q.getWorldPosition(vNet);
        let reach = clamp((vNet.y - NET_TOP - 0.03) / 0.28, 0, 1) * 0.75 - 0.07 * (vNet.y < NET_TOP + 0.05 ? 1 : 0);
        // koniec palców jest ok. 9 cm za kością środkowego palca
        let tip = q === o.bones.fing[p] ? 0.05 : 0;
        over = Math.max(over, (vNet.x - 9) * side + tip - reach);
      }
      if (over < 0.004) {
        break;
      }
      o.bones.la[p].getWorldPosition(vElb);
      o.bones.ua[p].getWorldPosition(vB);
      let pole = vElb.clone().sub(vB);
      pole.x -= side * 0.25;
      pole.y -= 0.1;
      o.bones.ha[p].getWorldPosition(vNet);
      let hand = o.bones.fing[p].getWorldPosition(new Vector3()).sub(vNet);
      vNet.x -= side * over;
      twoBoneIK(o.bones.ua[p], o.bones.la[p], o.bones.ha[p], o.Lu, o.Lf, vNet, pole.normalize(), 1);
      // dłoń odchyla się wzdłuż siatki zamiast w nią celować
      if (hand.x * side > 0) {
        hand.x *= pass ? 0 : 0.35;
      }
      aimBone(o.bones.ha[p], o.bones.fing[p], hand.normalize(), 1);
      o.wrap.updateMatrixWorld(true);
    }
  }
}
var RUN_TOOLS = { legIK: (...a) => legIK(...a), aimBone: (...a) => aimBone(...a), fromFacing: (...a) => fromFacing(...a) };
function moveActors(n, e, t, i, s = actors, r = plan) {
  let apart = s === actors && r === plan && !huddle;
  if (apart) {
    keepApart(n, e);
  }
  for (let o of s) {
    let a = r[o.key];
    let l = a ? trackAt(a.mv, n) : [o.x, o.z];
    if (a && apart) {
      l = [l[0] + (o.ax || 0), l[1] + (o.az || 0)];
    }
    if (o.lt == null || n < o.lt - 1e-4 || n - o.lt > 0.4 || e <= 0) {
      o.x = l[0];
      o.z = l[1];
      o.vx = 0;
      o.vz = 0;
      o.w = {};
      o._reset = true;
      o.th = 0;
    }
    o.lt = n;
    let c = Math.max(1, Math.ceil(e / 0.008));
    let h = e / c;
    let u = 11.5;
    for (let g = 0; g < c; g++) {
      let x = u * u * (l[0] - o.x) - 2 * u * o.vx;
      let L = u * u * (l[1] - o.z) - 2 * u * o.vz;
      o.vx += x * h;
      o.vz += L * h;
      let sp = Math.hypot(o.vx, o.vz);
      if (sp > 7.1) {
        o.vx *= 7.1 / sp;
        o.vz *= 7.1 / sp;
      }
      o.x += o.vx * h;
      o.z += o.vz * h;
    }
    // tułów nigdy nie dotyka siatki
    if (!rally || !rally.greet) {
      let side = o.team === 0 ? 1 : -1;
      if (a && apart && (9 - o.x) * side < NET_GAP) {
        o.x = 9 - side * NET_GAP;
        if (o.vx * side > 0) {
          o.vx = 0;
        }
      }
    }
    let d = t.p[0] - o.x;
    let f = t.p[2] - o.z;
    let _ = Math.atan2(-f, d);
    let y = o.team ? Math.PI : 0;
    let m = ((_ - y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    let p = clamp(m, -1.25, 1.25);
    let T = y + p;
    let w = Math.hypot(o.vx, o.vz);
    if (w > 1.2) {
      let x = ((Math.atan2(-o.vz, o.vx) - T + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      if (Math.abs(x) < 2.3) {
        T += x * clamp((w - 1.2) / 2, 0, 0.85);
      }
    }
    let v = a && a.face && a.face.find((g) => n >= g[0] && n < g[1]);
    o.lookAt = null;
    if (v) {
      let g = v[2].key ? getActor(v[2].key) : null;
      let x = g ? g.x : v[2].pt[0];
      let L = g ? g.z : v[2].pt[1];
      T = Math.atan2(-(L - o.z), x - o.x);
      o.lookAt = [x, g ? 1.5 : 1.1, L];
    }
    let S = a && a.dive && a.dive.find((g) => n >= g[0] && n < g[1]);
    if (S) {
      if (o.diveA == null || o.diveT !== S[0]) {
        o.diveT = S[0];
        o.diveA = Math.atan2(-(S[2][1] - o.z), S[2][0] - o.x);
      }
      T = o.diveA;
    } else {
      o.diveA = null;
    }
    let E = ((T - o.face + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    o.face += E * Math.min(1, e * (S ? 14 : v ? 7 : 6));
    let fresh = o._reset;
    poseActor(o, a, n, e, t, i);
    smoothPose(o, e, fresh || !o.wrap.visible);
    if (fresh) {
      o.run = null;
    } else {
      runFeet(o, e, o.gait, RUN_TOOLS);
    }
    if (apart && !(rally && rally.greet)) {
      netArms(o);
    }
  }
}
function trackAt(n, e) {
  if (e <= n[0][0]) {
    return [n[0][1], n[0][2]];
  }
  for (let i = 0; i < n.length - 1; i++) {
    let s = n[i];
    let r = n[i + 1];
    if (e <= r[0]) {
      let o = (e - s[0]) / (r[0] - s[0] || 1);
      return [lerp(s[1], r[1], o), lerp(s[2], r[2], o)];
    }
  }
  let t = n[n.length - 1];
  return [t[1], t[2]];
}
var setTouches = [];
var armTouches = []; /* odbicia dołem: piłka w chwili kontaktu leży na przedramionach */
var actors = [];
var plan = {};
var flight = [];
var touches = [];
var hops = [];
var tPoint = 1e9;
var tLast = 0; /* koniec ostatniego zaplanowanego lotu; piłka może jeszcze spadać do tPoint */
var timeline = null;
var tEnd = 0;
var actorById = new Map();
var getActor = (n) => actorById.get(n);
function poseAt(n, e, t) {
  let i = t < tPoint ? n.idlePose || 'ready' : 'stand';
  if (e && e.pose) {
    for (let [s, r, o] of e.pose) {
      if (t >= s && t < r) {
        i = o;
        break;
      }
    }
  }
  return i;
}
// podobne klucze (b1, b2, b3…) mają dawać zupełnie różne liczby
var scramble = (k) => {
  k = Math.imul(k ^ (k >>> 16), 0x45d9f3b);
  k = Math.imul(k ^ (k >>> 16), 0x45d9f3b);
  return (k ^ (k >>> 16)) >>> 0;
};
var hash = (n) => {
  let e = 2166136261;
  for (let t of String(n)) {
    e = Math.imul(e ^ t.charCodeAt(0), 16777619);
  }
  return e >>> 0;
};
var luma = (n) => {
  let e = new Color(n);
  return 0.299 * e.r + 0.587 * e.g + 0.114 * e.b;
};
var syncQueue = Promise.resolve();
function syncActors(n) {
  syncQueue = syncQueue.then(() => syncActorsNow(n)).catch((e) => console.error(e));
  return syncQueue;
}
// usunięcie postaci zwalnia też jej tekstury i siatki (wspólne siatki modeli zostają)
function dropFigure(o) {
  scene.remove(o.wrap);
  o.wrap.traverse((m) => {
    if (!m.isMesh) {
      return;
    }
    if (!m.geometry.userData.full) {
      m.geometry.dispose();
    }
    if (m.material.map && m.material.map.userData.canvas) {
      m.material.map.dispose();
    }
    m.material.dispose();
  });
  if (o.skel && o.skel.boneTexture) {
    o.skel.boneTexture.dispose();
  }
}
async function syncActorsNow(n) {
  for (let t of n) {
    let i = actorById.get(t.id);
    let s = JSON.stringify([t.kit, t.look, t.build]);
    if (i && i.kitKey !== s) {
      dropFigure(i);
      actorById.delete(t.id);
      i = null;
    }
    if (!i) {
      let r = hash(t.id);
      rngState = (r % 2147483646) + 1;
      i = {
        key: t.id,
        team: t.i,
        role: t.role,
        num: t.num,
        name: t.last || '',
        body: bodyFor(t.look, r),
        look: t.look || null,
        height: clamp(t.h || 1.95, 1.7, 2.15),
        build: t.build || 0,
        hairC: HAIR_COLORS[Math.floor(rng() * HAIR_COLORS.length)],
        hs: Math.floor(rng() * 4),
        stub: rng() < 0.45,
        x: t.x,
        y: 0,
        z: t.y,
        face: t.i ? Math.PI : 0,
        kit: t.kit,
        kitKey: s,
      };
      let o = t.kit;
      i.kit = {
        jersey: o.jersey,
        shorts: o.shorts,
        lib: o.lib,
        num: o.ink,
        libNum: o.libInk,
        pattern: o.pattern,
        trim: o.trim,
        libPattern: o.libPattern,
        libTrim: o.libTrim,
        crest: o.crest,
        sponsor: o.sponsor,
        sharp: 1 /* zawodnik na boisku: dokładniejszy nadruk niż na ławce */,
      };
      await buildFigure(i);
      actorById.set(t.id, i);
    }
    i.team = t.i;
    i.role = t.role;
  }
  let e = new Set(n.map((t) => t.id));
  actors = [...actorById.values()].filter((t) => e.has(t.key));
  for (let t of actorById.values()) {
    t.wrap.visible = e.has(t.key);
  }
}
var rally = null;
// Piłka lecąca na drugą stronę przechodzi NAD taśmą (2,43 m) — także mocna, płaska zagrywka i atak z drugiej linii. Gdy tor wypadłby niżej,
// podnosimy łuk dokładnie o tyle, ile brakuje. Wyjątek: zagranie, które ma skończyć w siatce.
var NET_CLEAR = 2.43 + 0.105 + 0.07;
function overNet(a, b, peak, kind) {
  if (kind === 'net' || (a[0] - 9) * (b[0] - 9) >= 0) {
    return peak;
  }
  let k = (9 - a[0]) / (b[0] - a[0]);
  let arc = 4 * k * (1 - k);
  let y = a[1] + (b[1] - a[1]) * k + peak * arc;
  // tuż przy siatce (blok, plas) łuk nic nie zmieni; tam wysokość wynika z punktu odbicia
  return y >= NET_CLEAR || arc < 0.12 ? peak : peak + (NET_CLEAR - y) / arc;
}
function planRally(n) {
  plan = {};
  flight = [];
  touches = [];
  hops = [];
  setTouches = [];
  armTouches = [];
  let e = (v) =>
    plan[v] ||
    (plan[v] = {
      mv: [],
      pose: [],
      jump: [],
      face: [],
      dive: [],
    });
  let t = [];
  let i = null;
  let s = null;
  let r = {};
  for (let v of n.pre) {
    r[v.id] = [v.x, v.y];
    // zawodnik zaczyna tam, gdzie stoi; na swoje miejsce dochodzi podczas podrzutu
    let q = actorById.get(v.id);
    let near = q && !n.snap && q.lt != null ? Math.hypot(q.x - v.x, q.z - v.y) : 0;
    let track = e(v.id).mv;
    if (near > 0.03 && near < 4) {
      track.push([0, q.x, q.z]);
      runTo(track, 0, 0.25, v.x, v.y);
    } else {
      track.push([0, v.x, v.y]);
    }
  }
  let busy = {};
  // bieg do punktu; `must` — musi zdążyć, bo odbija piłkę
  let o = (v, S, E, g, x, must) => {
    if (r[v]) {
      // atakujący i zagrywający z wyskoku najpierw lądują, potem biegną
      if (busy[v] > S) {
        S = busy[v];
        E = Math.max(E, S + 0.12);
      }
      runTo(e(v).mv, S, E, g, x, must);
      r[v] = [g, x];
    }
  };
  // zagrywający idzie dokładnie po torze z nagranego ruchu
  let serveRun = (v, name, x, z, dir, end) => {
    let mv = e(v).mv;
    while (mv.length > 1 && mv[mv.length - 1][0] > 0.26) mv.pop();
    let t = Math.max(0.26, mv[mv.length - 1][0] + 0.01);
    for (; t < end; t += 0.08) mv.push([t, x + dir * pathAt(name, t + LAG), z]);
    r[v] = [mv[mv.length - 1][1], z];
  };
  let posNow = (v, t) => posOn(e(v).mv, t);
  let l = (v) => actorById.get(v);
  let c = (v) => n.pre.find((S) => S.id === v);
  let h = (v, S) => {
    let E = S[0] - v[0];
    let g = S[1] - v[1];
    let x = Math.hypot(E, g) || 1;
    return [E / x, g / x];
  };
  let u = 0.4;
  let d = [9, 1.4, 4.5];
  let f = n.srv && c(n.srv);
  if (f) {
    let v = l(f.id);
    let S = e(f.id);
    let E = f.i === 0 ? 1 : -1;
    let g = f.x;
    let x = f.y;
    let L = v ? v.height : 1.95;
    if (n.jump) {
      let H = HIT.VB_JumpServe;
      u = H.t;
      serveRun(f.id, 'VB_JumpServe', g, x, E, u + 0.45);
      (S.acl || (S.acl = [])).push([0, 'VB_JumpServe', 0]);
      S.pose.push(
        [0, H.toss, 'jholds'],
        [H.toss, u - 0.62, 'jtoss'],
        [u - 0.62, u - 0.42, 'runback'],
        [u - 0.42, u - 0.25, 'swingup'],
        [u - 0.25, u - 0.03, 'cock'],
        [u - 0.03, u + 0.1, 'hit'],
        [u + 0.1, u + 0.5, 'follow'],
      );
      S.jump.push([u + JUMP.from, u + JUMP.to, 0.78]);
      busy[f.id] = u + JUMP.to + 0.05;
      let C = [g + E * L * 0.325, L * 0.927, x];
      d = [g + E * (pathAt('VB_JumpServe', u) + L * H.fwd), L * H.up + 0.776, x + E * L * H.right];
      flight.push([0, H.toss, C, C, 0, 'Zagrywka'], [H.toss, u, C, d, 2.3, 'Zagrywka']);
    } else {
      let H = HIT.VB_FloatServe;
      u = H.t;
      serveRun(f.id, 'VB_FloatServe', g, x, E, u + 0.6);
      (S.acl || (S.acl = [])).push([0, 'VB_FloatServe', 0]);
      S.pose.push([0, H.toss, 'holdball'], [H.toss, u - 0.16, 'floattoss'], [u - 0.16, u + 0.32, 'floathit'], [u + 0.32, u + 0.75, 'floatfol']);
      let A = [g + E * L * 0.237, L * 0.944, x + E * L * 0.115];
      d = [g + E * (pathAt('VB_FloatServe', u) + L * H.fwd), L * H.up, x + E * L * H.right];
      flight.push([0, H.toss, A, A, 0, 'Zagrywka'], [H.toss, u, A, d, 0.55, 'Zagrywka']);
    }
    hops.push([u + 0.15, 1 - f.i]);
    for (let A of n.pre) {
      if (A.i !== f.i || A.id === f.id) {
        continue;
      }
      let C = Math.abs(A.x - 9) < 3.6;
      e(A.id).face.push([
        0,
        u + 0.35,
        {
          pt: [9, A.y],
        },
      ]);
      e(A.id).pose.push([0, u + 0.35, C ? 'bready' : 'ready']);
    }
  }
  let _ = [
    {
      t: 0,
      ph: 'Zagrywka',
    },
  ];
  let y = u;
  let m = d;
  let p = n.steps;
  let T = 0;
  for (let v = 0; v < p.length; v++) {
    let S = p[v];
    let E = Math.max(0.18, S.dur / 1e3);
    let g = y;
    let x = y + E;
    let L = S.k;
    let A = S.id;
    let C = A && l(A);
    let R = [S.to.x, Math.max(0.11, S.to.h), S.to.y];
    let O = {};
    for (let N in r) {
      O[N] = r[N].slice();
    }
    let P = (m[0] - 9) * (S.to.x - 9) < 0 || L === 'att' || L === 'free';
    let nextId = p[v + 1] && ['blk', 'dig'].includes(p[v + 1].k) ? p[v + 1].id : null;
    for (let N of S.moves) {
      let own = N.id === A;
      if (own && (L === 'rec' || L === 'dig' || L === 'mix' || L === 'att' || (L === 'ace' && S.touch))) {
        r[N.id] = [N.x, N.y]; /* dojście do piłki planujemy niżej */
        continue;
      }
      let z = N.j ? x - 0.2 : own && L === 'set' ? x - 0.3 : x;
      if (P && !N.j && !own) {
        z = Math.min(z, g + Math.max(0.3, (x - g) * 0.45));
      }
      let D = N.id === i && s === 'dig' ? Math.min(g + 0.3, z - 0.12) : g;
      o(N.id, D, Math.max(D + 0.12, z), N.x, N.y, (own && L === 'set') || N.id === nextId);
    }
    if (C && (L === 'rec' || L === 'dig' || L === 'mix' || (L === 'ace' && S.touch))) {
      let N = r[A];
      let z = [S.to.x, S.to.y];
      let D = Math.hypot(N[0] - O[A][0], N[1] - O[A][1]);
      let K = L === 'dig' && D > 1.05; /* daleko — obrona w rzucie */
      let k = h(z, [m[0], m[2]]);
      let q = L === 'rec' && !n.jump && !K && (Math.abs(z[0] - 9) < 4.2 || Math.floor(x * 1e3 + z[0] * 31 + z[1] * 17) % 4 === 0);
      let j = C.height || 1.9;
      let de = L === 'rec' && !q && !K;
      let ae = K ? 1.05 : (q ? HIT.VB_Set : de ? HIT.VB_Pass : L === 'dig' ? HIT.VB_Dig : { fwd: 0.33 }).fwd * j;
      {
        // obrońca czyta atak i rusza chwilę przed uderzeniem, przyjmujący — zaraz po zagrywce
        let start = L === 'dig' ? Math.max(T + 0.05, g - 0.32) : g + 0.06;
        let end = x - (K ? 0.28 : L === 'dig' ? 0.12 : 0.22);
        o(A, start, Math.max(start + 0.12, end), z[0] - k[0] * ae, z[1] - k[1] * ae, true);
      }
      let Z = L === 'dig';
      R = [z[0], K ? 0.38 : (q ? HIT.VB_Set : Z ? HIT.VB_Dig : HIT.VB_Pass).up * j, z[1]];
      if (q) {
        let se = p[v + 1] ? [p[v + 1].to.x, p[v + 1].to.y] : [9, 4.5];
        (e(A).acl || (e(A).acl = [])).push([Math.max(g, x - HIT.VB_Set.t), 'VB_Set', x - HIT.VB_Set.t]);
        e(A).pose.push([Math.max(g, x - 0.55), x, 'set'], [x, x + 0.32, 'setRel']);
        setTouches.push([x, A]);
        e(A).face.push([
          g,
          x + 0.3,
          {
            pt: se,
          },
        ]);
      } else {
        if (K) {
          e(A).dive.push([x - 0.3, x + 0.95, [z[0], z[1]]]);
          e(A).pose.push([x - 0.3, x + 0.95, 'dive']);
        } else {
          if (L === 'rec') {
            (e(A).acl || (e(A).acl = [])).push([Math.max(g, x - HIT.VB_Pass.t), 'VB_Pass', x - HIT.VB_Pass.t]);
          } else {
            if (Z) {
              (e(A).acl || (e(A).acl = [])).push([Math.max(g, x - HIT.VB_Dig.t), 'VB_Dig', x - HIT.VB_Dig.t]);
            }
          }
          e(A).pose.push([Math.max(g, x - 0.75), x + 0.5, Z ? 'digD' : 'dig']);
          e(A).face.push([
            g,
            x + 0.1,
            {
              pt: [m[0], m[2]],
            },
          ]);
        }
      }
      if (!q && !K) {
        armTouches.push([x, A]);
      }
      if (S.touch) {
        touches.push([x, String(S.touch.n), A]);
      }
    } else if (C && L === 'ace') {
      e(A).pose.push([Math.max(g, x - 0.5), x + 0.3, 'dig']);
    } else if (C && L === 'set') {
      let N = r[A];
      let z = p[v + 1] ? [p[v + 1].to.x, p[v + 1].to.y] : [9, 4.5];
      let D = h(N, z);
      let K = C.team === 0 ? -1 : 1;
      if ((z[1] - N[1]) * K < -1.2 && Math.abs(z[0] - 9) < 3.4) {
        let q = [0, K];
        {
          let j = C.height || 1.95;
          R = [N[0] + q[0] * j * HIT.VB_SetB.fwd, j * HIT.VB_SetB.up, N[1] + q[1] * j * HIT.VB_SetB.fwd];
        }
        e(A).bset = [Math.max(g, x - 0.6), x + 0.4];
        (e(A).acl || (e(A).acl = [])).push([Math.max(g, x - HIT.VB_SetB.t), 'VB_SetB', x - HIT.VB_SetB.t]);
        e(A).pose.push([Math.max(g, x - 0.55), x, 'set'], [x, x + 0.34, 'setRel']);
        setTouches.push([x, A]);
        e(A).face.push([
          Math.max(g, x - 0.6),
          x + 0.35,
          {
            pt: [N[0], N[1] + K * 20],
          },
        ]);
      } else {
        {
          let q = C.height || 1.95;
          R = [N[0] + D[0] * q * HIT.VB_Set.fwd, q * HIT.VB_Set.up, N[1] + D[1] * q * HIT.VB_Set.fwd];
        }
        (e(A).acl || (e(A).acl = [])).push([Math.max(g, x - HIT.VB_Set.t), 'VB_Set', x - HIT.VB_Set.t]);
        e(A).pose.push([Math.max(g, x - 0.55), x, 'set'], [x, x + 0.32, 'setRel']);
        setTouches.push([x, A]);
        e(A).face.push([
          Math.max(g, x - 0.6),
          x + 0.3,
          {
            pt: z,
          },
        ]);
      }
      if (S.touch) {
        touches.push([x, String(S.touch.n), A]);
      }
    } else if (C && (L === 'att' || L === 'free')) {
      let N = r[A];
      let z = C.team === 0 ? 1 : -1;
      let D = S.s || {};
      for (let K in r) {
        let k = l(K);
        if (k && k.team !== C.team && Math.abs(r[K][0] - 9) > 3) {
          t.push([Math.max(0, g - 0.2), x + 0.2, K]);
        }
      }
      if (L === 'att' && !(D.d === 'tip' && false)) {
        let K = N.slice();
        let k = K[1] < 2.6 ? -1 : K[1] > 6.4 ? 1 : 0;
        let q = -pathAt('VB_Attack', 0);
        let j = clamp(K[0] - z * q, -0.5, 18.5);
        let de = clamp(K[1] + k * 0.8, -0.9, 9.9);
        let ae = e(A);
        // rozbieg: najpierw cofnięcie na start, potem trzy kroki do siatki; przy szybkiej piłce zaczyna się przed wystawą
        let Z = x - RUNUP;
        let se = Math.max(0, Math.min(g - 0.15, T + 0.15, Z - 0.2));
        let from = posNow(A, se);
        let room = (Z - se) * 4.6;
        let far = Math.hypot(j - from[0], de - from[1]);
        if (far > room) {
          j = lerp(from[0], j, room / far);
          de = lerp(from[1], de, room / far);
        }
        runTo(ae.mv, se, Z - 0.02, j, de, true);
        // same kroki rozbiegu — po torze z nagranego ruchu
        for (let t = Z; t < x - LAG; t += 0.08) {
          let u = pathAt('VB_Attack', t - Z + LAG) / pathAt('VB_Attack', 0);
          ae.mv.push([t, K[0] + (j - K[0]) * u, K[1] + (de - K[1]) * u]);
        }
        ae.mv.push([x - LAG, K[0], K[1]]);
        r[A] = K;
        ae.face = (ae.face || []).concat([
          [
            se,
            x + 0.1,
            {
              pt: [9, K[1]],
            },
          ],
        ]);
        if (!ae.pose.some((Ne) => Ne[0] <= Z && Ne[1] > se)) {
          ae.pose.push([se, Math.max(se + 0.05, Z), 'ready']);
        }
      }
      if (L === 'free') {
        R = [N[0] + z * 0.25, (C.height || 1.95) + 0.1, N[1]];
        e(A).pose.push([Math.max(g, x - 0.45), x, 'set'], [x, x + 0.3, 'setRel']);
      } else {
        let K = D.d === 'tip';
        let nm = K ? 'VB_Tip' : 'VB_Attack';
        let H = HIT[nm];
        let ht = C.height || 1.95;
        R = [N[0] + z * ht * H.fwd, ht * H.up + JUMP.h * 0.995, N[1] + z * ht * H.right];
        e(A).jump.push([x + JUMP.from, x + JUMP.to, JUMP.h]);
        busy[A] = x + JUMP.to + 0.05;
        (e(A).acl || (e(A).acl = [])).push([x - H.t, nm, x - H.t]);
        e(A).pose.push(
          [Math.max(g, x - 0.75), x - 0.42, 'runback'],
          [x - 0.42, x - 0.25, 'swingup'],
          [x - 0.25, x - 0.03, K ? 'tipload' : 'cock'],
          [x - 0.03, x + 0.1, K ? 'tip' : 'hit'],
          [x + 0.1, x + 0.5, 'follow'],
        );
        for (let k of S.moves) {
          if (k.id === A || !k.j) {
            continue;
          }
          let q = l(k.id);
          if (q) {
            if (q.team !== C.team) {
              if (Math.abs(k.x - 9) > 1.3) {
                e(k.id).pose.push([x - 0.3, x + 0.5, 'deff']);
                continue;
              }
              e(k.id).jump.push([x - 0.12, x + 0.5, 0.6]);
              e(k.id).pose.push([g, x - 0.12, 'bready'], [x - 0.12, x + 0.55, 'block']);
              e(k.id).face.push([
                g,
                x + 0.65,
                {
                  pt: [q.team === 0 ? 40 : -22, k.y],
                },
              ]);
            } else {
              e(k.id).pose.push([x - 0.25, x + 0.6, 'defready']);
            }
          }
        }
        hops.push([x, 1 - C.team]);
      }
      if (S.touch) {
        touches.push([x, String(S.touch.n), A]);
      }
    } else if (C && L === 'blk') {
      let N = e(A);
      N.face.push([
        g,
        x + 0.35,
        {
          pt: [C.team === 0 ? 40 : -22, r[A][1]],
        },
      ]);
      let z = N.pose.find((D) => D[2] === 'block' && D[1] >= g - 0.05);
      if (z) {
        z[1] = Math.max(z[1], x + 0.3);
      } else {
        N.pose.push([g, x + 0.3, 'block']);
      }
      R = [r[A][0] + (C.team === 0 ? 0.3 : -0.3), Math.max(2.7, R[1]), r[A][1]];
      touches.push([x, 'B', A]);
    } else if (L === 'floor') {
      let N = h([m[0], m[2]], [R[0], R[2]]);
      let z = R[0] < 9 ? 0 : 1;
      let D = x - 0.32;
      let K = Math.max(0, g - 0.3);
      let k = null;
      for (let q of S.moves) {
        let j = l(q.id);
        if (!j || q.id === A || j.team !== z) {
          continue;
        }
        let de = e(q.id);
        let ae = posNow(q.id, K);
        let Z = [ae[0] - R[0], ae[1] - R[2]];
        let se = [-N[1], N[0]];
        let Me = Math.sign(Z[0] * se[0] + Z[1] * se[1]) || 1;
        let Ce = [se[0] * Me + N[0] * 0.75, se[1] * Me + N[1] * 0.75];
        let ue = Math.hypot(Ce[0], Ce[1]);
        for (let [Ne, le] of [
          [[N[0], N[1]], 0],
          [[Ce[0] / ue, Ce[1] / ue], 0.5],
        ]) {
          let B = R[0] + Ne[0] * 1.05;
          let G = R[2] + Ne[1] * 1.05;
          if (B < -1.5 || B > 19.5 || G < -1.5 || G > 10.5) {
            continue;
          }
          let ee = Math.hypot(B - ae[0], G - ae[1]);
          if (ee <= (D - K) * 5 + 0.25 && (!k || ee + le < k.d)) {
            k = {
              id: q.id,
              d: ee + le,
              Sx: B,
              Sz: G,
              p0: ae,
            };
          }
        }
      }
      if (k) {
        let q = e(k.id);
        runTo(q.mv, K, D, k.Sx, k.Sz, true);
        r[k.id] = [k.Sx, k.Sz];
        q.pose.push([K, D, 'lunge']);
        let j = Math.floor(x * 997 + R[0] * 13) % 3;
        q.dive.push([D, x + 1, [R[0], R[2]], j === 0 ? 0 : j === 1 ? 1 : -1]);
        q.pose.push([D, x + 1, 'dive']);
      }
    }
    flight.push([g, x, m, R, overNet(m, R, S.peak || 0, L), S.ph || '', v === 0 ? (n.spin === 2 ? 'srvJump' : 'srvFloat') : s === 'att' && p[v - 1].s && p[v - 1].s.d === 'tip' ? 'tip' : s]);
    _.push({
      t: g,
      ph: S.ph || '',
    });
    m = R;
    T = g;
    y = x;
    i = A;
    s = L;
  }
  for (let [v, S, E] of t) {
    e(E).pose.push([v, S, 'deff']);
  }
  // Punkt zapada, gdy piłka dotknie parkietu. Po nieudanym przyjęciu, obronie albo bloku ostatni ruch kończy się w powietrzu,
  // więc doliczamy czas spadania. Gwizdek za błąd (siatka, linia 3 m) jest od razu.
  let last = y;
  let drop = m[1] > 0.3 && s !== 'whistle' ? clamp(Math.sqrt((2 * m[1]) / 9.81), 0.3, 0.75) : 0;
  let w = last + drop;
  tPoint = w;
  tLast = last;
  timeline = { serve: u, starts: _.slice(1).map((q) => q.t), last, point: w };
  {
    let q = flight[flight.length - 1];
    let dq = q[1] - q[0] || 1;
    let vel = [(q[3][0] - q[2][0]) / dq, 0, (q[3][2] - q[2][2]) / dq];
    let stuck = p.some((S) => S.k === 'net');
    if (m[1] > 0.3) {
      let fall = drop || 0.5;
      let at = [m[0] + vel[0] * 0.1, 0.11, m[2] + vel[2] * 0.1];
      // parabola od wysokości odbicia do parkietu: najpierw wolno, potem coraz szybciej
      flight.push([last, last + fall, m, at, m[1] / 4, '', 'roll']);
      bounce(flight, last + fall, at, vel, true);
    } else {
      bounce(flight, w, m, vel, stuck);
    }
  }
  // zbliżenia tylko w transmisji z kamerą „Automatyczna”; w pozostałych widokach przerwa po punkcie zostaje krótka
  let emo = view.tv && view.mode === 'auto' ? n.emo || (n.short ? 0 : 1) : n.short ? 0 : 1;
  emoNow = emo;
  reactions({
    t: w,
    type: n.sig && n.sig.type,
    winner: n.winner,
    hero: heroOf(n),
    long: emo > 0,
    emo,
    players: n.pre.map((v) => {
      let q = posNow(v.id, w);
      return { key: v.id, team: v.i, x: q[0], z: q[1] };
    }),
    planOf: e,
    hash: (k) => scramble(hash(k)),
    runTo,
  });
  tEnd = w + AFTER[emo];
  return _;
}
var tRally = 0;
var lastNow = null;
var camCut = true;
var camKey = '';
var rallyNo = 0;
var idleT = 0; /* zegar przerwy między akcjami: zawodnicy dochodzą na swoje miejsca */
var idleKey = '';
var waiting = null; /* akcja czeka, aż wszyscy staną na miejscach */
var playNo = 0; /* numer akcji: stop() w trakcie jej przygotowania unieważnia ją, zanim się zacznie */
var clock = 0;
var running = false;
var camPos = [9, 10.5, 25];
var camTarget = [9, 0.6, 4.5];
var camFov = 0.66;
var viewProj = new Matrix4().elements;
var touchBadges = {};
var restBall = [9, 1.3, 4.5];
var holderId = null;
var idleJump = false;
function handPoint(n, e) {
  e = e ? 1 : 0;
  let t = actorById.get(n);
  if (!t || !t.wrap.visible) {
    return null;
  }
  let i = new Vector3();
  let s = new Vector3();
  t.bones.ha[e].getWorldPosition(i);
  t.bones.fing[e].getWorldPosition(s);
  i.add(s).multiplyScalar(0.5).addScaledVector(UP, 0.1);
  return [i.x, i.y, i.z];
}
function holdPoint(n) {
  let e = actorById.get(n);
  if (!e || !e.wrap.visible) {
    return null;
  }
  let t = new Vector3();
  let i = new Vector3();
  e.bones.ha[0].getWorldPosition(t);
  e.bones.ha[1].getWorldPosition(i);
  let s = t
    .add(i)
    .multiplyScalar(0.5)
    .addScaledVector(fromFacing(e, [1, 0, 0]), 0.07);
  s.y += 0.03;
  return [s.x, s.y, s.z];
}
var camOverride = null;
var huddle = false;
var replayWord = 'POWTÓRKA';
// koniec akcji (także przerwanej symulacją): podpis z nazwiskiem znika razem z ujęciem
function hideName(r) {
  if (r.shown != null && r.onShot) {
    r.shown = null;
    r.onShot(null);
  }
}
var storyNo = 0; /* kolejne ważne punkty dostają różne ujęcia */
var emoNow = 0; /* jak ważny był punkt: 0–3 (patrz director.js) */
// w którą stronę zawodnik będzie zwrócony w chwili `t` (obowiązuje pierwszy pasujący wpis planu)
function faceAt(o, t) {
  let f = (plan[o.key].face || []).find((q) => t >= q[0] && t < q[1]);
  if (!f || !f[2] || !f[2].pt) {
    return o.face;
  }
  let p = posOn(plan[o.key].mv, t);
  return Math.atan2(-(f[2].pt[1] - p[1]), f[2].pt[0] - p[0]);
}
// ujęcie po punkcie: zawodnik z bliska (bohater albo zawiedziony rywal), radość drużyny, ławka, trener, kibice
function chooseShot(kind, k) {
  let at = (o, t) => {
    let q = posOn(plan[o.key].mv, t);
    return { x: q[0], z: q[1], key: o.key };
  };
  let from = tPoint + rally.story[k][0];
  let win = rally.winner;
  if (kind === 'hero' || kind === 'loser') {
    let h = actorById.get(rally.hero);
    if (kind === 'loser') {
      // najbliżej miejsca, gdzie spadła piłka
      let p = flight[flight.length - 1][3];
      let foes = actors.filter((o) => o.team === 1 - win && o.key !== rally.hero);
      h = foes.sort((a, b) => Math.hypot(a.x - p[0], a.z - p[2]) - Math.hypot(b.x - p[0], b.z - p[2]))[0];
    }
    if (!h) {
      return null;
    }
    let refs = staff.filter((o) => o.mode === 'stand');
    let mates = actors.filter((o) => o !== h);
    let when = [{ h, others: mates.concat(refs) }];
    let last = Math.min(rally.story[k][1], tEnd - tPoint) - rally.story[k][0];
    for (let q = 0.4; q < last + 0.1; q += 0.4) {
      when.push({ h: at(h, from + q), others: mates.map((o) => at(o, from + q)).concat(refs) });
    }
    let s = heroShot(when, h.key + rally.id, faceAt(h, from + 0.5));
    return s && { ...s, id: h.key };
  }
  let star = actorById.get(rally.hero);
  let mates = actors.filter((o) => o.team === win);
  let pts = mates.map((o) => at(o, from + 0.4));
  let c = star && star.team === win ? at(star, from + 0.4) : null;
  let mid = c ? [c.x, c.z] : [pts.reduce((v, o) => v + o.x, 0) / pts.length, pts.reduce((v, o) => v + o.z, 0) / pts.length];
  return sideShot(kind, { side: win, at: mid, acts: actors, hs: (hall && hall.cfg.homeSide) || 0, small: !!hall && hall.cfg.kind === 'small', tag: '-' + rally.id });
}
// w ujęciach z bliska zawodnik, który wejdzie tuż pod obiektyw, znika do końca ujęcia (inaczej cały ekran zasłaniają plecy albo ręka)
var lensOut = new Set();
var lensKey = '';
function clearLens(key) {
  if (key !== lensKey) {
    lensKey = key;
    for (let o of lensOut) {
      if (actors.includes(o)) {
        o.wrap.visible = true;
      }
    }
    lensOut.clear();
  }
  if (!/^(hero|team|bench|coach|fans)/.test(key)) {
    return;
  }
  for (let o of actors) {
    if (!lensOut.has(o) && o.wrap.visible && Math.hypot(o.x - camPos[0], o.z - camPos[2]) < 1.15) {
      o.wrap.visible = false;
      lensOut.add(o);
    }
  }
}
function pickCamera(n) {
  const shot = (key, pos, at, fov) => ({ key, pos, at, fov });
  if (camOverride) {
    return shot('override', ...camOverride);
  }
  if (huddle && !rally) {
    return shot('huddle', [9, 5.2, 10.5], [9, 0.7, -0.9], 0.66);
  }
  if (rally && rally.sub) {
    let t = rally.subTeam === 0 ? 7 : 11;
    return shot('sub', [t, 5.2, 11.5], [t, 0.7, 0.2], 0.62);
  }
  if (rally && rally.greet) {
    // szeroko, żeby cały rząd zmieścił się w kadrze, potem bliżej przy podawaniu rąk
    let k = easeInOut(clamp((tRally - 1.6) / 2, 0, 1));
    return shot('greet', [9 + Math.sin(tRally * 0.12) * 2, lerp(6.2, 4.2, k), lerp(19.5, 13.2, k)], [9, 0.9, 4.4], 0.66);
  }
  if (rally && rally.replay) {
    return rally.replay.cam;
  }
  const main = SHOTS.main(n, camera.aspect);
  if (!view.tv || view.mode === 'main') {
    return main;
  }
  if (view.mode === 'end') {
    return SHOTS.end(0, 4.5);
  }
  if (view.mode === 'net') {
    return { ...SHOTS.net(0, 3.2), key: 'net', pos: [8.2, 3.7, 14.4], at: [9 + clamp(n[0] - 9, -5, 5) * 0.45, 1.5, 3.4], fov: 0.72 };
  }
  if (rally) {
    if (rally.srvId && rally.endCam && tRally < rally.tServe + 0.24) {
      let q = actorById.get(rally.srvId);
      return SHOTS.end(rally.srvTeam, q ? q.z : 4.5);
    }
    // po punkcie: kolejne ujęcia z opowieści; gdy któregoś nie da się pokazać (ktoś zasłania), zostaje poprzednie
    let q = tRally - tPoint;
    let k = q > 0 ? rally.story.findIndex((o) => q >= o[0] && q < o[1]) : -1;
    if (k >= 0 && rally.sel[k] === undefined) {
      rally.sel[k] = chooseShot(rally.story[k][2], k) || null;
    }
    for (; k >= 0; k--) {
      let o = rally.sel[k];
      if (o) {
        let dt = q - rally.story[k][0];
        return o.kind ? sideCam(o, dt) : heroCam(o, actorById.get(o.id), dt);
      }
    }
  }
  return main;
}
function roundRect(n, e, t, i, s) {
  hud.beginPath();
  hud.moveTo(n + s, e);
  hud.arcTo(n + t, e, n + t, e + i, s);
  hud.arcTo(n + t, e + i, n, e + i, s);
  hud.arcTo(n, e + i, n, e, s);
  hud.arcTo(n, e, n + t, e, s);
  hud.closePath();
}
function drawHud(n) {
  hud.clearRect(0, 0, hudCanvas.width, hudCanvas.height);
  let e = hudCanvas.width / (viewW || 1);
  hud.save();
  hud.scale(e, e);
  let t = (i) => {
    let s = viewProj;
    let r = s[0] * i[0] + s[4] * i[1] + s[8] * i[2] + s[12];
    let o = s[1] * i[0] + s[5] * i[1] + s[9] * i[2] + s[13];
    let a = s[3] * i[0] + s[7] * i[1] + s[11] * i[2] + s[15];
    return a < 0.1 ? null : [((r / a) * 0.5 + 0.5) * viewW, (1 - ((o / a) * 0.5 + 0.5)) * viewH, a];
  };
  // kółka z numerami tylko w ujęciach z gry; w trybie TV są mniejsze i znikają, gdy zasłaniałyby piłkę
  let wide = !/^(hero|floor|block|override|sub|team|bench|coach|fans)/.test(camKey) && !(rally && rally.replay);
  let ballAtScreen = t([ball.position.x, ball.position.y, ball.position.z]);
  for (let i of view.nums === 'off' || !wide ? [] : actors) {
    let s = t([i.x, i.y + 2.3, i.z]);
    if (!s) {
      continue;
    }
    let r = Math.max(7, Math.min(view.tv ? 10 : 12, 190 / s[2])) * (view.tv ? viewH / 1080 + 0.25 : 1);
    if (rally && ballAtScreen && Math.hypot(ballAtScreen[0] - s[0], ballAtScreen[1] - s[1]) < r * 2.4) {
      continue;
    }
    let o = touchBadges[i.key];
    let a = i.role === 'L' ? i.kit.lib : i.kit.jersey;
    hud.globalAlpha = 0.92;
    hud.fillStyle = a;
    hud.strokeStyle = '#ffffffd0';
    hud.lineWidth = 1.4;
    hud.beginPath();
    hud.arc(s[0], s[1], r, 0, 7);
    hud.fill();
    hud.stroke();
    hud.fillStyle = luma(a) > 0.6 ? '#111' : '#fff';
    hud.font = `800 ${r * 1.05}px system-ui`;
    hud.textAlign = 'center';
    hud.textBaseline = 'middle';
    hud.fillText(i.num ?? '', s[0], s[1] + r * 0.05);
    if (o) {
      hud.fillStyle = '#fde047';
      hud.beginPath();
      hud.arc(s[0] + r * 1.35, s[1] - r * 0.9, r * 0.72, 0, 7);
      hud.fill();
      hud.fillStyle = '#111';
      hud.font = `900 ${r * 0.9}px system-ui`;
      hud.fillText(o.n, s[0] + r * 1.35, s[1] - r * 0.85);
    }
    hud.globalAlpha = 1;
  }
  if (rally && n > tPoint && rally.label && !rally.replay) {
    let i = clamp((n - tPoint) / 0.2, 0, 1);
    hud.globalAlpha = i;
    let s = Math.min(360, viewW - 40);
    let r = (viewW - s) / 2;
    let o = 8;
    roundRect(r, o, s, 46, 10);
    hud.fillStyle = '#05070deb';
    hud.fill();
    hud.fillStyle = rally.wcol || '#ffb020';
    roundRect(r, o, 8, 46, 4);
    hud.fill();
    hud.textAlign = 'center';
    hud.fillStyle = '#ffb020';
    hud.font = '900 20px system-ui';
    hud.fillText(rally.label, r + s / 2 + 4, o + 24, s - 24);
    hud.globalAlpha = 1;
  }
  if (rally && rally.replay) {
    let k = view.tv ? viewH / 1080 : 0.62;
    hud.fillStyle = '#f5c518';
    hud.font = `800 ${Math.round(30 * k)}px Barlow Condensed,system-ui`;
    hud.textAlign = 'center';
    hud.textBaseline = 'middle';
    let w = hud.measureText(replayWord).width + 36 * k;
    roundRect(viewW / 2 - w / 2, 22 * k, w, 46 * k, 4 * k);
    hud.fill();
    hud.fillStyle = '#14100a';
    hud.fillText(replayWord, viewW / 2, 46 * k);
  }
  hud.globalAlpha = view.tv ? 0 : 0.55; /* pełna lista licencji: Ustawienia → O grze */
  hud.fillStyle = '#94a3b8';
  hud.font = '600 9px system-ui';
  hud.textAlign = 'right';
  hud.textBaseline = 'bottom';
  hud.fillText(
    'Postacie: MakeHuman (CC0) \xB7 animacje: Quaternius (CC0) \xB7 odcienie sk\xF3ry: Monk Skin Tone Scale (CC BY 4.0)',
    viewW - 6,
    viewH - 4,
  );
  hud.globalAlpha = 1;
  hud.restore();
}
var manual = false;
// pomiar płynności dla jakości „auto”: średnio poniżej 32 klatek na sekundę przez ok. 3 s = poziom niżej
var autoQ = null;
function watchSpeed(ms) {
  if (!autoQ || autoQ.level === 'low' || ms <= 0 || ms > 4000 || document.hidden) {
    return;
  }
  autoQ.n++;
  autoQ.sum += Math.min(ms, 1000);
  if (autoQ.sum < 3000) {
    return;
  }
  const slow = autoQ.sum / autoQ.n > 1000 / 32;
  // pierwsze 3 s po zmianie to wczytywanie tekstur, więc dopiero drugi wolny pomiar z rzędu obniża jakość
  autoQ.bad = slow ? (autoQ.bad || 0) + 1 : 0;
  autoQ.n = autoQ.sum = 0;
  if (autoQ.bad > 1) {
    const level = autoQ.level === 'high' ? 'mid' : 'low';
    const { onDrop } = autoQ;
    M3D.quality('auto', level, onDrop);
    if (onDrop) {
      onDrop(level);
    }
  }
}
function frame(n, e) {
  if (!glCanvas.isConnected) {
    running = false;
    return;
  }
  if (manual && !e) {
    return;
  }
  if (lastNow != null && !e) {
    watchSpeed(n - lastNow);
  }
  resizeView();
  let t = lastNow == null ? 0 : clamp((n - lastNow) / 1e3, 0, 0.05);
  lastNow = n;
  clock = n / 1e3;
  let i = 0;
  let s;
  if (waiting) {
    waiting.left -= t;
    if (waiting.left <= 0 || (waiting.left < waiting.max && settled())) {
      let c = waiting;
      waiting = null;
      startRally(c.n);
    }
  }
  if (rally && !rally.replay && rally.wantReplay && tRally >= tEnd) {
    startReplay();
  }
  if (rally) {
    if (!(rally.paused && rally.paused())) {
      tRally += t * (rally.replay ? rally.replay.rate : 1);
    }
    i = tRally;
    let c = '';
    for (let h of rally.marks) {
      if (i >= h.t) {
        c = h.ph;
      }
    }
    if (c !== rally.lastPh && !rally.replay) {
      rally.lastPh = c;
      if (rally.onPh) {
        rally.onPh(c);
      }
    }
    let stop = rally.replay ? rally.replay.to : tEnd;
    s =
      i < tEnd
        ? ballAt(i)
        : {
            p: flight.length ? flight[flight.length - 1][3] : restBall,
          };
    if (i >= stop && !(rally.wantReplay && !rally.replay)) {
      let h = rally;
      rally = null;
      restBall = s.p.slice();
      holdStill();
      if (h.replay && h.onReplay) {
        h.onReplay(false);
      }
      hideName(h);
      if (h.done) {
        setTimeout(h.done, 0);
      }
    }
  } else {
    i = 0;
    idleT += t;
    s = {
      p: restBall,
    };
  }
  cheerTeam = rally && rally.winner != null && i > tPoint + 0.1 ? rally.winner : -1;
  moveActors(rally ? i : idleT, rally && rally.replay ? t * rally.replay.rate : t, s, clock);
  {
    let c = rally ? (rally.srvId && i < rally.holdEnd ? rally.srvId : null) : holderId;
    if (c) {
      let h = rally && !rally.jump ? handPoint(c) : holdPoint(c);
      if (h) {
        s = {
          p: h,
        };
      }
    }
  }
  if (rally) {
    for (let [c, h] of setTouches) {
      let u = i - c;
      if (u > -0.03 && u < 0.03) {
        let d = actorById.get(h);
        if (!d) {
          continue;
        }
        let f = new Vector3();
        let _ = new Vector3();
        d.bones.ha[0].getWorldPosition(f);
        d.bones.ha[1].getWorldPosition(_);
        let y = fromFacing(d, [1, 0, 0]);
        let m = d.root.scale.x;
        let p = f
          .add(_)
          .multiplyScalar(0.5)
          .addScaledVector(y, 0.041 * m);
        p.y += 0.228 * m;
        let T = u < 0 ? easeInOut((u + 0.03) / 0.03) : 1 - easeInOut(u / 0.03);
        s = {
          p: [lerp(s.p[0], p.x, T), lerp(s.p[1], p.y, T), lerp(s.p[2], p.z, T)],
        };
      }
    }
  }
  if (rally) {
    for (let [c, h] of armTouches) {
      let u = Math.abs(i - c);
      let d = u < 0.045 ? actorById.get(h) : null;
      if (d) {
        let p = platformPoint(d);
        let T = 1 - easeInOut(u / 0.045);
        s = { p: s.p.map((v, k) => lerp(v, p[k], T)) };
      }
    }
  }
  for (let c of staff) {
    poseStaff(c, t, s.p);
  }
  tickCrowd(clock);
  if (hall) {
    for (let c of hall.scroll) {
      c.material.map.offset.x = clock * 0.045;
    }
  }
  for (let [c, h, u] of touches) {
    if (rally && i >= c && i < c + 1) {
      touchBadges[u] = {
        n: h,
        t: c,
      };
    } else {
      if (touchBadges[u] && touchBadges[u].t === c) {
        delete touchBadges[u];
      }
    }
  }
  if (!rally) {
    for (let c in touchBadges) {
      delete touchBadges[c];
    }
  }
  if (palmHit) {
    s = {
      p: s.p.map((v, k) => v + (palmHit.p[k] - v) * palmHit.w),
    };
  }
  palmHit = null;
  ball.position.set(s.p[0], s.p[1], s.p[2]);
  {
    let c = rally && flight.find((h) => i >= h[0] && i < h[1]);
    if (c) {
      spinBall(ball, c[6], [c[3][0] - c[2][0], 0, c[3][2] - c[2][2]], t * (rally.replay ? rally.replay.rate : 1));
    }
  }
  trailPts.push({ p: s.p.slice(), t: clock });
  while (trailPts.length > TRAIL_N || (trailPts.length && clock - trailPts[0].t > TRAIL_T)) {
    trailPts.shift();
  }
  if (!rally) {
    trailPts.length = 0;
  }
  trail.visible = trailPts.length > 2;
  let shot = pickCamera(s.p);
  let [r, o, a] = [shot.pos, shot.at, shot.fov];
  let l = camCut || shot.key !== camKey ? 1 : Math.min(1, t * 2.4);
  camCut = false;
  camKey = shot.key;
  crowd && (crowd.U.uNear.value = /^main/.test(camKey) || !view.tv ? 1 : 0);
  // podpis z nazwiskiem tylko przy zbliżeniu na zawodnika, który zdobył punkt
  if (rally && rally.onShot) {
    let id = /^hero/.test(camKey) && rally.sel[0] && camKey === rally.sel[0].key ? rally.hero : null;
    if (id !== rally.shown) {
      rally.shown = id;
      rally.onShot(id);
    }
  }
  for (let c = 0; c < 3; c++) {
    camPos[c] = lerp(camPos[c], r[c], l);
    camTarget[c] = lerp(camTarget[c], o[c], l);
  }
  clearLens(shot.key);
  camFov = lerp(camFov, a, l);
  camera.position.set(...camPos);
  camera.lookAt(...camTarget);
  camera.fov = (camFov * 180) / Math.PI;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  // z daleka piłka jest rysowana trochę większa, żeby nie ginęła na tle trybun; z bliska ma prawdziwy rozmiar
  ball.scale.setScalar(lerp(1, 1.4, clamp((camera.position.distanceTo(ball.position) - 7) / 9, 0, 1)));
  if (trail.visible) {
    drawTrail();
  }
  viewProj = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements;
  if (e !== 'nr') {
    for (let c of actors) {
      pickLevel(c, camera, viewH, quality, c.x, 1, c.z);
    }
    for (let c of staff) {
      pickLevel(c, camera, viewH, quality, c.wrap.position.x, 1, c.wrap.position.z);
    }
    renderer.render(scene, camera);
    drawHud(i);
  }
  if (!manual) {
    requestAnimationFrame(frame);
  }
}
function ballAt(n) {
  for (let t of flight) {
    if (n <= t[1] && n >= t[0]) {
      let i = (n - t[0]) / (t[1] - t[0] || 1);
      return {
        p: [lerp(t[2][0], t[3][0], i), lerp(t[2][1], t[3][1], i) + t[4] * 4 * i * (1 - i), lerp(t[2][2], t[3][2], i)],
      };
    }
  }
  if (!flight.length) {
    return {
      p: restBall,
    };
  }
  let e = n < flight[0][0] ? flight[0] : flight[flight.length - 1];
  return {
    p: (n < flight[0][0] ? e[2] : e[3]).slice(),
  };
}
var staffByKey = new Map();
var hiddenStaff = new Set();
var staff = [];
var REF_KIT = {
  jersey: '#facc15',
  shorts: '#111827',
  lib: '#facc15',
  num: '#facc15',
  libNum: '#facc15',
  pattern: 'ref',
  trim: '#111827',
};
async function getStaff(n, e) {
  let t = staffByKey.get(n);
  let i = JSON.stringify([e.kit, e.look, e.build]) + e.num + 'v3' + (e.seed || '');
  if (t && t.kk !== i) {
    dropFigure(t);
    staffByKey.delete(n);
    t = null;
  }
  if (!t) {
    let s = hash(n + (e.seed || ''));
    rngState = (s % 2147483646) + 1;
    t = {
      key: n,
      team: e.team || 0,
      role: e.role || 'X',
      num: e.num ?? '',
      name: e.name || '',
      body: bodyFor(e.look, s),
      look: e.look || null,
      height: e.h || 1.9,
      build: e.build != null ? e.build : ((s >>> 9) % 5) / 2.5 - 0.8,
      hairC: HAIR_COLORS[Math.floor(rng() * HAIR_COLORS.length)],
      hs: Math.floor(rng() * 4),
      stub: rng() < 0.5,
      x: 0,
      y: 0,
      z: 0,
      face: 0,
      kit: e.kit,
      kk: i,
      pants: !!e.pants,
      collar: e.collar || null,
    };
    await buildFigure(t);
    staffByKey.set(n, t);
  }
  Object.assign(t, {
    mode: e.mode,
    ex: e.x,
    ez: e.z,
    ey: e.y || 0,
    rot: e.rot,
  });
  return t;
}
var benchQueue = Promise.resolve();
function syncBench(n) {
  benchQueue = benchQueue.then(() => syncBenchNow(n)).catch((e) => console.error(e));
  return benchQueue;
}
async function syncBenchNow(n) {
  let e = [];
  let t = String((n && n.refSeed) || '');
  let i = (r) => 1.72 + (hash(r + t) % 21) / 100;
  e.push(
    await getStaff('ref1', {
      kit: REF_KIT,
      pants: 1,
      num: '',
      h: i('r1'),
      mode: 'stand',
      x: 9,
      z: -1.62,
      y: 1.41,
      rot: 0,
      seed: t,
    }),
  );
  e.push(
    await getStaff('ref2', {
      kit: REF_KIT,
      pants: 1,
      num: '',
      h: i('r2'),
      mode: 'stand',
      x: 9,
      z: 11.6, /* dalej od linii: z kamery głównej nie zasłania boiska ani siatki */
      rot: Math.PI,
      seed: t,
    }),
  );
  for (let r of (n && n.teams) || []) {
    let o = r.i === 0 ? 4.5 : 13.5;
    let a = r.res.length;
    for (let l = 0; l < a; l++) {
      let c = r.res[l];
      let h = o + (l - (a - 1) / 2) * 0.56;
      e.push(
        await getStaff('b' + c.id, {
          team: r.i,
          role: c.role,
          kit: r.kit,
          num: c.num,
          name: c.last,
          look: c.look,
          h: c.h,
          build: c.build,
          mode: 'sit',
          x: h,
          z: -2.52,
          rot: 0,
        }),
      );
    }
    e.push(
      await getStaff('coach' + r.i, {
        team: r.i,
        kit: r.coachKit,
        look: r.coachLook,
        pants: 1,
        num: '',
        h: 1.83,
        mode: 'coach',
        x: r.i === 0 ? 2 : 16,
        z: -1.85,
        rot: r.i === 0 ? 0.6 : -0.6,
      }),
    );
  }
  let s = new Set(e);
  for (let r of staffByKey.values()) {
    r.wrap.visible = s.has(r) && !hiddenStaff.has(r.key);
  }
  staff = e;
}
var vStaff = new Vector3();
var HUDDLE_AT = [
  [4.5, -0.9],
  [13.5, -0.9],
];
function setHuddle(n) {
  for (let e of staff) {
    if (e.mode === 'stand') {
      e.hud = null;
      continue;
    }
    if (!n) {
      e.hud = null;
      continue;
    }
    let t = HUDDLE_AT[e.team];
    let i = staff.filter((o) => o.team === e.team && o.mode !== 'stand');
    let s = i.indexOf(e);
    let r = Math.PI * (1.15 + (0.7 * s) / Math.max(1, i.length - 1));
    e.hud = [t[0] + Math.cos(r) * 1.1, t[1] + Math.sin(r) * 0.55, t[0], t[1]];
  }
}
// ---- sędziowie: pierwszy na podwyższeniu, drugi przy słupku (bez liniowych — linie sprawdza wideoweryfikacja) ----
// ręce: [ramię, przedramię] w układzie sędziego: [przód, góra, bok ze znakiem strony]; `n` — strona gestu (-1 lewa, 1 prawa), `k` — postęp ruchu 0–1
var ARMS_DOWN = [
  [0.05, -0.99, 0.12],
  [0.12, -0.98, 0.1],
];
var armRest = (e) => ARMS_DOWN.map((t) => [t[0], t[1], t[2] * e]);
var REF_SIGNALS = {
  // zgoda na zagrywkę: ręka wskazuje zagrywającego, potem przechodzi łukiem na drugą stronę
  allow: (n, k) => (e) => {
    if (e !== n) {
      return armRest(e);
    }
    let w = easeInOut(clamp((k - 0.35) / 0.5, 0, 1));
    return mixDirs(
      [
        [0.12, 0.04, 0.99 * n],
        [0.2, 0.1, 0.97 * n],
      ],
      [
        [0.62, 0.02, 0.6 * n],
        [0.5, 0.22, -0.84 * n],
      ],
      w,
    );
  },
  whistle: () => (e) =>
    e > 0
      ? [
          [0.62, -0.16, 0.46],
          [0.2, 0.66, -0.74],
        ]
      : armRest(e),
  // wskazanie drużyny, która zagrywa
  serve: (n) => (e) =>
    e === n
      ? [
          [0.12, 0.05, 0.99 * n],
          [0.18, 0.08, 0.98 * n],
        ]
      : armRest(e),
  in: (n, k) => (e) =>
    e === n
      ? [
          [0.4, -0.42 - 0.16 * Math.min(1, k * 3), 0.72 * n],
          [0.42, -0.62, 0.62 * n],
        ]
      : armRest(e),
  out: () => (e) => [
    [0.28, -0.93, 0.22 * e],
    [0.1, 0.99, 0.05 * e],
  ],
  // piłka dotknięta: dłoń przesuwa się po pionowo ustawionej drugiej
  touch: (n, k) => (e) =>
    e > 0
      ? [
          [0.42, -0.35, 0.52],
          [0.2, 0.97, -0.12],
        ]
      : [
          [0.55, -0.2 + 0.12 * Math.sin(k * 14), -0.35],
          [0.42, 0.45 + 0.3 * Math.sin(k * 14), 0.78],
        ],
  net: (n) => (e) =>
    e === n
      ? [
          [0.72, 0.2, 0.55 * n],
          [0.8, 0.25, 0.45 * n],
        ]
      : armRest(e),
  two: (n) => (e) =>
    e === n
      ? [
          [0.35, 0.2, 0.8 * n],
          [0.12, 0.99, 0.08 * n],
        ]
      : armRest(e),
  // błąd ataku: przedramię opada z góry na dół
  att: (n, k) => (e) => {
    if (e !== n) {
      return armRest(e);
    }
    let w = easeInOut(clamp((k - 0.25) / 0.35, 0, 1));
    return mixDirs(
      [
        [0.35, 0.3, 0.7 * n],
        [0.25, 0.95, 0.1 * n],
      ],
      [
        [0.5, 0.05, 0.6 * n],
        [0.95, -0.3, 0.05 * n],
      ],
      w,
    );
  },
  subst: () => {
    let c = clock * 9;
    return (h) => [
      [0.55, -0.35, 0.3 * h],
      [0.4 + Math.cos(c + (h > 0 ? 0 : Math.PI)) * 0.35, 0.5 + Math.sin(c + (h > 0 ? 0 : Math.PI)) * 0.35, -0.75 * h],
    ];
  },
};
// ostatnia decyzja; gest kończy się także wtedy, gdy akcja już zeszła z ekranu
var refCall = null;
var allowAt = null; /* { t, dur, team } — trwa gest zgody na zagrywkę */
function callOf(sig) {
  let o = sig.type;
  return o === 'serr' ? (sig.how === 'net' ? 'net' : 'out') : o === 'attErr' ? 'out' : o === 'blockout' ? 'touch' : o === 'netTouch' ? 'net' : o === 'setErr' ? 'two' : o === 'f3m' ? 'att' : 'in';
}
function refSignal(n) {
  let first = n.key === 'ref1';
  if (rally && rally.sub) {
    return n.key === 'ref2' && tRally > 0.2 && tRally < 1.6 ? REF_SIGNALS.subst() : null;
  }
  // strona gestu: sędziowie stoją naprzeciw siebie, więc lewa ręka jednego to prawa drugiego
  let side = (c) => (c === 0 ? 1 : -1) * (first ? 1 : -1);
  // zgoda na zagrywkę: gwizdek i gest są PRZED ruchem zagrywającego (gra woła allow() razem z gwizdkiem, akcja rusza po geście)
  if (allowAt) {
    let k = (clock - allowAt.t) / allowAt.dur;
    if (k >= 0 && k < 1.25) {
      refCall = null;
      return !first ? null : k < 0.24 ? REF_SIGNALS.whistle() : REF_SIGNALS.allow(side(allowAt.team), (k - 0.24) / 0.66);
    }
    allowAt = null;
  }
  if (rally && rally.srvId && tRally < rally.tServe) {
    refCall = null;
    return null;
  }
  if (rally && rally.sig && tRally > tPoint) {
    refCall = { at: clock - (tRally - tPoint), call: callOf(rally.sig), win: rally.winner };
  }
  if (!refCall || (rally && tRally <= tPoint)) {
    return null;
  }
  let e = clock - refCall.at;
  let { call, win } = refCall;
  if (first) {
    // kolejność z przepisów: gwizdek, kto zagrywa, rodzaj błędu
    return e < 0.1 || e > 2.5 ? null : e < 0.42 ? REF_SIGNALS.whistle() : e < 1.2 ? REF_SIGNALS.serve(side(win)) : REF_SIGNALS[call](side(1 - win), e - 1.2);
  }
  // drugi sędzia: przy błędach przy siatce pokazuje rodzaj błędu, poza tym powtarza wskazanie zagrywającego
  if (e < 0.35 || e > 2.4) {
    return null;
  }
  return ['net', 'att', 'two'].includes(call) && e < 1.3 ? REF_SIGNALS[call](side(1 - win), e - 0.35) : e > 1.1 ? REF_SIGNALS.serve(side(win)) : null;
}
// drugi sędzia między akcjami przechodzi na stronę drużyny, która będzie przyjmować; pierwszy na podwyższeniu tylko przenosi ciężar ciała
function refWalk(n, e, ball) {
  let want = 0;
  if (n.sx == null) {
    n.sx = n.key === 'ref2' ? 1.35 : 0;
  }
  if (n.key === 'ref2') {
    // całą akcję stoi po stronie drużyny przyjmującej, obok słupka (nie na wprost siatki)
    if (rally && rally.srvId && !rally.replay) {
      n.wantL = rally.srvTeam === 0;
    }
    want = n.wantL === false ? -1.35 : 1.35;
  } else {
    want = clamp((ball[0] - 9) * 0.012, -0.07, 0.07);
  }
  n.sv = lerp(n.sv || 0, clamp((want - (n.sx || 0)) * 4, -1.25, 1.25), Math.min(1, e * 6));
  n.sx = (n.sx || 0) + n.sv * e;
}
// stopy stoją w miejscu, dopóki ciało nie odejdzie za daleko; wtedy krok — dzięki temu nic się nie ślizga
function refFeet(n, e, x, z) {
  let fx = Math.cos(n.face);
  let fz = -Math.sin(n.face);
  let rx = Math.sin(n.face);
  let rz = Math.cos(n.face);
  n.steps = n.steps || [null, null];
  let busy = n.steps.some((q) => q && q.k < 1);
  for (let [p, side] of [
    [0, -1],
    [1, 1],
  ]) {
    let q = n.steps[p];
    let wide = n.key === 'ref1' ? 0.13 : 0.19;
    let hx = x + rx * side * wide + fx * 0.03 * side;
    let hz = z + rz * side * wide + fz * 0.03 * side;
    if (!q || Math.hypot(q.x - hx, q.z - hz) > 1.2) {
      q = n.steps[p] = { x: hx, z: hz, k: 1 };
    }
    let off = Math.hypot(hx - q.x, hz - q.z);
    if (q.k >= 1 && !busy && off > 0.13) {
      let lead = n.key === 'ref2' ? (n.sv || 0) * 0.27 : 0;
      Object.assign(q, { k: 0, ax: q.x, az: q.z, bx: hx + lead, bz: hz });
      busy = true;
    }
    let y = 0;
    if (q.k < 1) {
      q.k = Math.min(1, q.k + e / 0.21);
      let w = easeInOut(q.k);
      q.x = lerp(q.ax, q.bx, w);
      q.z = lerp(q.az, q.bz, w);
      y = Math.sin(q.k * Math.PI) * 0.07;
    }
    vStaff.set(q.x, n.ey + n.footY + y, q.z);
    legIK(n, p, vStaff, fromFacing(n, [1, 0.1, 0.12 * side]), 1);
    aimBone(n.bones.ft[p], n.bones.ball[p], fromFacing(n, [n.footD[p][0], n.footD[p][1], n.footD[p][2] + 0.18 * side]), 1);
  }
}
function poseOfficial(n, e, ball) {
  let y = refSignal(n);
  // ręce przechodzą płynnie z gestu w gest zamiast przeskakiwać
  n.gw = lerp(n.gw || 0, y ? 1 : 0, Math.min(1, e * 7));
  if (y) {
    n.gNow = n.gNow && n.gw > 0.05 ? [-1, 1].map((m, i) => mixDirs(n.gNow[i], y(m), Math.min(1, e * 11))) : [y(-1), y(1)];
  }
  if (n.gw > 0.01 && n.gNow) {
    if (y && n.fingers) {
      for (let [m, p] of n.fingers) {
        m.quaternion.slerp(p, n.gw);
      }
    }
    for (let m of [0, 1]) {
      let [T, w] = n.gNow[m];
      aimBone(n.bones.ua[m], n.bones.la[m], fromFacing(n, T), n.gw);
      aimBone(n.bones.la[m], n.bones.ha[m], fromFacing(n, w), n.gw);
      if (y) {
        aimBone(n.bones.ha[m], n.bones.fing[m], fromFacing(n, w), n.gw * 0.8);
      }
    }
  }
}
var cheerTeam = -1;
// Jak siedzi rezerwowy. lean — pochylenie tułowia w przód (rad), far — jak daleko stopy (1 = nad kostkami kolana), wide — rozstaw,
// arm(m) — [ramię, przedramię] w układzie postaci: [przód, góra, na zewnątrz], m = -1 lewa, 1 prawa
var SITS = [
  { lean: 0.1, far: 0.98, wide: 0.1, arm: () => [[0.3, -0.94, 0.12], [0.92, -0.38, -0.05]] }, // dłonie na kolanach
  { lean: 0.52, far: 0.9, wide: 0.17, arm: () => [[0.62, -0.76, 0.2], [0.72, -0.42, -0.55]] }, // łokcie na kolanach, splecione dłonie
  { lean: 0.02, far: 1.12, wide: 0.08, arm: (m) => [[0.3, -0.93, 0.2], [0.5, m > 0 ? 0.12 : 0.02, -0.86]] }, // skrzyżowane ręce
  { lean: -0.16, far: 1.4, wide: 0.13, arm: () => [[-0.34, -0.9, 0.28], [-0.12, -0.99, 0.06]] }, // odchylony, podparty z tyłu, nogi przed siebie
  { lean: 0.34, far: 0.95, wide: 0.15, arm: (m) => (m > 0 ? [[0.52, -0.85, 0.05], [0.5, 0.74, -0.44]] : [[0.5, -0.85, 0.1], [0.55, -0.3, -0.78]]) }, // broda na dłoni
  { lean: 0.22, far: 1.05, wide: 0.2, arm: (m) => (m > 0 ? [[0.42, -0.88, 0.2], [0.85, -0.5, 0.1]] : [[0.55, -0.8, 0.15], [0.8, -0.45, -0.35]]) }, // luźno, ręce między kolanami
];
// płynne przejście między sposobami siedzenia; zmiana co 14–32 s, u każdego w innej chwili
function sitNow(n, e) {
  let h = hash(n.key);
  let every = 14 + (h % 19);
  let turn = Math.floor((clock + (h % 97)) / every);
  let S = SITS[scramble(h + turn * 7919) % SITS.length];
  let k = Math.min(1, e * 1.8);
  let arms = [S.arm(-1), S.arm(1)];
  if (!n.sit) {
    n.sit = { lean: S.lean, far: S.far, wide: S.wide, arms: arms.map((a) => a.map((v) => v.slice())) };
    return n.sit;
  }
  let c = n.sit;
  c.lean = lerp(c.lean, S.lean, k);
  c.far = lerp(c.far, S.far, k);
  c.wide = lerp(c.wide, S.wide, k);
  for (let m = 0; m < 2; m++) {
    for (let j = 0; j < 2; j++) {
      for (let q = 0; q < 3; q++) {
        c.arms[m][j][q] = lerp(c.arms[m][j][q], arms[m][j][q], k);
      }
    }
  }
  return c;
}
// ręce rezerwowych i trenera: [ramię, przedramię]; klaskanie ma swój rytm u każdego
function staffArms(kind, m, key) {
  if (kind === 'clap') {
    return mixDirs(ARM_POSES.clapO(m), ARM_POSES.clapC(m), 0.5 + 0.5 * Math.sin(clock * 13 + (hash(key) % 7)));
  }
  return JOY_ARMS[kind](m);
}
function poseStaff(n, e, t) {
  // ławka i trener reagują każdy po swojemu i nie w tej samej chwili
  let mood = n.mode === 'stand' || cheerTeam < 0 ? 0 : cheerTeam === n.team ? 1 : n.team < 2 ? -1 : 0;
  if (mood !== n.mood) {
    n.mood = mood;
    n.moodT = clock;
    let k = scramble(hash(n.key + ':' + Math.round(clock * 10)));
    n.moodD = n.team === 99 ? 0 : (k % 100) / 260;
    if (mood > 0) {
      n.joy = n.team === 99 ? 'up' : n.mode === 'sit' && rally && rally.setEnd ? ['up', 'fistDn', 'fistUp', 'up'][(k >>> 7) % 4] : n.mode === 'coach' ? ['clap', 'fistDn', 'clap', 'fold'][(k >>> 7) % 4] : ['up', 'clap', 'fistUp', 'sitClap', 'clap', 'fistDn'][(k >>> 7) % 6];
    } else if (mood < 0) {
      n.sad = n.mode === 'coach' ? ['headHands', 'hips', 'clap', ''][(k >>> 7) % 4] : ['headHands', '', 'clap', '', ''][(k >>> 7) % 5];
    }
  }
  let live = clock - (n.moodT || 0) >= (n.moodD || 0);
  let i = mood > 0 && live;
  n.cw = lerp(n.cw || 0, i && n.joy !== 'sitClap' && n.joy !== 'fold' ? 1 : 0, Math.min(1, e * (i ? 7 : 4)));
  n.aw = lerp(n.aw || 0, live && ((mood > 0 && n.joy === 'sitClap') || (mood < 0 && n.sad)) ? 1 : 0, Math.min(1, e * 5));
  let s = n.cw;
  let r = n.mode === 'coach' && s < 0.5 && (n.aw || 0) < 0.4 ? 'Idle_FoldArms_Loop' : 'Idle_Loop';
  for (let y in n.acts) {
    let m = n.acts[y];
    let p = y === r;
    m.setEffectiveWeight(p ? 1 : 0);
    if (p) {
      m.time = (clock * 0.6 + (hash(n.key) % 7)) % clipByName[y].duration;
    }
  }
  n.mixer.update(0);
  n.face = n.rot - Math.PI / 2;
  let o = n.mode === 'coach' || n.joy === 'clap' ? 0 : s * Math.max(0, Math.sin(clock * 9 + (hash(n.key) % 5))) * 0.14;
  let a = n.hud;
  let l = a ? lerp(n.ex, a[0], n.hw || 0) : n.ex;
  let c = a ? lerp(n.ez, a[1], n.hw || 0) : n.ez;
  n.hw = lerp(n.hw || 0, a ? 1 : 0, Math.min(1, e * 2));
  let h = n.rot;
  if ((n.hw || 0) > 0.3 && a) {
    h = Math.atan2(a[2] - l, a[3] - c);
    n.face = h - Math.PI / 2;
  }
  // wstając, rezerwowy robi krok przed ławkę — taki, żeby tylna noga też stanęła przed siedziskiem
  // po wygranym secie rezerwowi wybiegają na boisko
  n.out = lerp(n.out || 0, i && rally && rally.setEnd ? 1.5 : 0, Math.min(1, e * 2.2));
  let fwd = n.mode === 'sit' && n.team !== 99 ? (0.9 + n.out) * s * (1 - (n.hw || 0)) : 0;
  let official = n.mode === 'stand' && n.team !== 99;
  if (official) {
    refWalk(n, e, t);
    l += n.sx;
  }
  // ugięte kolana u tych, którzy stoją na parkiecie
  n.wrap.position.set(l + Math.cos(n.face) * fwd, n.ey - (official ? (n.key === 'ref1' ? 0.012 : 0.05) : 0), c - Math.sin(n.face) * fwd);
  n.wrap.rotation.set(0, h, 0);
  n.wrap.updateMatrixWorld(true);
  if (official) {
    refFeet(n, e, l, c);
  }
  let u = n.mode === 'sit' ? (1 - s) * (1 - (n.hw || 0)) : 0;
  if (u > 0.01) {
    // wstawanie i siadanie: stopy przez cały czas trzymają się parkietu (wcześniej w połowie ruchu znikały pod nim)
    let hold = Math.min(1, u * 16);
    let stood = n.bones.ft.map((q) => q.getWorldPosition(new Vector3()));
    n.bones.pelvis.getWorldPosition(vA);
    n.wrap.position.y += (0.44 + 0.1 - vA.y) * u;
    n.wrap.updateMatrixWorld(true);
    let y = fromFacing(n, [1, 0, 0]);
    let m = fromFacing(n, [0, 0, 1]);
    let sit = sitNow(n, e);
    // miednica przed nogami: pochylona po ustawieniu stóp obracała całe nogi i stopy wchodziły pod parkiet
    rotateWorld(n.bones.pelvis, m, -0.12 * u);
    // oddech i pochylenie; ręce ustawiają się już względem pochylonego tułowia
    let lean = (sit.lean + 0.012 * Math.sin(clock * 1.4 + (hash(n.key) % 6))) * u;
    rotateWorld(n.bones.spine[0], m, -lean * 0.55);
    rotateWorld(n.bones.spine[1], m, -lean * 0.45);
    for (let [p, T] of [
      [0, -1],
      [1, 1],
    ]) {
      n.bones.th[p].getWorldPosition(vA);
      vStaff
        .copy(vA)
        .addScaledVector(y, n.Lt * sit.far)
        .addScaledVector(m, sit.wide * T * (T > 0 ? 1 : 0.92));
      vStaff.y = n.footY;
      vStaff.lerpVectors(stood[p], vStaff, u);
      legIK(n, p, vStaff, y.clone().addScaledVector(UP, 0.3), hold);
      let w = n.footD[p];
      aimBone(n.bones.ft[p], n.bones.ball[p], fromFacing(n, w), hold);
      let [ua, la] = sit.arms[p];
      aimBone(n.bones.ua[p], n.bones.la[p], fromFacing(n, [ua[0], ua[1], ua[2] * T]), u);
      aimBone(n.bones.la[p], n.bones.ha[p], fromFacing(n, [la[0], la[1], la[2] * T]), u);
      aimBone(n.bones.ha[p], n.bones.fing[p], fromFacing(n, [la[0], la[1] - 0.25, la[2] * T]), u * 0.7);
    }
  }
  if ((n.hw || 0) > 0.05 && n.mode !== 'stand') {
    let y = n.hw;
    for (let [m, p] of [
      [0, -1],
      [1, 1],
    ]) {
      aimBone(n.bones.ua[m], n.bones.la[m], fromFacing(n, [0.38, 0.1, 0.92 * p]), y);
      aimBone(n.bones.la[m], n.bones.ha[m], fromFacing(n, [0.5, -0.15, 0.85 * p]), y);
    }
    rotateWorld(n.bones.pelvis, fromFacing(n, [0, 0, 1]), -0.3 * y);
  }
  if (s > 0.01) {
    n.wrap.position.y += o;
    n.wrap.updateMatrixWorld(true);
    for (let [y, m] of [
      [0, -1],
      [1, 1],
    ]) {
      let p = Math.sin(clock * 9 + y) * 0.15;
      let [ua, la] =
        !n.joy || n.joy === 'up'
          ? [
              [0.15 + p, 0.95, 0.3 * m],
              [0.1, 0.98, 0.12 * m],
            ]
          : staffArms(n.joy, m, n.key);
      aimBone(n.bones.ua[y], n.bones.la[y], fromFacing(n, ua), s);
      aimBone(n.bones.la[y], n.bones.ha[y], fromFacing(n, la), s);
    }
  }
  if ((n.aw || 0) > 0.01) {
    let sad = n.mood < 0 || n.joy !== 'sitClap';
    let kind = sad ? n.sad : 'clap';
    if (kind) {
      if (sad && kind !== 'clap') {
        rotateWorld(n.bones.neck || n.bones.head, fromFacing(n, [0, 0, 1]), -0.3 * n.aw);
      }
      for (let [y, m] of [
        [0, -1],
        [1, 1],
      ]) {
        let [ua, la] = staffArms(kind, m, n.key);
        aimBone(n.bones.ua[y], n.bones.la[y], fromFacing(n, ua), n.aw);
        aimBone(n.bones.la[y], n.bones.ha[y], fromFacing(n, la), n.aw);
      }
    }
  }
  let d = n.bones.head;
  d.getWorldPosition(vA);
  // wzrok w górę i w dół za piłką
  let far = Math.hypot(t[0] - vA.x, t[2] - vA.z) + 0.6;
  let up = clamp(Math.atan2(t[1] - vA.y, far), -0.75, 0.8);
  n.lookP = lerp(n.lookP || 0, n.team === 99 || (n.hw || 0) > 0.3 ? 0 : up, Math.min(1, e * 5));
  if (official) {
    // tułów idzie za wzrokiem, sędzia lekko się pochyla, gdy piłka jest nisko
    rotateWorld(n.bones.spine[1], UP, (n.lookY || 0) * 0.22);
    rotateWorld(n.bones.spine[1], fromFacing(n, [0, 0, 1]), Math.min(0, n.lookP) * 0.28 - (n.key === 'ref1' ? 0.03 : 0.1));
    poseOfficial(n, e, t);
  }
  rotateWorld(d, fromFacing(n, [0, 0, 1]), n.lookP * 0.55);
  let _ = ((Math.atan2(-(t[2] - vA.z), t[0] - vA.x) - n.face + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  _ = clamp(_, -1.1, 1.1);
  n.lookY = lerp(n.lookY || 0, (n.hw || 0) > 0.3 ? 0 : _, Math.min(1, e * 6));
  rotateWorld(d, UP, n.lookY * 0.7);
}
var FAN_W = 128; /* kibice: 12 postaci × 3 pozy narysowane raz do tekstury */
var FAN_H = 256;
var FAN_COLS = 9;
var FAN_ROWS = 4;
var FAN_KINDS = 12;
var FAN_POSES = 3;
async function buildCrowd() {
  let n = new Scene();
  n.add(new HemisphereLight(14673663, 4208172, 1.6));
  let e = new DirectionalLight(16773856, 2.2);
  e.position.set(0.6, 3, 4);
  n.add(e);
  let t = new OrthographicCamera(-0.62, 0.62, 2.48, 0, 0.1, 20);
  t.position.set(0, 0, 6);
  t.lookAt(0, 0, 0);
  let i = new WebGLRenderTarget(FAN_W * FAN_COLS, FAN_H * FAN_ROWS);
  let s = new WebGLRenderTarget(FAN_W * FAN_COLS, FAN_H * FAN_ROWS);
  let r = new MeshBasicMaterial({
    color: 16777215,
  });
  let o = new MeshBasicMaterial({
    color: 0,
  });
  let a = renderer.getRenderTarget();
  let l = new Color();
  renderer.getClearColor(l);
  let c = renderer.getClearAlpha();
  let h = renderer.toneMapping;
  renderer.toneMapping = NoToneMapping;
  for (let L of [i, s]) {
    renderer.setRenderTarget(L);
    renderer.setClearColor(0, 0);
    renderer.clear();
  }
  let u = ['#ffffff'];
  for (let L = 0; L < FAN_KINDS; L++) {
    let A = 'fan' + L;
    rngState = (hash(A) % 2147483646) + 1;
    let C = {
      key: A,
      team: 99,
      role: 'X',
      num: '',
      name: '',
      body: L % 6,
      height: 1.62 + rng() * 0.3,
      hairC: HAIR_COLORS[Math.floor(rng() * HAIR_COLORS.length)],
      hs: Math.floor(rng() * 4),
      stub: rng() < 0.5,
      x: 0,
      y: 0,
      z: 0,
      face: 0,
      kit: {
        jersey: '#ffffff',
        shorts: ['#1f2937', '#334155', '#1e3a8a', '#3f3f46'][L % 4],
        lib: '#fff',
        num: '#fff',
        libNum: '#fff',
      },
      pants: 1,
    };
    await buildFigure(C);
    scene.remove(C.wrap);
    n.add(C.wrap);
    Object.assign(C, {
      ex: 0,
      ez: 0,
      ey: 0,
      rot: 0,
    });
    // najpierw pozy stojące: siedzenie zgina nogi, a animacja nie prostuje ich z powrotem
    for (let R of [1, 2, 0]) {
      C.mode = R === 1 ? 'stand' : 'sit';
      cheerTeam = R === 2 ? 99 : -1;
      C.cw = R === 2 ? 1 : 0;
      C.hw = 0;
      C.lookY = 0;
      poseStaff(C, 1, [0, 1.3, 30]);
      let O = L * FAN_POSES + R;
      let P = (O % FAN_COLS) * FAN_W;
      let N = Math.floor(O / FAN_COLS) * FAN_H;
      for (let [z, D] of [
        [i, false],
        [s, true],
      ]) {
        let K = [];
        if (D) {
          C.root.traverse((k) => {
            if (k.isMesh) {
              K.push([k, k.material]);
              k.material = /t_shirt/.test(k.name) ? r : o;
            }
          });
        }
        z.viewport.set(P, N, FAN_W, FAN_H);
        z.scissor.set(P, N, FAN_W, FAN_H);
        z.scissorTest = true;
        renderer.setRenderTarget(z);
        renderer.render(n, t);
        z.scissorTest = false;
        for (let [k, q] of K) {
          k.material = q;
        }
      }
    }
    n.remove(C.wrap);
  }
  cheerTeam = -1;
  renderer.setRenderTarget(a);
  renderer.setClearColor(l, c);
  renderer.toneMapping = h;
  if (!hall) {
    setHall({ kind: 'mid' });
  }
  let E = null;
  // Kartka z postacią łamie się na wysokości siedziska: tułów nad krzesłem, uda na siedzisku, łydki i stopy przed nim.
  // Wysokości złamań w metrach (postać ma na kartce 2,48 m razem z miejscem na podniesione ręce).
  let folds = [0, 0.44, 0.5, 0.64, 2.48];
  let card = new PlaneGeometry(1, 1, 1, folds.length - 1);
  card.translate(0, 0.5, 0);
  {
    let P = card.attributes.position;
    let U = card.attributes.uv;
    for (let k = 0; k < P.count; k++) {
      let row = folds.length - 1 - Math.floor(k / 2);
      P.setY(k, folds[row] / 2.48);
      U.setY(k, folds[row] / 2.48);
    }
  }
  let T = [
    '#d6d3d1',
    '#9ca3af',
    '#4b5563',
    '#1f2937',
    '#7f1d1d',
    '#9f4a3c',
    '#1e3a5f',
    '#3b5b7a',
    '#5b6b47',
    '#8b6f4e',
    '#b8a58a',
    '#e7e5e4',
    '#6b2d3a',
    '#2f3e46',
    '#a3a3a3',
    '#57534e',
  ];
  let w = new Color();
  // kto gdzie siedzi: goście w swoim sektorze, reszta hali za gospodarzem (na neutralnym boisku po połowie)
  let fill = () => {
    let { seats, cfg } = hall;
    let d = seats.length;
    let y = new Float32Array(d * 3);
    let m = new Float32Array(d * 4);
    let p = new Float32Array(d * 4);
    let q = new Float32Array(d * 2);
    let hs = cfg.homeSide || 0;
    let dir = hs === 0 ? 1 : -1;
    seats.forEach(([px, py, pz, light, dx, dz], A) => {
      y.set([px, py, pz], A * 3);
      q.set([dx || 0, dz || 0], A * 2);
      let away = cfg.neutral ? px > 9 === (hs === 0) : pz < 0 && (px - 9) * dir > (cfg.kind === 'small' ? 11 : 13.5);
      let side = away ? 1 - hs : hs;
      let R = Math.floor(Math.random() * FAN_KINDS);
      let O = Math.random() < (away ? 0.7 : 0.5) ? side : 2;
      w.set(T[Math.floor(Math.random() * T.length)]);
      m.set([R, O, Math.random(), side], A * 4);
      p.set([w.r, w.g, w.b, light], A * 4);
    });
    let f = new InstancedBufferGeometry();
    f.index = card.index.clone();
    f.setAttribute('position', card.attributes.position.clone());
    f.setAttribute('uv', card.attributes.uv.clone());
    f.setAttribute('aPos', new InstancedBufferAttribute(y, 3));
    f.setAttribute('aInfo', new InstancedBufferAttribute(m, 4));
    f.setAttribute('aTint', new InstancedBufferAttribute(p, 4));
    f.setAttribute('aDir', new InstancedBufferAttribute(q, 2));
    f.instanceCount = d;
    v.uBright.value = hall.fans;
    if (E) {
      E.geometry.dispose();
      E.geometry = f;
    }
    return f;
  };
  let v = {
    uC: {
      value: i.texture,
    },
    uM: {
      value: s.texture,
    },
    uTime: {
      value: 0,
    },
    uCheer: {
      value: new Vector2(),
    },
    uFill: {
      value: 0.92,
    },
    uNear: {
      value: 1,
    },
    uHome: {
      value: new Color('#1e6fd9'),
    },
    uAway: {
      value: new Color('#f2c200'),
    },
    uBright: {
      value: 0.92,
    },
  };
  let S = new ShaderMaterial({
    uniforms: v,
    vertexShader: `
  attribute vec3 aPos;attribute vec2 aDir;attribute vec4 aInfo;attribute vec4 aTint;uniform float uTime;uniform vec2 uCheer;uniform float uFill;uniform float uNear;
  varying vec2 vUv;varying vec4 vTint;varying float vG;
  void main(){float r=aInfo.z;float side=aInfo.w;float ch=side<0.5?uCheer.x:uCheer.y;
   if(r>uFill){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
   float pose=0.0;if(fract(r*7.13)<0.1)pose=1.0;if(fract(r*13.7)<ch)pose=2.0;
   if(uNear>0.5&&aPos.z>13.0&&aPos.z<17.2)pose=0.0;// pierwsze rzędy pod kamerą główną siedzą: podniesione ręce wystawały u dołu obrazu
   float hop=pose>1.5?abs(sin(uTime*9.0+r*40.0))*0.13:sin(uTime*1.7+r*30.0)*0.008;
   float f=aInfo.x*3.0+pose;vec2 cell=vec2(mod(f,${FAN_COLS}.0),floor(f/${FAN_COLS}.0));
   vUv=(cell+uv*vec2(0.98,0.985)+0.01)/vec2(${FAN_COLS}.0,${FAN_ROWS}.0);vG=aInfo.y;vTint=aTint;
   vec3 right=normalize(vec3(viewMatrix[0][0],0.0,viewMatrix[2][0]));float sc=0.98+fract(r*91.0)*0.08;
   // siedzący: 0 m nad siedziskiem, 0,3 m do przodu przy kolanach, stopy trochę dalej; stojący: na stopniu przed krzesłem
   float hm=position.y*2.48;float fw=pose<0.5?(hm>0.6?0.0:(hm>0.47?0.27:(hm>0.2?0.30:0.36))):0.31;
   vec3 wp=aPos+vec3(0.0,hop,0.0)+vec3(aDir.x,0.0,aDir.y)*fw+right*(position.x*1.24*sc)+vec3(0.0,position.y*2.48*(pose<0.5?1.0:sc),0.0);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.0);}`,
    fragmentShader: `uniform sampler2D uC;uniform sampler2D uM;uniform vec3 uHome;uniform vec3 uAway;uniform float uBright;varying vec2 vUv;varying vec4 vTint;varying float vG;
  void main(){vec4 c=texture2D(uC,vUv);if(c.a<0.5)discard;float m=texture2D(uM,vUv).r;vec3 t=vG<0.5?uHome*0.85:(vG<1.5?uAway*0.85:vTint.rgb);
   vec3 col=mix(c.rgb,c.rgb*t,m)*uBright*vTint.a;gl_FragColor=vec4(col,1.0);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,
  });
  E = new Mesh(fill(), S);
  E.frustumCulled = false;
  scene.add(E);
  let g = [0, 0];
  let x = null;
  crowd = {
    U: v,
    mesh: E,
    rtC: i,
    fill,
    setForce(L) {
      x = L;
    },
    tick(L) {
      v.uTime.value = L;
      let A = cheerTeam;
      for (let C of [0, 1]) {
        let R = x ? x[C] : A === C ? [0.4, 0.55, 0.85, 1][emoNow] : rally && rally.greet ? 0.25 : 0.03;
        g[C] = lerp(g[C], R, 0.06);
      }
      v.uCheer.value.set(g[0], g[1]);
    },
  };
}
var initPromise = null;
var lastIdle = null;
/* powitanie: obie drużyny mijają się wzdłuż siatki na jej środku; ręka podniesiona od pierwszego do ostatniego rywala, potem opuszczona */
var GREET_D = 2.6;
var GREET_V = 0.8;
var GREET_T = 0.6;
function planGreeting(n) {
  plan = {};
  flight = [];
  touches = [];
  hops = [];
  tPoint = 0;
  let e = 0;
  for (let t of [0, 1]) {
    let i = n.filter((f) => f.i === t);
    let s = t === 0 ? 1 : -1;
    let r = t === 0 ? 8.42 : 9.58;
    let o = t === 0 ? 4.5 + GREET_D : 4.5 - GREET_D;
    let a = t === 0 ? 4.5 - GREET_D : 4.5 + GREET_D;
    let l = t === 0 ? -1 : 1;
    let c = Math.abs(a - o) / GREET_V;
    let nO = n.filter((f) => f.i !== t).length;
    let h = 3.2 + (i.length - 1) * GREET_T + 0.5 + c;
    let u = [t === 0 ? 5.2 : 12.8, 4.5];
    let d = h + 2.2;
    i.forEach((f, _) => {
      let y = {
        mv: [],
        pose: [],
        face: [],
        jump: [],
        dive: [],
      };
      plan[f.id] = y;
      let m = t === 0 ? 2.2 : 15.8;
      let p = 1.5 + _ * (6 / Math.max(1, i.length - 1));
      let T = r - s * (0.75 * _ + 0.6);
      let w = 3.2 + _ * GREET_T;
      let v = w + 0.5 + c;
      let F1 = w + 0.5 + GREET_D / GREET_V - (_ * GREET_T) / 2 - 0.35;
      let L1 = w + 0.5 + GREET_D / GREET_V + ((nO - 1 - _) * GREET_T) / 2 + 0.3;
      let S = (_ / i.length) * Math.PI * 2;
      let E = u[0] + Math.cos(S) * 0.62;
      let g = u[1] + Math.sin(S) * 0.62;
      y.mv.push(
        [0, m, p],
        [1.8, m, p],
        [w - 0.2, T, o],
        [w + 0.5, r, o],
        [v, r, a],
        [Math.max(v + 1.6, d - 0.4), E, g],
        [d + 3, E, g],
        [d + 4.8, f.x, f.y],
      );
      e = Math.max(e, d + 5.4);
      y.pose.push(
        [0, 1.8, 'stand'],
        [1.8, F1, 'walk'],
        [F1, L1, 'shakeR'],
        [L1, d - 0.3, 'walk'],
        [d - 0.3, d + 2, 'huddle'],
        [d + 2, d + 2.6, 'handsIn'],
        [d + 2.6, d + 3, 'handsUp'],
        [d + 3, d + 5, 'walk'],
      );
      y.jump.push([d + 2.62, d + 2.95, 0.18]);
      y.face.push(
        [
          0,
          1.8,
          {
            pt: [9, p],
          },
        ],
        [
          1.8,
          w - 0.2,
          {
            pt: [T, o],
          },
        ],
        [
          w - 0.2,
          w + 0.5,
          {
            pt: [r, o],
          },
        ],
        [
          w + 0.5,
          v,
          {
            pt: [r, a + l * 50],
          },
        ],
        [
          v,
          d + 3,
          {
            pt: u,
          },
        ],
        [
          d + 3,
          d + 4.8,
          {
            pt: [f.x, f.y],
          },
        ],
        [
          d + 4.8,
          1e9,
          {
            pt: [9, f.y],
          },
        ],
      );
    });
  }
  tEnd = e;
}
var lastPlay = null;
// między akcjami: każdy idzie na swoje miejsce z tego, w którym stoi
function planIdle(n) {
  let key = JSON.stringify([n.pre.map((s) => [s.id, s.i, +s.x.toFixed(2), +s.y.toFixed(2)]), n.srv, !!n.huddle]);
  if (key === idleKey && plan.idle) {
    return;
  }
  idleKey = key;
  plan = {};
  Object.defineProperty(plan, 'idle', { value: true, enumerable: false });
  flight = [];
  touches = [];
  hops = [];
  tPoint = 1e9;
  idleT = 0;
  huddle = !!n.huddle;
  setHuddle(huddle);
  let e = n.pre.find((s) => s.id === n.srv);
  for (let s of n.pre) {
    let r = { mv: [], face: [], pose: [], jump: [], dive: [] };
    plan[s.id] = r;
    let o = actorById.get(s.id);
    let to = [s.x, s.y];
    if (o) {
      if (n.huddle) {
        o.idlePose = 'huddle';
        let a = HUDDLE_AT[s.i];
        let l = n.pre.filter((u) => u.i === s.i);
        let c = l.indexOf(s);
        let h = Math.PI * (0.15 + (0.7 * c) / Math.max(1, l.length - 1));
        to = [a[0] + Math.cos(h) * 0.95, a[1] + Math.sin(h) * 0.75];
        r.face.push([-1, 1e9, { pt: a }]);
      } else if (n.srv === s.id) {
        o.idlePose = 'holdball';
        r.face.push([-1, 1e9, { pt: [9, s.y] }]);
      } else if (e && s.i === e.i) {
        let a = Math.abs(s.x - 9) < 3.6;
        o.idlePose = a ? 'bready' : 'ready';
        r.face.push([-1, 1e9, { pt: [9, s.y] }]);
      } else {
        o.idlePose = 'ready';
      }
      let d = Math.hypot(o.x - to[0], o.z - to[1]);
      let same = (o.x - 9) * (to[0] - 9) > 0 && o.team === s.i;
      if (o.lt != null && same && d > 0.05) {
        // im dalej, tym szybciej — tak, żeby zdążyć przed zagrywką
        let v = clamp(d / 1.45, 1.5, 5.4);
        r.mv.push([0, o.x, o.z]);
        let end = d < 0.5 ? 0.35 : d / v;
        runTo(r.mv, 0, end, to[0], to[1], true);
        if (d > 0.6 && v < 2.6 && n.srv !== s.id) {
          r.pose.push([0, end - 0.1, 'walk']);
          r.face.unshift([-1, end - 0.25, { pt: to }]);
        } else if (d > 0.6) {
          r.face.unshift([-1, end - 0.3, { pt: to }]);
        }
        o.lt = 0;
      } else {
        o.lt = null;
      }
    }
    if (!r.mv.length) {
      r.mv.push([0, to[0], to[1]]);
    }
  }
  let i = e;
  restBall = i ? [i.x + (i.i === 0 ? 0.4 : -0.4), 1.15, i.y] : [9, 1.3, 4.5];
  holderId = i && !n.huddle ? i.id : null;
  idleJump = !!n.jump;
}
// po akcji zawodnicy zostają tam, gdzie byli, dopóki gra nie poda nowego ustawienia
function holdStill() {
  plan = {};
  idleKey = '';
  idleT = 0;
  flight = [];
  touches = [];
  hops = [];
  tPoint = 1e9;
  holderId = null;
  for (let o of actors) {
    plan[o.key] = { mv: [[0, o.x, o.z]], pose: [[0, 1e9, 'stand']], face: [], jump: [], dive: [] };
    if (o.lt != null) {
      o.lt = 0;
    }
  }
}
function settled() {
  return actors.every((o) => {
    let r = plan[o.key];
    if (!r || !r.mv.length) {
      return true;
    }
    let q = r.mv[r.mv.length - 1];
    return Math.hypot(o.x - q[1], o.z - q[2]) < 0.22;
  });
}
function startRally(n) {
  for (let t of actors) {
    t.idlePose = null;
  }
  let e = planRally(n);
  if (n.sb && !n.snap) {
    drawScoreboard(n.sb);
  }
  tRally = 0;
  for (let t of actors) {
    t.lt = n.snap ? null : 0;
  }
  holderId = null;
  idleKey = '';
  lastPlay = n;
  rally = {
    srvId: n.srv,
    jump: !!n.jump,
    holdEnd: n.jump ? HIT.VB_JumpServe.toss : HIT.VB_FloatServe.toss,
    done: n.done,
    onPh: n.onPh,
    onReplay: n.onReplay,
    paused: n.paused,
    label: n.label,
    wcol: n.wcol,
    marks: e,
    lastPh: null,
    winner: n.winner,
    sig: n.sig || null,
    id: ++rallyNo,
    srvTeam: (n.pre.find((o) => o.id === n.srv) || {}).i || 0,
    tServe: timeline ? timeline.serve : 0.4,
    setEnd: !!n.setEnd,
    endCam: !!n.srv && (n.spin === 2 || !!n.big),
    hero: heroOf(n),
    wantReplay: !!n.replay,
    story: view.tv && view.mode === 'auto' ? story(emoNow, /err|f3m|net/i.test((n.sig && n.sig.type) || ''), storyNo++) : [],
    sel: [],
    onShot: n.onShot,
    shown: null,
  };
}
// Powtórka: ten sam plan akcji, wolniejszy zegar i inna kamera. Nic nie trzeba nagrywać.
function startReplay(want) {
  let n = lastPlay;
  let type = n.sig && n.sig.type;
  let t0 = rally.tServe;
  let marks = n.steps.map((S) => ({ S, t0, t1: (t0 += Math.max(0.18, S.dur / 1e3)) }));
  let hit = [...marks].reverse().find((q) => q.S.k === 'att');
  let blk = [...marks].reverse().find((q) => q.S.k === 'blk');
  let team = (id) => (n.pre.find((o) => o.id === id) || {}).i;
  let land = flight.filter((f) => f[1] <= tLast + 1e-6).pop() || flight[flight.length - 1];
  let from;
  let to = tPoint + 0.4;
  let cam = want || (type === 'block' ? 'block' : type === 'ace' ? 'end' : 'net');
  let shot;
  if (cam === 'block' && blk && hit) {
    let at = hit.t1;
    from = at - 0.75;
    to = Math.min(tPoint + 0.1, blk.t1 + 0.55);
    shot = SHOTS.block(team(blk.S.id), posOn(plan[blk.S.id].mv, blk.t1)[1]);
  } else if (cam === 'floor') {
    from = land[0] - 0.12;
    shot = SHOTS.floor(land[3], land[2]);
    to = tPoint + 0.3;
  } else if (cam === 'end' || !hit) {
    from = Math.max(0.5, rally.tServe - 0.55);
    shot = SHOTS.end(rally.srvTeam, posOn(plan[rally.srvId].mv, rally.tServe)[1]);
    to = tPoint + 0.35;
  } else {
    from = hit.t1 - 0.8;
    shot = SHOTS.net(team(hit.S.id), posOn(plan[hit.S.id].mv, hit.t1)[1]);
  }
  let rate = clamp((to - from) / 3.6, 0.28, 0.5);
  rally.replay = { cam: { ...shot, key: 'rep' + shot.key }, to, rate };
  // rozruch poza kadrem, żeby pozy i prędkości były już właściwe
  for (let o of actors) {
    o.lt = null;
  }
  for (let k = 0; k <= 24; k++) {
    let q = Math.max(0, from - 0.4 + k / 60);
    moveActors(q, k ? 1 / 60 : 0, ballAt(q), clock);
  }
  tRally = Math.max(0, from);
  trailPts.length = 0;
  if (rally.onReplay) {
    rally.onReplay(true);
  }
}
// bohater akcji: kto zdobył punkt, a przy błędzie — kto go popełnił
function heroOf(n) {
  const type = n.sig && n.sig.type;
  const last = (ks, team) => {
    for (let i = n.steps.length - 1; i >= 0; i--) {
      const s = n.steps[i];
      const o = s.id && n.pre.find((p) => p.id === s.id);
      if (ks.includes(s.k) && o && (team == null || o.i === team)) {
        return s.id;
      }
    }
    return null;
  };
  if (type === 'ace' || type === 'serr') {
    return n.srv;
  }
  if (type === 'block') {
    return last(['blk'], n.winner);
  }
  if (type === 'attErr' || type === 'f3m') {
    return last(['att'], 1 - n.winner);
  }
  return last(['att', 'blk'], n.winner);
}
var M3D = {
  init(n) {
    return (
      initPromise ||
      ((baseUrl = n || './'),
      (initPromise = (async () => {
        clips = (await loadGlb('anims.glb')).animations;
        try {
          let t = await loadGlb('vbanim.glb');
          for (let i of t.animations) {
            if (/^VB_/.test(i.name)) {
              i.tracks = i.tracks.filter((s) => !/^(skeleton|root)\./.test(s.name));
              clips.push(i);
            }
          }
        } catch (t) {
          console.warn('vbanim', t);
        }
        for (let t of clips) {
          clipByName[t.name] = t;
        }
        [bodyGlbs] = await Promise.all([Promise.all([0, 1, 2, 3, 4, 5].map((t) => loadGlb('b' + t + '.glb'))), loadLod(baseUrl + 'lod.bin')]);
        bodyGlbs.forEach((g, i) => (prepareBody(g.scene, i), fitShorts(g.scene), closeSeams(g.scene)));
        await syncBench(null);
        await buildCrowd();
      })()),
      initPromise)
    );
  },
  mount(n) {
    if (glCanvas.parentElement !== n) {
      n.appendChild(glCanvas);
      n.appendChild(hudCanvas);
      viewW = 0; /* render() buduje ekran od nowa — kamera zostaje tam, gdzie była */
    }
    if (!running) {
      running = true;
      lastNow = null;
      requestAnimationFrame(frame);
    }
  },
  async idle(n) {
    lastIdle = n;
    if (rally || waiting || (await syncActors(n.pre), rally || waiting)) {
      return;
    }
    planIdle(n);
    if (n.sb) {
      drawScoreboard(n.sb);
    }
  },
  // n: { pre, steps, srv, jump, spin, big, winner, sig, label, wcol, short, sb, replay, snap, onPh, onReplay, paused, done }
  async play(n) {
    let no = ++playNo;
    huddle = false;
    setHuddle(false);
    ball.visible = true;
    await syncActors(n.pre);
    if (no !== playNo) {
      return;
    }
    if (!n.snap) {
      planIdle(n);
    }
    waiting = { n, left: n.snap ? 0 : 1.9, max: 1.85 };
  },
  // jeszcze raz ostatnia akcja w zwolnionym tempie (np. po wideoweryfikacji); cam: 'floor' | 'net' | 'block' | 'end'
  async again(cam, onReplay, done) {
    if (!lastPlay || rally || waiting) {
      if (done) {
        done();
      }
      return;
    }
    let no = playNo;
    await syncActors(lastPlay.pre);
    if (no !== playNo) {
      return;
    }
    startRally({ ...lastPlay, snap: true, done, onPh: null, onReplay, label: null });
    startReplay(cam);
  },
  skip() {
    if (rally && rally.replay) {
      tRally = Math.max(tRally, rally.replay.to);
      return true;
    }
    return false;
  },
  busy() {
    return !!(rally || waiting);
  },
  // widok: { tv, mode: 'auto'|'main'|'end'|'net', nums: 'on'|'off' }
  view(n) {
    Object.assign(view, n);
    replayWord = n.word || replayWord;
  },
  // jakość grafiki: 'low' | 'mid' | 'high' albo 'auto' (zaczyna od `from` i schodzi niżej, gdy obraz zwalnia)
  quality(n, from, onDrop) {
    autoQ = n === 'auto' ? { level: QUALITY[from] ? from : 'high', n: 0, sum: 0, onDrop } : null;
    quality = QUALITY[autoQ ? autoQ.level : n] || QUALITY.high;
    renderer.setPixelRatio(pixelRatio());
    if (sun.shadow.mapSize.x !== quality.shadow) {
      sun.shadow.mapSize.set(quality.shadow, quality.shadow);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
    }
    viewW = 0;
  },
  // wnętrze modułu — tylko dla skryptów testowych
  internals() {
    return { hall, autoQ, watchSpeed, waiting, idleT, camKey, ball, renderer, camera, scene, actors, staff, plan, flight, rally, tRally, tPoint, tEnd, actorById };
  },
  atlasImg() {
    let n = crowd.rtC;
    let e = FAN_W * FAN_COLS;
    let t = FAN_H * FAN_ROWS;
    let i = new Uint8Array(e * t * 4);
    renderer.readRenderTargetPixels(n, 0, 0, e, t, i);
    return Array.from(i);
  },
  atlasCov() {
    let n = crowd.rtC;
    let e = FAN_W * FAN_COLS;
    let t = FAN_H * FAN_ROWS;
    let i = new Uint8Array(e * t * 4);
    renderer.readRenderTargetPixels(n, 0, 0, e, t, i);
    let s = [];
    for (let r = 0; r < FAN_KINDS * FAN_POSES; r++) {
      let o = (r % FAN_COLS) * FAN_W;
      let a = Math.floor(r / FAN_COLS) * FAN_H;
      let l = 0;
      for (let c = 0; c < FAN_H; c += 2) {
        for (let h = 0; h < FAN_W; h += 2) {
          if (i[((a + c) * e + o + h) * 4 + 3] > 127) {
            l++;
          }
        }
      }
      s.push(l);
    }
    return s;
  },
  // hala: {kind:'small'|'mid'|'big', color, color2, short, crest, ads:[…], sponsor, homeSide, neutral, floor}
  hall: setHall,
  crowd(n) {
    if (!crowd) {
      return;
    }
    if (n.force !== undefined) {
      crowd.setForce(n.force);
    }
    if (n.fill != null) {
      crowd.U.uFill.value = n.fill;
    }
    let e = n.homeSide || 0;
    crowd.hs = e;
    if (n.c0 && n.c1) {
      crowd.U.uHome.value.set(e === 0 ? n.c0 : n.c1);
      crowd.U.uAway.value.set(e === 0 ? n.c1 : n.c0);
    }
  },
  async sub(n) {
    huddle = false;
    setHuddle(false);
    {
      let o = staffByKey.get('b' + n.inP.id);
      n.bench = n.bench || (o ? [o.ex, -2.1] : [n.i === 0 ? 4.5 : 13.5, -2.1]);
    }
    hiddenStaff.add('b' + n.inP.id);
    hiddenStaff.add('b' + n.out);
    {
      let o = staffByKey.get('b' + n.out);
      if (o) {
        o.wrap.visible = false;
      }
    }
    let e = n.pre
      .filter((o) => o.id !== n.inP.id)
      .concat([
        Object.assign({}, n.inP, {
          x: n.bench[0],
          y: n.bench[1],
        }),
      ]);
    let no = playNo;
    await syncActors(e);
    if (no !== playNo) {
      hiddenStaff.clear();
      return;
    }
    for (let o of actors) {
      o.idlePose = null;
      o.lt = null;
    }
    let t = staffByKey.get('b' + n.inP.id);
    if (t) {
      t.wrap.visible = false;
    }
    plan = {};
    flight = [];
    touches = [];
    hops = [];
    tPoint = 0;
    let i = n.i === 0 ? 7.4 : 10.6;
    let s = n.pre.find((o) => o.id === n.out);
    for (let o of n.pre) {
      if (o.id !== n.out) {
        plan[o.id] = {
          mv: [[0, o.x, o.y]],
          pose: [[0, 9, 'stand']],
          face: [
            [
              0,
              9,
              {
                pt: [i, 0],
              },
            ],
          ],
          jump: [],
          dive: [],
        };
      }
    }
    plan[n.inP.id] = {
      mv: [
        [0, n.bench[0], n.bench[1]],
        [0.3, n.bench[0], n.bench[1]],
        [1.6, i, -0.62],
        [2.7, i, -0.62],
        [3, i, -0.3],
        [4.8, s.x, s.y],
      ],
      pose: [
        [0, 2.45, 'walk'],
        [2.45, 2.62, 'fiveUp'],
        [2.62, 2.85, 'five'],
        [2.85, 5.2, 'walk'],
      ],
      face: [
        [
          0,
          1.6,
          {
            pt: [i, -0.62],
          },
        ],
        [
          1.6,
          3,
          {
            key: n.out,
          },
        ],
        [
          3,
          4.8,
          {
            pt: [s.x, s.y],
          },
        ],
        [
          4.8,
          9,
          {
            pt: [9, s.y],
          },
        ],
      ],
      jump: [],
      dive: [],
    };
    plan[n.out] = {
      mv: [
        [0, s.x, s.y],
        [0.5, s.x, s.y],
        [2.3, i, 0.05],
        [2.9, i, 0.05],
        [4.8, n.bench[0], n.bench[1] + 0.35],
      ],
      pose: [
        [0, 2.3, 'walk'],
        [2.3, 2.45, 'fiveUp'],
        [2.45, 2.85, 'five'],
        [2.85, 5.2, 'walk'],
      ],
      face: [
        [
          0,
          2.3,
          {
            pt: [i, 0.05],
          },
        ],
        [
          2.3,
          2.9,
          {
            key: n.inP.id,
          },
        ],
        [
          2.9,
          4.8,
          {
            pt: [n.bench[0], n.bench[1]],
          },
        ],
        [
          4.8,
          9,
          {
            pt: [n.bench[0], 5],
          },
        ],
      ],
      jump: [],
      dive: [],
    };
    tEnd = 5.6;
    tRally = 0;
    ball.visible = false;
    let r = actorById.get(n.out);
    rally = {
      done: () => {
        ball.visible = true;
        tPoint = 1e9;
        if (r) {
          r.wrap.visible = false;
        }
        hiddenStaff.clear();
        for (let o of ['b' + n.inP.id, 'b' + n.out]) {
          let a = staffByKey.get(o);
          if (a) {
            a.wrap.visible = staff.includes(a);
          }
        }
        for (let o in plan) {
          let a = plan[o];
          let l = trackAt(a.mv, tEnd);
          let c = (a.face || []).slice(-1)[0];
          plan[o] = {
            mv: [[0, l[0], l[1]]],
            face: c ? [[-1, 1e9, c[2]]] : [],
            pose: [],
            jump: [],
            dive: [],
          };
        }
        if (n.done) {
          n.done();
        }
      },
      onPh: null,
      paused: () => false,
      label: null,
      marks: [],
      lastPh: null,
      sub: true,
      subTeam: n.i,
    };
  },
  async greet(n) {
    let no = playNo;
    await syncActors(n.pre);
    if (no !== playNo) {
      return;
    }
    for (let e of actors) {
      e.idlePose = null;
      e.lt = null;
    }
    planGreeting(n.pre);
    if (n.sb) {
      drawScoreboard(n.sb);
    }
    tRally = 0;
    ball.visible = false;
    rally = {
      done: () => {
        ball.visible = true;
        tPoint = 1e9;
        if (lastIdle) {
          M3D.idle(lastIdle);
        }
        if (n.done) {
          n.done();
        }
      },
      onPh: null,
      paused: () => false,
      label: null,
      marks: [],
      lastPh: null,
      greet: true,
    };
  },
  async bench(n) {
    if (clips.length) {
      await syncBench(n);
    }
  },
  setInfo(n) {
    let e = actorById.get(n);
    let t = (i) => {
      let s = new Vector3();
      i.getWorldPosition(s);
      return s.toArray().map((r) => +r.toFixed(3));
    };
    return {
      ball: ball.position.toArray().map((i) => +i.toFixed(3)),
      head: t(e.bones.head),
      hl: t(e.bones.ha[0]),
      hr: t(e.bones.ha[1]),
      fl: t(e.bones.fing[0]),
      sk: e.sk,
    };
  },
  diveInfo() {
    let n = [];
    for (let e of actors) {
      let t = plan[e.key];
      if (!t || !t.dive || !t.dive.length) {
        continue;
      }
      let i = t.dive[t.dive.length - 1];
      let s = new Vector3(0, 0, 1).applyQuaternion(e.wrap.quaternion);
      let r = new Vector3();
      e.bones.head.getWorldPosition(r);
      n.push({
        k: e.key,
        x: +e.x.toFixed(2),
        z: +e.z.toFixed(2),
        tgt: i[2].map((o) => +o.toFixed(2)),
        win: [i[0], i[1]].map((o) => +o.toFixed(2)),
        th: +(e.th || 0).toFixed(2),
        fwd: [+s.x.toFixed(2), +s.y.toFixed(2), +s.z.toFixed(2)],
        head: r.toArray().map((o) => +o.toFixed(2)),
        face: +e.face.toFixed(2),
        diveA: e.diveA,
        need: e._need,
        nb: e._nb,
        wy: e.wrap.position.y,
      });
    }
    return {
      t: tRally,
      ball: ball.position.toArray().map((e) => +e.toFixed(2)),
      d: n,
    };
  },
  refInfo() {
    return staff
      .filter((n) => n.mode === 'stand')
      .map((n) => {
        let e = new Vector3();
        n.bones.head.getWorldPosition(e);
        return [n.key, n.wrap.visible, n.wrap.position.toArray(), e.toArray(), n.gw];
      });
  },
  tcheck() {
    let n = [];
    let e = (t) => {
      let i = new Vector3();
      t.getWorldPosition(i);
      return i;
    };
    for (let t of [...actors, ...staff]) {
      let i = fromFacing(t, [0, 0, 1]);
      let s = 0;
      for (let r = 0; r < 2; r++) {
        let o = e(t.bones.la[r]).sub(e(t.bones.ua[r])).normalize();
        if (Math.abs(o.y) < 0.3 && Math.abs(o.dot(i)) > 0.8) {
          s++;
        }
      }
      if (s === 2) {
        n.push([t.key, poseAt(t, plan[t.key], tRally), t.mode || '', +tRally.toFixed(2)]);
      }
    }
    return n;
  },
  // sędzia pozwala zagrywać drużynie `team`; `dur` — ile sekund minie do początku ruchu zagrywającego
  allow(team, dur) {
    allowAt = { t: clock, dur: dur || 1, team };
  },
  // oś czasu bieżącej akcji (sekundy od startu): uderzenie zagrywki, początki kolejnych lotów, koniec ostatniego i upadek piłki
  timeline() {
    return timeline;
  },
  clock() {
    return rally && !rally.replay ? tRally : null;
  },
  debugCam(n) {
    camOverride = n;
    camCut = true;
  },
  debugInfo(n) {
    let e = actorById.get(n);
    let t = (i) => {
      let s = new Vector3();
      i.getWorldPosition(s);
      return [s.x, s.y, s.z].map((r) => +r.toFixed(3));
    };
    return {
      vn: tRally,
      sc: plan[n],
      pn: e ? poseAt(e, plan[n], tRally) : null,
      T: flight.length ? flight[1] && flight[1][1] : 0,
      touch: touches,
      pl: actors.map((i) => [i.key, i.x, i.z, i.face]),
      b: e
        ? {
            h: e.height,
            w: e.w,
            Lu: e.Lu,
            Lf: e.Lf,
            armW: e.armW,
            mv: e._mv,
            c: e._c,
            head: t(e.bones.head),
            ua: e.bones.ua.map(t),
            la: e.bones.la.map(t),
            ha: e.bones.ha.map(t),
            mi: e.bones.fing.map(t),
            ft: e.bones.ball.map(t),
            ix: ['index_01_l', 'index_01_r'].map((k) => t(e.root.getObjectByName(k))),
            pk: ['pinky_01_l', 'pinky_01_r'].map((k) => t(e.root.getObjectByName(k))),
            ball: t(ball),
          }
        : null,
    };
  },
  manual(n) {
    manual = !!n;
    if (!n) {
      running = true;
      lastNow = null;
      requestAnimationFrame(frame);
    }
  },
  tick(n, e) {
    lastNow = lastNow ?? 0;
    frame(lastNow + n, e ? 'nr' : true);
  },
  stop() {
    playNo++;
    waiting = null;
    if (rally) {
      let n = rally;
      rally = null;
      holdStill();
      hideName(n);
      if (n.done) {
        n.done();
      }
    }
  },
};
/* uderzenie wnętrzem dłoni: w ataku i zagrywce prawa dłoń jest obracana tak, by wnętrzem była zwrócona do przodu (do piłki), a nie grzbietem.
   Obrót rozkładany na całe ramię (oś bark–nadgarstek), przedramię i dłoń, żeby nadgarstek się nie skręcał. */
var HIT_TIME = {
  VB_Attack: HIT.VB_Attack.t,
  VB_JumpServe: HIT.VB_JumpServe.t,
  VB_FloatServe: HIT.VB_FloatServe.t,
};
function turnPalm(n, nm, ct) {
  const c = HIT_TIME[nm];
  if (c == null) {
    return;
  }
  const d = ct - c;
  if (d < -0.38 || d > 0.3) {
    return;
  }
  const w = d < -0.25 ? (d + 0.38) / 0.13 : d > 0.18 ? 1 - (d - 0.18) / 0.12 : 1;
  if (w <= 0) {
    return;
  }
  const V = () => new Vector3();
  const ua = n.bones.ua[1];
  const la = n.bones.la[1];
  const ha = n.bones.ha[1];
  const mi = n.bones.fing[1];
  const ix = n._ix || (n._ix = n.root.getObjectByName('index_01_r'));
  const pk = n._pk || (n._pk = n.root.getObjectByName('pinky_01_r'));
  if (!ix || !pk) {
    return;
  }
  const fw = V().set(Math.cos(n.face), 0, -Math.sin(n.face));
  const want = fw
    .clone()
    .multiplyScalar(0.95)
    .add(V().set(0, -0.2, 0))
    .normalize();
  const P = (o) => o.getWorldPosition(V());
  const palm = () => {
    const W = P(ha);
    const M = P(mi);
    const f = M.clone().sub(W);
    const a = P(ix).sub(P(pk));
    return a.cross(f).normalize();
  };
  const rotW = (b, ax, ang) => {
    const pq = b.parent.getWorldQuaternion(ha.quaternion.clone());
    const q = ha.quaternion.clone().setFromAxisAngle(ax, ang);
    b.quaternion.copy(pq.clone().invert().multiply(q).multiply(pq).multiply(b.quaternion));
    b.updateMatrixWorld(true);
  };
  const need = (ax) => {
    const p = palm();
    const a = p.clone().sub(ax.clone().multiplyScalar(p.dot(ax)));
    const b = want.clone().sub(ax.clone().multiplyScalar(want.dot(ax)));
    if (a.lengthSq() < 1e-6 || b.lengthSq() < 1e-6) {
      return 0;
    }
    a.normalize();
    b.normalize();
    return Math.atan2(ax.dot(a.clone().cross(b)), a.dot(b));
  };
  let ax = P(ha).sub(P(ua)).normalize();
  rotW(ua, ax, need(ax) * 0.45 * w);
  ax = P(ha).sub(P(la)).normalize();
  rotW(la, ax, need(ax) * 0.7 * w);
  ax = P(mi).sub(P(ha)).normalize();
  rotW(ha, ax, need(ax) * w);
  if (Math.abs(d) < 0.07) {
    const W = P(ha);
    const pc = W.clone().add(P(mi).sub(W).multiplyScalar(0.75)).add(palm().multiplyScalar(0.125));
    palmHit = {
      p: pc.toArray(),
      w: 1 - Math.abs(d) / 0.07,
    };
  }
}
var palmHit = null; /* piłka w chwili uderzenia przy wnętrzu dłoni */
window.M3D = M3D;
export default M3D;
