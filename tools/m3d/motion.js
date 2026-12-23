// Ruch bez przeskoków: tor biegu z limitem prędkości, wygładzanie póz i rotacja piłki.
import { Quaternion, Vector3 } from 'three';

export const RUN = 4.5; // m/s — średnia prędkość zaplanowanego biegu (szczyt po rozpędzeniu ok. 6,5)

export function posOn(track, t) {
  if (t <= track[0][0]) return [track[0][1], track[0][2]];
  for (let i = 0; i < track.length - 1; i++) {
    const a = track[i], b = track[i + 1];
    if (t <= b[0]) {
      const k = (t - a[0]) / (b[0] - a[0] || 1);
      return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    }
  }
  const e = track[track.length - 1];
  return [e[1], e[2]];
}
// Dopisuje do toru bieg od chwili `t0` do punktu (x, z). Zawodnik rusza stąd, gdzie naprawdę jest.
// `t1` — kiedy ma być na miejscu; bez `must` bieg może potrwać dłużej, żeby nie był sprintem ponad siły.
export function runTo(track, t0, t1, x, z, must) {
  const from = posOn(track, t0);
  while (track.length && track[track.length - 1][0] > t0) track.pop();
  if (!track.length || track[track.length - 1][0] < t0) track.push([t0, from[0], from[1]]);
  const dx = x - from[0], dz = z - from[1], dist = Math.hypot(dx, dz);
  let end = Math.max(t1, t0 + 0.05);
  if (!must) end = Math.max(end, t0 + dist / RUN);
  const d = end - t0;
  if (dist > 1.1 && d > 0.45) {
    const a = Math.min(0.32, d * 0.28), k = a / 2 / (d - a); // rozpędzanie i hamowanie
    track.push([t0 + a, from[0] + dx * k, from[1] + dz * k], [end - a, x - dx * k, z - dz * k]);
  }
  track.push([end, x, z]);
  return end;
}

const ID = new Quaternion();
const tmp = new Quaternion();
// Gdy poza zmienia się w jednej klatce, różnicę rozkładamy na ok. 0,15 s zamiast pokazywać skok.
export function smoothPose(n, dt, fresh) {
  if (!n.soft) {
    const b = n.bones;
    const L = (list, max) => list.filter(Boolean).map((o) => ({ o, max, out: o.quaternion.clone(), aim: o.quaternion.clone(), off: new Quaternion(), t: 9 }));
    n.soft = [
      ...L([b.pelvis, ...b.spine, b.neck, b.head, ...b.clav], 14),
      ...L([...b.ua, ...b.la, ...b.ha], 24),
      ...L([...b.th, ...b.ca, ...b.ft], 26),
    ];
    fresh = true;
  }
  for (const s of n.soft) {
    const q = s.o.quaternion;
    if (fresh) {
      s.t = 9;
    } else if (s.aim.angleTo(q) > s.max * dt + 0.03) {
      s.off.copy(q).invert().premultiply(s.out);
      s.t = 0;
    }
    s.aim.copy(q);
    if (s.t < 0.45) {
      s.t += dt;
      const k = s.t / 0.055, w = (1 + k) * Math.exp(-k);
      tmp.copy(ID).slerp(s.off, w);
      q.premultiply(tmp);
    }
    s.out.copy(q);
  }
}

// ---- rotacja piłki: obroty na sekundę zależnie od zagrania ----
const SPIN = { srvJump: 7, srvFloat: 0.15, att: 7.5, tip: 0.6, set: -0.9, rec: 1.6, dig: 2.2, blk: 3, roll: 2.4 };
const UP = new Vector3(0, 1, 0);
export function spinBall(ball, kind, vel, dt) {
  const rate = SPIN[kind] || 0;
  if (!rate || !(vel[0] || vel[2])) return;
  const axis = new Vector3().crossVectors(UP, new Vector3(vel[0], 0, vel[2])).normalize();
  ball.quaternion.premultiply(tmp.setFromAxisAngle(axis, rate * Math.PI * 2 * dt));
}

// ---- odbicia i toczenie po upadku ----
export function bounce(flight, t, p, vel, dead) {
  const sp = Math.hypot(vel[0], vel[2]);
  const k = dead ? 0.12 : Math.min(0.5, 7 / (sp + 1e-6)) ;
  let x = p[0], z = p[2], vx = vel[0] * k, vz = vel[2] * k;
  const box = (v, a, b) => Math.max(a, Math.min(b, v));
  const h0 = dead ? 0.12 : 0.35 + Math.min(0.9, sp * 0.045);
  for (const [d, h] of [[0.62, h0], [0.42, h0 * 0.38], [0.3, h0 * 0.12], [1.6, 0]]) {
    const nx = box(x + vx * d, -4.2, 22.2), nz = box(z + vz * d, -2, 11.9);
    flight.push([t, t + d, [x, 0.11, z], [nx, 0.11, nz], h, '', 'roll']);
    t += d;
    x = nx;
    z = nz;
    vx *= 0.62;
    vz *= 0.62;
  }
}
