// Budowa ciała: ta sama postać może być szczupła albo masywna. Zmieniamy tylko grubość ud, łydek, ramion i tułowia wokół kości,
// więc długości (a z nimi bieg, blok i kontakt z piłką) zostają bez zmian. Koszulka i spodenki zmieniają się razem z ciałem.
import { BufferAttribute, Matrix4, Vector3 } from 'three';

// [kość, kość na drugim końcu osi (null = oś pionowa), o ile grubiej przy budowie +1]
const PARTS = [
  [/^thigh_/, /^calf_/, 0.13], [/^calf_/, /^foot_/, 0.1], [/^clavicle_/, null, 0.07], [/^upperarm_/, /^lowerarm_/, 0.17], [/^lowerarm_/, /^hand_/, 0.09],
  [/^pelvis$/, null, 0.075], [/^spine_01$/, null, 0.085], [/^spine_02$/, null, 0.09], [/^spine_03$/, null, 0.085], [/^neck_01$/, null, 0.08],
];
const cache = new Map();
const origin = (sk, i) => new Vector3().setFromMatrixPosition(new Matrix4().copy(sk.boneInverses[i]).invert());

// budowa zaokrąglona do pięciu stopni: gotowe siatki są wspólne dla wszystkich postaci o tej samej budowie
export const buildStep = (b) => Math.round(Math.max(-1, Math.min(1, b || 0)) * 2) / 2;

export function buildGeometry(mesh, body, step) {
  const g = mesh.geometry;
  if (!step || !g.attributes.skinIndex) return g;
  const id = body + '|' + mesh.name + '|' + step;
  if (cache.has(id)) return cache.get(id);
  const sk = mesh.skeleton, axis = sk.bones.map((b, i) => {
    const p = PARTS.find(([re]) => re.test(b.name));
    if (!p) return null;
    const a = origin(sk, i), side = b.name.slice(-2);
    const j = p[1] ? sk.bones.findIndex((q) => p[1].test(q.name) && q.name.endsWith(side)) : -1;
    const d = j >= 0 ? origin(sk, j).sub(a).normalize() : new Vector3(0, 1, 0);
    return { a: j < 0 && !/^clavicle|^neck/.test(b.name) ? a.setX(0) : a, d, k: p[2] * (step < 0 ? 0.85 : 1) * step };
  });
  const P = g.attributes.position, I = g.attributes.skinIndex, W = g.attributes.skinWeight, out = new Float32Array(P.count * 3);
  const v = new Vector3(), r = new Vector3(), s = new Vector3();
  for (let n = 0; n < P.count; n++) {
    v.fromBufferAttribute(P, n);
    s.set(0, 0, 0);
    for (let c = 0; c < 4; c++) {
      const w = W.getComponent(n, c), x = w > 0.001 && axis[I.getComponent(n, c)];
      if (!x) continue;
      r.copy(v).sub(x.a);
      r.addScaledVector(x.d, -r.dot(x.d));
      const l = r.length();
      if (l > 0.22) r.multiplyScalar(0.22 / l); // ramię podpięte trochę do barku nie może „odlecieć” od tułowia
      s.addScaledVector(r, w * x.k);
    }
    out[n * 3] = v.x + s.x;
    out[n * 3 + 1] = v.y + s.y;
    out[n * 3 + 2] = v.z + s.z;
  }
  const o = g.clone();
  for (const k in g.attributes) if (k !== 'position') o.setAttribute(k, g.attributes[k]);
  o.setIndex(g.index);
  o.userData = g.userData;
  o.setAttribute('position', new BufferAttribute(out, 3));
  cache.set(id, o);
  return o;
}
// głowa rośnie wolniej niż wzrost: środkowy 208 cm nie ma większej głowy niż libero, przez co wygląda na wyższego
export const headScale = (height) => Math.max(0.9, Math.min(1.08, Math.pow(1.93 / height, 0.7)));
