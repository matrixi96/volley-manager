// Liczy uproszczone wersje modeli zawodników (3d/lod.bin) z plików 3d/b0–b5.glb.
// Wierzchołki zostają bez zmian — zapisujemy tylko listy trójkątów:
//   0 = z bliska (bez ciała schowanego pod koszulką, spodenkami i butami), 1 = gra z kamery głównej, 2 = ławka, sędziowie i cienie.
import fs from 'fs';
const NM = process.env.NM || '/tmp/m3d/node_modules';
const { MeshoptSimplifier: S } = await import(NM + '/meshoptimizer/index.js');
await S.ready;
const RATIO = {
  body: [0.3, 0.07],
  garment_elvs_crude_t_shirt_male: [0.45, 0.14],
  garment_shorts_ext: [0.5, 0.18],
  garment_cortu_jeans_shorts: [0.6, 0.3],
  garment_shoes06: [0.22, 0.07],
  hair: [0.4, 0.14],
  kneepad: [0.4, 0.15],
};
const head = [];
const chunks = [];
let off = 0;
const push = (idx) => {
  const a = Uint16Array.from(idx);
  chunks.push(Buffer.from(a.buffer));
  const r = [off, a.length];
  off += a.length;
  return r;
};
function rayHit(o, d, max, P, I) {
  // Möller–Trumbore, obie strony trójkąta
  for (let k = 0; k < I.length; k += 3) {
    const a = I[k] * 3, b = I[k + 1] * 3, c = I[k + 2] * 3;
    const e1x = P[b] - P[a], e1y = P[b + 1] - P[a + 1], e1z = P[b + 2] - P[a + 2];
    const e2x = P[c] - P[a], e2y = P[c + 1] - P[a + 1], e2z = P[c + 2] - P[a + 2];
    const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz;
    if (Math.abs(det) < 1e-12) continue;
    const tx = o[0] - P[a], ty = o[1] - P[a + 1], tz = o[2] - P[a + 2];
    const u = (tx * px + ty * py + tz * pz) / det;
    if (u < 0 || u > 1) continue;
    const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x;
    const v = (d[0] * qx + d[1] * qy + d[2] * qz) / det;
    if (v < 0 || u + v > 1) continue;
    const t = (e2x * qx + e2y * qy + e2z * qz) / det;
    if (t > 0 && t < max) return true;
  }
  return false;
}
for (let f = 0; f < 6; f++) {
  const d = fs.readFileSync(`3d/b${f}.glb`);
  const n = d.readUInt32LE(12);
  const j = JSON.parse(d.subarray(20, 20 + n));
  const bin = 20 + n + 8;
  const acc = (i) => {
    const a = j.accessors[i], b = j.bufferViews[a.bufferView];
    const C = { 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }[a.componentType];
    const len = a.count * { SCALAR: 1, VEC3: 3 }[a.type];
    const s = bin + (b.byteOffset || 0) + (a.byteOffset || 0);
    return new C(d.buffer.slice(d.byteOffset + s, d.byteOffset + s + len * C.BYTES_PER_ELEMENT));
  };
  const M = {};
  for (const m of j.meshes) {
    const p = m.primitives[0];
    M[m.name] = { P: acc(p.attributes.POSITION), N: acc(p.attributes.NORMAL), I: Uint32Array.from(acc(p.indices)) };
  }
  // ciało schowane pod ubraniem: promień z wierzchołka na zewnątrz trafia w tkaninę
  const B = M.body, nv = B.P.length / 3;
  const cover = new Uint8Array(nv);
  const cloth = ['garment_elvs_crude_t_shirt_male', 'garment_shorts_ext', 'garment_shoes06'].map((k) => {
    const g = M[k];
    let lo = 1e9, hi = -1e9;
    for (let i = 1; i < g.P.length; i += 3) (lo = Math.min(lo, g.P[i])), (hi = Math.max(hi, g.P[i]));
    return { ...g, lo, hi };
  });
  for (let v = 0; v < nv; v++) {
    const o = [B.P[v * 3], B.P[v * 3 + 1], B.P[v * 3 + 2]], q = [B.N[v * 3], B.N[v * 3 + 1], B.N[v * 3 + 2]];
    for (const g of cloth) if (o[1] > g.lo - 0.05 && o[1] < g.hi + 0.05 && rayHit([o[0] - q[0] * 0.004, o[1] - q[1] * 0.004, o[2] - q[2] * 0.004], q, 0.07, g.P, g.I)) { cover[v] = 1; break; }
  }
  // margines: trzy pierścienie wierzchołków od krawędzi ubrania zostają
  // (wierzchołki rozdzielone na szwach łączymy po położeniu)
  const key = new Map(), same = new Uint32Array(nv);
  for (let v = 0; v < nv; v++) {
    const k = [0, 1, 2].map((c) => Math.round(B.P[v * 3 + c] * 1e5)).join();
    if (!key.has(k)) key.set(k, v);
    same[v] = key.get(k);
  }
  let hide = cover.slice();
  for (let r = 0; r < 3; r++) {
    const h2 = hide.slice();
    for (let k = 0; k < B.I.length; k += 3) {
      const t = [B.I[k], B.I[k + 1], B.I[k + 2]];
      if (t.some((v) => !hide[v])) for (const v of t) h2[v] = 0;
    }
    for (let v = 0; v < nv; v++) if (!h2[v]) h2[same[v]] = 0;
    for (let v = 0; v < nv; v++) if (!h2[same[v]]) h2[v] = 0;
    hide = h2;
  }
  const keep = [];
  for (let k = 0; k < B.I.length; k += 3) if (!(hide[B.I[k]] && hide[B.I[k + 1]] && hide[B.I[k + 2]])) keep.push(B.I[k], B.I[k + 1], B.I[k + 2]);
  const full = B.I.length / 3;
  B.I = Uint32Array.from(keep);
  const row = { b: f, m: {} };
  for (const [name, g] of Object.entries(M)) {
    const R = RATIO[name] || RATIO[name.replace(/_.*$/, '')];
    if (!R) continue;
    const lv = [push(g.I)];
    for (const r of R) {
      const [idx, err] = S.simplify(g.I, g.P, 3, Math.floor((g.I.length * r) / 3) * 3, 0.03, []);
      lv.push(push(idx));
    }
    row.m[name] = lv;
  }
  head.push(row);
  console.log('b' + f, 'ciało', full, '→', B.I.length / 3, Object.entries(row.m).map(([k, v]) => k.slice(0, 18) + ' ' + v.map((x) => x[1] / 3).join('/')).join(' · '));
}
const h = Buffer.from(JSON.stringify(head));
const pad = Buffer.alloc((4 - (h.length % 4)) % 4, 32);
const len = Buffer.alloc(4);
len.writeUInt32LE(h.length + pad.length);
fs.writeFileSync('3d/lod.bin', Buffer.concat([len, h, pad, ...chunks]));
console.log('3d/lod.bin', fs.statSync('3d/lod.bin').size);
