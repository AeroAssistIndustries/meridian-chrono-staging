// Meridian Chrono Group: 3D member cards (ChronoClub, Chrono Plus)
import * as THREE from 'three';
import { studio } from './tex.js';

const TAU = Math.PI * 2;
const SERIF = '"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif';
const SANS = 'Archivo,"Helvetica Neue",Arial,sans-serif';
const CW = 3.37, CH = 2.125, CT = .052, CR = .135, BEV = .011, RIM = .014; // card size in scene units (ISO card ratio)
const AW = 2048, AH = 1292;                                                // artboard, all art is drawn in these units
const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const ease = (dt, k) => dt ? 1 - Math.exp(-dt * k) : 1;

export const CARDS = {
  club: { key: 'club', name: 'ChronoClub', word: 'CHRONOCLUB', tier: 'MEMBER', prefix: 'CC', finish: 'Brushed steel' },
  plus: { key: 'plus', name: 'Chrono Plus', word: 'CHRONO PLUS', tier: 'OWNER', prefix: 'CP', finish: 'Black lacquer and gold' },
};

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.scale(w / AW, h / AH); return [c, g]; }
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function tex(c, color) { const t = new THREE.CanvasTexture(c); if (color) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; }
// tracked text: canvas letterSpacing is not in every browser, so place glyphs by hand
function spaced(g, str, x, y, track, align = 'left', maxW = 0) {
  const ch = [...str]; let ws = ch.map(c => g.measureText(c).width), total = ws.reduce((a, b) => a + b, 0) + track * (ch.length - 1), k = 1;
  if (maxW && total > maxW) k = maxW / total;
  g.save(); g.textAlign = 'left'; g.translate(align === 'right' ? x - total * k : align === 'center' ? x - total * k / 2 : x, y); g.scale(k, 1);
  let cx = 0; ch.forEach((c, i) => { g.fillText(c, cx, 0); cx += ws[i] + track; }); g.restore(); return total * k;
}
function arcText(g, str, cx, cy, R, a, track, flip) {
  g.save(); g.translate(cx, cy); g.textAlign = 'center'; g.textBaseline = 'middle';
  const ws = [...str].map(c => g.measureText(c).width + track), total = ws.reduce((x, y) => x + y, 0), d = flip ? -1 : 1; let ang = a - d * total / R / 2;
  [...str].forEach((c, i) => { const w = ws[i] / R; ang += d * w / 2; g.save(); g.rotate(flip ? ang - Math.PI : ang); g.translate(0, flip ? R : -R); g.fillText(c, 0, 0); g.restore(); ang += d * w / 2; });
  g.restore();
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

const LOGO_VB = [6, 8, 388, 162];
const CROWN = ['M183 44h34v5h-34z', 'M183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z'];
async function logoImg(inner, fill) {
  if (!inner) return null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VB.join(' ')}" width="${LOGO_VB[2] * 4}" height="${LOGO_VB[3] * 4}" fill="${fill}">${inner}</svg>`;
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  try { await im.decode(); return im; } catch (_) { return null; }
}
function crown(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-200, -32); CROWN.forEach(d => g.fill(new Path2D(d))); g.beginPath(); g.arc(200, 17.5, 2.2, 0, TAU); g.fill(); g.restore(); }

// ---- artwork -------------------------------------------------------------------------------------------------------
// every element is painted on three sheets at once: colour, surface (G = roughness, B = metalness) and height
function sheets(S) {
  const H = Math.round(S * AH / AW), S2 = Math.max(512, S >> 1), H2 = Math.round(S2 * AH / AW);
  const [cC, gC] = cv(S, H), [cO, gO] = cv(S2, H2), [cB, gB] = cv(S2, H2);
  const put = (fn, col, r, m, h, blur) => {
    if (col != null) { gC.save(); const s = typeof col === 'function' ? col(gC) : col; gC.fillStyle = s; gC.strokeStyle = s; fn(gC, 'c'); gC.restore(); }
    if (r != null) { gO.save(); const s = `rgb(0,${Math.round(r * 255)},${Math.round(m * 255)})`; gO.fillStyle = s; gO.strokeStyle = s; fn(gO, 'o'); gO.restore(); }
    if (h != null) { gB.save(); const v = Math.round(h * 255), s = `rgb(${v},${v},${v})`; gB.fillStyle = s; gB.strokeStyle = s; if (blur) gB.filter = `blur(${blur}px)`; fn(gB, 'b'); gB.restore(); }
  };
  return { cC, cO, cB, gC, gO, gB, put };
}
const goldGrad = (x0, y0, x1, y1) => g => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, '#f3d58a'); q.addColorStop(.35, '#cfa24a'); q.addColorStop(.62, '#ecca78'); q.addColorStop(1, '#a67c2c'); return q; };

function paintBase(L, k) {
  const r = rng(k === 'plus' ? 77 : 31);
  if (k === 'club') {
    L.put(g => g.fillRect(0, 0, AW, AH), g => { const q = g.createLinearGradient(0, 0, AW, AH); q.addColorStop(0, '#93979e'); q.addColorStop(.5, '#7f848b'); q.addColorStop(1, '#8c9097'); return q; }, .44, 1, .5);
    // long horizontal brushing
    for (let i = 0; i < 2600; i++) {
      const y = r() * AH, x = r() * AW * .6 - 100, w = 300 + r() * 1700, a = r(), t = .6 + r() * 1.6;
      L.gC.fillStyle = a > .5 ? `rgba(255,255,255,${.02 + r() * .05})` : `rgba(20,24,30,${.02 + r() * .05})`; L.gC.fillRect(x, y, w, t);
      L.gO.fillStyle = `rgba(0,${a > .5 ? 60 : 130},255,${.10 + r() * .16})`; L.gO.fillRect(x, y, w, t + .6);
      L.gB.fillStyle = `rgba(${a > .5 ? 150 : 106},${a > .5 ? 150 : 106},${a > .5 ? 150 : 106},${.25 + r() * .3})`; L.gB.fillRect(x, y, w, t);
    }
  } else {
    L.put(g => g.fillRect(0, 0, AW, AH), g => { const q = g.createLinearGradient(0, 0, AW, AH); q.addColorStop(0, '#0b0b0d'); q.addColorStop(1, '#050506'); return q; }, .62, 0, .5);
    // Clous de Paris hobnail, tone on tone: felt in the reflections, not printed
    const t = 26, [pc, pg] = [document.createElement('canvas'), null]; pc.width = pc.height = t; const g2 = pc.getContext('2d');
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { const d = 1 - Math.max(Math.abs(x - t / 2 + .5), Math.abs(y - t / 2 + .5)) / (t / 2), v = Math.round(104 + 60 * d); g2.fillStyle = `rgb(${v},${v},${v})`; g2.fillRect(x, y, 1, 1); }
    L.gB.save(); L.gB.rotate(Math.PI / 4); L.gB.fillStyle = L.gB.createPattern(pc, 'repeat'); L.gB.fillRect(-AW, -AW * 2, AW * 4, AW * 4); L.gB.restore();
    const pc2 = document.createElement('canvas'); pc2.width = pc2.height = t; const g3 = pc2.getContext('2d');
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { const d = 1 - Math.max(Math.abs(x - t / 2 + .5), Math.abs(y - t / 2 + .5)) / (t / 2); g3.fillStyle = `rgba(255,255,255,${.035 * d})`; g3.fillRect(x, y, 1, 1); }
    L.gC.save(); L.gC.rotate(Math.PI / 4); L.gC.fillStyle = L.gC.createPattern(pc2, 'repeat'); L.gC.fillRect(-AW, -AW * 2, AW * 4, AW * 4); L.gC.restore();
  }
}

function paintFront(L, k, logo) {
  const plus = k === 'plus', cx = 1716, cy = 800, R = 640;
  const foil = plus ? goldGrad(900, 100, 2048, 1292) : '#f3f4f6', foilR = plus ? .16 : .07;
  const ink = plus ? goldGrad(100, 80, 1100, 1250) : '#0c0d10', inkR = plus ? .18 : .5, inkM = plus ? 1 : .2, inkH = plus ? .66 : .36;
  paintBase(L, k);
  // dial: flat disc first, then sunray guilloche cut into it
  L.put(g => { g.beginPath(); g.arc(cx, cy, R - 66, 0, TAU); g.fill(); }, plus ? '#08080a' : g => { const q = g.createRadialGradient(cx - 200, cy - 260, 60, cx, cy, R); q.addColorStop(0, '#a2a7ad'); q.addColorStop(1, '#777c84'); return q; }, plus ? .4 : .3, plus ? 0 : 1, .47);
  const N = 300;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, hi = i % 2 === 0;
    const w = g => { g.beginPath(); g.moveTo(cx + Math.cos(a0) * 46, cy + Math.sin(a0) * 46); g.lineTo(cx + Math.cos(a0) * (R - 70), cy + Math.sin(a0) * (R - 70)); g.lineTo(cx + Math.cos(a1) * (R - 70), cy + Math.sin(a1) * (R - 70)); g.lineTo(cx + Math.cos(a1) * 46, cy + Math.sin(a1) * 46); g.closePath(); g.fill(); };
    L.put(w, hi ? (plus ? 'rgba(255,255,255,.035)' : 'rgba(255,255,255,.10)') : (plus ? 'rgba(0,0,0,.2)' : 'rgba(10,14,20,.10)'), hi ? (plus ? .2 : .2) : (plus ? .42 : .34), plus ? 0 : 1, hi ? .62 : .36);
  }
  // polished rings and minute track
  L.put(g => { g.lineWidth = 12; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R - 66, 0, TAU); g.stroke(); }, foil, foilR, 1, .78, 1.2);
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * TAU - Math.PI / 2, big = i % 5 === 0, r0 = R - (big ? 54 : 44), r1 = R - 18;
    L.put(g => { g.lineWidth = big ? 9 : 3.5; g.lineCap = 'butt'; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke(); }, ink, inkR, inkM, inkH, .6);
  }
  L.put(g => { g.font = `600 30px ${SANS}`; for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU; arcText(g, String(i * 5).padStart(2, '0'), cx, cy, R - 104, a, 3, false); } }, ink, inkR, inkM, inkH, .5);
  // hands at ten past ten
  const hand = (ang, len, w, tail) => g => { g.save(); g.translate(cx, cy); g.rotate(ang); g.beginPath(); g.moveTo(-w, tail); g.lineTo(-w * .78, -len * .82); g.lineTo(0, -len); g.lineTo(w * .78, -len * .82); g.lineTo(w, tail); g.closePath(); g.fill(); g.restore(); };
  L.put(hand(-56 * Math.PI / 180, R * .42, 15, 70), foil, foilR, 1, .86, 2);
  L.put(hand(49 * Math.PI / 180, R * .66, 11, 96), foil, foilR, 1, .9, 2);
  L.put(hand(-56 * Math.PI / 180, R * .30, 3.2, -60), plus ? '#0a0a0c' : '#1a1c20', .5, .2, .8);
  L.put(hand(49 * Math.PI / 180, R * .52, 2.6, -70), plus ? '#0a0a0c' : '#1a1c20', .5, .2, .84);
  L.put(g => { g.save(); g.translate(cx, cy); g.rotate(205 * Math.PI / 180); g.fillRect(-2.2, -R * .7, 4.4, R * .86); g.restore(); }, plus ? '#f3e0b0' : goldGrad(cx - 300, cy, cx + 300, cy), .2, 1, .94, 1);
  L.put(g => { g.beginPath(); g.arc(cx, cy, 30, 0, TAU); g.fill(); }, foil, foilR, 1, .96, 2.5);
  L.put(g => { g.beginPath(); g.arc(cx, cy, 9, 0, TAU); g.fill(); }, plus ? '#0a0a0c' : goldGrad(cx - 12, cy - 12, cx + 12, cy + 12), .25, plus ? .2 : 1, 1);
  // brand
  if (logo) { const w = 440, h = w * LOGO_VB[3] / LOGO_VB[2]; L.put((g, s) => { if (s === 'c') g.drawImage(logo, 112, 96, w, h); else { g.save(); const [t] = [document.createElement('canvas')]; t.width = 880; t.height = Math.round(880 * LOGO_VB[3] / LOGO_VB[2]); const q = t.getContext('2d'); q.drawImage(logo, 0, 0, t.width, t.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = g.fillStyle; q.fillRect(0, 0, t.width, t.height); g.drawImage(t, 112, 96, w, h); g.restore(); } }, 'x', inkR, inkM, inkH, .5); }
  // programme wordmark
  L.put(g => { g.font = `600 116px ${SERIF}`; g.textBaseline = 'alphabetic'; spaced(g, CARDS[k].word, 116, 742, 12, 'left', 880); }, ink, inkR, inkM, inkH, .8);
  L.put(g => g.fillRect(120, 792, 96, 5), plus ? goldGrad(120, 0, 216, 0) : goldGrad(120, 0, 216, 0), .2, 1, .7, .6);
  L.put(g => { g.font = `600 30px ${SANS}`; g.textBaseline = 'middle'; spaced(g, CARDS[k].tier, 244, 796, 11); }, ink, inkR, inkM, inkH, .4);
  // inset hairline frame
  L.put(g => { g.lineWidth = 3; rr(g, 46, 46, AW - 92, AH - 92, 64); g.stroke(); }, plus ? goldGrad(0, 0, AW, AH) : 'rgba(20,22,26,.55)', plus ? .18 : .4, plus ? 1 : .5, plus ? .64 : .4, .5);
}

function paintBack(L, k, logo) {
  const plus = k === 'plus', cx = 1500, cy = 646, R = 420;
  const ink = plus ? goldGrad(100, 80, 1900, 1250) : '#14161a', inkR = plus ? .2 : .46, inkM = plus ? 1 : .35, inkH = plus ? .64 : .38;
  paintBase(L, k);
  // caseback medallion
  L.put(g => { g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); }, plus ? '#08080a' : '#b9bdc3', plus ? .3 : .3, plus ? 0 : 1, .47);
  for (let i = 0; i < 9; i++) L.put(g => { g.lineWidth = i % 3 === 0 ? 5 : 2; g.beginPath(); g.arc(cx, cy, R - 150 - i * 26, 0, TAU); g.stroke(); }, plus ? 'rgba(210,178,116,.5)' : 'rgba(20,22,26,.4)', plus ? .22 : .4, plus ? 1 : .6, i % 2 ? .4 : .6, .6);
  L.put(g => { g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R - 118, 0, TAU); g.stroke(); }, plus ? goldGrad(cx - R, cy - R, cx + R, cy + R) : '#f3f4f6', plus ? .16 : .08, 1, .78, 1);
  L.put(g => { g.font = `600 44px ${SERIF}`; arcText(g, 'MERIDIAN CHRONO GROUP', cx, cy, R - 60, 0, 12, false); g.font = `600 27px ${SANS}`; arcText(g, 'AUTHENTICATED  ·  SOURCED  ·  BY APPOINTMENT', cx, cy, R - 60, Math.PI, 7, true); }, ink, inkR, inkM, inkH, .5);
  L.put(g => crown(g, cx, cy - 6, 5.2), ink, inkR, inkM, inkH, .8);
  // member services
  L.put(g => { g.textBaseline = 'alphabetic'; g.font = `600 28px ${SANS}`; spaced(g, CARDS[k].word + '  ·  ' + (plus ? 'OWNERS' : 'MEMBERS'), 120, 190, 9); }, ink, inkR, inkM, inkH, .4);
  L.put(g => g.fillRect(120, 220, 96, 5), goldGrad(120, 0, 216, 0), .2, 1, .7, .5);
  L.put(g => {
    g.textBaseline = 'alphabetic'; g.font = `600 58px ${SERIF}`; spaced(g, 'MEMBER SERVICES', 116, 352, 6, 'left', 820);
    g.font = `500 40px ${SANS}`; spaced(g, '+1 (520) 728-4553', 120, 452, 3); spaced(g, 'info@meridianchrono.com', 120, 518, 2); spaced(g, 'meridianchrono.com/club', 120, 584, 2);
    g.font = `400 27px ${SANS}`;
    const lines = plus ? ['Issued to owners of a watch bought from', 'Meridian Chrono Group. Quote your number', 'for private allocation, Chrono Credit and care.'] : ['Free membership. Quote your number for', 'first look at new arrivals and your', 'first-purchase credit.'];
    lines.forEach((t, i) => g.fillText(t, 120, 706 + i * 40));
  }, ink, inkR, inkM, inkH, .4);
  if (logo) { const w = 300, h = w * LOGO_VB[3] / LOGO_VB[2]; L.put((g, s) => { g.save(); const t = document.createElement('canvas'); t.width = 600; t.height = Math.round(600 * LOGO_VB[3] / LOGO_VB[2]); const q = t.getContext('2d'); q.drawImage(logo, 0, 0, t.width, t.height); if (s !== 'c') { q.globalCompositeOperation = 'source-in'; q.fillStyle = g.fillStyle; q.fillRect(0, 0, t.width, t.height); } g.drawImage(t, 114, 1064, w, h); g.restore(); }, 'x', inkR, inkM, inkH, .5); }
  L.put(g => { g.lineWidth = 3; rr(g, 46, 46, AW - 92, AH - 92, 64); g.stroke(); }, plus ? goldGrad(0, 0, AW, AH) : 'rgba(20,22,26,.55)', plus ? .18 : .4, plus ? 1 : .5, plus ? .64 : .4, .5);
}

// personal lines live on their own small sheet so typing a name never repaints the whole card
const PW = 1100, PH = 250, PX = 100, PY = 930;            // region on the artboard (front)
function paintPerson(c, k, p, back) {
  const g = c.getContext('2d'), s = c.width / PW, plus = k === 'plus'; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, PW, PH);
  const col = () => { if (!plus) return '#101216'; const q = g.createLinearGradient(0, 0, PW, PH); q.addColorStop(0, '#f3d58a'); q.addColorStop(.5, '#cfa24a'); q.addColorStop(1, '#ecca78'); return q; };
  const name = (p.name || 'YOUR NAME').toUpperCase().replace(/\s+/g, ' ').trim().slice(0, 34) || 'YOUR NAME', no = ((p.nos && p.nos[k]) || p.no || CARDS[k].prefix + ' ' + String(new Date().getFullYear()).slice(2) + ' 000 000').replace(/ +/g, '  ');
  const draw = (dx, dy, st) => {
    g.fillStyle = st; g.textBaseline = 'alphabetic';
    if (back) { g.font = `600 34px ${SANS}`; spaced(g, name, 20 + dx, 58 + dy, 6, 'left', 760); g.font = `500 30px ${SANS}`; spaced(g, 'NO.  ' + no, 20 + dx, 108 + dy, 5, 'left', 760); return; }
    g.font = `700 62px ${SANS}`; spaced(g, name, 20 + dx, 92 + dy, 9, 'left', 1000);
    g.font = `600 40px ${SANS}`; const w = spaced(g, no, 20 + dx, 176 + dy, 7);
    g.font = `600 27px ${SANS}`; spaced(g, 'SINCE ' + (p.since || new Date().getFullYear()), 20 + dx + w + 56, 173 + dy, 6);
  };
  if (plus) draw(1, 1.6, 'rgba(0,0,0,.4)'); draw(0, 0, col());
}

// ---- geometry ------------------------------------------------------------------------------------------------------
function rrShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s; }
function faceGeo() { const f = BEV + RIM, g = new THREE.ShapeGeometry(rrShape(CW - 2 * f, CH - 2 * f, CR - f), 20), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + CW / 2) / CW, (p.getY(i) + CH / 2) / CH); return g; }
function regionGeo(x, y, w, h) { const g = new THREE.PlaneGeometry(w / AW * CW, h / AH * CH); g.translate((x + w / 2) / AW * CW - CW / 2, CH / 2 - (y + h / 2) / AH * CH, 0); return g; }

async function buildCard(k, S, logoInner, person) {
  const plus = k === 'plus', G = new THREE.Group();
  const logoF = await logoImg(logoInner, plus ? '#e2c98c' : '#14161a');
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rrShape(CW, CH, CR), { depth: CT - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelOffset: -BEV, bevelSegments: 4, curveSegments: 20 }).translate(0, 0, -(CT - 2 * BEV) / 2),
    new THREE.MeshPhysicalMaterial(plus ? { color: 0xd2a650, metalness: 1, roughness: .14 } : { color: 0xe3e6ea, metalness: 1, roughness: .1 }));
  G.add(body);
  const mat = (L, bump) => { const o = tex(L.cO); return new THREE.MeshPhysicalMaterial(Object.assign({ map: tex(L.cC, true), roughnessMap: o, metalnessMap: o, roughness: 1, metalness: 1, bumpMap: bump ? tex(L.cB) : null, bumpScale: plus ? 2.2 : 1.6, envMapIntensity: plus ? .8 : .68 }, plus ? { clearcoat: .26, clearcoatRoughness: .12, specularIntensity: .3 } : { anisotropy: .6, anisotropyRotation: 0 })); };
  const LF = sheets(S); paintFront(LF, k, logoF); const LB = sheets(S); paintBack(LB, k, logoF);
  const fg = faceGeo();
  const front = new THREE.Mesh(fg, mat(LF, true)); front.position.z = CT / 2 + .0006; G.add(front);
  const back = new THREE.Mesh(fg, mat(LB, true)); back.rotation.y = Math.PI; back.position.z = -CT / 2 - .0006; G.add(back);
  // personal overlay, front and back
  const pmat = c => { const t = tex(c, true); return new THREE.MeshPhysicalMaterial(Object.assign({ map: t, emissiveMap: plus ? t : null, emissive: plus ? 0xffffff : 0x000000, emissiveIntensity: plus ? .2 : 0, transparent: true, metalness: plus ? 1 : .35, roughness: plus ? .2 : .6, envMapIntensity: plus ? .8 : .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }, plus ? { clearcoat: .26, clearcoatRoughness: .12 } : {})); };
  const pc = document.createElement('canvas'), pb = document.createElement('canvas'); pc.width = Math.round(S * PW / AW); pc.height = Math.round(pc.width * PH / PW); pb.width = Math.round(S * .8 * PW / AW); pb.height = Math.round(pb.width * PH / PW);
  const pf = new THREE.Mesh(regionGeo(PX, PY, PW, PH), pmat(pc)); pf.position.z = CT / 2 + .0012; G.add(pf);
  const pk = new THREE.Mesh(regionGeo(100, 830, PW * .8, PH * .8), pmat(pb)); pk.rotation.y = Math.PI; pk.position.z = -CT / 2 - .0012; G.add(pk);
  const setPerson = p => { paintPerson(pc, k, p, false); paintPerson(pb, k, p, true); pf.material.map.needsUpdate = true; pk.material.map.needsUpdate = true; };
  setPerson(person);
  return { k, G, setPerson, art: side => (side === 'back' ? LB : LF).cC, mats: [front.material, back.material, body.material] };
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
  let last = performance.now();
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
    stop() { run(false); }, start() { run(true); },
  };
  frame(performance.now(), true); run(true);
  return api;
}
