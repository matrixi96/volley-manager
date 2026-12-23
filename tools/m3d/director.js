// Realizator transmisji: wybiera ujęcie i pilnuje, żeby kamera nie skakała w trakcie gry.
// Ujęcie = { key, pos, at, fov }. Zmiana `key` oznacza cięcie (bez płynnego przejazdu).
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const view = { tv: false, mode: 'auto', nums: 'on' }; // mode: auto | main | end | net

export const SHOTS = {
  // kamera główna: środek kadru idzie za piłką, ale nigdy za daleko — obie drużyny zostają w obrazie
  main(b, aspect) {
    const x = clamp(b[0], 1, 17) - 9;
    const wide = clamp(1.78 / (aspect || 1.78), 1, 1.35);
    return { key: 'main', pos: [9 + x * 0.24, 7.7, 19.4], at: [9 + x * 0.36, 0.85, 4.3], fov: 0.68 * wide };
  },
  // zza linii końcowej, po stronie `s` (0 = lewa, 1 = prawa); `z` — skąd idzie zagrywka
  end(s, z) {
    const d = s === 0 ? -1 : 1;
    const k = clamp(z, 0, 9) - 4.5; // zagrywający zawsze w kadrze
    return { key: 'end' + s, pos: [9 + d * 17.6, 5.4, 4.5 + k * 0.42], at: [9 + d * 1.2, 0.9, 4.5 + k * 0.12], fov: 0.72 };
  },
  // przy siatce, od strony drużyny `s`; `z` — gdzie rozgrywa się akcja
  net(s, z) {
    const d = s === 0 ? -1 : 1;
    return { key: 'net' + s, pos: [9 + d * 3.6, 3.2, 11.7], at: [9 + d * 0.2, 2.3, clamp(z, 1.4, 5.5)], fov: 0.62 };
  },
  // zza bloku drużyny `s`, na skrzydle `z`
  block(s, z) {
    const d = s === 0 ? -1 : 1;
    const near = z < 4.5;
    return { key: 'block' + s + near, pos: [9 + d * 4.3, 2.8, near ? z - 2.6 : z + 2.6], at: [8.95, 2.6, z], fov: 0.62 };
  },
  // nisko nad miejscem upadku piłki
  floor(p, from) {
    let dx = p[0] - from[0], dz = p[2] - from[2];
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;
    return { key: 'floor', pos: [p[0] + dx * 2.6 + dz * 1.1, 1.25, p[2] + dz * 2.6 - dx * 1.1], at: [p[0], 0.35, p[2]], fov: 0.72 };
  },
};

// Zbliżenie na zawodnika: z kątów co 15° wybieramy ten, w którym nikt nie zasłania — ani teraz, ani po zbiegnięciu się drużyny.
export function heroShot(h, others, hLater, later, tag) {
  let best = null;
  const gap = (o, p, c, s, r) => {
    const k = ((o.x - p.x) * c + (o.z - p.z) * s) / r;
    return k > 0.04 && k < 1.3 ? Math.abs((o.x - p.x) * s - (o.z - p.z) * c) : 9;
  };
  for (let a = 0; a < 360; a += 15) {
    const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
    for (const r of [2.9, 3.6]) {
      const x = h.x + c * r, z = h.z + s * r;
      if ((x - 9) * (h.x - 9) < 0 || Math.abs(x - 9) < 0.45) continue; // po tej samej stronie siatki
      if (z < -1.3 || z > 12 || x < -4.2 || x > 22.2) continue; // nie w ławce ani w bandach
      let now = 9, then = 9;
      for (const o of others) now = Math.min(now, gap(o, h, c, s, r));
      for (const o of later) then = Math.min(then, gap(o, hLater, c, s, r));
      const front = c * Math.cos(h.face) - s * Math.sin(h.face);
      const score = Math.min(now, 0.8) * 2.4 + Math.min(then, 0.7) * 2.2 + front * 1.2;
      if (!best || score > best.score) best = { score, c, s, r, now, then };
    }
  }
  if (!best || best.now < 0.4 || best.then < 0.3) return null;
  return { key: 'hero' + tag, c: best.c, s: best.s, r: best.r };
}
export function heroCam(sel, h, t) {
  const r = sel.r - Math.min(0.3, t * 0.14); // powolny najazd
  return { key: sel.key, pos: [h.x + sel.c * r, 1.8, h.z + sel.s * r], at: [h.x, 1.5 + (h.y || 0) * 0.4, h.z], fov: 0.62 };
}
