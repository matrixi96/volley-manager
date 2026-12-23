// Spodenki składają się z dwóch siatek: krótkiej góry i nogawek. Nogawki zaczynały się na zewnątrz góry i w połowie uda robił się widoczny stopień.
// Tutaj, raz dla każdego modelu, góra nogawki wchodzi pod materiał, a niżej nogawka płynnie rozszerza się do swojej szerokości.


const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (k) => k * k * (3 - 2 * k);

export function fitShorts(root) {
  let top = null, legs = null, skin = null;
  root.traverse((o) => {
    if (o.isMesh && o.name === 'body') skin = o;
    if (!o.isMesh || !/short/.test(o.name)) return;
    if (/_ext/.test(o.name)) legs = o;
    else top = o;
  });
  if (!top || !legs || legs.geometry.userData.fit) return;
  legs.geometry.userData.fit = true;
  const T = top.geometry.attributes.position, P = legs.geometry.attributes.position.clone();
  let hem = 9, low = 9, high = -9;
  for (let i = 0; i < T.count; i++) hem = Math.min(hem, T.getY(i));
  for (let i = 0; i < P.count; i++) (low = Math.min(low, P.getY(i))), (high = Math.max(high, P.getY(i)));
  for (const s of [-1, 1]) {
    // oś uda: środek nogawki u dołu i u góry
    const ring = (a, b) => {
      let x0 = 9, x1 = -9, z0 = 9, z1 = -9;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i) * s, y = P.getY(i), z = P.getZ(i);
        if (x <= 0 || y < a || y > b) continue;
        (x0 = Math.min(x0, x)), (x1 = Math.max(x1, x)), (z0 = Math.min(z0, z)), (z1 = Math.max(z1, z));
      }
      return [((x0 + x1) / 2) * s, (z0 + z1) / 2];
    };
    const A = ring(low - 1, low + 0.035), B = ring(high - 0.035, high + 1);
    const axis = (y) => {
      const k = clamp((y - low) / (high - low), 0, 1);
      return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
    };
    // powierzchnia trójkątów siatki w kierunku `a` od osi, na wysokości `y`: promień najdalszego przecięcia
    const surface = (mesh, pos) => {
      const I = (mesh.geometry.userData.full || mesh.geometry.index).array, tri = [];
      for (let t = 0; t < I.length; t += 3) {
        const q = [I[t], I[t + 1], I[t + 2]].map((k) => [pos.getX(k), pos.getY(k), pos.getZ(k)]);
        if (Math.max(...q.map((v) => v[0] * s)) < -0.01) continue;
        tri.push([q, Math.min(q[0][1], q[1][1], q[2][1]), Math.max(q[0][1], q[1][1], q[2][1])]);
      }
      return (a, y) => {
        const [cx, cz] = axis(y), ux = Math.cos(a), uz = Math.sin(a);
        let best = 0;
        for (const [q, y0, y1] of tri) {
          if (y < y0 || y > y1) continue;
          // przekrój trójkąta płaszczyzną y → odcinek, potem przecięcie z promieniem
          const e = [];
          for (let k = 0; k < 3; k++) {
            const m = q[k], n = q[(k + 1) % 3], d = n[1] - m[1];
            if ((m[1] - y) * (n[1] - y) > 0 || Math.abs(d) < 1e-7) continue;
            const w = (y - m[1]) / d;
            e.push([m[0] + (n[0] - m[0]) * w - cx, m[2] + (n[2] - m[2]) * w - cz]);
          }
          if (e.length < 2) continue;
          const [p, r] = [e[0], e[1]], dx = r[0] - p[0], dz = r[1] - p[1], det = ux * dz - uz * dx;
          if (Math.abs(det) < 1e-9) continue;
          const R = (p[0] * dz - p[1] * dx) / det, w = (p[0] * uz - p[1] * ux) / det;
          if (w > -0.02 && w < 1.02 && R > best) best = R;
        }
        return best;
      };
    };
    const old = legs.geometry.attributes.position, upper = surface(top, T), outer = surface(legs, old), thigh = skin ? surface(skin, skin.geometry.attributes.position) : () => 0;
    const edge = hem + 0.028; // góra nogawki kończy się trochę nad dolnym brzegiem krótkiej części
    for (let i = 0; i < P.count; i++) {
      const x = old.getX(i), y = old.getY(i), z = old.getZ(i);
      if (x * s <= 0) continue;
      const [cx, cz] = axis(y), a = Math.atan2(z - cz, x - cx), r = Math.hypot(x - cx, z - cz);
      const up = upper(a, Math.max(y, hem + 0.012));
      if (!up) continue;
      const out = Math.max(outer(a, y), r);
      const k = smooth(clamp((edge - y) / Math.max(0.05, (edge - low) * 0.72), 0, 1));
      // tuż pod materiałem góry, ale nigdy pod skórą (w wycięciu przy szwie prześwitywało udo)
      const leg = thigh(a, y), base = Math.max(up - 0.003, leg && leg < up + 0.012 ? leg + 0.002 : 0);
      const want = base + (out - base) * k;
      const R = Math.max(0.02, r - (out - want));
      P.setX(i, cx + ((x - cx) / (r || 1)) * R);
      P.setZ(i, cz + ((z - cz) / (r || 1)) * R);
    }
  }
  legs.geometry.setAttribute('position', P);
  // normalne policzone od nowa; wierzchołki na szwach mają ten sam punkt, więc dostają wspólną normalną
  const g = legs.geometry, idx = g.index;
  g.setIndex(g.userData.full || idx);
  g.computeVertexNormals();
  g.setIndex(idx);
  const N = g.attributes.normal, same = new Map();
  for (let i = 0; i < P.count; i++) {
    const o = legs.geometry.attributes.position, key = [o.getX(i), o.getY(i), o.getZ(i)].map((v) => Math.round(v * 5000)).join();
    const q = same.get(key) || same.set(key, [0, 0, 0, []]).get(key);
    (q[0] += N.getX(i)), (q[1] += N.getY(i)), (q[2] += N.getZ(i)), q[3].push(i);
  }
  for (const [x, y, z, list] of same.values()) {
    const l = Math.hypot(x, y, z) || 1;
    for (const i of list) N.setXYZ(i, x / l, y / l, z / l);
  }
  N.needsUpdate = true;
}

// Koszulka jest zszyta z paneli, a między nimi zostawała szpara 2–4 mm, przez którą przy biodrze prześwitywało tło.
// Brzeg jednego panelu przesuwamy na brzeg sąsiedniego (z małą zakładką) i dajemy mu te same wagi kości, żeby szew nie rozchodził się w ruchu.
export function closeSeams(root) {
  root.traverse((o) => {
    if (!o.isMesh || !/t_shirt/.test(o.name) || o.geometry.userData.seams) return;
    const g = o.geometry, P = g.attributes.position, I = (g.userData.full || g.index).array;
    g.userData.seams = true;
    const par = Array.from({ length: P.count }, (_, v) => v);
    const top = (v) => {
      while (par[v] !== v) (par[v] = par[par[v]]), (v = par[v]);
      return v;
    };
    const at = (v) => [P.getX(v), P.getY(v), P.getZ(v)], sides = new Map();
    for (let k = 0; k < I.length; k += 3) {
      const [a, b, c] = [I[k], I[k + 1], I[k + 2]], [p, q, r] = [at(a), at(b), at(c)];
      const u = q.map((x, i) => x - p[i]), w = r.map((x, i) => x - p[i]);
      const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1;
      par[top(a)] = top(b);
      par[top(b)] = top(c);
      for (const [x, y] of [[a, b], [b, c], [c, a]]) {
        const key = Math.min(x, y) * 65536 + Math.max(x, y);
        sides.set(key, [...(sides.get(key) || []), n.map((t) => t / l)]);
      }
    }
    const rim = new Set();
    for (const [key, n] of sides) {
      if (n.length === 1 || (n.length === 2 && n[0][0] * n[1][0] + n[0][1] * n[1][1] + n[0][2] * n[1][2] < 0.5)) rim.add(Math.floor(key / 65536)).add(key % 65536);
    }
    const R = [...rim], home = new Map(R.map((v) => [v, top(v)])), was = new Map(R.map((v) => [v, at(v)]));
    for (const v of R) {
      const p = was.get(v);
      let best = 0.012, to = -1;
      for (const u of R) {
        if (home.get(u) >= home.get(v)) continue;
        const q = was.get(u), d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        if (d < best) (best = d), (to = u);
      }
      if (to < 0) continue;
      const q = was.get(to), k = best > 1e-5 ? 1 + 0.002 / best : 1;
      P.setXYZ(v, p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k);
      for (const name of ['skinIndex', 'skinWeight']) {
        const a = g.attributes[name];
        for (let c = 0; c < a.itemSize; c++) a.array[v * a.itemSize + c] = a.array[to * a.itemSize + c];
      }
    }
  });
}
