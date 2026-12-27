// Meridian Chrono Group: 3D member cards (ChronoClub, Chrono Plus)
// v2: built from real parts. A watch dial set into the card (bezel, applied markers, running hands, crystal),
// raised lettering and logo, a raised frame and lines of light. Micro-texture (brushing, hobnail, sunray) stays in maps.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { studio } from './tex.js';
import { lathe } from './geo.js';
import { FONTS } from './glyphs.js';

const TAU = Math.PI * 2;
const SERIF = '"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif';
const SANS = 'Archivo,"Helvetica Neue",Arial,sans-serif';
const CW = 3.37, CH = 2.125, CT = .07, CR = .135, BEV = .014, RIM = .012; // card size in scene units (ISO card ratio)
const F = CT / 2;                                                           // height of the face above the card's centre plane
const AW = 2048, AH = 1292;                                                 // artboard for the maps
const DX = .70, DR = .78, DI = .665;                                        // dial: centre x, bezel outer radius, dial radius
const LX = -1.50;                                                           // left margin of the lettering
const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const ease = (dt, k) => dt ? 1 - Math.exp(-dt * k) : 1;
const ax = x => (x + CW / 2) / CW * AW, ay = y => (CH / 2 - y) / CH * AH, al = l => l / CW * AW;   // card units -> artboard

export const FONTSET = FONTS;
export const CARDS = {
  club: { key: 'club', name: 'ChronoClub', word: 'CHRONOCLUB', lines: ['CHRONO', 'CLUB'], tier: 'MEMBER', prefix: 'CC', finish: 'Brushed steel' },
  plus: { key: 'plus', name: 'Chrono Plus', word: 'CHRONO PLUS', lines: ['CHRONO', 'PLUS'], tier: 'OWNER', prefix: 'CP', finish: 'Black lacquer and gold' },
};

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.scale(w / AW, h / AH); return [c, g]; }
export function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
export function tex(c, color) { const t = new THREE.CanvasTexture(c); if (color) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; }
export function spaced(g, str, x, y, track, align = 'left', maxW = 0) {
  const ch = [...str]; let ws = ch.map(c => g.measureText(c).width), total = ws.reduce((a, b) => a + b, 0) + track * (ch.length - 1), k = 1;
  if (maxW && total > maxW) k = maxW / total;
  g.save(); g.textAlign = 'left'; g.translate(align === 'right' ? x - total * k : align === 'center' ? x - total * k / 2 : x, y); g.scale(k, 1);
  let cx = 0; ch.forEach((c, i) => { g.fillText(c, cx, 0); cx += ws[i] + track; }); g.restore(); return total * k;
}
export const goldGrad = (x0, y0, x1, y1) => g => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, '#f3d58a'); q.addColorStop(.35, '#cfa24a'); q.addColorStop(.62, '#ecca78'); q.addColorStop(1, '#a67c2c'); return q; };

// ---- maps ----------------------------------------------------------------------------------------------------------
// each sheet set is colour, surface (G = roughness, B = metalness) and height, painted together
export function sheets(S) {
  const H = Math.round(S * AH / AW), S2 = Math.max(512, S >> 1), H2 = Math.round(S2 * AH / AW);
  const [cC, gC] = cv(S, H), [cO, gO] = cv(S2, H2), [cB, gB] = cv(S2, H2);
  const put = (fn, col, r, m, h, blur) => {
    if (col != null) { gC.save(); const s = typeof col === 'function' ? col(gC) : col; gC.fillStyle = s; gC.strokeStyle = s; fn(gC, 'c'); gC.restore(); }
    if (r != null) { gO.save(); const s = `rgb(0,${Math.round(r * 255)},${Math.round(m * 255)})`; gO.fillStyle = s; gO.strokeStyle = s; fn(gO, 'o'); gO.restore(); }
    if (h != null) { gB.save(); const v = Math.round(h * 255), s = `rgb(${v},${v},${v})`; gB.fillStyle = s; gB.strokeStyle = s; if (blur) gB.filter = `blur(${blur}px)`; fn(gB, 'b'); gB.restore(); }
  };
  return { cC, cO, cB, gC, gO, gB, put };
}
export function paintBase(L, k) {
  const r = rng(k === 'plus' ? 77 : 31);
  if (k === 'club') {
    L.put(g => g.fillRect(0, 0, AW, AH), g => { const q = g.createLinearGradient(0, 0, AW, AH); q.addColorStop(0, '#93979e'); q.addColorStop(.5, '#7f848b'); q.addColorStop(1, '#8c9097'); return q; }, .44, 1, .5);
    for (let i = 0; i < 2600; i++) {
      const y = r() * AH, x = r() * AW * .6 - 100, w = 300 + r() * 1700, a = r(), t = .6 + r() * 1.6;
      L.gC.fillStyle = a > .5 ? `rgba(255,255,255,${.02 + r() * .05})` : `rgba(20,24,30,${.02 + r() * .05})`; L.gC.fillRect(x, y, w, t);
      L.gO.fillStyle = `rgba(0,${a > .5 ? 60 : 130},255,${.10 + r() * .16})`; L.gO.fillRect(x, y, w, t + .6);
      L.gB.fillStyle = `rgba(${a > .5 ? 150 : 106},${a > .5 ? 150 : 106},${a > .5 ? 150 : 106},${.25 + r() * .3})`; L.gB.fillRect(x, y, w, t);
    }
  } else {
    L.put(g => g.fillRect(0, 0, AW, AH), g => { const q = g.createLinearGradient(0, 0, AW, AH); q.addColorStop(0, '#0b0b0d'); q.addColorStop(1, '#050506'); return q; }, .62, 0, .5);
    const t = 26, pc = document.createElement('canvas'); pc.width = pc.height = t; const g2 = pc.getContext('2d');
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { const d = 1 - Math.max(Math.abs(x - t / 2 + .5), Math.abs(y - t / 2 + .5)) / (t / 2), v = Math.round(104 + 60 * d); g2.fillStyle = `rgb(${v},${v},${v})`; g2.fillRect(x, y, 1, 1); }
    L.gB.save(); L.gB.rotate(Math.PI / 4); L.gB.fillStyle = L.gB.createPattern(pc, 'repeat'); L.gB.fillRect(-AW, -AW * 2, AW * 4, AW * 4); L.gB.restore();
    const pc2 = document.createElement('canvas'); pc2.width = pc2.height = t; const g3 = pc2.getContext('2d');
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { const d = 1 - Math.max(Math.abs(x - t / 2 + .5), Math.abs(y - t / 2 + .5)) / (t / 2); g3.fillStyle = `rgba(255,255,255,${.035 * d})`; g3.fillRect(x, y, 1, 1); }
    L.gC.save(); L.gC.rotate(Math.PI / 4); L.gC.fillStyle = L.gC.createPattern(pc2, 'repeat'); L.gC.fillRect(-AW, -AW * 2, AW * 4, AW * 4); L.gC.restore();
  }
}
// soft contact shadow where a raised part meets the face: it is what makes relief read as relief
export function shade(L, fn, blur, a) { const g = L.gC; g.save(); g.filter = `blur(${blur}px)`; g.globalAlpha = a; g.fillStyle = g.strokeStyle = '#000'; g.translate(3, 5); fn(g); g.restore(); }
function paintFace(L, k, back) {
  paintBase(L, k); const plus = k === 'plus', a = plus ? .75 : .42, cx = ax(back ? -DX : DX), cy = ay(0);
  shade(L, g => { g.lineWidth = al(.09); g.beginPath(); g.arc(cx, cy, al(DR + .005), 0, TAU); g.stroke(); }, 16, a);
  if (!back) {
    shade(L, g => { g.textBaseline = 'alphabetic'; g.font = `600 ${al(.215)}px ${SERIF}`; CARDS[k].lines.forEach((t, i) => spaced(g, t, ax(LX), ay(.03 - i * .275), al(.215 * .06))); }, 7, a * .8);
  } else {
    // printed lines: contact details and what the card is
    const ink = plus ? goldGrad(100, 80, 1900, 1250) : '#0c0d10';
    L.put(g => {
      g.textBaseline = 'alphabetic'; g.font = `500 37px ${SANS}`; const x = ax(.2);
      spaced(g, '+1 (520) 728-4553', x, ay(.26), 3); spaced(g, 'info@meridianchrono.com', x, ay(.14), 2); spaced(g, 'meridianchrono.com/club', x, ay(.02), 2);
      g.font = `400 25px ${SANS}`;
      (plus ? ['Issued to owners of a watch bought from', 'Meridian Chrono Group. Quote your number for', 'first call, Chrono Credit and care.'] : ['Free membership. Quote your number for', 'first look at new arrivals and your', 'first-purchase credit.']).forEach((t, i) => g.fillText(t, x, ay(-.17) + i * 37));
    }, ink, plus ? .2 : .5, plus ? 1 : .2, plus ? .62 : .4, .4);
  }
}
// the dial: sunray cut, printed minute track and signature
export function paintDial(k, S, o = {}) {
  const plus = k === 'plus', mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.scale(S / 1000, S / 1000); return [c, g]; };
  const [cC, gC] = mk(), [cO, gO] = mk(), [cB, gB] = mk(), c0 = 500, R = 500;
  const all = fn => [gC, gO, gB].forEach((g, i) => fn(g, i));
  gC.fillStyle = o.base || (plus ? '#0d0d10' : '#12284f'); gC.fillRect(0, 0, 1000, 1000); gO.fillStyle = 'rgb(0,92,255)'; gO.fillRect(0, 0, 1000, 1000); gB.fillStyle = 'rgb(128,128,128)'; gB.fillRect(0, 0, 1000, 1000);
  const N = 240;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, hi = i % 2 === 0;
    all((g, j) => { g.fillStyle = j === 0 ? (hi ? (plus ? 'rgba(255,240,205,.05)' : 'rgba(255,255,255,.07)') : 'rgba(0,0,0,.16)') : j === 1 ? `rgb(0,${hi ? 84 : 132},255)` : (hi ? 'rgb(162,162,162)' : 'rgb(94,94,94)'); g.beginPath(); g.moveTo(c0 + Math.cos(a0) * 30, c0 + Math.sin(a0) * 30); g.lineTo(c0 + Math.cos(a0) * R, c0 + Math.sin(a0) * R); g.lineTo(c0 + Math.cos(a1) * R, c0 + Math.sin(a1) * R); g.lineTo(c0 + Math.cos(a1) * 30, c0 + Math.sin(a1) * 30); g.closePath(); g.fill(); });
  }
  // shade under the bezel lip and a soft vignette
  { const q = gC.createRadialGradient(c0, c0, R * .55, c0, c0, R); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.86, 'rgba(0,0,0,.12)'); q.addColorStop(1, 'rgba(0,0,0,.6)'); gC.fillStyle = q; gC.fillRect(0, 0, 1000, 1000); }
  const pc = plus ? '#e7c983' : '#e9ebef', print = fn => { gC.save(); gC.fillStyle = gC.strokeStyle = pc; fn(gC); gC.restore(); gO.save(); gO.fillStyle = gO.strokeStyle = plus ? 'rgb(0,60,255)' : 'rgb(0,150,40)'; fn(gO); gO.restore(); gB.save(); gB.fillStyle = gB.strokeStyle = 'rgb(150,150,150)'; fn(gB); gB.restore(); };
  if (!o.plain) {
  print(g => { g.lineWidth = 2.2; g.beginPath(); g.arc(c0, c0, R * .945, 0, TAU); g.stroke(); for (let i = 0; i < 60; i++) { if (i % 5 === 0) continue; const a = i / 60 * TAU; g.lineWidth = 2.4; g.beginPath(); g.moveTo(c0 + Math.cos(a) * R * .9, c0 + Math.sin(a) * R * .9); g.lineTo(c0 + Math.cos(a) * R * .945, c0 + Math.sin(a) * R * .945); g.stroke(); } });
  print(g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 44px ${SERIF}`; spaced(g, 'MERIDIAN', c0, c0 - 188, 7, 'center'); g.font = `600 17px ${SANS}`; spaced(g, 'CHRONO GROUP', c0, c0 - 150, 7, 'center'); g.font = `600 19px ${SANS}`; spaced(g, CARDS[k].word, c0, c0 + 196, 8, 'center'); g.font = `500 14px ${SANS}`; spaced(g, CARDS[k].tier, c0, c0 + 226, 7, 'center'); });
  }
  const om = tex(cO);
  return new THREE.MeshPhysicalMaterial({ map: tex(cC, true), roughnessMap: om, metalnessMap: om, bumpMap: tex(cB), bumpScale: 1.5, roughness: 1, metalness: 1, envMapIntensity: plus ? .8 : .72 });
}

// ---- lettering and logo as geometry ---------------------------------------------------------------------------------
const svg = new SVGLoader(), GC = {};
export const shapesOf = markup => { const out = []; svg.parse(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`).paths.forEach(p => out.push(...p.toShapes())); return out; };
const solid = g => { const n = g.index ? g.toNonIndexed() : g; n.clearGroups(); if (!n.attributes.uv) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; };
export const join = gs => { gs = gs.filter(Boolean).map(solid); if (!gs.length) return null; return gs.length === 1 ? gs[0] : mergeGeometries(gs, false); };
export function extrude(shapes, depth, bevel, curve) { const g = new THREE.ExtrudeGeometry(shapes, { depth: Math.max(depth - bevel, 1e-4), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * .75, bevelOffset: -bevel * .75, bevelSegments: 1, curveSegments: curve }); g.translate(0, 0, 0); return g; }
function glyph(font, ch, dU, bU, curve) {
  const key = font + ch + '|' + dU + '|' + bU + '|' + curve; if (GC[key] !== undefined) return GC[key];
  const g = FONTS[font].g[ch]; if (!g || !g[1]) return GC[key] = null;
  return GC[key] = extrude(shapesOf(`<path d="${g[1]}"/>`), dU, bU, curve);
}
export const canSet = (str, font = 'ar') => [...str].every(ch => ch === ' ' || FONTS[font].g[ch]);
function layout(str, font, em, o) { const Fo = FONTS[font], track = (o.track || 0) * Fo.u, it = []; let x = 0; for (const ch of str) { const g = Fo.g[ch]; if (!g) { x += Fo.u * .3 + track; continue; } it.push([ch, x, g[0]]); x += g[0] + track; } const w = Math.max(0, x - track); let k = em / Fo.u; if (o.maxW && w * k > o.maxW) k = o.maxW / w; return { it, w, k, q: v => Math.max(2, Math.round(v / k / 2) * 2) }; }
// straight line of raised text; origin at the left end of the baseline
export function text(str, font, em, o = {}) {
  const L = layout(str, font, em, o), dU = L.q(o.depth || .008), bU = L.q(o.bevel === undefined ? .0022 : o.bevel), gs = [];
  for (const [ch, gx] of L.it) { const g = glyph(font, ch, dU, bU, o.curve || 4); if (g) gs.push(g.clone().translate(gx, 0, 0)); }
  const m = join(gs); if (!m) return null; m.scale(L.k, L.k, L.k); const W = L.w * L.k; m.translate((o.x || 0) - (o.align === 'right' ? W : o.align === 'center' ? W / 2 : 0), o.y || 0, o.z || 0); m.userData.w = W; return m;
}
// text on a circle; top = reads clockwise over the top, bottom = reads left to right along the bottom
export function arc(str, font, em, R, o = {}) {
  const L = layout(str, font, em, o), dU = L.q(o.depth || .008), bU = L.q(o.bevel === undefined ? .002 : o.bevel), gs = [], tot = L.w * L.k / R, bottom = !!o.bottom;
  for (const [ch, gx, adv] of L.it) {
    const g = glyph(font, ch, dU, bU, o.curve || 4); if (!g) continue; const th = -tot / 2 + (gx + adv / 2) * L.k / R, c = g.clone().translate(-adv / 2, 0, 0).scale(L.k, L.k, L.k);
    c.translate(0, bottom ? -R : R, 0).rotateZ(bottom ? th : -th); gs.push(c);
  }
  const m = join(gs); if (m) m.translate(o.x || 0, o.y || 0, o.z || 0); return m;
}
export const CROWN = '<path d="M183 44h34v5h-34z"/><path d="M183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z"/><circle cx="200" cy="17.5" r="2.2"/>';
// an SVG mark (y down) as a raised part, scaled to a width; origin at its centre
export function mark(inner, width, depth, bevel, curve = 4) {
  const sh = shapesOf(`<g transform="scale(1,-1)">${inner}</g>`); if (!sh.length) return null;
  const b = new THREE.Box2(); sh.forEach(s => s.getPoints(4).forEach(p => b.expandByPoint(p))); const k = width / (b.max.x - b.min.x);
  const g = extrude(sh, depth / k, bevel / k, curve); g.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0).scale(k, k, k); g.userData.h = (b.max.y - b.min.y) * k; return g;
}

// ---- parts ---------------------------------------------------------------------------------------------------------
export function rrShape(w, h, r, cls = THREE.Shape) { const s = new cls(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s; }
export function faceGeo() { const f = BEV + RIM, g = new THREE.ShapeGeometry(rrShape(CW - 2 * f, CH - 2 * f, CR - f), 20), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + CW / 2) / CW, (p.getY(i) + CH / 2) / CH); return g; }
function regionGeo(x, y, w, h) { const g = new THREE.PlaneGeometry(w / AW * CW, h / AH * CH); g.translate((x + w / 2) / AW * CW - CW / 2, CH / 2 - (y + h / 2) / AH * CH, 0); return g; }
// fluted bezel: ridges running across a sloped band, each a pair of flat facets that flash as the card turns
export function flutes(N, r1, z1, r0, z0, h) {
  const pos = [], nor = [], v = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z], n = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
  const tri = (a, b, c) => { A.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); B.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]); n.crossVectors(A, B).normalize(); pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) nor.push(n.x, n.y, n.z); };
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, am = (i + .5) / N * TAU, a1 = (i + 1) / N * TAU;
    const o0 = v(r1, a0, z1), om = v(r1, am, z1 + h), o1 = v(r1, a1, z1), i0 = v(r0, a0, z0), im = v(r0, am, z0 + h * .55), i1 = v(r0, a1, z0);
    tri(o0, om, im); tri(o0, im, i0); tri(om, o1, i1); tri(om, i1, im);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
}
export const poly = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
// glow drawn once on a small sheet: a ring or a line of light with a soft fall-off
function glowTex(ring) { const c = document.createElement('canvas'); c.width = ring ? 512 : 512; c.height = ring ? 512 : 64; const g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineCap = 'round'; const draw = (w, b, a) => { g.save(); g.filter = `blur(${b}px)`; g.globalAlpha = a; g.lineWidth = w; g.beginPath(); if (ring) g.arc(256, 256, 214, 0, TAU); else { g.moveTo(40, 32); g.lineTo(472, 32); } g.stroke(); g.restore(); }; draw(26, 14, .5); draw(10, 6, .7); draw(3, 1.2, 1); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
let GT = null;

async function buildCard(k, S, logoInner, person) {
  const plus = k === 'plus', G = new THREE.Group(), P = THREE.MeshPhysicalMaterial;
  GT = GT || { ring: glowTex(true), line: glowTex(false) };
  // materials
  const steel = { color: 0xe6e9ed, metalness: 1, roughness: .09 }, gold = { color: 0xd4a84f, metalness: 1, roughness: .13 };
  const M = {
    edge: new P(plus ? gold : steel),
    trim: new P(plus ? gold : steel),                                                              // frame, bezel, markers, hands
    relief: new P(plus ? Object.assign({}, gold, { roughness: .16, emissive: 0x4a3510, emissiveIntensity: .55 }) : { color: 0x101114, metalness: 1, roughness: .24 }), // lettering and logo: gold, or black chrome on steel
    hand: new P(plus ? { color: 0xdcb25a, metalness: 1, roughness: .26, emissive: 0x3a2a0c, emissiveIntensity: .5 } : { color: 0xf2f4f7, metalness: 1, roughness: .3 }),          // hands and markers: satin, so they read at every angle
    enamel: new P({ color: 0x0a0a0b, metalness: .7, roughness: .28 }),                                // black on the gold caseback
    second: new P({ color: plus ? 0xf4ead2 : 0xd4a84f, metalness: 1, roughness: .16 }),
    glass: new P({ color: 0x000000, metalness: 0, roughness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .17, emissive: new THREE.Color(.002, .003, .005) }),
    light: new THREE.MeshBasicMaterial({ color: plus ? 0xffdf9a : 0xfff4dc, toneMapped: false }),
    glowR: new THREE.MeshBasicMaterial({ map: GT.ring, color: plus ? 0xffc45e : 0xffe9c2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: plus ? .85 : .5 }),
    glowL: new THREE.MeshBasicMaterial({ map: GT.line, color: plus ? 0xffc45e : 0xffe9c2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: plus ? .9 : .55 }),
    dial: paintDial(k, S >= 2048 ? 1024 : 512),
  };
  const fmat = L => { const o = tex(L.cO); return new P(Object.assign({ map: tex(L.cC, true), roughnessMap: o, metalnessMap: o, roughness: 1, metalness: 1, bumpMap: tex(L.cB), bumpScale: plus ? 2.2 : 1.6, envMapIntensity: plus ? .8 : .68 }, plus ? { clearcoat: .26, clearcoatRoughness: .12, specularIntensity: .3 } : { anisotropy: .6, anisotropyRotation: 0 })); };
  const LF = sheets(S); paintFace(LF, k, false); const LB = sheets(S); paintFace(LB, k, true);
  // body and the two faces
  G.add(new THREE.Mesh(new THREE.ExtrudeGeometry(rrShape(CW, CH, CR), { depth: CT - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelOffset: -BEV, bevelSegments: 4, curveSegments: 20 }).translate(0, 0, -(CT - 2 * BEV) / 2), M.edge));
  const fg = faceGeo(), front = new THREE.Group(), back = new THREE.Group(); back.rotation.y = Math.PI; G.add(front, back);
  const fm = new THREE.Mesh(fg, fmat(LF)); fm.position.z = F + .0005; front.add(fm);
  const bm = new THREE.Mesh(fg, fmat(LB)); bm.position.z = F + .0005; back.add(bm);
  const put = (side, geo, mat, z = F) => { if (!geo) return null; const m = new THREE.Mesh(geo, mat); m.position.z = z; side.add(m); return m; };
  const frame = () => { const s = rrShape(CW - .15, CH - .15, CR - .04); s.holes.push(rrShape(CW - .178, CH - .178, CR - .054, THREE.Path)); return extrude(s, .006, .002, 16); };
  const lightRing = (side, x, R) => { put(side, new THREE.RingGeometry(R, R + .009, 128).translate(x, 0, 0), M.light, F + .0016); const s = R / 214 * 256 * 2; const g = put(side, new THREE.PlaneGeometry(s, s).translate(x, 0, 0), M.glowR, F + .0012); g.renderOrder = 4; };
  const lightLine = (side, x0, x1, y) => { put(side, new THREE.PlaneGeometry(x1 - x0, .007).translate((x0 + x1) / 2, y, 0), M.light, F + .0016); const w = (x1 - x0) / 432 * 512; const g = put(side, new THREE.PlaneGeometry(w, w / 8).translate((x0 + x1) / 2, y, 0), M.glowL, F + .0012); g.renderOrder = 4; };

  // ---- front: the dial ----
  put(front, new THREE.CircleGeometry(DI, 96).translate(DX, 0, 0), M.dial, F + .006);
  const trimF = [frame()];
  // bezel
  if (plus) { trimF.push(lathe([[DR, 0], [DR, .026], [DR - .012, .03]], { segs: 144 }), flutes(72, DR - .012, .03, DR - .082, .05, .011), lathe([[DR - .082, .05], [DI + .012, .05], [DI, .042], [DI, .004]], { segs: 144 })); }
  else { trimF.push(lathe([[DR, 0], [DR, .02], [DR - .01, .03], [DR - .05, .046], [DR - .062, .046], [DR - .066, .04], [DR - .074, .04], [DR - .078, .05], [DI + .012, .05], [DI, .042], [DI, .004]], { segs: 144 })); }
  // applied markers: batons, a double at twelve
  const bat = (a, w, l) => { const g = extrude(poly([[-w / 2, 0], [w / 2, 0], [w / 2, l], [-w / 2, l]]), .016, .0045, 2); g.translate(0, DI * .9 - l, .006).rotateZ(-a); return g; };
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; if (i === 0) { trimF.push(bat(a, .03, .15).translate(-.024, 0, 0), bat(a, .03, .15).translate(.024, 0, 0)); } else trimF.push(bat(a, i % 3 === 0 ? .036 : .028, i % 3 === 0 ? .15 : .12)); }
  // bezel + markers were built around the origin: move those to the dial centre; the frame stays put
  const nb0 = plus ? 4 : 2, bez = join(trimF.slice(1, nb0)).translate(DX, 0, 0), mks = join(trimF.slice(nb0)).translate(DX, 0, 0); put(front, join([trimF[0], bez]), M.trim); put(front, mks, M.hand);
  // hands, on their own pivots so they can run
  const H = {}; const hand = (name, shape, depth, z, mat) => { const p = new THREE.Group(); p.position.set(DX, 0, F + z); p.add(new THREE.Mesh(extrude(shape, depth, depth * .48, 2), mat)); front.add(p); H[name] = p; };
  hand('h', poly([[0, -.07], [.04, 0], [0, .36], [-.04, 0]]), .012, .024, M.hand);
  hand('m', poly([[0, -.085], [.03, 0], [0, .545], [-.03, 0]]), .011, .033, M.hand);
  { const p = new THREE.Group(); p.position.set(DX, 0, F + .043); const s = poly([[-.0045, -.15], [.0045, -.15], [.0028, .575], [-.0028, .575]]); p.add(new THREE.Mesh(join([extrude(s, .004, .001, 2), new THREE.CylinderGeometry(.022, .022, .004, 24).rotateX(Math.PI / 2).translate(0, -.105, .002)]), M.second)); front.add(p); H.s = p; }
  put(front, lathe([[0, .012], [.022, .011], [.036, .006], [.04, 0]], { segs: 32, smooth: true }).translate(DX, 0, 0), M.trim, F + .046);
  // crystal: a low dome that only adds reflections
  { const m = put(front, lathe([[DI, .043], [DI * .8, .051], [DI * .5, .056], [DI * .2, .058], [0, .0585]], { segs: 96, smooth: true }).translate(DX, 0, 0), M.glass); m.renderOrder = 10; }
  lightRing(front, DX, DR + .016);
  // ---- front: lettering ----
  const relF = [];
  if (logoInner) { const g = mark(logoInner, .66, .011, .003, 3); if (g) relF.push(g.translate(LX + .33, .80 - g.userData.h / 2, 0)); }
  CARDS[k].lines.forEach((t, i) => relF.push(text(t, 'cz', .215, { x: LX, y: .03 - i * .275, track: .06, depth: .013, bevel: .0035, curve: 5 })));
  relF.push(text(CARDS[k].tier, 'ar6', .052, { x: LX + .2, y: -.43, track: .3, depth: .005, bevel: .0012, curve: 2 }));
  put(front, join(relF), M.relief);
  lightLine(front, LX, LX + .15, -.41);

  // ---- back: caseback medallion, services ----
  const BX = -DX, RB = .74, trimB = [frame()];
  const steps = [[RB, 0], [RB, .022], [RB - .012, .03], [RB - .05, .03], [RB - .056, .024], [RB - .2, .024], [RB - .206, .016]];
  for (let r = RB - .206; r > .27; r -= .034) steps.push([r - .017, .009], [r - .034, .016]);
  steps.push([.24, .02], [.228, .026], [0, .026]);
  trimB.push(lathe(steps, { segs: 144 }).translate(BX, 0, 0));
  put(back, join(trimB), M.trim);
  const relB = [], medB = [];
  { const g = mark(CROWN, .3, .022, .005, 4); if (g) medB.push(g.translate(BX, .004, .026)); }
  medB.push(arc('MERIDIAN CHRONO GROUP', 'cz', .083, RB - .168, { x: BX, track: .16, depth: .009, bevel: .002, z: .024, curve: 3 }));
  medB.push(arc('AUTHENTICATED · SOURCED · BY APPOINTMENT', 'ar6', .042, RB - .128, { x: BX, bottom: true, track: .2, depth: .006, bevel: .0012, z: .024, curve: 2 }));
  relB.push(text(CARDS[k].word + '  ·  ' + (plus ? 'OWNERS' : 'MEMBERS'), 'ar6', .05, { x: .2, y: .74, track: .28, depth: .005, bevel: .0012, curve: 2 }));
  relB.push(text('MEMBER SERVICES', 'cz', .118, { x: .2, y: .48, track: .05, depth: .009, bevel: .0025, maxW: 1.28, curve: 4 }));
  put(back, join(relB), M.relief); put(back, join(medB), plus ? M.enamel : M.relief);
  lightRing(back, BX, RB + .016); lightLine(back, .2, .35, .665);

  // ---- the member's lines: raised when the name can be set in the card's type, printed otherwise ----
  const pmat = c => { const t = tex(c, true); return new P({ map: t, emissiveMap: plus ? t : null, emissive: plus ? 0xffffff : 0x000000, emissiveIntensity: plus ? .2 : 0, transparent: true, metalness: plus ? 1 : .35, roughness: plus ? .2 : .6, envMapIntensity: plus ? .8 : .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }); };
  const pc = document.createElement('canvas'); pc.width = 1024; pc.height = 256; const pcb = document.createElement('canvas'); pcb.width = 1024; pcb.height = 256;
  const pf = new THREE.Mesh(new THREE.PlaneGeometry(1.32, .33).translate(LX + .66, -.74, 0), pmat(pc)); pf.position.z = F + .0014; front.add(pf);
  const pk = new THREE.Mesh(new THREE.PlaneGeometry(1.32, .33).translate(.2 + .66, -.72, 0), pmat(pcb)); pk.position.z = F + .0014; back.add(pk);
  const printed = (c, p, name, no, since) => { const g = c.getContext('2d'); g.clearRect(0, 0, 1024, 256); const q = g.createLinearGradient(0, 0, 1024, 256); q.addColorStop(0, '#f3d58a'); q.addColorStop(.5, '#cfa24a'); q.addColorStop(1, '#ecca78'); g.fillStyle = plus ? q : '#101216'; g.textBaseline = 'alphabetic'; g.font = `700 78px ${SANS}`; spaced(g, name, 0, 96, 8, 'left', 1010); g.font = `600 50px ${SANS}`; const w = spaced(g, no, 0, 196, 8); g.font = `600 32px ${SANS}`; spaced(g, since, w + 52, 192, 6); };
  let nf = null, nb = null;
  const setPerson = p => {
    const name = ((p.name || '').toUpperCase().replace(/\s+/g, ' ').trim().slice(0, 34)) || 'YOUR NAME', no = ((p.nos && p.nos[k]) || p.no || CARDS[k].prefix + ' ' + String(new Date().getFullYear()).slice(2) + ' 000 000').toUpperCase().replace(/ +/g, '  '), since = 'SINCE ' + (String(p.since || new Date().getFullYear()).replace(/[^0-9]/g, '').slice(0, 4) || new Date().getFullYear());
    [nf, nb].forEach(m => { if (m) { m.parent.remove(m); m.geometry.dispose(); } }); nf = nb = null;
    const ok = canSet(name, 'ar') && canSet(no, 'ar6'); pf.visible = pk.visible = !ok;
    if (!ok) { printed(pc, p, name, no, since); printed(pcb, p, name, no, since); pf.material.map.needsUpdate = pk.material.map.needsUpdate = true; return; }
    const lines = (x, y, sc) => { const a = text(name, 'ar', .104 * sc, { x, y, track: .13, depth: .008, bevel: .002, maxW: 1.3, curve: 3 }), b = text(no, 'ar6', .07 * sc, { x, y: y - .17 * sc, track: .16, depth: .006, bevel: .0016, curve: 3 }); const c = text(since, 'ar6', .043 * sc, { x: x + (b ? b.userData.w : 0) + .09 * sc, y: y - .168 * sc, track: .2, depth: .004, bevel: .001, curve: 2 }); return join([a, b, c]); };
    nf = put(front, lines(LX, -.66, 1), M.relief); nb = put(back, lines(.2, -.62, .78), M.relief);
  };
  setPerson(person);
  // hands: 0 = twelve o'clock, clockwise
  const time = (h, m, s) => { H.h.rotation.z = -((h % 12) + m / 60) / 12 * TAU; H.m.rotation.z = -(m + s / 60) / 60 * TAU; H.s.rotation.z = -s / 60 * TAU; };
  time(10, 9, 36);
  return { k, G, front, back, setPerson, time, art: side => (side === 'back' ? LB : LF).cC };
}

// ---- stage ---------------------------------------------------------------------------------------------------------
export async function mountCards(el, opts = {}) {
  const canvas = el.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = opts.exposure || .92;
  if (document.fonts && document.fonts.load) await Promise.race([Promise.all([document.fonts.load('600 40px Cinzel'), document.fonts.load('600 40px Archivo'), document.fonts.load('500 40px Archivo'), document.fonts.load('400 40px Archivo')]).catch(() => 0), new Promise(r => setTimeout(r, 1500))]);
  const scene = new THREE.Scene(); scene.environment = studio(renderer, { noSparkle: true });
  const cam = new THREE.PerspectiveCamera(22, 1, .1, 100);
  const small = matchMedia('(max-width:760px)').matches && matchMedia('(pointer:coarse)').matches, S = opts.res || (small ? 1024 : 2048);
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const person = Object.assign({ name: '', no: '', since: '' }, opts.person || {});
  const keys = opts.only ? [opts.only] : ['club', 'plus'], C = {};
  for (const k of keys) { C[k] = await buildCard(k, S, opts.logo, person); C[k].G.visible = false; scene.add(C[k].G); C[k].s = null; }
  const key = new THREE.PointLight(0xfff1d6, 0, 0, 2); key.position.set(0, 0, 3); scene.add(key);
  let glow = null, gctx = null;
  if (!opts.noGlow) { glow = document.createElement('canvas'); glow.className = 'h3-glow'; glow.setAttribute('aria-hidden', 'true'); canvas.after(glow); gctx = glow.getContext('2d'); }
  const st = { hot: 0, over: false, sel: keys.includes(opts.card) ? opts.card : keys[0], pair: keys.length > 1 && opts.pair !== false, uy: 0, uyT: 0, up: 0, upT: 0, vy: 0, drag: false, hx: 0, hy: 0, px: 0, py: 0, w: 1, h: 1, seen: true, t: 0, intro: 1, dist: 12 };
  let pr = Math.min(devicePixelRatio || 1, opts.maxDpr || 2);
  function size() { if (st.lock) return; const r = canvas.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height)); if (w === st.w && h === st.h) return; st.w = w; st.h = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  // where each card rests: the chosen one in front, the other fanned behind
  function slot(k) {
    const tall = cam.aspect < 1.15, front = k === st.sel;
    if (!st.pair) return front ? { x: 0, y: 0, z: 0, rx: .1, ry: -.34, rz: -.05, a: 1 } : { x: 0, y: -4, z: -2, rx: .4, ry: -1.2, rz: 0, a: 0 };
    if (front) return tall ? { x: -.12, y: -.62, z: .5, rx: .12, ry: -.3, rz: -.06, a: 1 } : { x: -.62, y: -.2, z: .55, rx: .1, ry: -.36, rz: -.06, a: 1 };
    return tall ? { x: .2, y: .86, z: -1.0, rx: .16, ry: -.44, rz: .09, a: 1 } : { x: 1.02, y: .46, z: -1.25, rx: .14, ry: -.46, rz: .1, a: 1 };
  }
  function fit(dt) {
    const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let need = 0;
    for (const k of keys) { const s = slot(k); if (!s.a) continue; need = Math.max(need, (Math.abs(s.x) + CW * .55) / th + s.z, (Math.abs(s.y) + CH * .7) / tv + s.z); }
    need *= opts.pad || 1.04; st.dist += (need - st.dist) * ease(dt, 5); cam.position.set(0, 0, st.dist); cam.lookAt(0, 0, 0);
  }
  let last = performance.now(); const vz = new THREE.Vector3();
  const rest = () => { keys.forEach(k => { C[k].s = Object.assign({}, slot(k)); }); st.dist = 0; fit(0); };
  function frame(now, force) {
    const dt = force ? 0 : Math.min(.05, Math.max(0, (now - last) / 1000)); last = Math.max(last, now); size();
    if (!C[keys[0]].s) rest(); st.t += dt;
    if (!st.drag) { st.uy += (st.uyT - st.uy) * ease(dt, 6); st.up += (0 - st.up) * ease(dt, 6); }
    st.px += (st.hx - st.px) * ease(dt, 5); st.py += (st.hy - st.py) * ease(dt, 5);
    const sway = reduce || opts.manual ? 0 : sm(st.t / 2.6), q = ease(dt, 4.2);
    keys.forEach((k, i) => {
      const c = C[k], t = slot(k), s = c.s, front = k === st.sel;
      for (const a of ['x', 'y', 'z', 'rx', 'ry', 'rz', 'a']) s[a] += (t[a] - s[a]) * q;
      const ph = i * 1.9, bob = sway * Math.sin(st.t * .7 + ph) * .035;
      c.G.visible = s.a > .02;
      c.G.position.set(s.x, s.y + bob - (1 - sm(st.intro)) * (1.2 + i * .5), s.z);
      c.G.rotation.set(s.rx + sway * .05 * Math.sin(st.t * .43 + ph) + st.py * .08 + (front ? st.up : 0), s.ry + sway * (front ? .2 : .13) * Math.sin(st.t * .52 + ph) + st.px * .16 + (front ? st.uy : 0) + (1 - sm(st.intro)) * (-1.1 - i * .4), s.rz, 'XYZ');
    });
    const fixed = !!(opts.manual || st.lock), now2 = new Date();
    keys.forEach(k => { const c = C[k]; if (!c.G.visible) return; c.G.updateMatrixWorld(); vz.set(0, 0, 1).transformDirection(c.G.matrixWorld); c.front.visible = vz.z > -.14; c.back.visible = vz.z < .14; if (fixed) c.time(10, 9, 36); else c.time(now2.getHours(), now2.getMinutes(), now2.getSeconds() + now2.getMilliseconds() / 1000); });
    st.hot += ((st.over ? 1 : 0) - st.hot) * ease(dt, 4); key.intensity = opts.manual ? 0 : 1.1 * st.hot; key.position.set(st.px * 3.2, -st.py * 2 + .6, 3.4);
    const tt = st.t; if (!reduce && !opts.manual) scene.environmentRotation.set(sway * .05 * Math.sin(tt * .23), sway * (.4 * Math.sin(tt * .29) + .18 * Math.sin(tt * .13)), 0); else scene.environmentRotation.set(0, opts.envYaw || 0, 0);
    fit(dt); renderer.render(scene, cam);
    if (gctx) { const gw = Math.max(2, Math.round(st.w / 5)), gh = Math.max(2, Math.round(st.h / 5)); if (glow.width !== gw || glow.height !== gh) { glow.width = gw; glow.height = gh; } gctx.clearRect(0, 0, gw, gh); gctx.drawImage(canvas, 0, 0, gw, gh); }
  }
  let raf = 0, running = false;
  const loop = now => { raf = requestAnimationFrame(loop); if (!document.hidden && st.seen) frame(now); };
  function run(on) { if (on && !running && !opts.manual) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } else if (!on && running) { running = false; cancelAnimationFrame(raf); } }
  const face = () => (Math.round(st.uyT / Math.PI) % 2 + 2) % 2 ? 'back' : 'front';
  const said = () => { if (opts.onChange) opts.onChange({ card: st.sel, face: face() }); };
  // drag to turn, let go and it settles on the nearer face; a tap flips
  let px = 0, py = 0, moved = 0, pid = null;
  canvas.addEventListener('pointerdown', e => { if (e.button) return; pid = e.pointerId; px = e.clientX; py = e.clientY; moved = 0; st.drag = true; try { canvas.setPointerCapture(pid); } catch (_) { } });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    if (e.pointerType === 'mouse') { st.over = true; st.hx = ((e.clientX - r.left) / r.width - .5) * 2; st.hy = ((e.clientY - r.top) / r.height - .5) * 2; }
    if (!st.drag || e.pointerId !== pid) return; const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    st.uy += dx * .011; if (e.pointerType !== 'touch') st.up = Math.max(-.5, Math.min(.5, st.up + dy * .005));
  });
  const up = e => { if (!st.drag || (e.pointerId !== undefined && e.pointerId !== pid)) return; st.drag = false; if (moved < 6 && e.type === 'pointerup') st.uyT += Math.PI; else st.uyT = Math.round(st.uy / Math.PI) * Math.PI; said(); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', up);
  canvas.addEventListener('pointerleave', () => { st.hx = st.hy = 0; st.over = false; });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { st.seen = es[0].isIntersecting; }, { threshold: .02 }).observe(canvas);
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (!opts.manual) size(); }).observe(canvas);
  const api = {
    state: st, cards: keys, get card() { return st.sel; }, get face() { return face(); },
    select(k) { if (!C[k] || k === st.sel) return; st.sel = k; st.uy = st.uyT = 0; st.up = 0; said(); },
    flip(side) { if (side === undefined) st.uyT += Math.PI; else if (side !== face()) st.uyT += Math.PI; said(); },
    pair(on) { st.pair = !!on && keys.length > 1; },
    person(p) { Object.assign(person, p); keys.forEach(k => C[k].setPerson(person)); },
    set(o) { Object.assign(st, o); if (o.uy !== undefined) st.uyT = o.uy; }, render(now) { frame(now === undefined ? performance.now() : now, true); },
    settle() { rest(); st.uy = st.uyT; },
    // a still at any size, for posters and for cards sent to members
    shot(o = {}) {
      const w0 = st.w, h0 = st.h, p0 = pr, bg = o.bg; const w = o.w || 2400, h = o.h || 1600;
      renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); st.w = w; st.h = h; st.lock = true;
      if (bg) { renderer.setClearColor(new THREE.Color(bg), 1); } const keep = { px: st.px, py: st.py, pair: st.pair }; st.px = st.py = 0; if (o.single) st.pair = false;
      api.settle(); const man = opts.manual; opts.manual = true; frame(performance.now(), true); opts.manual = man;
      const url = canvas.toDataURL(o.type || 'image/png', o.q);
      renderer.setClearColor(0x000000, 0); Object.assign(st, keep); st.lock = false; st.w = -1; size(); api.settle(); frame(performance.now(), true); return url;
    },
    art(k, side) { return C[k] ? C[k].art(side).toDataURL('image/png') : ''; },
    info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; },
    stop() { run(false); }, start() { run(true); },
  };
  frame(performance.now(), true); run(true);
  return api;
}
