// Interchangeable parts for the watch builder: case, bezels, dials, markers, hands, straps, bracelets.
// Units: case radius 1.125. The dial faces +z; 12 o'clock is +y.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TAU, V2, lathe, ring, ringProf, annulus, ext, circPath, circShape, sector, gearShape, poly } from './geo.js';
import { text, mark, CROWN, flutes } from './cards.js';
import { METAL, INSERT, STONE, COLOR, HIDE } from './atelier-data.js';

const SERIF = '"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif', SANS = 'Archivo,"Helvetica Neue",Arial,sans-serif';
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: false })]; };
const rng = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const small = () => navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 820;
const ctex = (c, o = {}) => { const t = new THREE.CanvasTexture(c); if (o.color) t.colorSpace = THREE.SRGBColorSpace; if (o.rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...o.rep); } t.anisotropy = 16; return t; };
const YZ = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)); // profile (y,z), depth along x
const lin = c => new THREE.Color().setRGB(c[0], c[1], c[2]);

// collects geometry by material, then writes one mesh per material
export class Kit {
  constructor() { this.m = new Map(); }
  add(g, mat, x = 0, y = 0, z = 0, rz = 0, order = 0) {
    if (!g) return this; g = g.index ? g.toNonIndexed() : g.clone(); g.clearGroups();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (rz) g.rotateZ(rz); if (x || y || z) g.translate(x, y, z);
    const k = mat.uuid + order; if (!this.m.has(k)) this.m.set(k, { mat, order, l: [] }); this.m.get(k).l.push(g); return this;
  }
  into(G, o = {}) {
    for (const { mat, order, l } of this.m.values()) { const g = l.length > 1 ? mergeGeometries(l, false) : l[0]; if (l.length > 1) l.forEach(x => x.dispose()); const m = new THREE.Mesh(g, mat); m.renderOrder = order; m.castShadow = !!o.cast; m.receiveShadow = !!o.recv; G.add(m); }
    this.m.clear(); return G;
  }
}
export function wipe(G) { for (const c of [...G.children]) { c.traverse(o => { if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.userData.own) { const m = o.material; ['map', 'normalMap', 'bumpMap'].forEach(k => { if (m[k] && !m[k].userData.shared) m[k].dispose(); }); m.dispose(); } }); G.remove(c); } }
const split = (g, i) => { const gr = g.groups.find(x => x.materialIndex === i), o = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) { const a = g.attributes[n], s = a.itemSize; o.setAttribute(n, new THREE.Float32BufferAttribute(a.array.slice(gr.start * s, (gr.start + gr.count) * s), s)); } return o; };

// ---------- materials ----------
export function makeMats(TX) {
  const S = o => new THREE.MeshStandardMaterial(o), P = o => new THREE.MeshPhysicalMaterial(o);
  const pol = () => P({ metalness: 1, roughness: .05, clearcoat: 0 }), bru = () => S({ metalness: 1, roughness: .42, roughnessMap: TX.brushed, bumpMap: TX.brushed, bumpScale: .25 });
  const M = {
    cP: pol(), cB: bru(), zP: pol(), tr: S({ metalness: 1, roughness: .1 }), lkP: pol(), sec: S({ metalness: .9, roughness: .14 }),
    ceramic: P({ color: 0xffffff, metalness: .1, roughness: .07, clearcoat: 1, clearcoatRoughness: .02, transparent: false }),
    lume: S({ color: lin([.9, .93, .86]), metalness: 0, roughness: .5, emissive: lin([.1, .12, .09]) }),
    dark: S({ color: lin([.012, .012, .014]), metalness: .4, roughness: .5 }),
    dialSide: S({ color: lin([.02, .02, .022]), metalness: .5, roughness: .4 }),
    hide: P({ metalness: 0, roughness: .5, clearcoat: .22, clearcoatRoughness: .38, specularIntensity: .6, envMapIntensity: .5 }),
    stitch: S({ metalness: 0, roughness: .8 }), rubber: P({ metalness: 0, roughness: .6, specularIntensity: .45, envMapIntensity: .45 }),
    gem: S({ color: 0xffffff, metalness: 1, roughness: .02, flatShading: true, envMapIntensity: 1.7 }),
    ice: S({ color: 0xffffff, metalness: .92, roughness: .015, flatShading: true, envMapIntensity: 2.6, emissive: lin([.08, .088, .105]) }),
    glass: P({ color: 0x000000, metalness: 0, roughness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .2, emissive: lin([.001, .002, .004]) }),
    mesh: null,
  };
  return M;
}
export const metalInto = (o, k) => { const d = METAL[k]; return { c: lin(o ? d.b : d.p), r: o ? (d.m > .5 ? .42 : .3) : d.r, m: d.m, cc: d.m < .5 ? 1 : 0 }; };

// ---------- case ----------
export function buildCase(G, M, W, pushers) {
  const K = new Kit(), g = W.byId.case;
  K.add(lathe([[1.125, -.36], [1.125, .06]], { segs: 200 }), M.cB);
  K.add(lathe([[.945, -.46], [1.045, -.46], [1.075, -.45], [1.125, -.36]], { segs: 200 }), M.cP);
  K.add(lathe([[1.125, .06], [1.09, .12], [.945, .12], [.945, -.46]], { segs: 200 }), M.cP);
  // lugs: a sweeping curve with brushed tops and polished flanks, narrowing toward the tip
  for (const sy of [1, -1]) {
    const s = new THREE.Shape(); s.moveTo(sy * .78, .085); s.bezierCurveTo(sy * 1.08, .10, sy * 1.30, .02, sy * 1.45, -.24); s.bezierCurveTo(sy * 1.51, -.35, sy * 1.55, -.44, sy * 1.49, -.485); s.bezierCurveTo(sy * 1.43, -.51, sy * 1.36, -.45, sy * 1.26, -.42); s.lineTo(sy * .78, -.40); s.closePath();
    for (const sx of [1, -1]) {
      const w = .225, e = ext(s, w, { bevel: .028, bs: 3, curve: 28 }), cap = split(e, 0), wall = split(e, 1);
      for (const [q, mat] of [[cap, M.cP], [wall, M.cB]]) {
        const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const y = Math.abs(p.getX(i)), t = 1 - .34 * Math.pow(Math.max(0, Math.min(1, (y - .85) / .68)), 1.3); p.setZ(i, p.getZ(i) * t); }
        q.applyMatrix4(YZ); if (sx < 0) { q.scale(-1, 1, 1); const a = q.attributes; for (const n of ['position', 'normal', 'uv']) { const A = a[n], z = A.itemSize; for (let i = 0; i < A.count; i += 3) for (let c = 0; c < z; c++) { const t = A.array[(i + 1) * z + c]; A.array[(i + 1) * z + c] = A.array[(i + 2) * z + c]; A.array[(i + 2) * z + c] = t; } } }
        q.translate(sx * .60, 0, 0); q.deleteAttribute('normal'); K.add(toCreasedNormals(q, .55), mat);
      }
      const pin = new THREE.CylinderGeometry(.032, .032, .012, 24).rotateZ(Math.PI / 2); K.add(pin, M.dark, sx * .765, sy * 1.37, -.36);
    }
    K.add(new THREE.CylinderGeometry(.03, .03, 1.24, 16).rotateZ(Math.PI / 2), M.cP, 0, sy * 1.3, -.34);
  }
  K.into(G, { cast: false });
  // crown, with the Meridian mark raised on its end
  const cr = g.crown; wipe(cr); cr.rotation.y = Math.PI / 2; const C = new Kit();
  C.add(ring(0, .075, -.03, .05, .005, { segs: 40 }), M.cP).add(ext(gearShape(.146, .166, 36), .15, { z: .045, bevel: .014 }), M.cP).add(lathe([[.146, .19], [.13, .215], [0, .222]], { segs: 48, smooth: true }), M.cP);
  const mk = mark(CROWN, .13, .012, .003); if (mk) C.add(mk.rotateZ(Math.PI / 2), M.tr, 0, 0, .219);
  C.into(cr);
  g.push.forEach(p => { wipe(p); G.parent && p.parent && p.parent.remove(p); }); g.push.length = 0;
  for (const a of pushers ? [.54, -.54] : []) {
    const p = new THREE.Group(); p.rotation.set(0, Math.PI / 2, a, 'ZYX'); p.position.set(1.115 * Math.cos(a), 1.115 * Math.sin(a), -.17); p.userData.a = a; W.byId.case.g.add(p); g.push.push(p);
    const Q = new Kit(); Q.add(ring(0, .09, -.02, .045, .01, { segs: 40 }), M.cP).add(ring(0, .05, .045, .1, 0, { segs: 24 }), M.cB).add(ring(0, .084, .1, .165, .018, { segs: 40 }), M.cP); Q.into(p);
  }
}

// ---------- bezels ----------
function insertTex(style, key, gold) {
  const S = small() ? 1024 : 2048, [c, g] = cv(S), R = S / 2, k = R / 1.1, I = INSERT[key]; g.fillStyle = I.s; g.fillRect(0, 0, S, S);
  if (I.s2) { g.fillStyle = I.s2; g.beginPath(); g.moveTo(R, R); g.arc(R, R, R * 1.5, 0, Math.PI); g.fill(); }
  // keep the ground deep: ceramic reads near black until light crosses it
  g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(0, 0, S, S);
  g.translate(R, R); const ink = gold ? '#eecf8c' : '#eef0f3'; g.fillStyle = ink;
  const arcT = (str, r, a, size) => { g.save(); g.font = `600 ${size * k}px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const ws = [...str].map(x => g.measureText(x).width * 1.06), tot = ws.reduce((x, y) => x + y, 0); let t = a - tot / (r * k) / 2;[...str].forEach((x, i) => { const d = ws[i] / (r * k); t += d / 2; g.save(); g.rotate(t); g.fillText(x, 0, -r * k); g.restore(); t += d / 2; }); g.restore(); };
  const tick = (a, w, r0, r1) => { g.save(); g.rotate(a); g.fillRect(-w / 2 * k, -r1 * k, w * k, (r1 - r0) * k); g.restore(); };
  if (style === 'diver') {
    for (let m = 1; m < 60; m++) { const a = m / 60 * TAU; if (m % 10 === 0) arcT(String(m), 1.031, a, .092); else if (m % 5 === 0) tick(a, .022, .995, 1.068); else if (m < 15) tick(a, .009, 1.02, 1.068); }
    g.beginPath(); g.moveTo(0, -.988 * k); g.lineTo(-.056 * k, -1.074 * k); g.lineTo(.056 * k, -1.074 * k); g.closePath(); g.fill();
  } else {
    const N = [[400, 9], [300, 12], [240, 15], [200, 18], [180, 20], [160, 22.5], [140, 25.7], [120, 30], [110, 32.7], [100, 36], [90, 40], [80, 45], [75, 48], [70, 51.4], [65, 55.4], [60, 60]];
    N.forEach(([n, s]) => arcT(String(n), 1.027, s / 60 * TAU, .062)); arcT('TACHYMETRE', 1.027, 4 / 60 * TAU, .05);
    for (let s = 7; s <= 60; s++) tick(s / 60 * TAU, N.some(n => Math.abs(n[1] - s) < .3) ? .012 : .005, 1.062, N.some(n => Math.abs(n[1] - s) < .3) ? 1.08 : 1.074);
  }
  return ctex(c, { color: true });
}
const gemC = (key, i, n) => key === 'rainbow' ? new THREE.Color().setHSL((i / n) % 1, .92, .46) : lin(STONE[key].c);
const brilliant = r => { const K = [new THREE.CylinderGeometry(r * .56, r, r * .36, 8, 1, false).rotateX(Math.PI / 2).toNonIndexed(), new THREE.CylinderGeometry(r, r * .8, r * .2, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, -r * .28).toNonIndexed()]; const g = mergeGeometries(K, false); g.computeVertexNormals(); return g; };
const baguette = (w0, w1, h) => { const g = new THREE.ExtrudeGeometry(poly([[-w0 / 2, -h / 2], [w0 / 2, -h / 2], [w1 / 2, h / 2], [-w1 / 2, h / 2]]), { depth: .004, bevelEnabled: true, bevelThickness: .02, bevelSize: Math.min(w0, h) * .27, bevelOffset: -Math.min(w0, h) * .27, bevelSegments: 2, curveSegments: 1 }); return g; };
function gems(G, M, geo, n, place, key) {
  const im = new THREE.InstancedMesh(geo, key === 'diamond' ? M.ice : M.gem, n), o = new THREE.Object3D(); o.rotation.order = 'ZXY';
  for (let i = 0; i < n; i++) { o.rotation.set(0, 0, 0); o.scale.setScalar(1); place(o, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, gemC(key, i, n)); } G.add(im); return im;
}
export function buildBezel(G, M, b) {
  const K = new Kit(), gold = ['yellow', 'rose', 'bronze'].includes(b.bmetal === 'match' ? b.metal : b.bmetal);
  const inner = () => K.add(lathe([[.985, .262], [.955, .262], [.955, .12]], { segs: 200 }), M.zP);
  if (b.bezel === 'polished') { K.add(lathe([[.955, .12], [1.10, .12], [1.118, .14], [1.118, .165]], { segs: 200 }), M.zP).add(lathe([[1.118, .165], [1.112, .2], [1.09, .232], [1.05, .254], [1.0, .264], [.985, .262]], { segs: 200, smooth: true }), M.zP); inner(); }
  else if (b.bezel === 'fluted') { K.add(lathe([[.955, .11], [1.11, .11], [1.122, .125], [1.122, .15]], { segs: 200 }), M.zP).add(flutes(72, 1.122, .15, .992, .248, .02), M.zP).add(lathe([[.995, .245], [.99, .268], [.955, .268], [.955, .12]], { segs: 200 }), M.zP); }
  else if (b.bezel === 'diver' || b.bezel === 'tachy') {
    if (b.bezel === 'diver') K.add(ext(gearShape(1.122, 1.143, 60, [circPath(0, 0, 1.0)]), .085, { z: .118, bevel: .012, curve: 80 }), M.zP); else K.add(lathe([[.955, .12], [1.10, .12], [1.121, .14], [1.121, .185]], { segs: 200 }), M.zP);
    K.add(lathe([[1.121, .185], [1.112, .212], [1.096, .212], [1.09, .205]], { segs: 200 }), M.zP).add(lathe([[.99, .25], [.985, .264], [.955, .264], [.955, .12]], { segs: 200 }), M.zP);
    const mat = M.ceramic.clone(); mat.map = insertTex(b.bezel, b.insert, gold); const m = new THREE.Mesh(annulus(.988, .252, 1.092, .206, 1.1, { segs: 200 }), mat); m.userData.own = true; G.add(m);
    if (b.bezel === 'diver') { const L = ring(0, .017, 0, .012, .004, { segs: 24 }); K.add(L, M.lume, 0, 1.045, .226).add(ring(.017, .024, 0, .014, .003, { segs: 24 }), M.zP, 0, 1.045, .224); }
  } else {
    K.add(lathe([[.955, .12], [1.10, .12], [1.123, .14], [1.123, .19], [1.108, .212], [1.1, .205]], { segs: 200 }), M.zP).add(annulus(.985, .226, 1.102, .196, 1.1, { segs: 200 }), M.zP).add(lathe([[.99, .226], [.985, .262], [.955, .262], [.955, .12]], { segs: 200 }), M.zP);
    const tilt = -Math.atan2(.03, .117), r = rng(9);
    if (b.bezel === 'brilliant') {
      const n = 52, a = i => i / n * TAU; gems(G, M, brilliant(.055), n, (o, i) => { o.position.set(1.045 * Math.sin(a(i)), 1.045 * Math.cos(a(i)), .232); o.rotation.set(tilt + (r() - .5) * .16, (r() - .5) * .16, -a(i)); o.rotateZ(r() * 1.5); }, b.stone);
      const bead = new THREE.SphereGeometry(.0115, 10, 8); for (let i = 0; i < n; i++) for (const q of [1.004, 1.086]) K.add(bead, M.zP, q * Math.sin(a(i + .5)), q * Math.cos(a(i + .5)), q < 1.05 ? .236 : .214);
    } else { const n = 44, a = i => i / n * TAU, w = TAU / n; gems(G, M, baguette(.992 * w * .95, 1.096 * w * .95, .104), n, (o, i) => { o.position.set(1.044 * Math.sin(a(i)), 1.044 * Math.cos(a(i)), .214); o.rotation.set(tilt + (r() - .5) * .13, (r() - .5) * .13, -a(i)); }, b.stone); }
  }
  K.into(G, { cast: true });
}

// ---------- dials ----------
const TC = {};
const keepTex = (k, f) => TC[k] || (TC[k] = (t => { t.userData.shared = true; return t; })(f()));
// tangent-space normal map from a height function h(x,y), x,y in -1..1
function normalFrom(S, h, amp) {
  const [c, g] = cv(S), im = g.createImageData(S, S), H = new Float32Array(S * S), d = im.data;
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) H[i] = h((x + .5) / S * 2 - 1, 1 - (y + .5) / S * 2);
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
    const l = H[x ? i - 1 : i], r = H[x < S - 1 ? i + 1 : i], u = H[y ? i - S : i], b = H[y < S - 1 ? i + S : i], nx = (l - r) * amp, ny = (b - u) * amp, q = 127.5 / Math.sqrt(nx * nx + ny * ny + 1), j = i * 4;
    d[j] = 127.5 + nx * q; d[j + 1] = 127.5 + ny * q; d[j + 2] = 127.5 + q; d[j + 3] = 255;
  }
  g.putImageData(im, 0, 0); return ctex(c);
}
const tri = x => 1 - Math.abs(((x % 1) + 1) % 1 * 2 - 1);
const hobnail = () => keepTex('hob', () => normalFrom(small() ? 1024 : 2048, (x, y) => { const u = (x + y) * 14, v = (x - y) * 14; return Math.min(tri(u), tri(v)); }, small() ? 14 : 27));
const waves = () => keepTex('wav', () => normalFrom(small() ? 1024 : 2048, (x, y) => { const r = Math.hypot(x, y), a = Math.atan2(y, x); return .5 + .5 * Math.sin(r * 95 + 2.6 * Math.sin(a * 24 + r * 7)); }, small() ? 5 : 10));
const grooves = () => keepTex('grv', () => normalFrom(512, (x, y) => .5 + .5 * Math.sin(Math.hypot(x, y) * 84), 2.2));
function shade(kind) {
  return keepTex('sh' + kind, () => {
    const S = 1024, [c, g] = cv(S), R = S / 2; g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, S, S);
    if (kind === 'fume') { const q = g.createRadialGradient(R, R, 0, R, R, R); q.addColorStop(0, '#ffffff'); q.addColorStop(.34, '#dedede'); q.addColorStop(.66, '#6f6f6f'); q.addColorStop(.88, '#161616'); q.addColorStop(1, '#050505'); g.fillStyle = q; g.fillRect(0, 0, S, S); }
    if (kind === 'pearl') { const r = rng(21); g.fillStyle = '#d6d6d6'; g.fillRect(0, 0, S, S); for (let i = 0; i < 420; i++) { const x = r() * S, y = r() * S, w = 40 + r() * 190, v = r(), q = g.createRadialGradient(0, 0, 0, 0, 0, w); g.save(); g.translate(x, y); g.rotate(.5 + r() * .7); g.scale(1, .22 + r() * .25); q.addColorStop(0, v > .45 ? `rgba(255,${240 + r() * 15 | 0},${235 + r() * 20 | 0},.34)` : `rgba(${120 + r() * 60 | 0},${140 + r() * 60 | 0},${165 + r() * 50 | 0},.26)`); q.addColorStop(1, 'rgba(200,200,200,0)'); g.fillStyle = q; g.fillRect(-w, -w, 2 * w, 2 * w); g.restore(); } }
    if (kind === 'meteor') {
      const r = rng(77); g.fillStyle = '#9b9b9b'; g.fillRect(0, 0, S, S); g.translate(R, R);
      for (const an of [.35, 1.42, 2.5]) for (let i = 0; i < 150; i++) { g.save(); g.rotate(an + (r() - .5) * .02); const y = (r() - .5) * 1.5 * S, x = (r() - .5) * S * 1.2, w = 70 + r() * 460, h = 5 + r() * 17, v = 95 + r() * 150 | 0; g.globalAlpha = .5 + r() * .5; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, w, h); g.globalAlpha = .55; g.fillStyle = r() > .5 ? '#f3f3f3' : '#3b3b3b'; g.fillRect(x, y, w, 1.4); g.restore(); }
    }
    return ctex(c, { color: true });
  });
}
const meteorN = () => keepTex('metN', () => { const src = shade('meteor').image, S = 1024, d = src.getContext('2d').getImageData(0, 0, S, S).data; return normalFrom(S, (x, y) => d[(Math.min(S - 1, (1 - y) / 2 * S | 0) * S + Math.min(S - 1, (x + 1) / 2 * S | 0)) * 4] / 255, 1.1); });

export function dialMat(M, TX, b, key = b.color) {
  const C = COLOR[key], c = lin(C.c), P = o => new THREE.MeshPhysicalMaterial(o), lt = !!C.lt; let m;
  const f = b.finish;
  if (f === 'lacquer') m = P({ color: lt ? c : c.multiplyScalar(.5), metalness: 0, roughness: .3, specularIntensity: lt ? 1 : .4, clearcoat: lt ? .55 : .8, clearcoatRoughness: .015, envMapIntensity: lt ? .62 : .3 });
  else if (f === 'hobnail') m = P({ color: c.multiplyScalar(lt ? .95 : 1.0), metalness: lt ? .55 : .75, roughness: .26, normalMap: hobnail(), normalScale: V2(.5, .5), clearcoat: .3, clearcoatRoughness: .25 });
  else if (f === 'wave') m = P({ color: c.multiplyScalar(lt ? 1.0 : 1.3), metalness: lt ? .5 : .78, roughness: .24, normalMap: waves(), normalScale: V2(.7, .7), clearcoat: .6, clearcoatRoughness: .08 });
  else if (f === 'meteor') m = P({ color: c.multiplyScalar(lt ? 1.5 : 2.6), metalness: .85, roughness: .3, map: shade('meteor'), normalMap: meteorN(), normalScale: V2(.5, .5), clearcoat: .7, clearcoatRoughness: .05 });
  else if (f === 'pearl') m = P({ color: c.lerp(new THREE.Color(1, 1, 1), lt ? .22 : .04).multiplyScalar(lt ? .9 : 2.2), metalness: .12, roughness: .22, map: shade('pearl'), clearcoat: 1, clearcoatRoughness: .02, iridescence: 1, iridescenceIOR: 1.75, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 420 });
  else if (f === 'fume') m = P({ color: c.multiplyScalar(lt ? 1.25 : 2.4), metalness: lt ? .45 : .62, roughness: .3, map: shade('fume'), clearcoat: 1, clearcoatRoughness: .02 });
  else m = P({ color: c.multiplyScalar(lt ? 1.35 : 2.1), metalness: lt ? .62 : .8, roughness: .3, map: TX.sun, clearcoat: 1, clearcoatRoughness: .04 });
  return m;
}
const inkOf = (b, key) => COLOR[key].lt ? ['#17181b', '#17181b'] : ['#f4f1ea', ['yellow', 'bronze'].includes(b.trimM) ? '#ecca84' : b.trimM === 'rose' ? '#eebba4' : '#e7e9ec'];
const spaced = (g, str, x, y, sp) => { const ws = [...str].map(ch => g.measureText(ch).width + sp); let q = x - (ws.reduce((a, c) => a + c, 0) - sp) / 2; g.textAlign = 'left';[...str].forEach((ch, i) => { g.fillText(ch, q, y); q += ws[i]; }); };
const SUB = [[.47, 0], [-.47, 0], [0, -.47]], SR = .205, MY = -.42;
function printTex(b) {
  const S = small() ? 1024 : 2048, [c, g] = cv(S), k = S / 2 / .94, [ink, acc] = inkOf(b, b.color); g.translate(S / 2, S / 2); g.textBaseline = 'middle';
  const rect = (a, w, r0, r1, al = 1) => { g.save(); g.rotate(a); g.globalAlpha = al; g.fillRect(-w / 2 * k, -r1 * k, w * k, (r1 - r0) * k); g.restore(); };
  g.fillStyle = ink; const track = b.marker === 'roman' || b.marker === 'gem';
  for (let i = 0; i < (b.arch === 'chrono' ? 300 : 60); i++) { const n = b.arch === 'chrono' ? i / 5 : i, five = n % 5 === 0, one = n % 1 === 0; rect(n / 60 * TAU, five ? .011 : one ? .0052 : .0026, five ? .872 : one ? .886 : .9, .918, one ? .95 : .6); }
  if (track) { g.strokeStyle = ink; g.lineWidth = .0035 * k; for (const r of [.868, .92]) { g.beginPath(); g.arc(0, 0, r * k, 0, TAU); g.stroke(); } }
  const top = b.arch === 'chrono' ? -.335 : -.31; g.fillStyle = ink; g.font = `600 ${.088 * k}px ${SERIF}`; spaced(g, 'MERIDIAN', 0, top * k, .014 * k);
  g.font = `600 ${.030 * k}px ${SANS}`; g.fillStyle = acc; spaced(g, 'CHRONO GROUP', 0, (top + .078) * k, .0125 * k);
  g.fillStyle = ink; g.font = `600 ${.033 * k}px ${SANS}`;
  if (b.arch === 'date') { spaced(g, 'AUTOMATIC', 0, .33 * k, .011 * k); g.fillStyle = acc; g.font = `600 ${.027 * k}px ${SANS}`; spaced(g, b.bezel === 'diver' ? '300 M  ·  984 FT' : 'SAPPHIRE CRYSTAL', 0, .388 * k, .008 * k); }
  if (b.arch === 'moon') { g.font = `600 ${.027 * k}px ${SANS}`; for (let i = 0; i < 60; i++) { const a = i / 59 * Math.PI - Math.PI / 2; g.save(); g.translate(0, -MY * k); g.rotate(a); g.fillStyle = ink; g.globalAlpha = i % 2 ? .55 : 1; g.fillRect(-.0016 * k, -.262 * k, .0032 * k, (i % 10 === 0 ? .028 : .014) * k); g.restore(); } g.fillStyle = ink; spaced(g, 'AUTOMATIC', 0, (-MY + .1) * k, .009 * k); }
  return ctex(c, { color: true });
}
function subTex(kind, ink) {
  const S = 512, [c, g] = cv(S), k = S / 2 / SR; g.translate(S / 2, S / 2); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = kind === 'hr' ? 24 : 60, L = { sec: ['60', '20', '40'], min: ['30', '10', '20'], hr: ['12', '4', '8'] }[kind];
  for (let i = 0; i < n; i++) { const five = i % (kind === 'hr' ? 2 : 5) === 0; g.save(); g.rotate(i / n * TAU); g.globalAlpha = five ? 1 : .75; g.fillRect(-(five ? .0032 : .0018) * k, -.188 * k, (five ? .0064 : .0036) * k, (five ? .026 : .015) * k); g.restore(); }
  g.font = `600 ${.044 * k}px ${SANS}`; L.forEach((t, i) => { const a = i / 3 * TAU; g.fillText(t, Math.sin(a) * .128 * k, -Math.cos(a) * .128 * k); }); return ctex(c, { color: true });
}
function moonTex() {
  const S = 1024, [c, g] = cv(S), k = S / 2, r = rng(31), q = g.createRadialGradient(k, k, 0, k, k, k); q.addColorStop(0, '#0a1330'); q.addColorStop(1, '#14307c'); g.fillStyle = q; g.fillRect(0, 0, S, S); g.translate(k, k);
  for (let i = 0; i < 150; i++) { const a = r() * TAU, d = Math.sqrt(r()) * k; g.fillStyle = `rgba(255,240,205,${.35 + r() * .6})`; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, 1.2 + r() * 3, 0, TAU); g.fill(); } return ctex(c, { color: true });
}
const shapePlane = (s, z, R, cs = 96) => { const g = new THREE.ShapeGeometry(s, cs), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) / R + 1) / 2, (p.getY(i) / R + 1) / 2); return g.translate(0, 0, z); };

export function buildDial(G, M, TX, b, W, moonDisc) {
  const open = b.arch === 'tourb', K = new Kit(), D = W.byId.dial;
  if (!open) {
    const mat = dialMat(M, TX, b), holes = () => { if (b.arch !== 'moon') return []; const h = new THREE.Path(), x = .118, r = .068, R = .215; h.moveTo(-R, MY); h.absarc(0, MY, R, Math.PI, 0, true); h.lineTo(x + r, MY); h.absarc(x, MY, r, 0, Math.PI, false); h.lineTo(-x + r, MY); h.absarc(-x, MY, r, 0, Math.PI, false); h.closePath(); return [h]; };
    K.add(ext(circShape(0, 0, .945, holes()), .02, { z: .038, curve: 90 }), M.dialSide);
    const face = new THREE.Mesh(shapePlane(circShape(0, 0, .94, holes()), .0586, .94), mat); face.receiveShadow = true; face.userData.own = true; G.add(face);
    const pm = W.ink(printTex(b)), pr = new THREE.Mesh(annulus(.0001, .0594, .94, .0594, .94, { segs: 128 }), pm); pr.renderOrder = 2; pr.userData.own = true; G.add(pr);
    if (b.arch === 'chrono') {
      const key = b.counter === 'match' ? b.color : b.counter; SUB.forEach(([x, y], i) => {
        const m = b.counter === 'match' ? new THREE.MeshPhysicalMaterial({ color: lin(COLOR[key].c).multiplyScalar(COLOR[key].lt ? .95 : .8), metalness: COLOR[key].lt ? .4 : .6, roughness: .3, normalMap: grooves(), normalScale: V2(.5, .5), clearcoat: .6, clearcoatRoughness: .1 }) : new THREE.MeshPhysicalMaterial({ color: lin(COLOR[key].c), metalness: .15, roughness: .3, normalMap: grooves(), normalScale: V2(.45, .45), clearcoat: .5, clearcoatRoughness: .1 });
        const d = new THREE.Mesh(annulus(.0001, 0, SR, 0, SR, { segs: 72 }), m); d.position.set(x, y, .0602); d.receiveShadow = true; d.userData.own = true; G.add(d);
        const t = new THREE.Mesh(annulus(.0001, 0, SR, 0, SR, { segs: 72 }), W.ink(subTex(['min', 'sec', 'hr'][i], inkOf(b, key)[0]))); t.position.set(x, y, .0608); t.renderOrder = 2; t.userData.own = true; G.add(t);
        K.add(ring(SR, SR + .013, .05, .07, .005, { segs: 96 }), M.tr, x, y, 0);
      });
    }
    if (b.arch === 'moon') {
      const g = new THREE.Group(); g.position.set(0, MY, .045); moonDisc.g = g; const nt = new THREE.MeshPhysicalMaterial({ map: moonTex(), metalness: .5, roughness: .25, clearcoat: 1, clearcoatRoughness: .03 }), d = new THREE.Mesh(annulus(.0001, 0, .22, 0, .22, { segs: 72 }), nt); d.userData.own = true; g.add(d);
      const mk = new Kit(), dome = new THREE.SphereGeometry(.06, 40, 20, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, .16); for (const s of [1, -1]) mk.add(dome, M.tr, 0, s * .118, .001); mk.into(g); G.add(g);
      K.add(ext(sector(.215, .229, 0, Math.PI, THREE.Shape), .014, { z: .054, bevel: .004, curve: 64 }), M.tr, 0, MY, 0);
    }
    if (b.arch === 'date') { K.add(ext(poly([[.60, -.082], [.80, -.082], [.80, .082], [.60, .082]], [[[.616, -.066], [.784, -.066], [.784, .066], [.616, .066]]]), .02, { z: .058, bevel: .005 }), M.tr); const m = new THREE.Mesh(new THREE.PlaneGeometry(.172, .136).translate(.70, 0, .0606), M.date || (M.date = new THREE.MeshStandardMaterial({ map: TX.date, roughness: .5 }))); G.add(m); }
    // flange: the polished wall between dial and crystal
    K.add(lathe([[.955, .205], [.948, .205], [.922, .06]].reverse(), { segs: 200 }), M.dialSide);
    // logo
    const lg = mark(CROWN, .15, .014, .0035); if (lg) K.add(lg, M.tr, 0, b.arch === 'chrono' ? .455 : .46, .058);
  }
  // hour markers
  const ro = open ? .87 : .858, KM = new Kit(), clear = h => open ? (h % 6 === 0 ? .80 : h % 3 === 0 ? .775 : .70) : b.arch === 'chrono' ? ([3, 6, 9].includes(h) ? .725 : .66) : b.arch === 'moon' && h === 6 ? .72 : 0, zb = open ? .066 : .058;
  const gemsAt = [];
  for (let h = 0; h < 12; h++) {
    if (h === 3 && b.arch === 'date') continue; const a = -h / 12 * TAU, q = h % 3 === 0, r0m = clear(h), put = (g, m, dx = 0) => { const c = g.clone(); if (dx) c.translate(dx, 0, 0); KM.add(c, m, 0, 0, 0, a); };
    const short = r0m > .69, tw = h === 0 ? [-.034, .034] : [0];
    const bat = (r0, w) => { for (const dx of tw) { put(ext(poly([[-w / 2, r0], [w / 2, r0], [w / 2, ro], [-w / 2, ro]]), .04, { z: zb, bevel: .012, bs: 1 }), M.tr, dx); put(ext(poly([[-.0075, r0 + .03], [.0075, r0 + .03], [.0075, ro - .03], [-.0075, ro - .03]]), .003, { z: zb + .0395 }), M.lume, dx); } };
    if (b.marker === 'baton') bat(Math.max(r0m, .635), q ? .054 : .046);
    else if (b.marker === 'wedge') { const r0 = Math.max(r0m, q ? .60 : .66), w = q ? .072 : .056; put(ext(poly([[0, r0], [w / 2, ro], [-w / 2, ro]]), .044, { z: zb, bevel: .014, bs: 1 }), M.tr); }
    else if (b.marker === 'roman' && !(short && (open || h % 3 === 0) && b.arch !== 'moon')) { const L = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][h], em = b.arch === 'moon' && h === 6 ? .135 : .19, t = text(L, 'cz', em, { align: 'center', depth: .022, bevel: .003, curve: 6, y: .845 - em * .70 - (b.arch === 'moon' && h === 6 ? .0 : 0), z: zb }); if (t) put(t, M.tr); }
    else if (b.marker === 'arabic' && !short) { const L = String(h || 12), t = text(L, 'ar6', .185, { align: 'center', depth: .022, bevel: .003, curve: 6, y: -.066, z: zb }), R = .745; if (t) KM.add(t, M.tr, R * Math.sin(-a), R * Math.cos(a), 0); }
    else if (b.marker === 'dots' && !open) { const R = short ? .79 : .752, rr = short ? .042 : .062; if (h === 0) { put(ext(poly([[-.086, .84], [0, .665], [.086, .84]]), .026, { z: zb, bevel: .007 }), M.tr); put(ext(poly([[-.058, .826], [0, .705], [.058, .826]]), .004, { z: zb + .025 }), M.lume); } else if (q && !short) { put(ext(poly([[-.036, .64], [.036, .64], [.036, .84], [-.036, .84]]), .026, { z: zb, bevel: .007 }), M.tr); put(ext(poly([[-.023, .655], [.023, .655], [.023, .826], [-.023, .826]]), .004, { z: zb + .025 }), M.lume); } else { put(ring(rr - .013, rr, 0, .026, .005, { segs: 48 }).translate(0, R, zb), M.tr); put(ring(0, rr - .012, 0, .02, .004, { segs: 48 }).translate(0, R, zb), M.lume); } }
    else if (b.marker === 'gem' && !short) { put(ext(poly([[-.034, .652], [.034, .652], [.034, .84], [-.034, .84]]), .014, { z: zb, bevel: .004 }), M.tr); gemsAt.push(h); }
    else bat(Math.max(r0m, .635), q ? .054 : .046);
  }
  if (gemsAt.length) gems(G, M, baguette(.056, .056, .17), gemsAt.length, (o, i) => { const a = gemsAt[i] / 12 * TAU; o.position.set(.746 * Math.sin(a), .746 * Math.cos(a), zb + .02); o.rotation.set(.03, .02, -a); }, 'diamond');
  K.into(G, { recv: true }); KM.into(G, { cast: true });
}

// ---------- hands ----------
export function buildHands(G, M, b, W) {
  const H = W.H, z0 = b.arch === 'tourb' ? .128 : .112, grp = z => { const n = new THREE.Group(); n.position.z = z; G.add(n); return n; };
  const hand = (z, L, w, kind) => {
    const n = grp(z), K = new Kit();
    if (kind === 'dauphine') { K.add(ext(poly([[0, -.13 * L / .5 * .8], [w, 0], [0, L], [-w, 0]]), .018, { bevel: .0085, bs: 1 }), M.tr).add(ext(poly([[-.010, .1], [.010, .1], [0, L * .78]]), .003, { z: .018 }), M.lume); }
    if (kind === 'sword') { const t = w * 1.05, e = w * .5; K.add(ext(poly([[-e, -.12], [e, -.12], [e, .05], [t, L * .78], [0, L], [-t, L * .78], [-e, .05]]), .018, { bevel: .007, bs: 1 }), M.tr).add(ext(poly([[-e * .42, .12], [e * .42, .12], [t * .62, L * .765], [0, L * .92], [-t * .62, L * .765]]), .004, { z: .0165 }), M.lume); }
    if (kind === 'leaf') { const s = new THREE.Shape(); s.moveTo(-.011, -.13); s.lineTo(.011, -.13); s.lineTo(.011, .06); s.bezierCurveTo(w * 1.5, L * .28, w * 1.15, L * .62, .004, L); s.lineTo(-.004, L); s.bezierCurveTo(-w * 1.15, L * .62, -w * 1.5, L * .28, -.011, .06); s.closePath(); K.add(ext(s, .017, { bevel: .007, bs: 2, curve: 24 }), M.tr); }
    if (kind === 'open') { const v = w * 1.02; K.add(ext(poly([[-v * .66, -.13], [v * .66, -.13], [v, L * .62], [0, L], [-v, L * .62]], [[[-v * .33, .035], [v * .33, .035], [v * .56, L * .57], [-v * .56, L * .57]]]), .016, { bevel: .004 }), M.tr).add(ext(poly([[-v * .6, L * .625], [v * .6, L * .625], [0, L * .92]]), .004, { z: .016 }), M.lume); }
    K.add(ring(0, .042, -.002, .02, .006, { segs: 32 }), M.tr); K.into(n, { cast: true }); return n;
  };
  H.h = hand(z0, .5, .046, b.hand); H.m = hand(z0 + .022, .815, .037, b.hand);
  const big = grp(z0 + .044), K = new Kit(); K.add(ext(poly([[-.0072, -.25], [.0072, -.25], [.0028, .865], [-.0028, .865]]), .008, { bevel: .0016 }), M.sec).add(ext(circShape(0, -.21, .036, [circPath(0, -.21, .02)]), .008, { bevel: .0016 }), M.sec).add(ring(0, .026, -.004, .016, .006, { segs: 32 }), M.sec);
  if (b.marker === 'dots') K.add(ring(0, .026, 0, .009, .002, { segs: 28 }), M.sec, 0, .60, 0).add(ring(0, .019, .008, .0105, .001, { segs: 28 }), M.lume, 0, .60, 0);
  K.into(big, { cast: true });
  const sub = (x, y, m, l = .165) => { const n = grp(.072); n.position.x = x; n.position.y = y; const q = new Kit(); q.add(ext(poly([[-.0085, -.045], [.0085, -.045], [.003, l], [-.003, l]]), .006, { bevel: .0014 }), m).add(ring(0, .019, -.002, .012, .004, { segs: 24 }), m); q.into(n, { cast: true }); return n; };
  if (b.arch === 'chrono') { H.s = big; delete H.sec; H.min = sub(.47, 0, M.tr); H.sec = sub(-.47, 0, M.tr); H.hr = sub(0, -.47, M.tr, .13); }
  else if (b.arch === 'tourb') H.s = big; else { H.sec = big; delete H.s; delete H.min; }
}

// ---------- straps and bracelets ----------
const RC = -1.82, RR = 1.75, FEND = 1.5;
const arcP = (sy, f, dr = 0) => [sy * (1.2 + (RR + dr) * Math.sin(f)), RC + (RR + dr) * Math.cos(f)];
const taper = f => 1 - .17 * Math.min(1, Math.max(0, f / FEND));
function sweep(sy, o) { // closed cross-section swept along the wrist curve; u runs across, v along
  const { w, top, th, f0 = -.02, f1 = FEND, NV = 110, NU = 40, edge = .04 } = o, pos = [], uv = [], idx = [], N = NU * 2 + 6;
  const prof = []; for (let i = 0; i <= NU; i++) { const u = -1 + 2 * i / NU, c = Math.min(1, (1 - Math.abs(u)) * w / edge), rd = -edge * (1 - Math.sqrt(Math.max(0, 1 - (1 - c) * (1 - c)))); prof.push([u, top(u) + rd, (u + 1) / 2]); }
  for (let i = NU; i >= 0; i -= 2) { const u = -1 + 2 * i / NU; prof.push([u * .985, -th, (u + 1) / 2]); } prof.push([-1, top(-1) - edge, 0]);
  const n = prof.length; for (let j = 0; j <= NV; j++) { const f = f0 + (f1 - f0) * j / NV, k = taper(f) * w, tk = o.thin ? 1 - .25 * j / NV : 1; for (const [u, d, t] of prof) { const p = arcP(sy, f, d < -.06 ? d * tk : d); pos.push(u * k, p[0], p[1]); uv.push(t, (f - f0) / (f1 - f0)); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; sy > 0 ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d); }
  const c0 = pos.length / 3, m = arcP(sy, f0, -th / 2); pos.push(0, m[0], m[1]); uv.push(.5, 0); for (let i = 0; i < n - 1; i++) sy > 0 ? idx.push(c0, i + 1, i) : idx.push(c0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return toCreasedNormals(g, .9);
}
function gator() { // scale plates: broad in the middle, smaller toward the edges
  const make = colour => {
    const W = 1024, H = 2048, [c, g] = cv(W, H), r = rng(19); g.fillStyle = colour ? '#4a4a4a' : '#000'; g.fillRect(0, 0, W, H);
    const cols = [0, .075, .165, .285, .5, .715, .835, .925, 1], cell = (x, y, w, h) => {
      const p = 5, rd = Math.min(w, h) * .3; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate((r() - .5) * .05); g.beginPath(); g.roundRect(-w / 2 + p, -h / 2 + p, w - 2 * p, h - 2 * p, rd);
      if (colour) { const v = 205 + r() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.filter = 'blur(3px)'; g.fill(); } else { g.filter = 'blur(6px)'; g.fillStyle = '#fff'; g.fill(); g.filter = 'none'; g.clip(); const q = g.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h) * .62); q.addColorStop(0, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(110,110,110,.35)'); g.fillStyle = q; g.fillRect(-w, -h, 2 * w, 2 * h); for (let i = 0; i < 5; i++) { g.strokeStyle = `rgba(0,0,0,${r() * .13})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo((r() - .5) * w, -h / 2); g.quadraticCurveTo((r() - .5) * w, 0, (r() - .5) * w, h / 2); g.stroke(); } } g.restore();
    };
    for (let i = 0; i < 8; i++) { const x = cols[i] * W, w = (cols[i + 1] - cols[i]) * W, mid = i === 3 || i === 4, base = mid ? 128 : i === 2 || i === 5 ? 84 : 54; let y = -r() * base; while (y < H) { const h = base * (.82 + r() * .4); cell(x, y, w, h); y += h; } } return ctex(c, { color: colour });
  };
  return [keepTex('gatB', () => make(false)), keepTex('gatC', () => make(true))];
}
const weave = () => keepTex('weave', () => { const n = 256, t = normalFrom(n, (x, y) => { const u = (x + 1) * 2, v = (y + 1) * 2, k = (Math.floor(u) + Math.floor(v)) % 2, a = u % 1 - .5, d = v % 1 - .5; return k ? Math.sqrt(Math.max(0, .25 - a * a)) * (1 - d * d * 1.6) : Math.sqrt(Math.max(0, .25 - d * d)) * (1 - a * a * 1.6); }, 22); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 26); return t; });

export function buildStrap(W, M, TX, b) {
  const G = W.byId.strap.g, halves = W.byId.strap.halves; wipe(G); halves.length = 0; const mats = new Set();
  const C = HIDE[b.hide];
  for (const sy of [1, -1]) {
    const h = new THREE.Group(); G.add(h); halves.push([h, sy]);
    const put = (geo, m) => { const q = new THREE.Mesh(geo, m); h.add(q); mats.add(m); return q; };
    if (b.strap === 'alligator' || b.strap === 'calf') {
      const m = M.hide; m.color.copy(lin(C.c)); const [bm, cm] = b.strap === 'alligator' ? gator() : [TX.grain, null]; m.bumpMap = bm; m.bumpScale = b.strap === 'alligator' ? 5 : 1; m.map = cm; if (cm) m.color.multiplyScalar(1.25); m.roughness = b.strap === 'alligator' ? .34 : .55; m.clearcoat = b.strap === 'alligator' ? .5 : .12; m.needsUpdate = true;
      put(sweep(sy, { w: .585, top: u => .028 * (1 - u * u) - .008, th: .13, thin: 1, edge: .05 }), m);
      const N = 25, im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.0072, .04, 3, 8), M.stitch, N * 2), o = new THREE.Object3D(), dk = C.c[0] + C.c[1] + C.c[2] < 1; M.stitch.color.copy(b.strap === 'calf' ? lin(dk ? [.62, .57, .47] : [.3, .3, .3]) : lin(C.c).multiplyScalar(dk ? 2.6 : .5).addScalar(dk ? .02 : 0));
      for (let i = 0; i < N; i++) for (const sx of [1, -1]) { const f = .05 + i / N * 1.42, p = arcP(sy, f, .0); o.position.set(sx * .515 * taper(f), p[0], p[1]); o.rotation.set(-sy * f, 0, 0); o.updateMatrix(); im.setMatrixAt(i * 2 + (sx > 0 ? 0 : 1), o.matrix); } h.add(im); mats.add(M.stitch);
    } else if (b.strap === 'rubber') {
      const m = M.rubber; m.color.copy(lin(C.c)).multiplyScalar(1.15);
      const rib = u => { const a = Math.abs(u); return .006 + (a < .62 ? .026 * Math.pow(Math.abs(Math.cos(a / .62 * Math.PI * 1.5)), .45) : .024) - .012 * u * u; };
      put(sweep(sy, { w: .592, top: rib, th: .14, NU: 96, edge: .05, thin: 1 }), m);
    } else if (b.strap === 'mesh') {
      const m = M.mesh || (M.mesh = M.cB.clone()); m.roughnessMap = m.bumpMap = null; m.normalMap = weave(); m.normalScale = V2(1.2, 1.2); m.userData.f = 'mesh'; put(sweep(sy, { w: .58, top: u => .004, th: .075, edge: .03 }), m);
    } else {
      const five = b.strap === 'link5', pitch = five ? .098 : .124, f0 = -.075, n = Math.ceil((FEND - f0) / pitch), L = pitch * RR * .965;
      const rows = five ? [[-.445, .27, M.cB, .035], [-.215, .155, M.lkP, .06], [0, .235, M.lkP, .06], [.215, .155, M.lkP, .06], [.445, .27, M.cB, .035]] : [[-.405, .345, M.cB, .034], [0, .43, M.lkP, .05], [.405, .345, M.cB, .034]];
      for (const [x, w, m, rad] of rows) {
        const im = new THREE.InstancedMesh(new RoundedBoxGeometry(w, L, .135, 4, rad), m, n), o = new THREE.Object3D(), mid = m === M.lkP;
        for (let i = 0; i < n; i++) { const f = f0 + (i + .5 + (mid && !five ? .0 : 0)) * pitch, t = taper(f), p = arcP(sy, f, -.062 + (mid ? .012 : 0)); o.position.set(x * t, p[0], p[1]); o.rotation.set(-sy * f, 0, 0); o.scale.set(t, 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } h.add(im); mats.add(m);
      }
      // dark core so no light shows between the links
      put(sweep(sy, { w: .55, top: u => -.05, th: .1, NV: 40, NU: 8, edge: .02, f0: -.06 }), M.dark);
    }
  }
  return mats;
}

// caseback lettering, texture radius 1.06
export function engraveTex(line, pale) {
  const S = small() ? 1024 : 2048, [c, g] = cv(S), k = S / 2 / 1.06; g.translate(S / 2, S / 2); g.fillStyle = pale ? 'rgba(226,204,150,.95)' : 'rgba(12,12,14,.85)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const arc = (str, a, size, font, sp, flip) => { g.save(); g.font = font.replace('SIZE', size * k + 'px'); let ws = [...str].map(x => g.measureText(x).width * sp), tot = ws.reduce((x, y) => x + y, 0), lim = 2.5 * .905 * k; if (tot > lim) { g.font = font.replace('SIZE', size * k * lim / tot + 'px'); ws = ws.map(x => x * lim / tot); tot = lim; } let t = a - (flip ? -1 : 1) * tot / (.905 * k) / 2;[...str].forEach((x, i) => { const d = ws[i] / (.905 * k); t += (flip ? -1 : 1) * d / 2; g.save(); g.rotate(flip ? t - Math.PI : t); g.fillText(x, 0, flip ? .905 * k : -.905 * k); g.restore(); t += (flip ? -1 : 1) * d / 2; }); g.restore(); };
  arc('MERIDIAN CHRONO GROUP', 0, .058, `600 SIZE ${SERIF}`, 1.25);
  arc(line || 'YOUR WORDS HERE', Math.PI, line ? .082 : .05, `600 SIZE ${SERIF}`, 1.16, true);
  return ctex(c, { color: true });
}
