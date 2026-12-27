// Artwork for the member cards people hold: real cards, in millimetres (85.6 x 53.98, 0.8 thick), y down, origin top left.
// Outlined lettering, the scannable code and the sheet a card maker receives. The cards themselves are built in handcards.js.
import QRCode from 'qrcode/lib/core/qrcode.js';
import { FONTS } from './glyphs.js';
export const W = 85.6, H = 53.98, R = 3.18, TAU = Math.PI * 2, URL = 'HTTPS://MERIDIANCHRONO.COM/CLUB/';
export const TIER = { club: { name: 'ChronoClub', word: 'CHRONOCLUB', tier: 'MEMBER', no: 'CC 26 000 118' }, plus: { name: 'Chrono Plus', word: 'CHRONO PLUS', tier: 'OWNER', no: 'CP 26 000 118' } };
const f = v => +v.toFixed(3);
// rewrite a path through scale and shift, everything absolute
export function xf(d, sx, sy, tx, ty) {
  const T = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g); let i = 0, c = '', x = 0, y = 0, mx = 0, my = 0, o = ''; const n = () => +T[i++], P = (a, b) => `${f(a * sx + tx)} ${f(b * sy + ty)}`;
  while (i < T.length) { if (/[a-zA-Z]/.test(T[i])) c = T[i++]; const r = c === c.toLowerCase(), bx = r ? x : 0, by = r ? y : 0;
    switch (c.toUpperCase()) {
      case 'M': x = bx + n(); y = by + n(); mx = x; my = y; o += 'M' + P(x, y); c = r ? 'l' : 'L'; break; case 'L': x = bx + n(); y = by + n(); o += 'L' + P(x, y); break; case 'H': x = bx + n(); o += 'L' + P(x, y); break; case 'V': y = by + n(); o += 'L' + P(x, y); break;
      case 'Q': { const a = bx + n(), b = by + n(); x = bx + n(); y = by + n(); o += `Q${P(a, b)} ${P(x, y)}`; break; } case 'C': { const a = bx + n(), b = by + n(), e = bx + n(), g = by + n(); x = bx + n(); y = by + n(); o += `C${P(a, b)} ${P(e, g)} ${P(x, y)}`; break; }
      case 'Z': o += 'Z'; x = mx; y = my; break; default: throw Error('path ' + c); } }
  return o;
}
// words as outlines, so no font is needed to make the card
export function words(str, font, cap, x, y, o = {}) {
  const F = FONTS[font], tr = (o.track || 0) * F.u, it = []; let w = 0; for (const ch of str) { const g = F.g[ch] || F.g[ch.normalize('NFD')[0]]; if (g) { it.push([g[1], w]); w += g[0] + tr; } else w += F.u * .3 + tr; } w -= tr; let k = cap / (F.u * .7); if (o.max && w * k > o.max) k = o.max / w; const x0 = x - (o.at === 'c' ? w * k / 2 : o.at === 'r' ? w * k : 0); let d = ''; for (const [p, a] of it) if (p) d += xf(p, k, -k, x0 + a * k, y); return { d, w: w * k };
}
export const CR = 'M183 44h34v5h-34zM183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z', dot = (x, y, r) => `M${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * .5523)} ${f(x - r * .5523)} ${f(y - r)} ${f(x)} ${f(y - r)}C${f(x + r * .5523)} ${f(y - r)} ${f(x + r)} ${f(y - r * .5523)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * .5523)} ${f(x + r * .5523)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * .5523)} ${f(y + r)} ${f(x - r)} ${f(y + r * .5523)} ${f(x - r)} ${f(y)}Z`;
export const crown = (w, cx, cy) => { const k = w / 42; return xf(CR, k, k, cx - 200 * k, cy - 32.2 * k) + dot(cx, cy - 14.7 * k, 2.2 * k); };
export const rr = (x, y, w, h, r) => { const c = r * .4477; return `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}C${f(x + w - c)} ${f(y)} ${f(x + w)} ${f(y + c)} ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}C${f(x + w)} ${f(y + h - c)} ${f(x + w - c)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}C${f(x + c)} ${f(y + h)} ${f(x)} ${f(y + h - c)} ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}C${f(x)} ${f(y + c)} ${f(x + c)} ${f(y)} ${f(x + r)} ${f(y)}Z`; };
export const pl = p => p.map((q, i) => (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1])).join('') + 'Z';
let QR = null; export function qr(x, y, s) { QR = QR || QRCode.create(URL, { errorCorrectionLevel: 'M' }).modules; const n = QR.size, u = s / n; let d = ''; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (QR.data[j * n + i]) { let e = i; while (e < n && QR.data[j * n + e]) e++; d += `M${f(x + i * u)} ${f(y + j * u)}H${f(x + e * u)}V${f(y + (j + 1) * u)}H${f(x + i * u)}Z`; i = e; } return d; }

const LAYER = { cut: ['Cut right through', '#ff00ff'], pocket: ['Medallion', '#7fb2ff'], frame: ['Raised frame, polished', '#0060ff'], medal: ['Raised in the medallion', '#0a8a5a'], mark: ['Raised lettering and logo', '#111111'], engrave: ['Engraved and filled', '#7a3fb0'], panel: ['Polished panel', '#cfcfcf'], qr: ['QR code', '#111111'], person: ['Changes on every card: name and number', '#d06000'] };
const SHOW = ['pocket', 'panel', 'cut', 'frame', 'medal', 'mark', 'engrave', 'qr', 'person'];
// one sheet a card maker can open: both sides at true size, every process on its own named layer
export function printFile(D, tier, fin, A) {
  const g = 12, W2 = W * 2 + g, top = 9, foot = 30, has = (s, l) => A.some(q => q.s === s && q.l === l), used = SHOW.filter(l => has('front', l) || has('back', l));
  const side = (s, x) => `<g id="${s}" transform="translate(${f(x)} 0)"><path id="${s}-outline" d="${rr(0, 0, W, H, R)}" fill="none" stroke="#ff0000" stroke-width=".1"/>` + SHOW.filter(l => has(s, l)).map(l => `<g id="${s}-${l}"><title>${LAYER[l][0]}</title>` + A.filter(q => q.s === s && q.l === l).map(q => q.w || l === 'pocket' ? `<path d="${q.d}" fill="none" stroke="${LAYER[l][1]}" stroke-width="${q.w || .12}"/>` : `<path d="${q.d}" fill="${LAYER[l][1]}" fill-rule="${l === 'mark' || l === 'person' ? 'nonzero' : 'evenodd'}"/>`).join('') + '</g>').join('') + '</g>';
  const T = (x, y, s, z = 2.3, b = 0) => `<text x="${f(x)}" y="${f(y)}" font-family="Arial,Helvetica,sans-serif" font-size="${z}" ${b ? 'font-weight="700"' : ''} fill="#222">${s}</text>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f(W2 + 12)}mm" height="${f(H + top + foot)}mm" viewBox="-6 ${-top} ${f(W2 + 12)} ${f(H + top + foot)}"><title>${TIER[tier].name}: ${D.n}</title>${T(0, -3.4, 'Front', 2.6, 1)}${T(W + g, -3.4, 'Back', 2.6, 1)}${side('front', 0)}${side('back', W + g)}<g id="notes">${T(0, H + 6, `${TIER[tier].name}: ${D.n}`, 3, 1)}${T(0, H + 10.4, `${W} x ${H} mm, corner radius ${R} mm. Body ${D.body}, ${D.high} at the medallion. ${fin}.`)}${T(0, H + 14, D.make + ' Full medallion detail is in the 3D model.')}${used.map((l, i) => `<rect x="${f((i % 3) * 58)}" y="${f(H + 16.6 + (i / 3 | 0) * 3.4)}" width="2" height="2" fill="${LAYER[l][1]}"/>` + T((i % 3) * 58 + 3, H + 18.4 + (i / 3 | 0) * 3.4, LAYER[l][0], 2)).join('')}</g></svg>`;
}
