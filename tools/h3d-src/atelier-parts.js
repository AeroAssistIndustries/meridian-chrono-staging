// Interchangeable parts for the watch builder: case, bezels, dials, markers, hands, straps, bracelets.
// Units: case radius 1.125. The dial faces +z; 12 o'clock is +y.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TAU, weld, mapped } from './geo.js';

export const SERIF = '"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif';
export const SANS = 'Archivo,"Helvetica Neue",Arial,sans-serif';
export const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: false })]; };
export const rng = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
export const small = () => navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 820;
export const ctex = (c, o = {}) => { const t = new THREE.CanvasTexture(c); if (o.color) t.colorSpace = THREE.SRGBColorSpace; if (o.rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...o.rep); } t.anisotropy = 16; return t; };
export const YZ = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)); // profile (y,z), depth along x
export const lin = c => new THREE.Color().setRGB(c[0], c[1], c[2]);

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
    for (const { mat, order, l } of this.m.values()) { const g = l.length > 1 ? mergeGeometries(l, false) : l[0]; if (l.length > 1) l.forEach(x => x.dispose()); const m = new THREE.Mesh(weld(g, mapped(mat)), mat); m.renderOrder = order; m.castShadow = !!o.cast; m.receiveShadow = !!o.recv; G.add(m); }
    this.m.clear(); return G;
  }
}
export function wipe(G) { for (const c of [...G.children]) { c.traverse(o => { if (o.geometry && !o.userData.keep) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.userData.own) { const m = o.material; ['map', 'normalMap', 'bumpMap'].forEach(k => { if (m[k] && !m[k].userData.shared) m[k].dispose(); }); m.dispose(); } }); G.remove(c); } }
export const split = (g, i) => { const gr = g.groups.find(x => x.materialIndex === i), o = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) { const a = g.attributes[n], s = a.itemSize; o.setAttribute(n, new THREE.Float32BufferAttribute(a.array.slice(gr.start * s, (gr.start + gr.count) * s), s)); } return o; };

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
    stitch: S({ metalness: 0, roughness: .8 }), rubber: P({ metalness: 0, roughness: .6, specularIntensity: .4, envMapIntensity: .45 }),
    gem: S({ color: 0xffffff, metalness: 1, roughness: .02, flatShading: true, }),
    ice: S({ color: 0xffffff, metalness: .92, roughness: .015, flatShading: true, emissive: lin([.08, .088, .105]) }),
    glass: P({ color: 0x000000, metalness: 0, roughness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .5, emissive: lin([.001, .002, .004]) }),
    mesh: null,
  };
  return M;
}
// ---------- dials ----------
const TC = {};
export const keepTex = (k, f) => TC[k] || (TC[k] = (t => { t.userData.shared = true; return t; })(f()));
// tangent-space normal map from a height function h(x,y), x,y in -1..1
export function normalFrom(S, h, amp) {
  const [c, g] = cv(S), im = g.createImageData(S, S), H = new Float32Array(S * S), d = im.data;
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) H[i] = h((x + .5) / S * 2 - 1, 1 - (y + .5) / S * 2);
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
    const l = H[x ? i - 1 : i], r = H[x < S - 1 ? i + 1 : i], u = H[y ? i - S : i], b = H[y < S - 1 ? i + S : i], nx = (l - r) * amp, ny = (b - u) * amp, q = 127.5 / Math.sqrt(nx * nx + ny * ny + 1), j = i * 4;
    d[j] = 127.5 + nx * q; d[j + 1] = 127.5 + ny * q; d[j + 2] = 127.5 + q; d[j + 3] = 255;
  }
  g.putImageData(im, 0, 0); return ctex(c);
}
export const tri = x => 1 - Math.abs(((x % 1) + 1) % 1 * 2 - 1);
export const grooves = () => keepTex('grv', () => normalFrom(512, (x, y) => .5 + .5 * Math.sin(Math.hypot(x, y) * 84), 2.2));
export const shapePlane = (s, z, R, cs = 96) => { const g = new THREE.ShapeGeometry(s, cs), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) / R + 1) / 2, (p.getY(i) / R + 1) / 2); return g.translate(0, 0, z); };

// ---------- straps and bracelets ----------
export const RC = -1.82, RR = 1.75, FEND = 1.5;
export const ARC = { y: 1.2, c: RC, r: RR };
export const arcP = (sy, f, dr = 0, A = ARC) => [sy * (A.y + (A.r + dr) * Math.sin(f)), A.c + (A.r + dr) * Math.cos(f)];
export const taper = f => 1 - .17 * Math.min(1, Math.max(0, f / FEND));
export function sweep(sy, o) { // closed cross-section swept along the wrist curve; u runs across, v along
  const { w, top, th, f0 = -.02, f1 = FEND, NV = 110, NU = 40, edge = .04 } = o, pos = [], uv = [], idx = [], N = NU * 2 + 6;
  const prof = []; for (let i = 0; i <= NU; i++) { const u = -1 + 2 * i / NU, c = Math.min(1, (1 - Math.abs(u)) * w / edge), rd = -edge * (1 - Math.sqrt(Math.max(0, 1 - (1 - c) * (1 - c)))); prof.push([u, top(u) + rd, (u + 1) / 2]); }
  for (let i = NU; i >= 0; i -= 2) { const u = -1 + 2 * i / NU; prof.push([u * .985, -th, (u + 1) / 2]); } prof.push([-1, top(-1) - edge, 0]);
  const n = prof.length; for (let j = 0; j <= NV; j++) { const f = f0 + (f1 - f0) * j / NV, k = taper(f) * w, tk = o.thin ? 1 - .25 * j / NV : 1; for (const [u, d, t] of prof) { const p = arcP(sy, f, d < -.06 ? d * tk : d, o.arc); pos.push(u * k, p[0], p[1]); uv.push(t, (f - f0) / (f1 - f0)); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; sy > 0 ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d); }
  const c0 = pos.length / 3, m = arcP(sy, f0, -th / 2, o.arc); pos.push(0, m[0], m[1]); uv.push(.5, 0); for (let i = 0; i < n - 1; i++) sy > 0 ? idx.push(c0, i + 1, i) : idx.push(c0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return toCreasedNormals(g, .9);
}
export function gator() { // scale plates: broad in the middle, smaller toward the edges
  const make = colour => {
    const W = 768, H = 1536, [c, g] = cv(W, H), r = rng(19); g.fillStyle = colour ? '#4a4a4a' : '#000'; g.fillRect(0, 0, W, H);
    const cols = [0, .075, .165, .285, .5, .715, .835, .925, 1], cell = (x, y, w, h) => {
      const p = 4, rd = Math.min(w, h) * .3; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate((r() - .5) * .05); g.beginPath(); g.roundRect(-w / 2 + p, -h / 2 + p, w - 2 * p, h - 2 * p, rd);
      if (colour) { const v = 205 + r() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.filter = 'blur(3px)'; g.fill(); } else { g.filter = 'blur(6px)'; g.fillStyle = '#fff'; g.fill(); g.filter = 'none'; g.clip(); const q = g.createRadialGradient(0, 0, 0, 0, 0, Math.max(w, h) * .62); q.addColorStop(0, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(110,110,110,.35)'); g.fillStyle = q; g.fillRect(-w, -h, 2 * w, 2 * h); for (let i = 0; i < 5; i++) { g.strokeStyle = `rgba(0,0,0,${r() * .13})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo((r() - .5) * w, -h / 2); g.quadraticCurveTo((r() - .5) * w, 0, (r() - .5) * w, h / 2); g.stroke(); } } g.restore();
    };
    for (let i = 0; i < 8; i++) { const x = cols[i] * W, w = (cols[i + 1] - cols[i]) * W, mid = i === 3 || i === 4, base = mid ? 96 : i === 2 || i === 5 ? 63 : 41; let y = -r() * base; while (y < H) { const h = base * (.82 + r() * .4); cell(x, y, w, h); y += h; } } return ctex(c, { color: colour });
  };
  return [keepTex('gatB', () => make(false)), keepTex('gatC', () => make(true))];
}
// caseback lettering, texture radius 1.06
export function engraveTex(line, pale) {
  const S = 1024, [c, g] = cv(S), k = S / 2 / 1.06; g.translate(S / 2, S / 2); g.fillStyle = pale ? 'rgba(226,204,150,.95)' : 'rgba(12,12,14,.85)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const arc = (str, a, size, font, sp, flip) => { g.save(); g.font = font.replace('SIZE', size * k + 'px'); let ws = [...str].map(x => g.measureText(x).width * sp), tot = ws.reduce((x, y) => x + y, 0), lim = 2.5 * .905 * k; if (tot > lim) { g.font = font.replace('SIZE', size * k * lim / tot + 'px'); ws = ws.map(x => x * lim / tot); tot = lim; } let t = a - (flip ? -1 : 1) * tot / (.905 * k) / 2;[...str].forEach((x, i) => { const d = ws[i] / (.905 * k); t += (flip ? -1 : 1) * d / 2; g.save(); g.rotate(flip ? t - Math.PI : t); g.fillText(x, 0, flip ? .905 * k : -.905 * k); g.restore(); t += (flip ? -1 : 1) * d / 2; }); g.restore(); };
  arc('MERIDIAN CHRONO GROUP', 0, .058, `600 SIZE ${SERIF}`, 1.25);
  arc(line || 'YOUR WORDS HERE', Math.PI, line ? .082 : .05, `600 SIZE ${SERIF}`, 1.16, true);
  return ctex(c, { color: true });
}
