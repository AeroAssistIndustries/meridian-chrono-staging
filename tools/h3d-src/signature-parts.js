// Detailed parts for the three signature watches. Same units and axes as atelier-parts.js.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TAU, V2, lathe, ring, annulus, ext, circPath, circShape, gearShape, wheelShape, poly } from './geo.js';
import { mark, CROWN, flutes, text } from './cards.js';
import { Kit, wipe, sweep, gator, taper, arcP, ARC, split, keepTex, normalFrom, tri, grooves, shapePlane, ctex, cv, rng, small, lin, YZ, SERIF, SANS } from './atelier-parts.js';
import { SIG } from './signature-data.js';

const D2 = Math.PI / 2;
// ---------- small faceted parts ----------
// two mirror facets meeting on a ridge: pts = [halfWidth, y] from tail to tip
export function facet(pts, h, z = 0, rim = .006) {
  const pos = [], uv = [], q = (a, b, c) => { pos.push(...a, ...b, ...c); uv.push(a[0], a[1], b[0], b[1], c[0], c[1]); };
  for (let i = 0; i < pts.length - 1; i++) { const [w0, y0] = pts[i], [w1, y1] = pts[i + 1], r0 = [0, y0, z + rim + (w0 > 1e-4 ? h : 0)], r1 = [0, y1, z + rim + (w1 > 1e-4 ? h : 0)];
    for (const s of [1, -1]) { const e0 = [s * w0, y0, z + rim], e1 = [s * w1, y1, z + rim], b0 = [s * w0, y0, z], b1 = [s * w1, y1, z]; if (s > 0) { q(e0, e1, r0); q(r0, e1, r1); q(b0, b1, e0); q(e0, b1, e1); } else { q(e1, e0, r0); q(e1, r0, r1); q(b1, b0, e0); q(b1, e0, e1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
// applied index: a bar with a hipped roof
export function roof(w, y0, y1, h, z, rim = .016) {
  const a = w / 2, e = Math.min(a * 1.15, (y1 - y0) * .3), P = [], t = (...v) => v.forEach(x => P.push(...x)), A = [-a, y0, z + rim], B = [a, y0, z + rim], C = [a, y1, z + rim], D = [-a, y1, z + rim], R = [0, y0 + e, z + rim + h], S = [0, y1 - e, z + rim + h], dn = v => [v[0], v[1], z];
  t(A, B, R); t(C, D, S); t(B, C, S); t(B, S, R); t(D, A, R); t(D, R, S); for (const [u, v] of [[A, B], [B, C], [C, D], [D, A]]) { t(dn(u), dn(v), v); t(dn(u), v, u); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}
const crownPart = (cr, M, knurl = 40) => { wipe(cr); cr.rotation.y = D2; const C = new Kit(); C.add(ring(0, .078, -.04, .04, .006, { segs: 48 }), M.cP).add(ext(gearShape(.142, .162, knurl), .13, { z: .05, bevel: .012 }), M.cP).add(ring(0, .152, .036, .05, .004, { segs: 64 }), M.cB).add(lathe([[.142, .178], [.128, .205], [.1, .214]], { segs: 64 }), M.cP).add(lathe([[.1, .214], [.096, .206], [0, .206]], { segs: 64 }), M.cB); const k = mark(CROWN, .115, .016, .003); if (k) C.add(k.rotateZ(D2), M.cP, 0, 0, .204); C.into(cr); };
function pushers(W, M, a0) { const c = W.byId.case; c.push.forEach(p => { wipe(p); p.parent && p.parent.remove(p); }); c.push.length = 0; for (const a of a0) { const p = new THREE.Group(); p.rotation.set(0, D2, a, 'ZYX'); p.position.set(1.115 * Math.cos(a), 1.115 * Math.sin(a), -.17); p.userData.a = a; c.g.add(p); c.push.push(p); const Q = new Kit(); Q.add(ring(0, .094, -.03, .035, .012, { segs: 48 }), M.cP).add(ring(.052, .07, .035, .042, .002, { segs: 32 }), M.cB).add(ring(0, .046, .035, .1, 0, { segs: 32 }), M.cP).add(ring(0, .082, .098, .175, .016, { segs: 48 }), M.cP).add(ring(0, .064, .175, .178, 0, { segs: 48 }), M.cB); for (let i = 0; i < 3; i++) Q.add(ring(.082, .0845, .118 + i * .016, .124 + i * .016, .001, { segs: 48 }), M.dark); Q.into(p); } }

// ---------- One: case and bracelet drawn as a single shape ----------
const Q1 = [[1.182, 0], [1.176, .30], [1.140, .56], [1.05, .82], [.905, 1.06], [.775, 1.23], [.690, 1.335], [.655, 1.385], [.61, 1.40], [.3, 1.40], [0, 1.40]];
const curve = new THREE.CatmullRomCurve3(Q1.map(p => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal').getPoints(360).map(p => [Math.atan2(p.y, p.x), Math.hypot(p.x, p.y)]);
const outline = a => { let t = Math.abs(Math.atan2(Math.abs(Math.sin(a)), Math.abs(Math.cos(a)))), lo = 0, hi = curve.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; curve[m][0] <= t ? lo = m : hi = m; } const f = (t - curve[lo][0]) / (curve[hi][0] - curve[lo][0] || 1); return curve[lo][1] + (curve[hi][1] - curve[lo][1]) * Math.max(0, Math.min(1, f)); };
const drop = y => { const t = Math.max(0, Math.abs(y) - .76); return .50 * t * t / (t + .28); };
function skin(rows, N = 720, flip = false) { // rows: (angle, R) => [r, z]; smooth surface between rows
  const pos = [], uv = [], idx = [], n = rows.length; for (let j = 0; j <= N; j++) { const a = j / N * TAU, R = outline(a), c = Math.cos(a), s = Math.sin(a); rows.forEach((f, i) => { const [r, z] = f(R, r2 => drop(r2 * s)); pos.push(r * c, r * s, z); uv.push((r * c + 1.6) * .75, (r * s + 1.6) * .28); }); }
  for (let j = 0; j < N; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function caseOne(G, M, W) {
  const K = new Kit(), T = .075, ch = .042, top = []; for (let i = 0; i <= 16; i++) { const f = i / 16; top.push((R, d) => { const r = .95 + (R - ch - .95) * f; return [r, T - d(r)]; }); }
  K.add(skin(top), M.cL); // brushed top
  K.add(skin([(R, d) => [R - ch, T - d(R - ch)], (R, d) => [R, T - ch * 1.05 - d(R)]]), M.cP); // polished bevel, one continuous line
  K.add(skin([(R, d) => [R, T - ch * 1.05 - d(R)], (R, d) => [R + .004, -.18 - d(R) * .72], (R, d) => [R - .012, -.37 - d(R) * .42]]), M.cB);
  K.add(skin([(R, d) => [R - .012, -.37 - d(R) * .42], (R, d) => [R - .06, -.43 - d(R) * .34]]), M.cP); K.add(skin([(R, d) => [R - .06, -.43 - d(R) * .34], (R, d) => [.93, -.45]]), M.cB);
  K.add(lathe([[.952, .1], [.952, -.46]].reverse(), { segs: 160 }).scale(1, 1, 1), M.dark);
  // crown guards grow out of the flank
  K.into(G, { cast: true }); crownPart(W.byId.case.crown, M, 44); pushers(W, M, []);
}
const ARC1 = {};
// how tightly the strap curves: 1.75 on a wrist, less on a display cushion
export function wrap(r = 1.75) { ARC.r = r; ARC.c = -.07 - r; ARC1.r = r; ARC1.y = 1.394 - r * Math.sin(.30); ARC1.c = -.205 - r * Math.cos(.30); } wrap();
function braceletOne(h, sy, M) {
  const arc = ARC1, L = .2065, pitch = L / arc.r, n = Math.ceil(2.1 / pitch), o = new THREE.Object3D(), rr = (w, l, r) => { const s = new THREE.Shape(), x = w / 2, y = l / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };
  const bar = ext(rr(1.24, L * .70, .02), .13, { bevel: .017, bs: 1 }), cen = ext(rr(.40, L * .285, .02), .115, { bevel: .022, bs: 3 });
  const put = (g, m, off, dz) => { const im = new THREE.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) { const f = .31 + (i + off) * pitch, t = 1 - .2 * Math.min(1, (f - .3) * arc.r / 2.3), p = arcP(sy, f, -.13 + dz, arc); o.position.set(0, p[0], p[1]); o.rotation.set(-sy * f, 0, 0); o.scale.set(t, 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } h.add(im); };
  put(split(bar, 0), M.cL, .36, 0); put(split(bar, 1), M.cP, .36, 0); put(cen, M.cP, .86, .012);
  for (const x of [-.40, .40]) { const g = ext(rr(.30, L * .285, .015), .10, { bevel: .014, bs: 1 }).translate(x, 0, 0); put(split(g, 0), M.cL, .86, .002); put(split(g, 1), M.cP, .86, .002); }
  // end piece: closes the join with the case
  h.add(new THREE.Mesh(sweep(sy, { arc, w: .56, top: () => -.05, th: .11, NV: 60, NU: 8, edge: .02, f0: .26, f1: 2.3 }), M.dark));
}

// ---------- round cases with bevelled lugs ----------
function caseRound(G, M, W, open) {
  const K = new Kit();
  K.add(lathe([[1.125, -.33], [1.125, .02]], { segs: 220 }), M.cB).add(lathe([[1.125, .02], [1.098, .05], [1.098, .12], [.945, .12], [.945, -.46]], { segs: 220 }), M.cP).add(lathe([[.945, -.46], [1.04, -.46], [1.085, -.43], [1.125, -.33]], { segs: 220 }), M.cP);
  for (const sy of [1, -1]) for (const sx of [1, -1]) {
    const s = new THREE.Shape(), Y = v => sy * v; s.moveTo(Y(.70), .06); s.bezierCurveTo(Y(1.0), .125, Y(1.27), .07, Y(1.43), -.16); s.bezierCurveTo(Y(1.52), -.30, Y(1.565), -.42, Y(1.50), -.475); s.bezierCurveTo(Y(1.44), -.51, Y(1.33), -.44, Y(1.20), -.415); s.lineTo(Y(.70), -.40); s.closePath();
    if (open) { const h = new THREE.Path(); h.moveTo(Y(1.17), -.02); h.bezierCurveTo(Y(1.27), -.03, Y(1.36), -.12, Y(1.42), -.25); h.bezierCurveTo(Y(1.44), -.32, Y(1.38), -.34, Y(1.30), -.32); h.lineTo(Y(1.19), -.30); h.closePath(); s.holes.push(h); }
    const w = .235, g = ext(s, w, { bevel: .036, bs: 1, curve: 40 }), P = g.attributes.position, N = g.attributes.normal, B = { b: [], p: [] };
    for (let i = 0; i < P.count; i += 3) { const nz = Math.abs(N.getZ(i)); (nz > .3 && nz < .96 ? B.p : B.b).push(i); }
    for (const [k, m] of [['b', M.cB], ['p', M.cP]]) {
      const pos = []; for (const i of B[k]) for (const j of sx > 0 ? [0, 1, 2] : [0, 2, 1]) { const y = Math.abs(P.getX(i + j)), t = 1 - .36 * Math.pow(Math.max(0, Math.min(1, (y - .85) / .7)), 1.25); pos.push(P.getX(i + j), P.getY(i + j), P.getZ(i + j) * t); }
      let q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(pos.filter((_, i) => i % 3 < 2).map(v => v * .8), 2)); q.applyMatrix4(YZ); if (sx < 0) q.scale(-1, 1, 1); q = toCreasedNormals(q, .4); q.translate(sx * .595, 0, 0); K.add(q, m);
    }
    K.add(ring(0, .036, 0, .012, .005, { segs: 28 }).rotateY(sx * D2), M.cP, sx * .795, sy * 1.36, -.37).add(new THREE.BoxGeometry(.004, .05, .009), M.dark, sx * .808, sy * 1.36, -.37);
  }
  for (const sy of [1, -1]) K.add(new THREE.CylinderGeometry(.03, .03, 1.22, 16).rotateZ(D2), M.cP, 0, sy * 1.3, -.34);
  K.into(G, { cast: true }); crownPart(W.byId.case.crown, M, open ? 28 : 40); pushers(W, M, [.55, -.55]);
}

export function sigCase(G, M, W, b) { b.sig === 'one' ? caseOne(G, M, W) : caseRound(G, M, W, b.sig === 'tourb'); }

export function sigBezel(G, M, b) {
  const K = new Kit();
  if (b.sig === 'one') {
    K.add(lathe([[1.112, .07], [1.112, .135]], { segs: 240 }), M.cB).add(lathe([[1.112, .135], [1.086, .163]], { segs: 240 }), M.cP).add(annulus(1.022, .186, 1.086, .163, 1.1, { segs: 240 }), M.cS).add(lathe([[1.022, .186], [1.016, .178], [1.014, .19]], { segs: 240 }), M.cP).add(flutes(150, 1.014, .19, .966, .236, .008), M.cP).add(lathe([[.966, .236], [.955, .236], [.955, .1]], { segs: 240 }), M.cP);
  } else if (b.sig === 'chrono') {
    K.add(lathe([[.955, .12], [1.092, .12], [1.104, .132], [1.104, .152], [1.092, .164]], { segs: 240 }), M.cP).add(lathe([[1.092, .164], [1.078, .164], [1.07, .172]], { segs: 240 }), M.cB); const c = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * D2; c.push([1.07 - .085 * Math.sin(t) * 1.0, .172 + .082 * (1 - Math.cos(t))]); } K.add(lathe(c, { segs: 240, smooth: true }), M.cP).add(lathe([[.985, .254], [.978, .262], [.955, .262], [.955, .12]], { segs: 240 }), M.cP);
  } else {
    K.add(ext(gearShape(1.100, 1.118, 132, [circPath(0, 0, 1.0)]), .058, { z: .118, bevel: .006, curve: 90 }), M.cP).add(lathe([[1.1, .176], [1.092, .19], [1.08, .194]], { segs: 240 }), M.cP).add(annulus(.99, .255, 1.08, .194, 1.1, { segs: 240 }), M.cS).add(lathe([[.99, .255], [.984, .264], [.955, .264], [.955, .12]], { segs: 240 }), M.cP);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + Math.PI / 12; K.add(ring(0, .0105, 0, .008, .003, { segs: 16 }), M.tr, 1.035 * Math.sin(a), 1.035 * Math.cos(a), .222); }
  }
  K.into(G, { cast: true });
}

// ---------- dials ----------
const globe = () => keepTex('globe', () => { const R = 1.09, n = small() ? 1024 : 2048, pad = (t, k) => { const f = tri(t) * 2 * k; return f < .17 ? 0 : f > .52 ? 1 : (f - .17) / .35; }; return normalFrom(n, (x, y) => { const q = R * R - x * x - y * y; if (q <= 0) return 0; const la = Math.asin(y / R), lo = Math.atan2(x, Math.sqrt(q)), cl = Math.max(.12, Math.cos(la)); return Math.min(pad(lo * 9.55 + .5, 1), pad(la * 9.55 + .5, 1 / Math.max(.6, cl) * .9)) + .05 * Math.sin(y * 560); }, small() ? 1.6 : 2.9); });
const enamel = () => keepTex('enamN', () => { const r = rng(5), W = []; for (let i = 0; i < 16; i++) W.push([3 + r() * 9, r() * TAU, r() * TAU]); const t = normalFrom(512, (x, y) => { let h = 0; for (const [f, a, p] of W) h += Math.sin((x * Math.cos(a) + y * Math.sin(a)) * f + p); return h * .06; }, 1.1); return t; });
const enamelMap = lt => keepTex('enamM' + lt, () => { const S = 1024, [c, g] = cv(S), r = rng(8), q = g.createRadialGradient(S / 2, S * .46, 40, S / 2, S / 2, S * .52); q.addColorStop(0, '#ffffff'); q.addColorStop(.62, lt ? '#f6f4f0' : '#cfd2d6'); q.addColorStop(1, lt ? '#d9d2c4' : '#4a4e55'); g.fillStyle = q; g.fillRect(0, 0, S, S); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '0,0,0'},${r() * .035})`; g.beginPath(); g.arc(r() * S, r() * S, r() * 3, 0, TAU); g.fill(); } return ctex(c, { color: true }); });
const pr = (g, k) => ({ rect(a, w, r0, r1, al = 1) { g.save(); g.rotate(a); g.globalAlpha = al; g.fillRect(-w / 2 * k, -r1 * k, w * k, (r1 - r0) * k); g.restore(); }, line(str, y, size, font, sp, col) { g.save(); g.fillStyle = col; g.font = `${size * k}px ${font}`.replace(/^([\d.]+px) (\d+) /, '$2 $1 '); g.textBaseline = 'middle'; const w = [...str].map(c => g.measureText(c).width + sp * k); let x = -(w.reduce((p, q) => p + q, 0) - sp * k) / 2;[...str].forEach((c, i) => { g.fillText(c, x, y * k); x += w[i]; }); g.restore(); }, arc(str, r, a, size, font, col, flip) { g.save(); g.fillStyle = col; g.font = `600 ${size * k}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = [...str].map(c => g.measureText(c).width * 1.12), T = w.reduce((p, q) => p + q, 0); let t = a - (flip ? -1 : 1) * T / (r * k) / 2;[...str].forEach((c, i) => { const d = w[i] / (r * k); t += (flip ? -1 : 1) * d / 2; g.save(); g.rotate(flip ? t - Math.PI : t); g.fillText(c, 0, (flip ? 1 : -1) * r * k); g.restore(); t += (flip ? -1 : 1) * d / 2; }); g.restore(); } });
const sheet = (S, R) => { const [c, g] = cv(S); g.translate(S / 2, S / 2); return [c, g, S / 2 / R]; };
const BIG = () => small() ? 1024 : 2048;
const printMesh = (W, c, geo) => { const m = new THREE.Mesh(geo, W.ink(ctex(c, { color: true }))); m.renderOrder = 2; m.userData.own = true; return m; };
export const CSUB = [[.45, 0], [-.45, 0], [0, -.45]], CR = .222;

export function sigDial(G, M, TX, b, W, X) {
  const C = SIG[b.sig].dial[b.dial], K = new Kit(), KM = new Kit(), c0 = lin(C.c), lt = !!C.lt, ink = lt ? '#17181b' : '#f2f1ec', acc = lt ? '#17181b' : ['rose', 'yellow'].includes(b.metal) ? (b.metal === 'rose' ? '#efc0aa' : '#ecca84') : '#dfe2e6', P = o => new THREE.MeshPhysicalMaterial(o), face = (g, m) => { const x = new THREE.Mesh(g, m); x.receiveShadow = true; x.userData.own = true; G.add(x); return x; };
  if (b.sig === 'one') {
    // body, engraved centre, polished step, sunk minute ring
    K.add(ring(0, .945, .024, .040, .002, { segs: 160 }), M.dialSide); const win = [[-.082, -.735], [.082, -.735], [.082, -.60], [-.082, -.60]];
    const hole = () => { const p = new THREE.Path(), x = .078, y0 = -.732, y1 = -.606, r = .018; p.moveTo(-x + r, y0); p.lineTo(x - r, y0); p.quadraticCurveTo(x, y0, x, y0 + r); p.lineTo(x, y1 - r); p.quadraticCurveTo(x, y1, x - r, y1); p.lineTo(-x + r, y1); p.quadraticCurveTo(-x, y1, -x, y1 - r); p.lineTo(-x, y0 + r); p.quadraticCurveTo(-x, y0, -x + r, y0); return p; };
    face(shapePlane(circShape(0, 0, .795, [hole()]), .062, .94, 120), P({ color: c0.clone().multiplyScalar(lt ? 1.15 : 2.0), metalness: lt ? .62 : .82, roughness: .27, map: TX.sun, normalMap: globe(), normalScale: V2(.9, .9), clearcoat: .55, clearcoatRoughness: .06 }));
    K.add(lathe([[.795, .040], [.795, .055], [.788, .062]].map(p => p), { segs: 200 }), M.tr);
    face(annulus(.797, .046, .925, .046, .94, { segs: 200 }), P({ color: c0.clone().multiplyScalar(lt ? .95 : .62), metalness: lt ? .5 : .7, roughness: .34, normalMap: grooves(), normalScale: V2(.25, .25), clearcoat: .8, clearcoatRoughness: .04 }));
    { const [c, g, k] = sheet(BIG(), .94), t = pr(g, k); g.fillStyle = ink; for (let i = 0; i < 240; i++) { const n = i / 4, five = n % 5 === 0, one = n % 1 === 0; if (!five) t.rect(n / 60 * TAU, one ? .0052 : .0022, one ? .872 : .892, .912, one ? 1 : .6); } G.add(printMesh(W, c, annulus(.797, .0468, .925, .0468, .94, { segs: 160 }))); }
    // polished plate for the name, so the engraving never runs through the words
    { const s = new THREE.Shape(), x = .27, y0 = .262, y1 = .41, r = .02; s.moveTo(-x + r, y0); s.lineTo(x - r, y0); s.quadraticCurveTo(x, y0, x, y0 + r); s.lineTo(x, y1 - r); s.quadraticCurveTo(x, y1, x - r, y1); s.lineTo(-x + r, y1); s.quadraticCurveTo(-x, y1, -x, y1 - r); s.lineTo(-x, y0 + r); s.quadraticCurveTo(-x, y0, -x + r, y0); face(shapePlane(s, .0645, .94), P({ color: c0.clone().multiplyScalar(lt ? .95 : .42), metalness: .5, roughness: .3, clearcoat: 1, clearcoatRoughness: .02 })); }
    { const [c, g, k] = sheet(BIG(), .94), t = pr(g, k); t.line('MERIDIAN', -.355, .072, '600 ' + SERIF, .012, ink); t.line('AUTOMATIC', -.292, .026, '600 ' + SANS, .010, acc); G.add(printMesh(W, c, annulus(.0001, .0652, .5, .0652, .94, { segs: 64 }))); }
    const lg = mark(CROWN, .135, .016, .004); if (lg) K.add(lg, M.tr, 0, .485, .062);
    // date at six: bevelled frame, disc in the dial colour
    K.add(ext((() => { const s = new THREE.Shape(), x = .098, y0 = -.752, y1 = -.586, r = .03; s.moveTo(-x + r, y0); s.lineTo(x - r, y0); s.quadraticCurveTo(x, y0, x, y0 + r); s.lineTo(x, y1 - r); s.quadraticCurveTo(x, y1, x - r, y1); s.lineTo(-x + r, y1); s.quadraticCurveTo(-x, y1, -x, y1 - r); s.lineTo(-x, y0 + r); s.quadraticCurveTo(-x, y0, -x + r, y0); s.holes.push(hole()); return s; })(), .014, { z: .060, bevel: .006, bs: 1 }), M.tr);
    { const [c, g] = cv(256, 208); g.fillStyle = lt ? '#e9e9e6' : C.s; g.fillRect(0, 0, 256, 208); if (!lt) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, 256, 208); } g.fillStyle = ink; g.font = `600 146px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String((X.date || new Date()).getDate()), 128, 112); const m = new THREE.Mesh(new THREE.PlaneGeometry(.17, .138).translate(0, -.669, .049), new THREE.MeshStandardMaterial({ map: ctex(c, { color: true }), roughness: .5 })); m.userData.own = true; G.add(m); }
    K.add(lathe([[.955, .2], [.95, .2], [.926, .046]].reverse(), { segs: 220 }), M.cB);
    for (let h = 0; h < 12; h++) { if (h === 6) continue; const a = -h / 12 * TAU; for (const dx of h === 0 ? [-.040, .040] : [0]) { const q = h % 3 === 0, w = q ? .062 : .052, y0 = q ? .60 : .63; KM.add(roof(w, y0, .855, .020, .062, .018).translate(dx, 0, 0), M.tr, 0, 0, 0, a); KM.add(ext(poly([[dx - .0085, y0 + .05], [dx + .0085, y0 + .05], [dx + .0085, .81], [dx - .0085, .81]]), .004, { z: .0975 }), M.lume, 0, 0, 0, a); } }
  }
  if (b.sig === 'chrono') {
    const holes = () => CSUB.map(([x, y]) => circPath(x, y, CR)); K.add(ext(circShape(0, 0, .945, holes()), .024, { z: .034, bevel: .004, bs: 1, curve: 100 }), M.dialSide);
    // enamel, very slightly domed at the edge
    face(shapePlane(circShape(0, 0, .915, holes()), .0586, .94, 120), P({ color: c0.clone().multiplyScalar(lt ? 1 : 1.25), metalness: 0, roughness: .28, map: enamelMap(lt ? 1 : 0), clearcoat: 1, clearcoatRoughness: .008, clearcoatNormalMap: enamel(), clearcoatNormalScale: V2(.35, .35), envMapIntensity: lt ? .7 : .8, specularIntensity: lt ? 1 : .5 }));
    { const [c, g, k] = sheet(BIG(), .94), t = pr(g, k); g.fillStyle = ink; for (let i = 0; i < 300; i++) { const n = i / 5, five = n % 5 === 0, one = n % 1 === 0; t.rect(n / 60 * TAU, five ? .008 : one ? .0044 : .0022, five ? .858 : one ? .866 : .876, .892, one ? 1 : .65); } g.strokeStyle = ink; g.lineWidth = .0028 * k; g.beginPath(); g.arc(0, 0, .892 * k, 0, TAU); g.stroke(); for (let h = 1; h <= 12; h++) t.arc(String(h * 5).padStart(2, '0'), .834, h / 12 * TAU, .027, SANS, acc);
      t.line('MERIDIAN', -.352, .080, '600 ' + SERIF, .014, ink); t.line('CHRONOGRAPH', -.287, .026, '600 ' + SANS, .011, acc); G.add(printMesh(W, c, annulus(.0001, .0594, .915, .0594, .94, { segs: 160 }))); }
    // tachymeter on the inner flange
    { const [c, g, k] = sheet(BIG(), .96), t = pr(g, k); g.fillStyle = lt ? '#efe9dc' : C.s; g.beginPath(); g.arc(0, 0, .96 * k, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,' + (lt ? .04 : .5) + ')'; g.fill(); const N = [[400, 9], [300, 12], [240, 15], [200, 18], [160, 22.5], [140, 25.7], [120, 30], [100, 36], [90, 40], [80, 45], [70, 51.4], [60, 60]]; N.forEach(([v, s]) => t.arc(String(v), .934, s / 60 * TAU, .024, SANS, ink)); t.arc('TACHYMETER', .934, 4 / 60 * TAU, .02, SANS, acc); const m = new THREE.Mesh(annulus(.915, .062, .954, .13, .96, { segs: 220 }), P({ map: ctex(c, { color: true }), metalness: 0, roughness: .35, clearcoat: .6, clearcoatRoughness: .05 })); m.userData.own = true; G.add(m); K.add(lathe([[.956, .13], [.956, .24]].reverse(), { segs: 220 }), M.cB); }
    const lg = mark(CROWN, .14, .016, .004); if (lg) K.add(lg, M.tr, 0, .485, .058);
    // counters: wheels under smoked sapphire
    CSUB.forEach(([x, y], i) => {
      K.add(ring(CR, CR + .020, .052, .074, .007, { segs: 120 }), M.tr, x, y, 0).add(lathe([[CR, .06], [CR, -.03]].reverse(), { segs: 90 }), M.cB, x, y, 0);
      const bed = new THREE.Mesh(annulus(.0001, 0, CR, 0, CR, { segs: 60 }), X.bed || (X.bed = new THREE.MeshStandardMaterial({ map: TX.perlage, color: 0x9a9aa2, metalness: 1, roughness: .3 }))); bed.position.set(x, y, -.03); G.add(bed);
      const wg = new THREE.Group(); wg.position.set(x + (i === 2 ? .05 : i ? .055 : -.055), y + (i === 2 ? .03 : -.05), -.022); const Q = new Kit(); Q.add(ext(wheelShape(.13, .139, 48, 5), .014, { bevel: .003 }), M.gold).add(ext(gearShape(.022, .032, 12), .03, { z: -.004 }), M.cP); Q.into(wg); G.add(wg); X.wheels.push([wg, i ? 1 : -1]);
      const w2 = new THREE.Group(); w2.position.set(x + (i === 1 ? -.09 : .09), y + (i === 2 ? -.10 : .10), -.016); const Q2 = new Kit(); Q2.add(ext(wheelShape(.085, .093, 32, 4), .012, { bevel: .002 }), M.gold); Q2.into(w2); G.add(w2); X.wheels.push([w2, i ? -1.6 : 1.6]);
      K.add(ring(.014, .026, -.012, .002, .003, { segs: 24 }), M.gold, x, y, 0).add(new THREE.SphereGeometry(.016, 16, 10).scale(1, 1, .5), M.ruby, x, y, -.002);
      const gl = new THREE.Mesh(annulus(.0001, .05, CR, .05, CR, { segs: 72 }), X.smoke || (X.smoke = P({ color: 0x07080b, metalness: 0, roughness: .02, transparent: true, opacity: .26, clearcoat: 1, clearcoatRoughness: .01, depthWrite: false }))); gl.position.set(x, y, 0); gl.renderOrder = 1; G.add(gl);
      const S = 640, [c, g, k] = sheet(S, CR), t = pr(g, k); g.fillStyle = '#f4f2ec'; const n = i === 2 ? 48 : 60; for (let q = 0; q < n; q++) { const five = q % (i === 2 ? 4 : 5) === 0; t.rect(q / n * TAU, five ? .0056 : .0026, five ? .184 : .194, .212, five ? 1 : .8); } g.strokeStyle = '#f4f2ec'; g.lineWidth = .0022 * k; g.beginPath(); g.arc(0, 0, .212 * k, 0, TAU); g.stroke(); g.font = `600 ${.040 * k}px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle';[['10', '20', '30'], ['20', '40', '60'], ['4', '8', '12']][i].forEach((s, q) => { const a = (q + 1) / 3 * TAU; g.fillText(s, Math.sin(a) * .148 * k, -Math.cos(a) * .148 * k); }); const m = printMesh(W, c, annulus(.0001, .0515, CR, .0515, CR, { segs: 72 })); m.position.set(x, y, 0); G.add(m);
    });
    for (let h = 0; h < 12; h++) { const a = -h / 12 * TAU, s = [3, 6, 9].includes(h); for (const dx of h === 0 ? [-.030, .030] : [0]) KM.add(roof(s ? .040 : .038, s ? .715 : h === 0 ? .60 : .63, .805, .016, .058, .014).translate(dx, 0, 0), M.tr, 0, 0, 0, a); KM.add(ring(0, .0115, 0, .010, .004, { segs: 20 }).translate(0, .8745, .058), M.lume, 0, 0, 0, a); }
  }
  if (b.sig === 'tourb') {
    for (let h = 0; h < 12; h++) { const a = -h / 12 * TAU, q = h % 3 === 0, y0 = h % 6 === 0 ? .79 : q ? .775 : .69; for (const dx of h === 0 ? [-.032, .032] : [0]) { const w = q ? .052 : .044; KM.add(roof(w, y0, .872, .017, .066, .02).translate(dx, 0, 0), M.tr, 0, 0, 0, a); KM.add(ext(poly([[dx - .007, y0 + .03], [dx + .007, y0 + .03], [dx + .007, .845], [dx - .007, .845]]), .003, { z: .1015 }), M.lume, 0, 0, 0, a); } }
    K.add(lathe([[.955, .2], [.952, .2], [.948, .125]].reverse(), { segs: 200 }), M.cB);
  }
  K.into(G, { recv: true }); KM.into(G, { cast: true });
}

// ---------- hands ----------
export function sigHands(G, M, b, W) {
  const H = W.H, z0 = b.sig === 'tourb' ? .128 : .112, grp = (z, x = 0, y = 0) => { const n = new THREE.Group(); n.position.set(x, y, z); G.add(n); return n; }, hub = (K, m, r = .042) => K.add(ring(0, r, -.004, .022, .007, { segs: 40 }), m).add(ring(0, r * .45, .022, .026, .002, { segs: 24 }), M.cB);
  const mk = (z, L, w) => { const n = grp(z), K = new Kit();
    if (b.sig === 'one') { K.add(facet([[w * .55, -.13], [w * .62, 0], [w, L * .72], [0, L]], .012), M.tr).add(ext(poly([[-w * .30, .14], [w * .30, .14], [w * .46, L * .70], [0, L * .84], [-w * .46, L * .70]]), .003, { z: .0165 }), M.lume); }
    else if (b.sig === 'chrono') K.add(facet([[0, -.15], [w * 1.15, 0], [0, L]], .016), M.tr);
    else { K.add(ext(poly([[-w * .6, -.13], [w * .6, -.13], [w * .95, L * .60], [-w * .95, L * .60]], [[[-w * .3, .05], [w * .3, .05], [w * .58, L * .55], [-w * .58, L * .55]]]), .014, { bevel: .005, bs: 1 }), M.tr).add(facet([[w * .95, L * .595], [w * .8, L * .74], [0, L]], .010), M.tr).add(ext(poly([[-w * .42, L * .63], [w * .42, L * .63], [0, L * .9]]), .003, { z: .015 }), M.lume); }
    hub(K, M.tr); K.into(n, { cast: true }); return n; };
  H.h = mk(z0, b.sig === 'chrono' ? .47 : .5, b.sig === 'chrono' ? .040 : .05); H.m = mk(z0 + .024, b.sig === 'chrono' ? .80 : .83, b.sig === 'chrono' ? .033 : .04);
  const big = grp(z0 + .05), K = new Kit(); K.add(facet([[.0085, -.27], [.0070, -.02], [.0030, .80], [.0012, .885]], .004, 0, .004), M.sec).add(ring(0, .027, -.006, .016, .006, { segs: 32 }), M.sec); const cm = mark(CROWN, .085, .008, .0018); if (cm) K.add(cm.rotateZ(Math.PI), M.sec, 0, -.285, 0); if (b.sig === 'one') K.add(ext(poly([[0, .70], [.018, .64], [0, .58], [-.018, .64]]), .007, { bevel: .0016 }), M.sec).add(ext(poly([[0, .682], [.0115, .64], [0, .598], [-.0115, .64]]), .002, { z: .0072 }), M.lume); K.into(big, { cast: true });
  const sub = ([x, y], l) => { const n = grp(.066, x, y), q = new Kit(); q.add(facet([[.0085, -.05], [.0085, 0], [0, l]], .004, 0, .003), M.tr).add(ring(0, .018, -.002, .012, .004, { segs: 24 }), M.tr); q.into(n, { cast: true }); return n; };
  if (b.sig === 'chrono') { H.s = big; delete H.sec; H.min = sub(CSUB[0], .185); H.sec = sub(CSUB[1], .185); H.hr = sub(CSUB[2], .14); } else if (b.sig === 'tourb') H.s = big; else { H.sec = big; delete H.s; delete H.min; }
}

// ---------- straps ----------
const HIDE = { blue: [.008, .016, .045], storm: [.008, .018, .038], green: [.012, .044, .026], black: [.011, .011, .012], ivory: [.085, .030, .010], silver: [.011, .011, .012], rhodium: [.030, .030, .033] };
export function sigStrap(W, M, TX, b) {
  const G = W.byId.strap.g, H = W.byId.strap.halves; wipe(G); H.length = 0; const one = b.sig === 'one', C = lin(HIDE[b.dial]);
  for (const sy of [1, -1]) {
    const h = new THREE.Group(); G.add(h); H.push([h, sy]); const put = (g, m) => { const x = new THREE.Mesh(g, m); x.receiveShadow = true; h.add(x); };
    if (b.strap === 'bracelet') braceletOne(h, sy, M);
    else if (b.strap === 'rubber') { M.rubber.color.copy(b.sig === 'tourb' ? lin([.012, .012, .013]) : C).multiplyScalar(1.1); const rib = u => { const a = Math.abs(u); return .004 + (a < .30 ? .022 * Math.pow(Math.abs(Math.cos(a / .30 * D2)), .3) : a < .36 ? 0 : .020) - .012 * u * u; }; put(sweep(sy, one ? { arc: ARC1, w: .655, top: rib, th: .13, NU: 96, edge: .05, thin: 1, f0: .29, f1: 2.3 } : { w: .585, top: rib, th: .14, NU: 96, edge: .05, thin: 1, f1: 2.1 }), M.rubber); }
    else if (b.strap === 'link') {
      const step = .189, pitch = step / ARC.r, n = Math.ceil(2.1 / pitch), L = step * .955, o = new THREE.Object3D(), box = (w, r) => { const s = new THREE.Shape(), x = w / 2, y = L / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };
      const row = (x, w, cen) => { const g = ext(box(w, .02), .13, { bevel: cen ? .028 : .016, bs: cen ? 4 : 1 }).translate(x, 0, 0), pair = cen ? [[g, M.cP]] : [[split(g, 0), M.cL], [split(g, 1), M.cP]]; for (const [q, m] of pair) { const im = new THREE.InstancedMesh(q, m, n); for (let i = 0; i < n; i++) { const f = -.06 + (i + .5) * pitch, t = taper(f), p = arcP(sy, f, -.128 + (cen ? .010 : 0)); o.position.set(0, p[0], p[1]); o.rotation.set(-sy * f, 0, 0); o.scale.set(t, 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } h.add(im); } };
      row(-.41, .33); row(.41, .33); row(-.165, .145, 1); row(.165, .145, 1); row(0, .17, 1); put(sweep(sy, { w: .55, top: () => -.05, th: .1, NV: 40, NU: 8, edge: .02, f0: -.05, f1: 2.1 }), M.dark);
    } else {
      const m = M.hide, [bm, cm] = gator(); m.color.copy(C).multiplyScalar(1.25); m.bumpMap = bm; m.bumpScale = 5; m.map = cm; m.roughness = .34; m.clearcoat = .5; m.needsUpdate = true; put(sweep(sy, { w: .585, top: u => .040 * Math.pow(1 - u * u, .8) - .010, th: .13, thin: 1, edge: .055, f1: 2.1, NV: 150 }), m);
      const N = Math.round(35 * ARC.r / 1.75), im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.0062, .036, 3, 8), M.stitch, N * 2), o = new THREE.Object3D(); M.stitch.color.copy(C).multiplyScalar(3).addScalar(.02); for (let i = 0; i < N; i++) for (const s of [1, -1]) { const f = .05 + i / N * 2.0, p = arcP(sy, f, -.004); o.position.set(s * .515 * taper(f), p[0], p[1]); o.rotation.set(-sy * f, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); im.setMatrixAt(i * 2 + (s > 0 ? 0 : 1), o.matrix); } h.add(im);
    }
  }
}
