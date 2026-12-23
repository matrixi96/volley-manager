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

// ---- bieg i bieg bokiem: stopa w podporze stoi w miejscu ----
// Nagrany bieg ma jeden krok (ok. 6,4 m na cykl) i zawsze idzie prosto, a zawodnicy biegają z różną prędkością, często bokiem albo tyłem do kierunku
// patrzenia. Tułów i ręce zostają z nagrania, a stopy liczymy: podpór w tym samym miejscu parkietu, potem przeniesienie tam, gdzie za chwilę będzie ciało.
const MIDST = [0.09, 0.59]; // chwila środka podporu lewej i prawej stopy w cyklu nagranego biegu
const FWD = new Vector3(), SIDE = new Vector3(), POLE = new Vector3(), G0 = new Vector3();
const frac = (v) => ((v % 1) + 1) % 1;
// `g` = { ok — można biec (bez wyskoku, padu i nagranego odbicia), cad — cykli na sekundę }
export function runFeet(n, dt, g, tools) {
  const { legIK, aimBone, fromFacing } = tools;
  const v = Math.hypot(n.vx, n.vz);
  let R = n.run;
  if (!R) R = n.run = { w: 0, on: false, ph: 0, f: [null, null] };
  const on = !!g && g.ok && (n.y || 0) < 0.02 && v > (R.on ? 0.5 : 0.85);
  if (on && !R.on) R.ph = frac(n.loco || 0), (R.f = [null, null]);
  R.on = on;
  // po wyskoku albo nagranym ruchu stopy oddajemy szybko, przy zwykłym hamowaniu łagodnie
  R.w = Math.max(0, Math.min(1, R.w + (on ? dt * 9 : -dt * (g && g.ok ? 7 : 16))));
  if (R.w <= 0) return;
  const cad = (g && g.cad) || 1.3, T = 1 / cad;
  if (on) R.ph = frac(R.ph + dt * cad);
  const b = n.bones, vx = n.vx, vz = n.vz, ux = v > 0.05 ? vx / v : 0, uz = v > 0.05 ? vz / v : 0;
  FWD.copy(fromFacing(n, [1, 0, 0]));
  SIDE.copy(fromFacing(n, [0, 0, 1]));
  const across = Math.abs(ux * SIDE.x + uz * SIDE.z);
  // długość podporu: przy szybszym biegu stopa jest na ziemi krócej
  const len = 0.42 + 0.09 * Math.min(4, v), duty = Math.min(0.56, len / Math.max(0.3, v * T)), hw = duty / 2;
  const q = b.ft[0].quaternion.clone(), pq = q.clone();
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1;
    b.ft[i].getWorldPosition(W);
    let f = R.f[i];
    if (!f) f = R.f[i] = { x: W.x, z: W.z, down: true, tot: 0.2, rx: 0, rz: 0, y: 0 };
    // miejsce pod biodrem po stronie tej nogi
    const off = s * (n.hipW * (1.05 + 0.5 * across));
    const hx = n.x + SIDE.x * off + FWD.x * 0.03, hz = n.z + SIDE.z * off + FWD.z * 0.03;
    const from = frac(R.ph - (MIDST[i] - hw)); // ile cyklu minęło od początku podporu
    const inWin = from < duty;
    const next = (1 - from) * T; // czas do następnego postawienia
    let heel = 0, y = 0;
    if (on) {
      const gone = Math.hypot(f.x - hx, f.z - hz);
      if (f.down && ((!inWin && gone > 0.1) || gone > 0.62)) {
        f.down = false;
        f.rx = f.x - hx;
        f.rz = f.z - hz;
        f.tot = Math.max(0.14, inWin ? T * 0.45 : next);
        f.left = f.tot;
      }
      if (!f.down) {
        f.left -= dt;
        // droga stopy względem biodra: z tyłu, pod ciałem (zgięte kolano), trochę przed ciało i tuż przed lądowaniem z powrotem,
        // żeby stopa stanęła bez poślizgu i bez wyprostowanej nogi daleko z przodu
        const k = Math.max(0, Math.min(1, 1 - f.left / f.tot)), k2 = k * k, k3 = k2 * k;
        const ahead = Math.min(0.3, (v * duty * T) / 2), m0 = -0.25 * f.tot, m1 = -0.38 * f.tot;
        const h0 = 2 * k3 - 3 * k2 + 1, h1 = k3 - 2 * k2 + k, h2 = 3 * k2 - 2 * k3, h3 = k3 - k2;
        // przy biegu bokiem noga mija drugą z przodu, a nie przez nią
        const pass = 0.15 * across * Math.sin(Math.PI * k) * (s > 0 ? 1 : -0.6);
        f.x = hx + f.rx * h0 + vx * m0 * h1 + ux * ahead * h2 + vx * m1 * h3 + FWD.x * pass;
        f.z = hz + f.rz * h0 + vz * m0 * h1 + uz * ahead * h2 + vz * m1 * h3 + FWD.z * pass;
        y = Math.sin(Math.PI * Math.pow(k, 0.85)) * (0.07 + 0.075 * Math.min(4.2, v)) * (1 - 0.45 * across);
        heel = 0.9 * (1 - k) * (1 - k) - 0.18 * k;
        if (k >= 1) f.down = true;
      } else {
        // końcówka podporu: pięta w górę, wybicie z palców
        heel = Math.max(0, Math.min(1, (from / duty - 0.62) / 0.38)) * 0.55 * (inWin ? 1 : 0);
        y = heel * 0.12;
      }
      f.y = y;
      f.heel = heel;
      // układ kroków dla postawy stojącej przejmuje stopy dokładnie tu, gdzie stoją
      n.pf[i] = new Vector3(f.x, n.footY, f.z);
      n.stp[i] = null;
    } else {
      y = f.y = Math.max(0, (f.y || 0) - dt * 1.2);
      heel = f.heel = (f.heel || 0) * Math.max(0, 1 - dt * 10);
    }
    G0.set(f.x, n.footY + y, f.z).lerp(W, 1 - R.w);
    b.ft[i].getWorldQuaternion(q);
    POLE.copy(FWD).addScaledVector(SIDE, s * 0.12);
    POLE.x += ux * 0.25;
    POLE.z += uz * 0.25;
    legIK(n, i, G0, POLE.normalize(), 1);
    b.ft[i].parent.getWorldQuaternion(pq);
    b.ft[i].quaternion.copy(pq.invert().multiply(q));
    b.ft[i].updateMatrixWorld(true);
    const d = n.footD[i];
    aimBone(b.ft[i], b.ball[i], fromFacing(n, [d[0], d[1] - heel, d[2] + s * 0.08]), R.w);
  }
}
