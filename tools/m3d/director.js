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

// Zbliżenie na zawodnika: z kątów co 15° wybieramy ten, w którym przez całe ujęcie nikt nie zasłania i nikt nie wchodzi pod obiektyw.
// `when`: kolejne chwile ujęcia, każda { h — gdzie stoi zawodnik, others — gdzie są pozostali }; pierwsza to początek.
export function heroShot(when, tag, face) {
  let best = null;
  const h0 = when[0].h;
  const gap = (o, p, c, s, r) => {
    const k = ((o.x - p.x) * c + (o.z - p.z) * s) / r;
    return k > 0.04 && k < 1.3 ? Math.abs((o.x - p.x) * s - (o.z - p.z) * c) : 9;
  };
  for (let a = 0; a < 360; a += 15) {
    const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
    for (const r of [2.9, 3.6]) {
      const x = h0.x + c * r, z = h0.z + s * r;
      if ((x - 9) * (h0.x - 9) < 0 || Math.abs(x - 9) < 0.45) continue; // po tej samej stronie siatki
      if (z < -1.3 || z > 12 || x < -4.2 || x > 22.2) continue; // nie w ławce ani w bandach
      const see = when.map((w) => Math.min(9, ...w.others.map((o) => gap(o, w.h, c, s, r))));
      const lens = Math.min(9, ...when.flatMap((w) => w.others.map((o) => Math.hypot(o.x - w.h.x - c * r, o.z - w.h.z - s * r))));
      const now = see[0], then = Math.min(...see.slice(1));
      const front = c * Math.cos(face) - s * Math.sin(face);
      // twarz do kamery, a w tle raczej trybuna niż pusta ściana za linią końcową
      const score = Math.min(now, 0.8) * 2.4 + Math.min(then, 0.7) * 2.2 + Math.min(lens, 1.7) * 2 + front * 1.9 + Math.abs(s) * 0.6;
      if (now >= 0.4 && then >= 0.3 && lens >= 0.9 && (!best || score > best.score)) best = { score, c, s, r };
    }
  }
  return best && { key: 'hero' + tag, c: best.c, s: best.s, r: best.r };
}
export function heroCam(sel, h, t) {
  const r = sel.r - Math.min(0.3, t * 0.14); // powolny najazd
  return { key: sel.key, pos: [h.x + sel.c * r, 1.8, h.z + sel.s * r], at: [h.x, 1.5 + (h.y || 0) * 0.4, h.z], fov: 0.62 };
}

// ---------- po punkcie ----------
// emocje: 0 — zwykły punkt, 1 — ładny atak, 2 — as, blok, długa wymiana, piłka setowa, 3 — koniec seta albo meczu
export const AFTER = [1.1, 2, 3, 4.7]; // ile sekund trwa przerwa po punkcie
const OPEN = 0.5; // tyle zostaje kamera główna: widać, jak piłka spada i jak drużyna zaczyna się cieszyć
// kolejne ujęcia: [od, do, co]; `err` — punkt po błędzie (bohaterem jest ten, kto go popełnił)
export function story(emo, err, seed) {
  const two = [['bench', 'loser', 'fans', 'coach'], ['bench', 'fans', 'coach', 'team']][err ? 1 : 0];
  if (!emo) return [];
  if (emo === 1) return [[OPEN, 99, 'hero']];
  if (emo === 2) return [[OPEN, 1.75, 'hero'], [1.75, 99, two[seed % two.length]]];
  return [[OPEN, 1.7, 'hero'], [1.7, 3.2, 'team'], [3.2, 99, ['fans', 'loser', 'bench'][seed % 3]]];
}
// Ujęcia boczne. `c`: { side — zwycięzca, at — środek radości, foes — rywale, acts — wszyscy na boisku, hs — strona gospodarzy, small, tag }
export function sideShot(kind, c) {
  const d = c.side === 0 ? -1 : 1, bx = 9 + d * 4.5, key = kind + c.tag;
  const free = (x0, z0, x1, z1, w) => c.acts.every((o) => {
    const dx = x1 - x0, dz = z1 - z0, l = dx * dx + dz * dz, k = ((o.x - x0) * dx + (o.z - z0) * dz) / l;
    return k < 0.02 || k > 1 || Math.hypot(o.x - x0 - dx * k, o.z - z0 - dz * k) > w;
  });
  if (kind === 'team') {
    // nisko, od strony kamery głównej, z powolnym przejazdem dookoła cieszącej się drużyny
    return { key, kind, c: c.at, a: d < 0 ? 1.95 : 1.2, da: d < 0 ? -0.16 : 0.16, r: 4.4 };
  }
  if (kind === 'bench') {
    for (const s of [2.4, -2.4, 0.4]) if (free(bx + s, 1.1, bx, -2.4, 0.75)) return { key, kind, pos: [bx + s, 1.75, 1.1], at: [bx - s * 0.15, 1.05, -2.55], drift: -s * 0.12, fov: 0.74 };
    return null;
  }
  if (kind === 'coach') {
    const x = 9 + d * 7;
    for (const s of [-1.1, 1.1, 0]) if (free(x - d * 1.2 + s, 1.3, x, -1.85, 0.6)) return { key, kind, pos: [x - d * 1.2 + s, 1.65, 1.3], at: [x, 1.35, -1.85], drift: 0, fov: 0.5 };
    return null;
  }
  if (kind === 'fans') {
    // trybuna za ławkami, po stronie gospodarzy; gdy cieszą się goście — ich sektor
    const g = c.side === c.hs ? 1 : -1, x = c.side === c.hs ? 9 + d * 3.5 : 9 + (c.hs === 0 ? 1 : -1) * (c.small ? 13.5 : 16.5);
    return { key, kind, pos: [x - g * 2.2, 3.7, 2.6], at: [x + g * 0.8, 3.05, -8.5], drift: 0.24 * g, fov: 0.6 };
  }
  return null;
}
export function sideCam(s, t) {
  if (s.kind === 'team') {
    const a = s.a + s.da * t;
    return { key: s.key, pos: [s.c[0] + Math.cos(a) * s.r, 1.35, Math.min(11.7, s.c[1] + Math.sin(a) * s.r)], at: [s.c[0], 1.25, s.c[1]], fov: 0.7 };
  }
  return { key: s.key, pos: [s.pos[0] + s.drift * t, s.pos[1], s.pos[2]], at: [s.at[0] + s.drift * t * 0.6, s.at[1], s.at[2]], fov: s.fov };
}
