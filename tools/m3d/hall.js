// Hala: mała, średnia albo duża — zależnie od poziomu hali gospodarza. Trybuny, ściany, dach, bandy, flagi i tablica wyników.
// Wszystkie skrzynki z tego samego materiału są sklejane w jedną siatkę, więc nawet duża hala to kilkanaście rysowań.
import { BoxGeometry, PlaneGeometry, Mesh, InstancedMesh, Group, Color, Matrix4, Quaternion, Vector3, MeshStandardMaterial, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, RepeatWrapping, DoubleSide } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const ROW = 0.85, STEP = 0.42, SEAT = 0.54, UP = new Vector3(0, 1, 0), ONE = new Vector3(1, 1, 1);
// zasięg ścian: x od–do, z od–do; dach; barwy; jak jasno świecą trybuny
export const HALLS = {
  small: { x: [-10.6, 28.6], z: [-12.3, 21.3], roof: 10.4, wall: '#69737f', low: '#8a6a48', beam: '#8d6b45', deck: '#565d66', fans: 0.68, screen: [3.9, 1.95, 9, 7.2, -12.0] },
  mid: { x: [-17.6, 35.6], z: [-18.2, 27.2], roof: 15.4, wall: '#232b39', low: '#1a212d', beam: '#2a323e', deck: '#141922', fans: 0.64, screen: [7.2, 3.6, 9, 10.2, -17.9] },
  big: { x: [-26, 44], z: [-27, 36], roof: 23, wall: '#12161f', low: '#12161f', beam: '#252c38', deck: '#0b0e14', fans: 0.58, screen: null },
};
const boxAt = (w, h, d, x, y, z) => new BoxGeometry(w, h, d).translate(x, y, z);

function texture(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
  draw(c.getContext('2d'), w, h, t);
  return t;
}
const fit = (g, text, max, size, weight = 900) => {
  do g.font = `${weight} ${size}px system-ui,Arial`;
  while (g.measureText(text).width > max && (size -= 2) > 14);
};
// napisy na bandach: nazwa gry i sponsorzy gospodarza
const AD_COLORS = [['#0b3d91', '#ffffff'], ['#b91c1c', '#ffffff'], ['#065f46', '#d1fae5'], ['#f2c200', '#111827'], ['#4c1d95', '#f5d0fe'], ['#0f172a', '#7dd3fc'], ['#e7e5e4', '#1f2937'], ['#9a3412', '#ffedd5']];
export function adPanels(list) {
  const names = (list || []).filter(Boolean).slice(0, 6);
  const out = [];
  for (let i = 0; i < 8; i++) {
    if (i % 4 === 0) out.push(['#05070d', 'GOLDEN SET', '#f5c518']);
    else {
      const k = i - 1 - Math.floor(i / 4);
      const n = names.length ? names[k % names.length] : '';
      out.push([...AD_COLORS[k % AD_COLORS.length].slice(0, 1), n.toUpperCase(), AD_COLORS[k % AD_COLORS.length][1]]);
    }
  }
  return out;
}

export function makeHall(cfg, scoreMaterial) {
  const K = HALLS[cfg.kind] || HALLS.mid;
  const root = new Group(), seats = [], places = [], boxes = new Map(), scroll = [], trash = [];
  const keep = (o) => (trash.push(o), o);
  const std = (color, o) => keep(new MeshStandardMaterial(Object.assign({ color: new Color(color), roughness: 0.9 }, o)));
  const add = (m, ...a) => (boxes.has(m) || boxes.set(m, []), boxes.get(m).push(boxAt(...a)));
  const club = new Color(cfg.color || '#1e6fd9');
  const M = {
    step: std('#262d3a', { roughness: 0.95 }), edge: std('#3a4252'), wall: std(K.wall), low: std(K.low, { roughness: 0.7 }), beam: std(K.beam, { roughness: 0.6 }),
    deck: std(K.deck), rail: std('#8b95a5', { transparent: true, opacity: 0.18, roughness: 0.1 }), lamp: keep(new MeshBasicMaterial({ color: 0xfff6dc })),
    dark: std('#0b0f17'), stripe: std('#' + club.getHexString(), { roughness: 0.75 }), frame: std('#0a0d14'),
  };
  M.lamp.color.multiplyScalar(1.4);
  // jeden blok trybuny: środek pierwszego rzędu (cx,cz), kierunek wzdłuż (px,pz), kierunek w górę trybuny (ox,oz)
  const stand = (cx, cz, px, pz, ox, oz, len, rows, y0, yaw, tier) => {
    const q = new Quaternion().setFromAxisAngle(UP, yaw);
    for (let r = 0; r < rows; r++) {
      const top = y0 + 0.25 + STEP * r, x = cx + ox * ROW * r, z = cz + oz * ROW * r, h = tier ? STEP + 0.25 : top;
      add(M.step, Math.abs(px) * len + Math.abs(ox) * ROW, h, Math.abs(pz) * len + Math.abs(oz) * ROW, x, top - h / 2, z);
      add(M.edge, Math.abs(px) * len + Math.abs(ox) * 0.06, 0.04, Math.abs(pz) * len + Math.abs(oz) * 0.06, x - ox * ROW * 0.47, top + 0.01, z - oz * ROW * 0.47);
      const n = Math.floor(len / SEAT);
      for (let i = 0; i < n; i++) {
        if (i % 15 === 7) continue; // schody
        const d = (i - (n - 1) / 2) * SEAT, sx = x + px * d, sz = z + pz * d;
        places.push([sx, top, sz, q, (Math.floor(i / 15) + r) % 5]);
        seats.push([sx, top, sz, tier ? 0.72 : 1 - 0.018 * r, -ox, -oz]); // ostatnie dwie: kierunek do boiska
      }
    }
    add(M.rail, Math.abs(px) * len + 0.03, 0.9, Math.abs(pz) * len + 0.03, cx - ox * ROW * 0.55, y0 + 0.7, cz - oz * ROW * 0.55);
  };
  const R = cfg.kind === 'small' ? 8 : cfg.kind === 'big' ? 13 : 14;
  const L = cfg.kind === 'small' ? 36 : 47;
  stand(9, -4.75, 1, 0, 0, -1, L, R, 0, 0, 0);
  stand(9, 13.75, 1, 0, 0, 1, L, R, 0, Math.PI, 0);
  if (cfg.kind !== 'small') {
    stand(-6, 4.5, 0, 1, -1, 0, 17, 10, 0, Math.PI / 2, 0);
    stand(24, 4.5, 0, 1, 1, 0, 17, 10, 0, -Math.PI / 2, 0);
  }
  const ads = keep(texture(2048, 128, (g) => {
    adPanels(cfg.ads).forEach(([bg, text, fg], i) => {
      g.fillStyle = bg;
      g.fillRect(i * 256, 0, 256, 128);
      g.fillStyle = fg;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fit(g, text, 226, 44);
      g.fillText(text, i * 256 + 128, 67);
    });
  }, true));
  const led = (w, h, x, y, z, yaw, rep, dim) => {
    const m = keep(new MeshBasicMaterial({ map: keep(ads.clone()) }));
    m.map.needsUpdate = true;
    m.map.repeat.set(rep, 1);
    m.color.setScalar(dim);
    const o = new Mesh(keep(new PlaneGeometry(w, h)), m);
    o.position.set(x, y, z);
    o.rotation.y = yaw;
    root.add(o);
    scroll.push(o);
  };
  // bandy przy boisku
  for (const [w, x, z, yaw, rep] of [[24, 9, -3.24, 0, 3], [24, 9, 12.24, Math.PI, 3], [12, -4.54, 4.5, Math.PI / 2, 1.5], [12, 22.54, 4.5, -Math.PI / 2, 1.5]]) {
    led(w, 0.87, x, 0.48, z, yaw, rep, 1.1);
    const s = Math.sin(yaw), c = Math.cos(yaw);
    add(M.frame, Math.abs(c) * (w + 0.2) + Math.abs(s) * 0.12, 0.95, Math.abs(s) * (w + 0.2) + Math.abs(c) * 0.12, x - s * 0.07, 0.47, z - c * 0.07);
  }
  const [x0, x1] = K.x, [z0, z1] = K.z, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = x1 - x0, D = z1 - z0, H = K.roof;
  // ściany (dolny pas i górna część) i dach
  const lowH = cfg.kind === 'small' ? 3.2 : 4;
  for (const [w, d, x, z] of [[W, 0.3, cx, z0 - 0.15], [W, 0.3, cx, z1 + 0.15], [0.3, D, x0 - 0.15, cz], [0.3, D, x1 + 0.15, cz]]) {
    add(M.low, w, lowH, d, x, lowH / 2, z);
    add(M.wall, w, H - lowH, d, x, (H + lowH) / 2, z);
    add(M.stripe, w + (d > 1 ? 0.04 : 0), 0.35, d + (d > 1 ? 0 : 0.04), x, H - 1.5, z);
  }
  add(M.deck, W, 0.3, D, cx, H + 0.15, cz);
  if (cfg.kind === 'small') {
    // sala z drewnianymi dźwigarami i oknami pod dachem
    for (let x = x0 + 2.4; x < x1; x += 4.9) add(M.beam, 0.34, 0.9, D, x, H - 0.45, cz);
    const glass = keep(new MeshBasicMaterial({ color: 0x1c2b45 }));
    for (let x = x0 + 3; x < x1 - 2; x += 4.9) for (const z of [z0 + 0.04, z1 - 0.04]) add(glass, 3.5, 1.5, 0.06, x + 1.85, H - 2.75, z), add(M.frame, 0.07, 1.5, 0.1, x + 1.85, H - 2.75, z);
    for (const x of [x0 + 0.03, x1 - 0.03]) add(M.frame, 0.08, 2.3, 2, x, 1.15, -2.2), add(M.frame, 0.08, 2.3, 2, x, 1.15, 11.2); // drzwi
    for (let x = -1; x <= 19; x += 5) for (const z of [0.5, 8.5]) add(M.lamp, 1.5, 0.1, 0.5, x, H - 1.05, z);
  } else {
    for (let x = x0 + 3; x < x1; x += 4.2) add(M.beam, 0.25, 0.25, D, x, H - 0.8, cz), add(M.beam, 0.12, 0.12, D, x, H - 1.6, cz);
    for (const z of [-3, 4.5, 12]) add(M.beam, W, 0.14, 0.14, cx, H - 1.6, z);
    for (let x = -1; x <= 19; x += 4) for (const z of [-3, 12]) add(M.lamp, 1.2, 0.16, 0.7, x, H - 1.75, z);
  }
  if (cfg.kind === 'big') {
    // górne piętro z taśmą świetlną na balkonie
    const a = R * ROW + 1.6, b = 10 * ROW + 1.6, y = 7.3;
    for (const [s, z] of [[-1, -4.75 - a], [1, 13.75 + a]]) {
      stand(9, z, 1, 0, 0, s, 58, 9, y, s < 0 ? 0 : Math.PI, 1);
      add(M.dark, 58, 1.1, 0.3, 9, y - 0.3, z - s * 0.62);
      led(58, 0.8, 9, y - 0.3, z - s * 0.79, s < 0 ? 0 : Math.PI, 7, 0.75);
      add(M.dark, 58, 7, 0.3, 9, 3.4, z + s * 1.4);
    }
    for (const [s, x] of [[-1, -6 - b], [1, 24 + b]]) {
      stand(x, 4.5, 0, 1, s, 0, 40, 9, y, s < 0 ? Math.PI / 2 : -Math.PI / 2, 1);
      add(M.dark, 0.3, 1.1, 40, x - s * 0.62, y - 0.3, 4.5);
      led(40, 0.8, x - s * 0.79, y - 0.3, 4.5, s < 0 ? Math.PI / 2 : -Math.PI / 2, 5, 0.75);
      add(M.dark, 0.3, 7, 40, x + s * 1.4, 3.4, 4.5);
    }
    // kostka z wynikiem nad boiskiem
    add(M.frame, 5.4, 3, 5.4, 9, 15.4, 4.5);
    add(M.beam, 0.2, 5, 0.2, 9, 19, 4.5);
    for (const [x, z, yaw] of [[0, 2.72, 0], [0, -2.72, Math.PI], [2.72, 0, Math.PI / 2], [-2.72, 0, -Math.PI / 2]]) {
      const o = new Mesh(keep(new PlaneGeometry(5.2, 2.6)), scoreMaterial);
      o.position.set(9 + x, 15.4, 4.5 + z);
      o.rotation.y = yaw;
      root.add(o);
    }
  } else {
    const [w, h, x, y, z] = K.screen;
    for (const [px, py, pz, yaw] of cfg.kind === 'mid' ? [[x, y, z, 0]] : [[x, y, z, 0], [x1 - 0.2, 6.2, 4.5, -Math.PI / 2]]) {
      const o = new Mesh(keep(new PlaneGeometry(w, h)), scoreMaterial);
      o.position.set(px, py, pz);
      o.rotation.y = yaw;
      root.add(o);
      const s = Math.abs(Math.sin(yaw)) > 0.5;
      add(M.frame, s ? 0.2 : w + 0.4, h + 0.4, s ? w + 0.4 : 0.2, px + (s ? 0.12 : 0), py, pz - (s ? 0 : 0.12));
    }
  }
  // flagi klubu na ścianach
  const flag = keep(texture(256, 512, (g, w, h, t) => {
    const paint = (im) => {
      g.fillStyle = '#' + club.getHexString();
      g.fillRect(0, 0, w, h);
      g.fillStyle = cfg.color2 || '#ffffff';
      g.fillRect(0, h - 74, w, 16);
      g.fillRect(0, h - 48, w, 8);
      if (im && im.naturalWidth) g.drawImage(im, 34, 110, 188, (188 * im.naturalHeight) / im.naturalWidth);
      g.fillStyle = cfg.color2 || '#ffffff';
      g.textAlign = 'center';
      fit(g, cfg.short || '', 210, 62);
      g.fillText(cfg.short || '', w / 2, 80);
      t.needsUpdate = true;
    };
    paint();
    if (cfg.crest) {
      const im = new Image();
      im.onload = () => paint(im);
      im.src = cfg.crest;
    }
  }));
  const cloth = keep(new MeshStandardMaterial({ map: flag, roughness: 0.9, side: DoubleSide }));
  const hang = keep(new PlaneGeometry(cfg.kind === 'small' ? 1.5 : 2.2, cfg.kind === 'small' ? 3 : 4.4));
  const fy = cfg.kind === 'small' ? 5.4 : cfg.kind === 'mid' ? 9.6 : 17.6;
  const flags = [];
  for (const x of cfg.kind === 'small' ? [2, 16] : [-9, -4.5, 0, 18, 22.5, 27]) flags.push([x, z0 + 0.1, 0], [x, z1 - 0.1, Math.PI]);
  for (const z of cfg.kind === 'small' ? [2, 7] : [-3, 1, 8, 12]) flags.push([x0 + 0.1, z, Math.PI / 2], ...(cfg.kind === 'small' ? [] : [[x1 - 0.1, z, -Math.PI / 2]]));
  const fm = new InstancedMesh(hang, cloth, flags.length), m4 = new Matrix4();
  flags.forEach(([x, z, yaw], i) => fm.setMatrixAt(i, m4.compose(new Vector3(x, fy, z), new Quaternion().setFromAxisAngle(UP, yaw), ONE)));
  root.add(fm);
  trash.push(fm);
  // napisy na podłodze przed kamerą główną
  const decal = (text, x) => {
    if (!text) return;
    const t = keep(texture(1024, 160, (g, w, h) => {
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fit(g, text, w - 30, 120);
      g.fillText(text, w / 2, h / 2 + 6);
    }));
    const o = new Mesh(keep(new PlaneGeometry(6.4, 1)), keep(new MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -2 })));
    o.rotation.x = -Math.PI / 2;
    o.position.set(x, 0.009, 10.55);
    o.receiveShadow = true;
    root.add(o);
  };
  decal((cfg.sponsor || '').toUpperCase(), 4.5);
  decal('GOLDEN SET', 13.5);

  for (const [m, list] of boxes) {
    const o = new Mesh(keep(mergeGeometries(list)), m);
    o.receiveShadow = m !== M.rail;
    root.add(o);
    list.forEach((g) => g.dispose());
  }
  // krzesełka: barwy klubu z domieszką grafitu
  const base = [0x1f2937, 0x273244, 0x1f2937].map((c) => new Color(c));
  const tint = [base[0], club.clone().lerp(base[0], 0.35), base[1], club.clone().lerp(base[0], 0.6), base[2]];
  const seatM = keep(new MeshStandardMaterial({ roughness: 0.6 }));
  const bottom = new InstancedMesh(keep(new BoxGeometry(0.46, 0.08, 0.4)), seatM, places.length);
  const back = new InstancedMesh(keep(new BoxGeometry(0.46, 0.3, 0.05)), seatM, places.length);
  places.forEach(([x, y, z, q, c], i) => {
    bottom.setMatrixAt(i, m4.compose(new Vector3(x, y + 0.42, z), q, ONE));
    const p = new Vector3(0, 0.19, -0.2).applyQuaternion(q);
    back.setMatrixAt(i, m4.compose(new Vector3(x + p.x, y + 0.42 + p.y, z + p.z), q, ONE));
    bottom.setColorAt(i, tint[c]);
    back.setColorAt(i, tint[c]);
  });
  bottom.receiveShadow = back.receiveShadow = true;
  root.add(bottom, back);
  trash.push(bottom, back);
  return {
    root, seats, scroll, fans: K.fans, kind: cfg.kind, lamps: M.lamp,
    dispose() {
      root.removeFromParent();
      trash.forEach((o) => o.dispose && o.dispose());
    },
  };
}
