// Ruchy siatkarskie z 3d/vbanim.glb: kiedy w klipie jest kontakt z piłką, gdzie jest wtedy piłka i jak zawodnik się przemieszcza.
// Liczby wypisuje narzedzia/3d/ruchy/buduj.py — po zmianie ruchów trzeba je tu przepisać.
import { Vector3 } from 'three';

// przod, prawo, wys — miejsce piłki względem zawodnika, jako ułamek jego wzrostu (bez wyskoku)
export const HIT = {
  VB_Pass: { t: 0.75, fwd: 0.409, up: 0.505 },
  VB_Dig: { t: 0.767, fwd: 0.521, up: 0.325 },
  VB_Set: { t: 0.767, fwd: 0.151, up: 1.003 },
  VB_SetB: { t: 0.767, fwd: 0.106, up: 1.001 },
  VB_Attack: { t: 1.217, fwd: 0.209, right: 0.043, up: 1.175 },
  VB_Tip: { t: 1.2, fwd: 0.23, right: 0.055, up: 1.201 },
  VB_FloatServe: { t: 1.3, fwd: 0.226, right: 0.037, up: 1.166, toss: 0.633 },
  VB_JumpServe: { t: 1.917, fwd: 0.209, right: 0.043, up: 1.175, toss: 0.467 },
};
// wybicie i lądowanie względem kontaktu, wysokość wyskoku (m)
export const JUMP = { from: -0.373, to: 0.427, h: 0.9 };
// tor biegu co 0,1 s od początku klipu (m w przód)
const PATH = {
  VB_Attack: [-2.267, -2.055, -1.808, -1.473, -1.114, -0.842, -0.625, -0.429, -0.303, -0.189, -0.097, -0.049, -0.007],
  VB_FloatServe: [0, -0.009, -0.017, -0.022, -0.026, -0.029, -0.031, -0.029, -0.019, 0.014, 0.115, 0.225, 0.336, 0.429, 0.472, 0.504, 0.536, 0.561, 0.569],
  VB_JumpServe: [0, 0, 0, 0.001, 0.005, 0.015, 0.052, 0.118, 0.203, 0.3, 0.456, 0.64, 0.78, 0.894, 0.996, 1.061, 1.121, 1.168, 1.193, 1.215, 1.234, 1.249, 1.259, 1.263],
};
export function pathAt(name, t) {
  const a = PATH[name], k = Math.max(0, Math.min(a.length - 1, t / 0.1)), i = Math.floor(k);
  return a[i] + ((a[i + 1] ?? a[i]) - a[i]) * (k - i);
}
export const RUNUP = HIT.VB_Attack.t; // ile sekund przed uderzeniem zaczyna się nagrany rozbieg
export const LAG = 0.17; // zawodnik dochodzi do punktu z toru z takim opóźnieniem (sprężyna w moveActors)

// Splecione dłonie: sylwetki różnią się szerokością barków i długością rąk, więc nadgarstki dosuwamy na stały odstęp.
const L = new Vector3(), R = new Vector3(), D = new Vector3(), M = new Vector3(), E = new Vector3(), S = new Vector3();
export function clasp(n, twoBoneIK) {
  const b = n.bones, gap = 0.071 * n.root.scale.x;
  b.ha[0].getWorldPosition(L);
  b.ha[1].getWorldPosition(R);
  D.subVectors(R, L);
  const d = D.length(), w = Math.max(0, Math.min(1, (0.17 - d) / 0.06));
  if (w <= 0 || d < 1e-4) return;
  D.multiplyScalar(1 / d);
  M.addVectors(L, R).multiplyScalar(0.5);
  const half = (d + (gap - d) * w) / 2;
  const to = [M.clone().addScaledVector(D, -half), M.clone().addScaledVector(D, half)];
  for (let i = 0; i < 2; i++) {
    // łokieć zostaje po tej samej stronie; ręce są prawie proste, więc kierunek łokcia bierzemy w dół
    b.ua[i].getWorldPosition(S);
    b.la[i].getWorldPosition(E);
    const pole = E.clone().sub(S).normalize().multiplyScalar(0.2).add(new Vector3(0, -1, 0));
    twoBoneIK(b.ua[i], b.la[i], b.ha[i], n.Lu, n.Lf, to[i], pole.normalize(), 1);
  }
}
// punkt na przedramionach, w którym leży odbijana piłka
export function platformPoint(n) {
  const b = n.bones, mid = (a) => a[0].getWorldPosition(L.clone()).add(a[1].getWorldPosition(R.clone())).multiplyScalar(0.5);
  const el = mid(b.la), wr = mid(b.ha);
  const along = wr.clone().sub(el).normalize();
  const up = new Vector3(0, 1, 0).addScaledVector(along, -along.y).normalize();
  return el.lerp(wr, 0.65).addScaledVector(up, 0.14).toArray();
}
// Stopy w nagranych ruchach: zawodnik często dobiega jeszcze podczas przygotowania do odbicia. Zamiast sunąć w pozie,
// stawia kroki: stopa zostaje na parkiecie i przeskakuje do miejsca z nagrania dopiero, gdy ucieknie ono za daleko.
const W = new Vector3(), V = new Vector3();
export function stepFeet(n, dt, fresh, fwd, legIK) {
  const b = n.bones, q = new (b.ft[0].quaternion.constructor)(), pq = q.clone();
  if (!n.cf || fresh) n.cf = [null, null];
  const sp = Math.hypot(n.vx, n.vz);
  for (let i = 0; i < 2; i++) {
    b.ft[i].getWorldPosition(W);
    let f = n.cf[i];
    if (!f) f = n.cf[i] = { x: W.x, z: W.z, u: 1 };
    const lead = 0.09;
    if (f.u >= 1) {
      const far = Math.hypot(W.x - f.x, W.z - f.z), other = n.cf[1 - i];
      if (far > 0.34 || (far > 0.12 && (!other || other.u >= 1 || other.u > 0.6))) {
        f.fx = f.x;
        f.fz = f.z;
        f.u = 0;
        f.d = Math.max(0.12, 0.2 - sp * 0.02);
        f.h = Math.min(0.13, 0.03 + far * 0.16);
      }
    }
    let y = W.y;
    if (f.u < 1) {
      f.u = Math.min(1, f.u + dt / f.d);
      const k = f.u * f.u * (3 - 2 * f.u);
      f.x = f.fx + (W.x + n.vx * lead - f.fx) * k;
      f.z = f.fz + (W.z + n.vz * lead - f.fz) * k;
      y += Math.sin(Math.PI * f.u) * f.h;
    }
    b.ft[i].getWorldQuaternion(q);
    V.set(f.x, y, f.z);
    b.ca[i].getWorldPosition(E);
    b.th[i].getWorldPosition(S);
    legIK(n, i, V, E.clone().sub(S).addScaledVector(fwd, 0.4).normalize(), 1);
    b.ft[i].parent.getWorldQuaternion(pq);
    b.ft[i].quaternion.copy(pq.invert().multiply(q));
    b.ft[i].updateMatrixWorld(true);
  }
}
