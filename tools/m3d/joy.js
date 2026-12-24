// Reakcje po punkcie. Każdy zawodnik dostaje własną, z własnym opóźnieniem; ta sama nie wypada dwa razy z rzędu.
const ARMS = {
  // [ramię, przedramię] w układzie zawodnika: [przód, góra, na zewnątrz]; n = -1 lewa, 1 prawa
  fistUp: (n) => (n > 0 ? [[0.5, 0.1, 0.35], [0.1, 0.98, -0.05]] : [[0.1, -0.9, 0.35], [0.6, -0.5, 0.1]]),
  fistDn: (n) => (n > 0 ? [[0.35, -0.55, 0.45], [0.55, 0.75, -0.15]] : [[0.05, -0.92, 0.3], [0.55, -0.6, 0.05]]),
  roar: (n) => [[-0.1, -0.72, 0.62], [0.8, 0.2, -0.5]],
  roar2: (n) => [[-0.25, -0.6, 0.72], [0.7, 0.42, -0.45]],
  wide: (n) => [[0.1, 0.2, 0.97], [0.15, 0.5, 0.85]],
  point: (n) => (n > 0 ? [[0.86, 0.22, 0.25], [0.95, 0.28, 0.02]] : [[0.05, -0.95, 0.25], [0.35, -0.85, 0.05]]),
  headHands: (n) => [[0.25, 0.62, 0.72], [-0.3, 0.3, -0.9]],
  hips: (n) => [[-0.3, -0.7, 0.64], [0.3, -0.5, -0.8]],
};
// silnik postaci liczy bok ze znakiem strony
export const JOY_ARMS = Object.fromEntries(Object.entries(ARMS).map(([k, f]) => [k, (n) => f(n).map(([a, b, c]) => [a, b, c * n])]));
export const JOY_BODY = {
  fist: { lean: 0.14, c: 0.26, wd: 0.12, neck: 0.1 },
  roar: { lean: -0.06, c: 0.3, wd: 0.25, neck: 0.2 },
  wide: { lean: -0.08, c: 0.12, wd: 0.15, neck: 0.15 },
  point: { lean: 0.05, c: 0.12, wd: 0.1, neck: 0 },
  headHands: { lean: 0.05, c: 0.08, wd: 0.1, neck: -0.35 },
  headDown: { lean: 0.12, c: 0.06, wd: 0.02, neck: -0.75 },
};
const HERO = { kill: ['fist', 'roar', 'wide'], block: ['roar', 'fist'], ace: ['fist', 'wide', 'roar'], other: ['fist', 'clap'] };
const MATE = ['cheer', 'clap', 'fist', 'wide', 'point'];
const SAD = ['hips', 'headDown', 'clap', 'stand'], SAD2 = ['hips', 'headDown', 'headHands']; // SAD2: po ważnej piłce nikt nie stoi obojętnie
const last = new Map();
function pick(list, key, seed) {
  let i = seed % list.length;
  if (list[i] === last.get(key)) i = (i + 1) % list.length;
  last.set(key, list[i]);
  return list[i];
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// `ctx`: { t — chwila punktu, type, winner, hero, long — jest czas, żeby się zbiec, players: [{key, team, x, z}], plan, hash, runTo }
export function reactions({ t, type, winner, hero, long, emo, players, planOf, hash, runTo }) {
  const kind = type === 'kill' || type === 'blockout' ? 'kill' : type === 'block' ? 'block' : type === 'ace' ? 'ace' : 'other';
  const win = players.filter((p) => p.team === winner);
  const star = win.find((p) => p.key === hero);
  // zbiórka: przy bohaterze akcji, ale nie przy samej siatce ani poza boiskiem
  const side = winner === 0 ? 1 : -1;
  const mid = 9 - side * 4.4;
  const c = star ? [clamp(star.x - side * 0.5, side > 0 ? 1.5 : 10.4, side > 0 ? 7.6 : 16.5), clamp(star.z, 1.4, 7.6)] : [mid, 4.5];
  // zbiegają się dopiero po zbliżeniu na bohatera — inaczej zasłaniają go plecami; po zwykłym ładnym ataku cieszą się z daleka
  const gather = long && emo > 1, from = 1.3;
  // koniec seta: cała drużyna podskakuje kilka razy, każdy we własnym rytmie
  const bounce = (S, h, from) => {
    if (emo < 3) return;
    for (let k = 0, q = from; k < 4; k++, q += 0.62 + ((h >>> k) % 5) * 0.05) S.jump.push([q, q + 0.42, 0.22 + ((h >>> (k + 3)) % 4) * 0.04]);
  };
  for (const p of players) {
    const S = planOf(p.key), h = hash(p.key + ':' + Math.round(t * 1000)), wait = 0.05 + (h % 100) / 280;
    if (p.team !== winner) {
      const pose = p.key === hero ? pick(['headHands', 'hips', 'headDown'], p.key, h) : pick(emo > 1 ? SAD2 : SAD, p.key, h >>> 3);
      S.pose.push([t + 0.12 + wait, t + 9, pose]);
      continue;
    }
    if (p === star) {
      const pose = pick(HERO[kind], p.key, h);
      // odwraca się od siatki do swoich — i twarzą do kamery
      if (long) S.face.unshift([t + 0.12, t + 9, { pt: [mid - side * 2, star.z > 4.5 ? star.z - 1.5 : star.z + 1.5] }]);
      S.pose.push([t + 0.04, t + from + 0.35, pose], [t + from + 0.35, t + 9, gather ? 'five' : 'clap']);
      if (h % 3 && kind !== 'other') S.jump.push([t + 0.2, t + 0.62, 0.34]);
      if (gather) runTo(S.mv, t + 0.15, t + 1, c[0], c[1]);
      bounce(S, h, t + from + 0.9);
      continue;
    }
    const pose = pick(MATE, p.key, h);
    if (gather) {
      const dx = p.x - c[0], dz = p.z - c[1], d = Math.hypot(dx, dz) || 1, r = 0.85 + (h % 7) * 0.03;
      // półkole otwarte od strony siatki i bohatera nikt nie zasłania z przodu; dalsi tylko podbiegają
      const go = Math.max(0, Math.min(d - r, 3.6));
      const go0 = t + from - 0.25 + wait * 0.7;
      const end = runTo(S.mv, go0, go0 + 0.8, p.x - (dx / d) * go, p.z - (dz / d) * go);
      S.face.unshift([t + wait, t + 9, { pt: c }]);
      S.pose.push([t + wait, Math.max(go0 + 0.5, end - 0.1), pose], [Math.max(go0 + 0.5, end - 0.1), t + 9, h % 2 ? 'five' : 'clap']);
      if (h % 4 === 0) S.jump.push([t + wait + 0.15, t + wait + 0.55, 0.26]);
      bounce(S, h, end + 0.1);
    } else {
      if (long) S.face.unshift([t + wait, t + 9, { pt: c }]);
      S.pose.push([t + wait, t + 9, pose]);
      if (h % 3 === 0) S.jump.push([t + wait + 0.12, t + wait + 0.5, 0.24]);
    }
  }
}
