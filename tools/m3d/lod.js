// Szczegółowość modeli (LOD). Listy trójkątów liczy lod.mjs i zapisuje w 3d/lod.bin.
// Każda siatka ma jedną, sklejoną listę trójkątów [z bliska | kamera główna | ławka i cienie]; przed narysowaniem ustawiamy tylko zakres.
import { BufferAttribute } from 'three';

export const QUALITY = {
  // px0 — od ilu pikseli wzrostu postaci pełny model, px1 — od ilu średni; pr — największe zagęszczenie pikseli
  low: { px0: 700, px1: 230, pr: 1, shadow: 1024, fps: 60 },
  mid: { px0: 420, px1: 130, pr: 1.5, shadow: 2048 },
  high: { px0: 300, px1: 80, pr: 2, shadow: 4096 },
};
let table = null;
export async function loadLod(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error('lod ' + r.status);
    const buf = await r.arrayBuffer();
    const n = new DataView(buf).getUint32(0, true);
    table = { head: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), idx: new Uint16Array(buf, 4 + n) };
  } catch (e) {
    console.warn('lod', e);
  }
}
const levelsOf = (body, name) => table && table.head[body] && table.head[body].m[name];
const slice = ([o, c]) => table.idx.subarray(o, o + c);

// wspólne siatki modelu: podmiana list trójkątów (pełna zostaje w userData.full — z niej powstają nakładki, np. zarost)
export function prepareBody(root, body) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    if (g.userData.full) return;
    g.userData.full = g.index;
    const lv = levelsOf(body, o.name);
    if (!lv) return;
    setLevels(g, lv.map(slice));
  });
}
export function setLevels(g, lists) {
  const total = lists.reduce((s, x) => s + x.length, 0);
  const all = new (g.attributes.position.count > 65535 ? Uint32Array : Uint16Array)(total);
  const lod = [];
  let o = 0;
  for (const x of lists) {
    all.set(x, o);
    lod.push([o, x.length]);
    o += x.length;
  }
  g.setIndex(new BufferAttribute(all, 1));
  g.userData.lod = lod;
}
export const shirtLevels = (body, name) => {
  const lv = levelsOf(body, name);
  return lv && lv.map(slice);
};
function range(g, level) {
  const l = g.userData.lod;
  if (l) {
    const r = l[Math.min(level, l.length - 1)];
    g.setDrawRange(r[0], r[1]);
  }
}
// podpina wybór poziomu do siatki postaci `fig` (fig.lod = 0, 1 albo 2)
export function attach(mesh, fig) {
  mesh.onBeforeRender = (r, s, c, g) => range(g, fig.lod || 0);
  mesh.onBeforeShadow = (r, o, c, sc, g) => range(g, 2);
}
// poziom z wielkości postaci na ekranie; drobne części twarzy widać tylko z bliska
export function pickLevel(fig, camera, viewH, q, x, y, z) {
  const d = Math.hypot(camera.position.x - x, camera.position.y - y, camera.position.z - z) || 1;
  const px = (fig.height * viewH) / (2 * d * Math.tan((camera.fov * Math.PI) / 360));
  const cur = fig.lod ?? 1;
  const k = (lv) => (cur <= lv ? 0.9 : 1.1); // mała histereza, żeby model nie migał na granicy
  fig.lod = px > q.px0 * k(0) ? 0 : px > q.px1 * k(1) ? 1 : 2;
  if (fig.parts)
    for (const [m, max] of fig.parts) {
      const v = fig.lod <= max;
      if (m.visible !== v) m.visible = v;
    }
}
