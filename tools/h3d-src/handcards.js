// The member cards people hold, in 3D. Built like the digital cards (raised frame, bezel, set-in medallion, raised lettering)
// but only from parts that can be made: nothing glows and nothing moves.
import * as THREE from 'three';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { studio, ready } from './tex.js';
import { lathe, ring, circPath, weld, mapped } from './geo.js';
import { CARDS, CROWN, FONTSET, text, arc, mark, sheets, spaced, rifle, paintDial, shade, rrShape, extrude, tex, shapesOf, join, poly } from './cards.js';
import { TIER, W as MW, H as MH, R as MR, xf, words, dot, rr, qr, printFile } from './handcard-art.js';
import { paintCarbon, carbonFinish } from './carbon.js';
import { ROT, LANDPATH } from './globe-land.js';
const TAU = Math.PI * 2, CW = 3.37, CH = 2.125, CR = .125, AW = 2048, AH = 1292, MM = 25.4;
const CT = .047, F = CT / 2, BEV = .011, RIM = .010, DX = .70, DR = .78, DI = .665, LX = -1.50, PIT = .02;   // 1.2 mm body; the medallion floor sits .5 mm into it
const ax = x => (x + CW / 2) / CW * AW, ay = y => (CH / 2 - y) / CH * AH, al = l => l / CW * AW, mx = x => (x + CW / 2) * MM, my = y => (CH / 2 - y) * MM;
export const HANDCARDS = {
  crown: { n: 'The Crown', body: '1.2 mm', high: '2.4 mm', feel: 'A faceted crown in a rifled ring, set into woven carbon.', make: 'Carbon fiber faces over a steel core, under a clear gloss coat. A die-struck medallion, plated and set into the card. Raised frame and lettering.', fin: { club: 'Midnight blue carbon fiber, steel trim', plus: 'Black carbon fiber, gold plating' } },
  globe: { n: 'The Meridian', body: '1.2 mm', high: '2.6 mm', feel: 'A domed globe with raised continents, and one bold meridian running through it.', make: 'Carbon fiber faces over a steel core, under a clear gloss coat. A domed enamel medallion with raised, plated continents and meridian lines. Raised frame and lettering.', fin: { club: 'Midnight blue carbon fiber, steel trim', plus: 'Black carbon fiber, gold plating' } },
};
export const ORDER = Object.keys(HANDCARDS);

// ---- surfaces ------------------------------------------------------------------------------------------------------
const ground = (L, kind) => paintCarbon(L, kind, AW, AH);
function globeMat(gold) {
  const S = 1400, mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.setTransform(S / 2000, 0, 0, S / 2000, S / 2, S / 2); return [c, g]; }, [cC, gC] = mk(), [cO, gO] = mk(), [cB, gB] = mk(), P = new Path2D(LANDPATH), full = (g, c) => { g.fillStyle = c; g.fillRect(-1000, -1000, 2000, 2000); };
  const q = gC.createRadialGradient(-200, -260, 60, 0, 0, 1000); q.addColorStop(0, '#1c4590'); q.addColorStop(.6, '#0d2558'); q.addColorStop(1, '#050d26'); full(gC, q); full(gO, 'rgb(0,58,150)'); full(gB, '#5a5a5a');
  gC.save(); gC.shadowColor = 'rgba(0,0,10,.9)'; gC.shadowBlur = 16; gC.shadowOffsetX = 5; gC.shadowOffsetY = 7; gC.fillStyle = gold ? '#d9ae55' : '#d9dde3'; gC.fill(P); gC.restore();
  gO.fillStyle = 'rgb(0,88,255)'; gO.fill(P); gB.save(); gB.filter = 'blur(2px)'; gB.fillStyle = '#b8b8b8'; gB.fill(P); gB.restore();
  // fine chasing across the land so it reads as worked metal
  [gC, gO, gB].forEach((g, i) => { g.save(); g.clip(P); g.lineWidth = i === 2 ? 3 : 2.4; for (let y = -1000; y < 1000; y += 11) { g.strokeStyle = i === 0 ? 'rgba(60,36,0,.16)' : i === 1 ? 'rgba(0,140,255,.6)' : 'rgba(120,120,120,.55)'; g.beginPath(); g.moveTo(-1000, y); g.lineTo(1000, y + 60); g.stroke(); } g.restore(); });
  const o = tex(cO); return new THREE.MeshPhysicalMaterial({ map: tex(cC, true), roughnessMap: o, metalnessMap: o, bumpMap: tex(cB), bumpScale: 5, roughness: 1, metalness: 1, clearcoat: .5, clearcoatRoughness: .08 });
}

// ---- one card ------------------------------------------------------------------------------------------------------
function buildCard(key, tier, S, logoInner, who) {
  const plus = tier === 'plus', P = THREE.MeshPhysicalMaterial, kind = plus ? 'black' : 'navy', dark = true, G = new THREE.Group(), front = new THREE.Group(), back = new THREE.Group(); back.rotation.y = Math.PI; G.add(front, back);
  const steel = { color: 0xe6e9ed, metalness: 1, roughness: .1 }, gold = { color: 0xd9ad55, metalness: 1, roughness: .14 };
  const blk = { color: plus ? 0x26262a : 0x232c3e, metalness: 1, roughness: .16, clearcoat: 1, clearcoatRoughness: .03 };
  const M = { dark: new P(blk), trim: new P(plus ? gold : steel), satin: new P(plus ? { ...gold, roughness: .27 } : { ...steel, roughness: .28 }), relief: new P(plus ? { ...gold, roughness: .17, emissive: 0x7a5a1e, emissiveIntensity: .95 } : dark ? { ...steel, roughness: .2, emissive: 0x565b63, emissiveIntensity: .8 } : { color: 0x101114, metalness: 1, roughness: .24 }),
    gold: new P({ ...gold, roughness: .2 }), goldS: new P({ color: 0xc9963f, metalness: 1, roughness: .33 }), steel: new P(steel), black: new P({ color: 0x0b0b0d, metalness: .6, roughness: .3 }), bridge: new P(plus ? { color: 0x3a3b40, metalness: 1, roughness: .3 } : { color: 0x85898f, metalness: 1, roughness: .34 }), ruby: new P({ color: 0xb00526, metalness: .1, roughness: .05, clearcoat: 1, clearcoatRoughness: .02, emissive: 0x4a0010, emissiveIntensity: .7 }), blue: new P({ color: 0x1c44b4, metalness: 1, roughness: .16 }),
    glass: new P({ color: 0, metalness: 0, roughness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .3 }) };
  const flat = [], rec = (s, l, d, w = 0) => { if (d) flat.push({ s, l, d, w }); }, put = (side, geo, mat, z = F) => { if (!geo) return null; const m = new THREE.Mesh(weld(geo, mapped(mat)), mat); m.position.z = z; side.add(m); return m; }, nm = s => s === front ? 'front' : 'back';
  const toMM = (pts, x, y) => pts.map((p, i) => (i ? 'L' : 'M') + (mx(p.x + x)).toFixed(2) + ' ' + my(p.y + y).toFixed(2)).join('') + 'Z', shapeMM = (sh, x = 0, y = 0) => { const e = sh.extractPoints(24); return toMM(e.shape, x, y) + e.holes.map(h => toMM(h, x, y)).join(''); };
  // raised words: the same call draws the metal and the outline in the maker's sheet
  const say = (side, l, str, font, em, o) => { const g = text(str, font, em, o); if (g) { const w = g.userData.w * MM, x = mx(o.x || 0) - (o.align === 'right' ? w : o.align === 'center' ? w / 2 : 0); rec(nm(side), l, words(str, font, em * .7 * MM, x, my(o.y || 0), { track: o.track, max: o.maxW ? o.maxW * MM : 0 }).d); } return g; };

  // body, with the medallion opening cut in it
  const s = rrShape(CW, CH, CR); s.holes.push(circPath(DX, 0, DR - .03)); put(G, new THREE.ExtrudeGeometry(s, { depth: CT - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelOffset: -BEV, bevelSegments: 4, curveSegments: 48 }).translate(0, 0, -(CT - 2 * BEV) / 2), M.dark, 0);
  const faceG = x => { const f = BEV + RIM, q = rrShape(CW - 2 * f, CH - 2 * f, CR - f); q.holes.push(circPath(x, 0, DR - .02)); const g = new THREE.ShapeGeometry(q, 48), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / CW + .5, p.getY(i) / CH + .5); return g; };
  const LF = sheets(S), LB = sheets(S), a = .8; ground(LF, kind); ground(LB, kind);
  const fmat = L => { const o = tex(L.cO); return new P({ map: tex(L.cC, true), roughnessMap: o, metalnessMap: o, roughness: 1, metalness: 1, ...carbonFinish(AW, AH) }); };
  shade(LF, g => { g.lineWidth = al(.09); g.beginPath(); g.arc(ax(DX), ay(0), al(DR + .005), 0, TAU); g.stroke(); }, 16, a); shade(LF, g => { g.textBaseline = 'alphabetic'; g.font = `600 ${al(.215)}px "Cinzel",Georgia,serif`; CARDS[tier].lines.forEach((t, i) => spaced(g, t, ax(LX), ay(.03 - i * .275), al(.215 * .06))); }, 7, a * .8);
  { // back: a polished panel with the code cut into it
    const q = .55, x = .95, y = -.24, px = mx(x), py = my(y), ps = q * MM, K = AW / MW, dq = qr(px, py, ps), dp = rr(px - 1.1, py - 1.1, ps + 2.2, ps + 2.2, 1); rec('back', 'panel', dp); rec('back', 'qr', dq);
    shade(LB, g => { g.scale(K, K); g.fill(new Path2D(dp)); }, 8, a); const dr = d => g => { g.scale(K, K); g.fill(new Path2D(d), 'evenodd'); }; LB.put(dr(dp), plus ? '#e0b65f' : '#d5d9df', .3, 1, .72, .5); LB.put(dr(dq), '#070709', .5, .1, .5);
  }
  put(front, faceG(DX), fmat(LF), F + .0004); put(back, faceG(-DX), fmat(LB), F + .0004);
  const frame = side => { const q = rrShape(CW - .15, CH - .15, CR - .04); q.holes.push(rrShape(CW - .180, CH - .180, CR - .055, THREE.Path)); rec(nm(side), 'frame', shapeMM(q)); return extrude(q, .007, .0025, 16); };
  for (const sd of ['front', 'back']) rec(sd, 'pocket', dot(mx(sd === 'front' ? DX : -DX), my(0), DR * MM));

  // bezel: blackened, with a rifled ring in gold or steel
  const C = g => g && g.translate(DX, 0, 0); put(front, frame(front), M.trim);
  put(front, C(join([lathe([[DR, 0], [DR, .012], [DR - .010, .018]], { segs: 160 }), lathe([[DR - .078, .036], [DR - .082, .039], [DI + .012, .039], [DI, .030], [DI, -CT]], { segs: 160 })])), M.dark);
  put(front, C(join([rifle(60, DR - .010, .018, DR - .078, .036, .009, .16), ring(DI - .002, DI + .005, .030, .041, .002, { segs: 160 })])), M.trim);
  put(front, new THREE.CircleGeometry(DI + .02, 96).translate(DX, 0, 0), M.black, F - PIT - .002);
  const floor = F - PIT;

  // ---- the four medallions ----
  if (key === 'crown') {
    put(front, new THREE.CircleGeometry(DI, 96).translate(DX, 0, 0), paintDial(tier, S >= 2048 ? 1400 : 700, { plain: true }), floor);
    const k = .60 / 42, T = [], y0 = .015, cr = mark(CROWN.replace(/<circle[^>]*>/, ''), .60, .014, .004, 6); T.push(cr.translate(0, y0 - .02, 0)); const h = cr.userData.h, pt = (x, y) => [(x - 200) * k, y0 - .02 + h / 2 - (y - 20) * k], ball = (x, y, r, z = .02) => new THREE.SphereGeometry(r, 24, 16).scale(1, 1, .75).translate(x, y, z);
    for (const [x, y, r] of [[179, 25, .021], [194, 20, .021], [206, 20, .021], [221, 25, .021]]) { const [X, Y] = pt(x, y); T.push(ball(X, Y + .012, r)); } { const [X, Y] = pt(200, 17); T.push(ball(X, Y, .036)); }
    { // each point of the crown is cut to a ridge, like a faceted hour marker
      const I = 1.1, V = [[183.5 + I, 41.5 - I], [188.5, 32.5 + I], [200, 30.5 + I], [211.5, 32.5 + I], [216.5 - I, 41.5 - I]], tip = [[179 + I, 25 + I * 1.5], [194, 20 + I * 1.7], [206, 20 + I * 1.7], [221 - I, 25 + I * 1.5]], b = [183.5 + I, 191.5, 200, 208.5, 216.5 - I], yb = 41.5 - I * .5, v = [], z0 = .0142, z1 = .046, P3 = (q, z) => { const [X, Y] = pt(q[0], q[1]); return [X, Y, z]; }, tri = (A, B, C2) => { const n = (B[0] - A[0]) * (C2[1] - A[1]) - (B[1] - A[1]) * (C2[0] - A[0]); n > 0 ? v.push(...A, ...B, ...C2) : v.push(...A, ...C2, ...B); };
      for (let i = 0; i < 4; i++) { const m = P3([(b[i] + b[i + 1]) / 2, 37], z1), t = P3(tip[i], z0 + .006), l = P3(V[i], z0), rr2 = P3(V[i + 1], z0), bl = P3([b[i], yb], z0), br = P3([b[i + 1], yb], z0); tri(l, m, t); tri(t, m, rr2); tri(bl, m, br); if (i) tri(bl, m, l); if (i < 3) tri(br, m, rr2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); T.push(g);
    }
    const j = []; for (const x of [187, 193.5, 200, 206.5, 213]) { const [X, Y] = pt(x, 46.5); j.push(ball(X, Y, .017, .034)); }
    const N = 96; for (let i = 0; i < N; i++) { const q = i / N * TAU; T.push(new THREE.SphereGeometry(.0085, 10, 7).translate(.435 * Math.cos(q), .435 * Math.sin(q), .003)); } T.push(ring(.632, .648, 0, .012, .004, { segs: 128 }), ring(.449, .456, 0, .007, .002, { segs: 128 }));
    T.push(arc('MERIDIAN CHRONO GROUP', 'cz', .094, .512, { track: .13, depth: .012, bevel: .003, curve: 4 }), arc(CARDS[tier].word + '  ·  ' + CARDS[tier].tier, 'ar6', .058, .583, { bottom: true, track: .24, depth: .009, bevel: .002, curve: 3 }));
    put(front, C(join(T)), M.trim, floor); put(front, C(join(j)), plus ? M.black : M.blue, floor);
    rec('front', 'medal', xf('M183 44h34v5h-34zM183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z', k * MM, k * MM, mx(DX) - 200 * k * MM, my(y0 - .02 + h / 2) - 20 * k * MM));
  }
  if (key === 'globe') {
    const R0 = .555, HZ = .052, r2 = Math.PI / 180, up = (x, y) => HZ * Math.sqrt(Math.max(0, 1 - (x * x + y * y) / (R0 * R0))) + .002, prof = []; for (let i = 0; i <= 28; i++) { const q = i / 28 * Math.PI / 2; prof.push([R0 * Math.cos(q), HZ * Math.sin(q)]); }
    const g = lathe(prof, { segs: 128, smooth: true }), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / R0 / 2 + .5, p.getY(i) / R0 / 2 + .5); put(front, g.translate(DX, 0, 0), globeMat(plus), floor);
    const pr = (lo, la) => { let l = (lo + ROT[0]) * r2, f = la * r2, x = Math.cos(l) * Math.cos(f), y = Math.sin(l) * Math.cos(f), z = Math.sin(f); const dp = ROT[1] * r2, dg = ROT[2] * r2, k = z * Math.cos(dp) + x * Math.sin(dp), X = x * Math.cos(dp) - z * Math.sin(dp), Y = y * Math.cos(dg) - k * Math.sin(dg), Zz = k * Math.cos(dg) + y * Math.sin(dg); return [Y * R0, Zz * R0, X]; };
    const wire = (pts, rad) => { const out = []; let c = []; const end = () => { if (c.length > 3) { out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), c.length * 2, rad, 6, false)); rec('front', 'medal', c.map((v, i) => (i ? 'L' : 'M') + mx(v.x + DX).toFixed(2) + ' ' + my(v.y).toFixed(2)).join(''), rad * 2 * MM); } c = []; }; for (const [x, y, z] of pts) { if (z > .02) c.push(new THREE.Vector3(x, y, up(x, y))); else end(); } end(); return out; };
    const thin = [], bold = []; for (let lo = -180; lo < 180; lo += 15) { const L = []; for (let la = -90; la <= 90; la += 3) L.push(pr(lo, la)); if (lo === -30) bold.push(...wire(L, .0095)); else thin.push(...wire(L, .0022)); } for (let la = -75; la <= 75; la += 15) { const L = []; for (let lo = -180; lo <= 180; lo += 4) L.push(pr(lo, la)); thin.push(...wire(L, la ? .0022 : .0042)); }
    put(front, C(join(thin)), M.trim, floor); put(front, C(join(bold)), M.gold, floor + .003); rec('front', 'medal', xf(LANDPATH, R0 * MM / 1000, R0 * MM / 1000, mx(DX), my(0)));
    const T = [ring(R0 - .002, R0 + .012, 0, .02, .006, { segs: 160 })]; for (let i = 0; i < 72; i++) { const q = i / 72 * TAU, b = i % 6 === 0; T.push(extrude(poly([[-(b ? .008 : .003), 0], [b ? .008 : .003, 0], [b ? .008 : .003, b ? .06 : .034], [-(b ? .008 : .003), b ? .06 : .034]]), .009, .002, 1).translate(0, .59, 0).rotateZ(q)); } put(front, C(join(T)), M.trim, floor);
  }
  // ---- front lettering ----
  const T = []; if (logoInner) { const g = mark(logoInner, .70, .009, .0011, 4); if (g) { const h = g.userData.h; T.push(g.translate(LX + .35, .80 - h / 2, 0)); rec('front', 'mark', logoMM(logoInner, mx(LX), my(.80), .70 * MM)); } }
  CARDS[tier].lines.forEach((t, i) => T.push(say(front, 'mark', t, 'cz', .215, { x: LX, y: .03 - i * .275, track: .06, depth: .013, bevel: .0035, curve: 5 }))); T.push(say(front, 'mark', CARDS[tier].tier, 'ar6', .056, { x: LX + .2, y: -.432, track: .3, depth: .006, bevel: .0012, curve: 2 })); T.push(extrude(poly([[LX, -.415], [LX + .15, -.415], [LX + .15, -.405], [LX, -.405]]), .006, .0015, 1)); put(front, join(T), M.relief);

  // ---- back: lies flat, so everything is low ----
  const BX = -DX; put(back, frame(back), M.trim);
  const sp = [[DR, 0], [DR, .006], [DR - .008, .010], [DR - .05, .010], [DR - .056, .005], [DR - .22, .005], [DR - .226, .001]]; for (let r = DR - .226; r > .29; r -= .030) sp.push([r - .015, -.003], [r - .03, .001]); sp.push([.262, .004], [.255, .007], [0, .007]);
  put(back, lathe(sp, { segs: 160 }).translate(BX, 0, 0), M.dark); put(back, join([ring(DR, DR + .010, 0, .008, .003, { segs: 160 }), ring(.262, .270, .001, .009, .002, { segs: 96 })]).translate(BX, 0, 0), M.trim);
  { const E = [], g = mark(CROWN, .3, .006, .002, 4); if (g) E.push(g.translate(BX, .004, .0065)); E.push(arc('MERIDIAN CHRONO GROUP', 'cz', .088, DR - .176, { x: BX, track: .16, depth: .005, bevel: .0015, z: .0045, curve: 3 }), arc('AUTHENTICATED · SOURCED · BY APPOINTMENT', 'ar6', .044, DR - .136, { x: BX, bottom: true, track: .2, depth: .004, bevel: .001, z: .0045, curve: 2 })); put(back, join(E), M.relief); const k = .3 / 42; rec('back', 'mark', xf('M183 44h34v5h-34zM183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z', k * MM, k * MM, mx(BX) - 200 * k * MM, my(0) - 32.2 * k * MM)); }
  const Q = [], X = .2; Q.push(say(back, 'mark', CARDS[tier].word + '  ·  ' + (plus ? 'OWNERS' : 'MEMBERS'), 'ar6', .052, { x: X, y: .74, track: .26, depth: .004, bevel: .001, curve: 2, maxW: 1.3 }), say(back, 'mark', 'MEMBER SERVICES', 'cz', .118, { x: X, y: .50, track: .05, depth: .006, bevel: .002, maxW: 1.3, curve: 4 }));
  [['+1 (520) 728-4553', .30], ['INFO@MERIDIANCHRONO.COM', .185], ['MERIDIANCHRONO.COM/CLUB', .07]].forEach(([t, y]) => Q.push(say(back, 'mark', t, 'ar', .062, { x: X, y, track: .07, depth: .004, bevel: .001, curve: 2 }))); ['SCAN TO OPEN', 'YOUR CLUB'].forEach((t, i) => Q.push(say(back, 'mark', t, 'ar6', .05, { x: X, y: -.33 - i * .085, track: .2, depth: .004, bevel: .001, curve: 2 }))); Q.push(extrude(poly([[X, -.245], [X + .15, -.245], [X + .15, -.237], [X, -.237]]), .004, .001, 1)); put(back, join(Q), M.relief);

  // ---- the member's own lines ----
  let nf = null; const setPerson = w => { if (nf) { front.remove(nf); nf.geometry.dispose(); } for (let i = flat.length; i--;) if (flat[i].l === 'person') flat.splice(i, 1); const fold = v => [...v].map(c => FONTSET.ar.g[c] || c === ' ' ? c : c.normalize('NFD')[0]).join(''), name = fold((w.name || '').toUpperCase().replace(/\s+/g, ' ').trim().slice(0, 34)) || 'YOUR NAME', no = (w.no || TIER[tier].no).toUpperCase().replace(/ +/g, '  '); nf = put(front, join([say(front, 'person', name, 'ar', .108, { x: LX, y: -.66, track: .12, depth: .008, bevel: .002, maxW: 1.32, curve: 3 }), say(front, 'person', no, 'ar6', .074, { x: LX, y: -.83, track: .16, depth: .006, bevel: .0016, curve: 3 })]), M.relief); }; setPerson(who);
  return { key, tier, G, front, back, setPerson, flat };
}
// the logo as one outline in millimetres
function logoMM(inner, x, y, w) { const sh = shapesOf(inner), b = new THREE.Box2(); sh.forEach(s => s.getPoints(4).forEach(p => b.expandByPoint(p))); const k = w / (b.max.x - b.min.x), P = pts => pts.map((p, i) => (i ? 'L' : 'M') + ((p.x - b.min.x) * k + x).toFixed(3) + ' ' + ((p.y - b.min.y) * k + y).toFixed(3)).join('') + 'Z', turn = (q, cw) => THREE.ShapeUtils.isClockWise(q) === cw ? q : q.slice().reverse(); return sh.map(s => { const e = s.extractPoints(10); return P(turn(e.shape, false)) + e.holes.map(h => P(turn(h, true))).join(''); }).join(''); }

// ---- stage ---------------------------------------------------------------------------------------------------------
export async function mountHand(el, opts = {}) {
  const canvas = el.querySelector('canvas'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); renderer.debug.checkShaderErrors = false; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.22;
  if (document.fonts && document.fonts.load) await Promise.race([Promise.all(['600 40px Cinzel', '600 40px Archivo', '500 40px Archivo'].map(f => document.fonts.load(f))).catch(() => 0), new Promise(r => setTimeout(r, 1500))]);
  const scene = new THREE.Scene(); scene.environment = studio(renderer, { noir: true }); const cam = new THREE.PerspectiveCamera(22, 1.5, .1, 60);
  const phone = navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 820, S = opts.res || (phone ? 1400 : 2048), KEEP = phone ? 2 : 4, C = new Map(), reduce = matchMedia('(prefers-reduced-motion:reduce)').matches; let who = { ...(opts.person || {}) }, tier = opts.tier || 'plus', want = opts.card || ORDER[0], cur = null, ver = 0, turn = 0;
  const st = { y: -.9, yT: 0, p: 0, pT: 0, hx: 0, hy: 0, px: 0, py: 0, drag: false, w: 1, h: 1, seen: true, drop: 0 };
  const drop = c => { c.G.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { ['map', 'roughnessMap', 'metalnessMap', 'bumpMap'].forEach(k => o.material[k] && o.material[k].dispose()); o.material.dispose(); } }); };
  const get = () => { const id = want + tier; let c = C.get(id); if (!c) { c = buildCard(want, tier, S, opts.logo || '', who); c.v = ver; } else { C.delete(id); if (c.v !== ver) { c.setPerson(who); c.v = ver; } } C.set(id, c); return c; };
  const swap = c => { if (cur && cur !== c) scene.remove(cur.G); cur = c; scene.add(c.G); for (const [k, v] of C) { if (C.size <= KEEP) break; if (v !== cur) { C.delete(k); drop(v); } } };
  async function show() { const t = ++turn, c = get(); if (cur && !c.warm && !opts.manual) { el.classList.add('busy'); c.G.visible = false; scene.add(c.G); try { c.G.visible = true; await ready(renderer, c.G, cam, scene, 6000); } catch (_) { } el.classList.remove('busy'); if (t !== turn) { if (c !== cur) scene.remove(c.G); return; } } c.warm = true; swap(c); }
  let pr = Math.min(2, devicePixelRatio || 1); function size() { const r = canvas.getBoundingClientRect(), w = Math.max(2, r.width | 0), h = Math.max(2, r.height | 0); if (w === st.w && h === st.h) return; st.w = w; st.h = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const place = (rx, ry, rz, env, pad) => { const G = cur.G; G.rotation.set(rx, ry, rz, 'XYZ'); G.updateMatrixWorld(); const z = Math.cos(ry) * Math.cos(rx); cur.front.visible = z > -.14; cur.back.visible = z < .14; scene.environmentRotation.set(0, env, 0); const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; cam.position.set(0, 0, Math.max(CW * .545 / th, CH * .615 / tv) * pad); renderer.render(scene, cam); };
  let last = 0; function frame(now) { const dt = Math.min(.05, Math.max(0, (now - last) / 1000)), e = r => 1 - Math.exp(-dt * r), t = now / 1000, q = reduce ? 0 : 1; last = now; if (st.hold) return; size(); if (!st.drag) { st.y += (st.yT - st.y) * e(4.6); st.p += -st.p * e(5); } st.px += (st.hx - st.px) * e(5); st.py += (st.hy - st.py) * e(5); st.drop *= Math.exp(-dt * 6); cur.G.position.y = st.drop * .3 + q * .02 * Math.sin(t * .8); place(.11 + st.p + st.py * .09 + q * .04 * Math.sin(t * .43), st.y - .33 + st.px * .18 + q * .15 * Math.sin(t * .52), -.05, q * (.38 * Math.sin(t * .29) + .15 * Math.sin(t * .13)), opts.pad || 1.02); }
  let raf = 0; const loop = n => { raf = requestAnimationFrame(loop); if (!document.hidden && st.seen) frame(n); }; let mv = 0, x0 = 0, y0 = 0; const face = () => (Math.round(st.yT / Math.PI) % 2 + 2) % 2 ? 'back' : 'front', said = () => opts.onChange && opts.onChange({ card: want, face: face() });
  canvas.addEventListener('pointerdown', e => { if (e.button) return; st.drag = true; mv = 0; x0 = e.clientX; y0 = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch (_) { } }); canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const r = canvas.getBoundingClientRect(); st.hx = ((e.clientX - r.left) / r.width - .5) * 2; st.hy = ((e.clientY - r.top) / r.height - .5) * 2; } if (!st.drag) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = e.clientX; y0 = e.clientY; mv += Math.abs(dx) + Math.abs(dy); st.y += dx * .01; if (e.pointerType !== 'touch') st.p = Math.max(-.6, Math.min(.6, st.p + dy * .006)); });
  const up = e => { if (!st.drag) return; st.drag = false; st.yT = mv < 6 && e.type === 'pointerup' ? st.yT + Math.PI : Math.round(st.y / Math.PI) * Math.PI; said(); }; ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, up)); canvas.addEventListener('pointerleave', () => { st.hx = st.hy = 0; });
  if ('IntersectionObserver' in window) new IntersectionObserver(x => { st.seen = x[x.length - 1].isIntersecting; }, { threshold: .02 }).observe(canvas);
  const api = { state: st, get card() { return want; }, get shown() { return cur.key + cur.tier; }, get face() { return face(); }, get tier() { return tier; }, async select(k) { if (!HANDCARDS[k] || k === want) return; want = k; await show(); st.y = -1.1; st.yT = 0; st.drop = 1; said(); }, flip(s) { if (!s || s !== face()) st.yT += Math.PI; said(); }, async set(o) { if (o.tier && TIER[o.tier]) tier = o.tier; if (o.person) who = { ...o.person }; ver++; await show(); },
    print() { return printFile(HANDCARDS[want], tier, HANDCARDS[want].fin[tier], cur.flat); },
    // the card as a solid in millimetres
    solid() { const r = cur.G.rotation.clone(), p = cur.G.position.clone(), hid = [], v = [cur.front.visible, cur.back.visible]; cur.front.visible = cur.back.visible = true; cur.G.position.set(0, 0, 0); cur.G.rotation.set(0, 0, 0); cur.G.scale.setScalar(MM); cur.G.traverse(o => { if (o.userData.skip) hid.push([o, o.parent]); }); hid.forEach(([o, q]) => q.remove(o)); cur.G.updateMatrixWorld(true); const d = new STLExporter().parse(cur.G, { binary: true }); hid.forEach(([o, q]) => q.add(o)); cur.G.scale.setScalar(1); cur.G.rotation.copy(r); cur.G.position.copy(p); [cur.front.visible, cur.back.visible] = v; cur.G.updateMatrixWorld(true); return d; },
    shot(o = {}) { st.hold = true; const w = o.w || 2400, h = o.h || 1600, y = cur.G.position.y; cur.G.position.y = 0; renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); place(o.rx === undefined ? .12 : o.rx, (o.ry === undefined ? -.34 : o.ry) + (o.back ? Math.PI : 0), o.rz === undefined ? -.05 : o.rz, o.env || 0, o.pad || 1.05); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); } g.drawImage(canvas, 0, 0); cur.G.position.y = y; st.hold = false; st.w = -1; return c; },
    info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, tex: renderer.info.memory.textures }; }, stop() { cancelAnimationFrame(raf); } };
  await show(); size(); if (!opts.manual) { last = performance.now(); raf = requestAnimationFrame(loop); } return api;
}
