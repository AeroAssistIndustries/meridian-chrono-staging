import * as THREE from 'three';
export const TAU = Math.PI * 2;
export const V2 = (x, y) => new THREE.Vector2(x, y);

// Lathe around Z. prof = [[r,z],...] counter-clockwise in (r,z): inner-bottom, outer-bottom, outer-top, inner-top.
export function lathe(prof, o = {}) {
  const segs = o.segs || 128, smooth = !!o.smooth, A0 = o.a0 || 0, A1 = o.a1 === undefined ? TAU : o.a1;
  const pos = [], nor = [], uv = [], idx = [];
  const n = prof.length - 1, sn = [];
  for (let i = 0; i < n; i++) {
    const dr = prof[i + 1][0] - prof[i][0], dz = prof[i + 1][1] - prof[i][1], l = Math.hypot(dr, dz) || 1e-6;
    sn.push([dz / l, -dr / l, l]);
  }
  const vn = i => { const a = sn[Math.max(0, i - 1)], b = sn[Math.min(n - 1, i)]; const x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  let vi = 0, L = 0;
  for (let i = 0; i < n; i++) {
    const p = prof[i], q = prof[i + 1], n0 = smooth ? vn(i) : sn[i], n1 = smooth ? vn(i + 1) : sn[i], l = sn[i][2];
    for (let j = 0; j <= segs; j++) {
      const a = A0 + (A1 - A0) * j / segs, c = Math.cos(a), s = Math.sin(a);
      pos.push(p[0] * c, p[0] * s, p[1], q[0] * c, q[0] * s, q[1]);
      nor.push(n0[0] * c, n0[0] * s, n0[1], n1[0] * c, n1[0] * s, n1[1]);
      uv.push(j / segs, L, j / segs, L + l);
      if (j < segs) { const a0 = vi + j * 2; idx.push(a0, a0 + 2, a0 + 1, a0 + 2, a0 + 3, a0 + 1); }
    }
    vi += (segs + 1) * 2; L += l;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// chamfered ring (or solid disc when r0 == 0) between z0 and z1
export function ringProf(r0, r1, z0, z1, ch = 0, chIn = ch) {
  if (r0 <= 0) return [[0, z0], [r1 - ch, z0], [r1, z0 + ch], [r1, z1 - ch], [r1 - ch, z1], [0, z1]];
  return [[r0 + chIn, z0], [r1 - ch, z0], [r1, z0 + ch], [r1, z1 - ch], [r1 - ch, z1], [r0 + chIn, z1], [r0, z1 - chIn], [r0, z0 + chIn], [r0 + chIn, z0]];
}
export const ring = (r0, r1, z0, z1, ch = 0, o = {}) => lathe(ringProf(r0, r1, z0, z1, ch, o.chIn === undefined ? ch : o.chIn), o);

// flat or conical annulus facing +Z (or -Z when back), planar UVs for polar-drawn textures of radius R
export function annulus(r0, z0, r1, z1, R, o = {}) {
  const segs = o.segs || 128, back = !!o.back, cx = o.cx || 0, cy = o.cy || 0;
  const pos = [], nor = [], uv = [], idx = [];
  const dr = r1 - r0, dz = z1 - z0, l = Math.hypot(dr, dz) || 1;
  let nr = -dz / l, nz = dr / l; if (back) { nr = -nr; nz = -nz; }
  for (let j = 0; j <= segs; j++) {
    const a = TAU * j / segs, c = Math.cos(a), s = Math.sin(a);
    for (const [r, z] of [[r0, z0], [r1, z1]]) {
      pos.push(cx + r * c, cy + r * s, z); nor.push(nr * c, nr * s, nz);
      uv.push(((back ? -1 : 1) * r * c / R + 1) / 2, (r * s / R + 1) / 2);
    }
    if (j < segs) { const a0 = j * 2; back ? idx.push(a0, a0 + 2, a0 + 1, a0 + 2, a0 + 3, a0 + 1) : idx.push(a0, a0 + 1, a0 + 2, a0 + 2, a0 + 1, a0 + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function ext(shape, depth, o = {}) {
  const b = Math.min(o.bevel || 0, depth * 0.45);
  const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(depth - 2 * b, 1e-4), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: o.bs || 2, curveSegments: o.curve || 20 });
  g.translate(0, 0, (o.z || 0) + b);
  return g;
}

export function circPath(x, y, r) { const p = new THREE.Path(); p.absarc(x, y, r, 0, TAU, true); return p; }
export function circShape(x, y, r, holes = []) { const s = new THREE.Shape(); s.absarc(x, y, r, 0, TAU, false); holes.forEach(h => s.holes.push(h)); return s; }
export function sector(r0, r1, a0, a1, cls = THREE.Path, cx = 0, cy = 0) { const p = new cls(); p.absarc(cx, cy, r1, a0, a1, false); p.absarc(cx, cy, r0, a1, a0, true); p.closePath(); return p; }
export function gearPts(rr, rt, n, ph = 0) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = ph + i / n * TAU, d = TAU / n; p.push([rr, a], [rr, a + d * .26], [rt, a + d * .40], [rt, a + d * .70], [rr, a + d * .84]); }
  return p.map(([r, a]) => V2(r * Math.cos(a), r * Math.sin(a)));
}
export function gearShape(rr, rt, n, holes = []) { const s = new THREE.Shape(gearPts(rr, rt, n)); holes.forEach(h => s.holes.push(h)); return s; }
export function windows(r0, r1, k, sw, ph = 0) { // spoke windows between hub r0 and rim r1
  const g = Math.asin(Math.min(.9, sw / 2 / r0)), g1 = Math.asin(Math.min(.9, sw / 2 / r1)), out = [];
  for (let i = 0; i < k; i++) { const a0 = ph + i / k * TAU, a1 = ph + (i + 1) / k * TAU; const p = new THREE.Path(); p.absarc(0, 0, r1, a0 + g1, a1 - g1, false); p.absarc(0, 0, r0, a1 - g, a0 + g, true); p.closePath(); out.push(p); }
  return out;
}
export function wheelShape(rr, rt, n, k = 5, hub = .22, rim = .82, sw = .12) { return gearShape(rr, rt, n, [...windows(rr * hub, rr * rim, k, rr * sw), circPath(0, 0, rr * .07)]); }
export function stadium(ax, ay, bx, by, w, holes = []) {
  const th = Math.atan2(by - ay, bx - ax), s = new THREE.Shape();
  s.absarc(bx, by, w / 2, th - Math.PI / 2, th + Math.PI / 2, false); s.absarc(ax, ay, w / 2, th + Math.PI / 2, th + Math.PI * 1.5, false); s.closePath();
  holes.forEach(h => s.holes.push(h)); return s;
}
export function poly(pts, holes = []) { const s = new THREE.Shape(pts.map(p => V2(p[0], p[1]))); holes.forEach(h => s.holes.push(new THREE.Path(h.map(p => V2(p[0], p[1]))))); return s; }
export function spiralTube(r0, r1, turns, rad, z = 0, n = 260) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, a = t * turns * TAU, r = r0 + (r1 - r0) * t; pts.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, rad, 5, false);
}

// Share repeated corners: the same picture from a third to a half of the points. Integrated graphics are limited by points, not pixels.
// uv = false drops texture coordinates from the comparison, for materials that carry no maps.
const MAPS = ['map', 'bumpMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'emissiveMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'aoMap'];
export const mapped = m => MAPS.some(k => m[k]) || !!m.anisotropy;
export function weld(g, uv = true) {
  if (!g || g.index || g.morphAttributes.position) return g; const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv && g.attributes.uv.array, n = P.length / 3; if (n < 60) return g; if (!U) uv = false;
  let cap = 1024; while (cap < n * 2) cap <<= 1; const T = new Int32Array(cap).fill(-1), K = new Int32Array(n * 8), ix = new Uint32Array(n), src = new Uint32Array(n), mask = cap - 1; let c = 0;
  for (let i = 0; i < n; i++) {
    const a = i * 3, b = i * 2, k = c * 8; K[k] = Math.round(P[a] * 2e5); K[k + 1] = Math.round(P[a + 1] * 2e5); K[k + 2] = Math.round(P[a + 2] * 2e5); K[k + 3] = Math.round(N[a] * 400); K[k + 4] = Math.round(N[a + 1] * 400); K[k + 5] = Math.round(N[a + 2] * 400); K[k + 6] = uv ? Math.round(U[b] * 2e4) : 0; K[k + 7] = uv ? Math.round(U[b + 1] * 2e4) : 0;
    let h = 2166136261; for (let q = 0; q < 8; q++) h = Math.imul(h ^ K[k + q], 16777619) ^ (h >>> 13); h = (h ^ (h >>> 15)) & mask;
    for (;;) { const t = T[h]; if (t < 0) { T[h] = c; src[c] = i; ix[i] = c++; break; } const s = t * 8; let same = true; for (let q = 0; q < 8; q++) if (K[s + q] !== K[k + q]) { same = false; break; } if (same) { ix[i] = t; break; } h = (h + 1) & mask; }
  }
  if (c > n * .92) return g; const o = new THREE.BufferGeometry(); for (const name of Object.keys(g.attributes)) { const A = g.attributes[name], s = A.itemSize, F = new Float32Array(c * s); for (let i = 0; i < c; i++) for (let q = 0; q < s; q++) F[i * s + q] = A.array[src[i] * s + q]; o.setAttribute(name, new THREE.BufferAttribute(F, s)); }
  o.setIndex(new THREE.BufferAttribute(c < 65536 ? Uint16Array.from(ix) : ix, 1)); o.userData = g.userData; g.dispose(); return o;
}
