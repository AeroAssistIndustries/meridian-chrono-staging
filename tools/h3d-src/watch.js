import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TAU, V2, lathe, ring, ringProf, annulus, ext, circPath, circShape, sector, gearShape, windows, wheelShape, stadium, poly, spiralTube, weld, mapped } from './geo.js';

const rgb = (r, g, b) => new THREE.Color().setRGB(r, g, b);
export const CASES = {
  steel: { name: 'Steel', p: [.82, .83, .86], b: [.70, .71, .74], a: [1, .74, .32], rough: .045 },
  gold: { name: 'Yellow gold', p: [1, .73, .29], b: [.95, .68, .27], a: [1, .74, .32], rough: .05 },
  rose: { name: 'Rose gold', p: [.98, .60, .46], b: [.93, .56, .43], a: [.98, .60, .46], rough: .05 },
  black: { name: 'Black', p: [.035, .035, .04], b: [.03, .03, .034], a: [1, .74, .32], rough: .09 },
};
export const DIALS = {
  black: { name: 'Black', c: [.012, .012, .014], s: [.035, .035, .04] },
  blue: { name: 'Blue', c: [.008, .03, .115], s: [.018, .065, .26] },
  green: { name: 'Green', c: [.006, .055, .03], s: [.012, .11, .058] },
  burgundy: { name: 'Burgundy', c: [.09, .006, .015], s: [.2, .012, .03] },
};

// o.shell: build only the movement, rotor and back. Case, bezel, dial, hands and strap stay empty groups that the watch builder (atelier.js) fills.
export function createWatch(T, model = 'concept', { shell = false } = {}) {
  const S = o => new THREE.MeshStandardMaterial(o), P = o => new THREE.MeshPhysicalMaterial(o);
  const M = {
    caseP: S({ color: rgb(.84, .85, .88), metalness: 1, roughness: .045 }),
    caseB: S({ color: rgb(.74, .75, .78), metalness: 1, roughness: .44, roughnessMap: T.brushed, bumpMap: T.brushed, bumpScale: .25 }),
    accent: S({ color: rgb(1, .74, .32), metalness: 1, roughness: .07 }),
    steel: S({ color: rgb(.88, .89, .91), metalness: 1, roughness: .05 }),
    gold: S({ color: rgb(1, .72, .30), metalness: 1, roughness: .09 }),
    goldB: S({ color: rgb(.98, .69, .28), metalness: 1, roughness: .4, roughnessMap: T.brushed }),
    bridge: S({ color: rgb(.42, .43, .46), metalness: 1, roughness: .15, map: T.stripes }),
    bridgeBack: S({ color: rgb(.70, .71, .74), metalness: 1, roughness: .13, map: T.stripes2 }),
    plate: S({ color: rgb(.115, .12, .135), metalness: 1, roughness: .2, map: T.perlage }),
    blue: S({ color: rgb(.03, .10, .55), metalness: 1, roughness: .1 }),
    ruby: P({ color: rgb(.72, .02, .08), metalness: 0, roughness: .05, clearcoat: 1, emissive: rgb(.3, 0, .03) }),
    dial: P({ color: rgb(.012, .012, .014), metalness: .4, roughness: .22, clearcoat: 1, clearcoatRoughness: .03 }),
    sun: P({ color: rgb(.035, .035, .04), metalness: .82, roughness: .3, map: T.sun, clearcoat: 1, clearcoatRoughness: .05 }),
    ceramic: P({ color: rgb(.012, .012, .014), metalness: .2, roughness: .06, clearcoat: 1, clearcoatRoughness: .015 }),
    lume: S({ color: rgb(.92, .93, .86), metalness: 0, roughness: .55, emissive: rgb(.10, .12, .09) }),
    red: S({ color: rgb(.72, .04, .03), metalness: .2, roughness: .35 }),
    dark: S({ color: rgb(.01, .01, .012), metalness: .5, roughness: .5 }),
    strap: P({ color: rgb(.008, .008, .009), metalness: 0, roughness: .62, bumpMap: T.grain, bumpScale: 1.0, clearcoat: .12, clearcoatRoughness: .35, specularIntensity: .4, transparent: true }),
    stitch: S({ color: rgb(.55, .5, .4), metalness: 0, roughness: .8, transparent: true }),
    glass: P({ color: 0x000000, metalness: 0, roughness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: .95, emissive: rgb(.004, .006, .010) }),
    glassEdge: P({ color: 0x000000, metalness: 0, roughness: .15, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 3, emissive: rgb(.03, .04, .05), side: THREE.DoubleSide }),
  };
  const INKS = [];
  const ink = t => { const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); INKS.push(m); return m; };
  M.edge = S({ color: rgb(.86, .87, .9), metalness: 1, roughness: .05 }); // hand-bevelled edges
  const cut = (g, i) => { const q = g.groups.find(x => x.materialIndex === i), o = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) { const a = g.attributes[n], k = a.itemSize; o.setAttribute(n, new THREE.Float32BufferAttribute(a.array.slice(q.start * k, (q.start + q.count) * k), k)); } return o; };
  const BV = shell ? .017 : .009;
  const root = new THREE.Group(), parts = [], byId = {};
  let count = 0;
  function part(id, name, short, desc, z1, d, R = 1, anchor = [0, 0]) {
    const g = new THREE.Group(); root.add(g);
    const p = { id, name, short, desc, g, z1, d, R, anchor, off: new THREE.Vector3(), lift: 0 }; parts.push(p); byId[id] = p; return g;
  }
  function add(g, geom, mat, x = 0, y = 0, z = 0, nc = false) {
    if (shell && (mat === M.bridge || mat === M.bridgeBack || mat === M.plate || mat === M.goldB) && geom.groups && geom.groups.length === 2) { const w = cut(geom, 1), c = cut(geom, 0); add(g, w, mat === M.goldB ? M.gold : M.edge, x, y, z, true); geom = c; } const m = new THREE.Mesh(geom, mat); m.position.set(x, y, z); g.add(m); if (!nc) count++; return m; }
  function grp(g, x = 0, y = 0, z = 0) { const n = new THREE.Group(); n.position.set(x, y, z); g.add(n); return n; }
  const gScrew = {}, gSlot = {};
  function screw(g, r, x, y, z, mat = M.blue, back = false, rot = 0) {
    const k = r.toFixed(3); gScrew[k] = gScrew[k] || ring(0, r, 0, r * .55, r * .18, { segs: 20 }); gSlot[k] = gSlot[k] || new THREE.BoxGeometry(r * 1.7, r * .24, r * .2);
    const n = grp(g, x, y, z); n.rotation.set(back ? Math.PI : 0, 0, rot); add(n, gScrew[k], mat); add(n, gSlot[k], M.dark, 0, 0, r * .55, true); return n;
  }
  const gChaton = ring(.022, .04, 0, .014, .004, { segs: 24 }), gRuby = new THREE.SphereGeometry(.024, 16, 10).scale(1, 1, .5);
  function jewel(g, x, y, z, back = false, s = 1) { const n = grp(g, x, y, z); n.scale.setScalar(s); if (back) n.rotation.x = Math.PI; add(n, gChaton, M.gold); add(n, gRuby, M.ruby, 0, 0, .008); return n; }
  const cw = a => [Math.sin(a), Math.cos(a)]; // clockwise from 12

  const H = {};
  function mkCase(z1, d, pushers, desc) {
    const g = part('case', 'Case', 'Case', desc, z1, d, 1.15);
    if (shell) { byId.case.crown = grp(g, 1.125, 0, -.17); byId.case.push = []; return; }
    add(g, lathe([[1.125, -.385], [1.125, .045]], { segs: 160 }), M.caseB);
    add(g, lathe([[.945, -.46], [1.05, -.46], [1.125, -.385]], { segs: 160 }), M.caseP, 0, 0, 0, true);
    add(g, lathe([[1.125, .045], [1.09, .12], [.945, .12], [.945, -.46]], { segs: 160 }), M.caseP, 0, 0, 0, true);
    const L = [[.80, .09], [1.05, .07], [1.28, -.05], [1.46, -.27], [1.53, -.42], [1.46, -.50], [1.22, -.44], [.80, -.44]];
    const basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0));
    for (const sy of [1, -1]) {
      const lg = ext(poly(L.map(p => [sy * p[0], p[1]])), .26, { bevel: .03, bs: 3 }); lg.applyMatrix4(basis);
      for (const sx of [1, -1]) { add(g, lg, M.caseP, sx * .71 - .13, 0, 0); screw(g, .045, sx * .842, sy * 1.36, -.36, M.caseP, false, .4).rotation.set(0, sx * Math.PI / 2, .5); }
      add(g, new THREE.CylinderGeometry(.03, .03, 1.2, 16).rotateZ(Math.PI / 2), M.steel, 0, sy * 1.36, -.36);
    }
    const cr = grp(g, 1.125, 0, -.17); cr.rotation.y = Math.PI / 2; byId.case.crown = cr;
    add(cr, ring(0, .07, -.02, .06, .005, { segs: 32 }), M.caseP);
    add(cr, ext(gearShape(.15, .168, 32), .16, { z: .05, bevel: .014 }), M.caseP);
    add(cr, ring(0, .13, .21, .235, .02, { segs: 40 }), M.caseP, 0, 0, 0, true);
    add(cr, ring(.07, .1, .234, .24, 0, { segs: 40 }), M.accent, 0, 0, 0, true);
    byId.case.push = [];
    for (const a of pushers ? [.56, -.56] : []) {
      const p = grp(g, 1.115 * Math.cos(a), 1.115 * Math.sin(a), -.17); p.rotation.set(0, Math.PI / 2, a, 'ZYX'); p.userData.a = a; byId.case.push.push(p);
      add(p, ring(0, .088, 0, .045, .01, { segs: 32 }), M.caseP); add(p, ring(0, .052, .045, .1, 0, { segs: 24 }), M.steel, 0, 0, 0, true); add(p, ring(0, .082, .1, .165, .016, { segs: 32 }), M.caseP);
    }
  }
  function mkCrystal(z1, d) {
    const g = part('crystal', 'Sapphire crystal', 'Crystal', 'Domed sapphire, the second-hardest transparent material after diamond, so it shrugs off daily scratches.', z1, d, 1.0);
    const m = add(g, lathe([[.955, .236], [.9, .262], [.75, .288], [.5, .305], [.25, .312], [0, .314]], { segs: 96, smooth: true }), M.glass); m.renderOrder = 10;
    add(g, lathe([[.953, .16], [.953, .236]], { segs: 96 }), M.glassEdge, 0, 0, 0, true).renderOrder = 10;
  }
  function mkRotor(z1, d, tex) {
    const g = part('rotor', 'Winding rotor', 'Rotor', 'A weighted half-disc that swings as your wrist moves and winds the mainspring, so the watch never needs a battery.', z1, d, .9);
    const r = grp(g); H.rotor = r;
    const web = sector(.12, .75, 0, Math.PI, THREE.Shape); [[.1, Math.PI / 3 - .05], [Math.PI / 3 + .05, TAU / 3 - .05], [TAU / 3 + .05, Math.PI - .1]].forEach(([a0, a1]) => web.holes.push(sector(.22, .64, a0, a1)));
    add(r, ext(web, .022, { z: -.4, bevel: .005 }), M.goldB);
    add(r, ext(sector(.745, .885, 0, Math.PI, THREE.Shape), .078, { z: -.428, bevel: .012, curve: 48 }), M.gold);
    add(r, annulus(.75, -.4285, .88, -.4285, .9, { back: true, segs: 96 }), ink(tex), 0, 0, 0, true).renderOrder = 2;
    add(r, ring(0, .135, -.43, -.375, .01, { segs: 40 }), M.steel); add(r, ring(.05, .1, -.434, -.43, 0, { segs: 32 }), M.dark, 0, 0, 0, true); screw(r, .04, 0, 0, -.432, M.blue, true);
  }
  function mkBack(z1, d, tex, desc) {
    const g = part('back', 'Sapphire case back', 'Case back', desc, z1, d, 1.1);
    add(g, lathe(ringProf(.76, 1.05, -.56, -.46, .012), { segs: 160 }), M.caseB);
    add(g, annulus(.77, -.5612, 1.04, -.5612, 1.06, { back: true, segs: 160 }), ink(tex), 0, 0, 0, true).renderOrder = 2;
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39; screw(g, .028, .995 * Math.cos(a), .995 * Math.sin(a), -.556, M.caseP, true, a); }
    add(g, lathe([[0, -.5], [.76, -.5]], { segs: 96 }), M.glass).renderOrder = 10;
  }
  function mkStrap() {
    const g = part('strap', 'Strap', 'Strap', 'Fitted between the lugs on quick-release spring bars.', 0, .1, 1.2); byId.strap.halves = []; if (shell) return;
    const basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0));
    for (const sy of [1, -1]) {
      const top = [], bot = [], N = 26;
      for (let i = 0; i <= N; i++) { const f = i / N * 1.15; top.push([sy * (1.2 + 1.75 * Math.sin(f)), -1.87 + 1.75 * Math.cos(f)]); bot.push([sy * (1.2 + 1.62 * Math.sin(f)), -1.87 + 1.62 * Math.cos(f)]); }
      const geo = ext(poly([...top, ...bot.reverse()]), 1.14, { bevel: .025, bs: 3 }); geo.applyMatrix4(basis);
      const h = grp(g); add(h, geo, M.strap, -.57, 0, 0); byId.strap.halves.push([h, sy]);
      const NS = 20, im = new THREE.InstancedMesh(new THREE.BoxGeometry(.014, .05, .01), M.stitch, NS * 2), o = new THREE.Object3D();
      for (let i = 0; i < NS; i++) for (const sx of [1, -1]) { const f = .07 + i / NS * 1.05; o.position.set(sx * .5, sy * (1.2 + 1.752 * Math.sin(f)), -1.87 + 1.752 * Math.cos(f)); o.rotation.set(-sy * f, 0, 0); o.updateMatrix(); im.setMatrixAt(i * 2 + (sx > 0 ? 0 : 1), o.matrix); }
      h.add(im);
    }
  }

  function buildConcept() {
  mkCase(0, 1, true, 'Carries the movement and seals it. Brushed flanks, polished bevels, screw-down crown and two chronograph pushers.');
  // ---------- bezel ----------
  {
    const g = part('bezel', 'Tachymeter bezel', 'Bezel', 'A polished ring with a ceramic-style insert. The scale turns the chronograph into a speed gauge.', 3.45, .12, 1.15);
    if (!shell) {
    add(g, lathe([[.955, .12], [1.10, .12], [1.118, .14], [1.118, .185], [1.095, .212], [.985, .262], [.955, .262], [.955, .12]], { segs: 200 }), M.caseP);
    add(g, annulus(.992, .2603, 1.088, .2167, 1.1, { segs: 200 }), M.ceramic);
    const t = add(g, annulus(.992, .2618, 1.088, .2182, 1.1, { segs: 200 }), ink(T.bezel), 0, 0, 0, true); t.renderOrder = 2; }
  }
  // ---------- dial ring ----------
  {
    const g = part('dial', 'Dial ring and counters', 'Dial', 'No solid dial. A floating minute ring, applied markers and two counters leave the movement on show.', 2.6, .4, 1.0);
    add(g, lathe([[.865, .035], [.955, .035], [.955, .125], [.865, .07], [.865, .035]], { segs: 200 }), M.dial);
    add(g, annulus(.868, .0725, .953, .1245, 1.0, { segs: 200 }), ink(T.chapter), 0, 0, 0, true).renderOrder = 2;
    for (let h = 0; h < 12 && !shell; h++) {
      const a = h / 12 * TAU, r0 = h % 6 === 0 ? .80 : h % 3 === 0 ? .775 : .66, w = h % 3 === 0 ? .06 : .045;
      const n = grp(g); n.rotation.z = -a;
      add(n, ext(poly([[-w / 2, r0], [w / 2, r0], [w / 2, .87], [-w / 2, .87]]), .04, { z: .06, bevel: .008 }), M.accent);
      add(n, ext(poly([[-w / 2 + .012, r0 + .012], [w / 2 - .012, r0 + .012], [w / 2 - .012, .855], [-w / 2 + .012, .855]]), .004, { z: .1 }), M.lume, 0, 0, 0, true);
    }
    for (const sx of [1, -1]) {
      const n = grp(g, sx * .5, 0, 0);
      add(n, ring(.168, .252, .05, .066, .004, { segs: 64 }), M.dial);
      add(n, annulus(.17, .0668, .25, .0668, .27, { segs: 64 }), ink(sx > 0 ? T.subMin : T.subSec), 0, 0, 0, true).renderOrder = 2;
      add(n, ring(.252, .267, .046, .074, .005, { segs: 64 }), M.accent);
    }
  }
  // ---------- hands ----------
  {
    const g = part('hands', 'Hands', 'Hands', 'Open-worked hour and minute hands with luminous tips, a central chronograph seconds hand and two counter hands.', 3.0, .26, .9);
    if (!shell) {
    const mk = (z, outer, hole, lume) => { const n = grp(g, 0, 0, z); add(n, ext(poly(outer, [hole]), .014, { bevel: .004 }), M.accent); add(n, ext(poly(lume), .004, { z: .014 }), M.lume, 0, 0, 0, true); return n; };
    H.h = mk(.128, [[-.035, -.12], [.035, -.12], [.052, .30], [0, .50], [-.052, .30]], [[-.017, .03], [.017, .03], [.028, .275], [-.028, .275]], [[-.03, .30], [.03, .30], [0, .455]]);
    H.m = mk(.146, [[-.028, -.14], [.028, -.14], [.042, .52], [0, .80], [-.042, .52]], [[-.013, .03], [.013, .03], [.023, .495], [-.023, .495]], [[-.024, .52], [.024, .52], [0, .75]]);
    H.s = grp(g, 0, 0, .165);
    add(H.s, ext(poly([[-.007, -.17], [.007, -.17], [.0045, .62], [-.0045, .62]]), .008, {}), M.accent);
    add(H.s, ext(poly([[-.0045, .62], [.0045, .62], [.003, .87], [-.003, .87]]), .008, {}), M.red, 0, 0, 0, true);
    add(H.s, ext(circShape(0, -.2, .036, [circPath(0, -.2, .02)]), .008, {}), M.accent, 0, 0, 0, true);
    add(g, ring(0, .042, .12, .182, .008, { segs: 32 }), M.accent); }
    const sub = sx => { const n = grp(g, sx * .5, 0, .078); add(n, ext(poly([[-.012, -.045], [.012, -.045], [.003, .2], [-.003, .2]]), .007, {}), sx > 0 ? M.accent : M.red); add(n, ring(0, .022, 0, .014, .004, { segs: 20 }), M.accent, 0, 0, 0, true); return n; };
    H.min = sub(1); H.sec = sub(-1);
  }
  // ---------- front bridges + chronograph works ----------
  const B = [0, .47], Tc = [0, -.47], W2 = [-.37, -.16], W3 = [.37, -.16], K = [.63, .5];
  {
    const g = part('bridges', 'Bridges and chronograph works', 'Bridges', 'Anthracite bridges hold every pivot in a ruby jewel. The blued column wheel is the switch that starts, stops and resets the chronograph.', 2.05, .55, .95);
    const z = .002, d = .043, o = { z, bevel: BV, bs: shell ? 1 : 2 };
    for (const [x, y] of [[0, .86], [-.66, .30], [.40, .16]]) add(g, ext(stadium(B[0], B[1], x, y, .07), d, o), M.bridge);
    add(g, ext(circShape(B[0], B[1], .105, [circPath(B[0], B[1], .03)]), d + .004, o), M.bridge);
    const pl = [[-.78, -.16], W2, [0, 0], W3, [.78, -.16]];
    for (let i = 0; i < 4; i++) add(g, ext(stadium(pl[i][0], pl[i][1], pl[i + 1][0], pl[i + 1][1], .075), d, o), M.bridge);
    for (const p of [W2, W3, [0, 0]]) add(g, ext(circShape(p[0], p[1], .085, [circPath(p[0], p[1], .028)]), d + .004, o), M.bridge, 0, 0, 0, true);
    for (const p of [B, [0, 0], W2, W3]) jewel(g, p[0], p[1], z + d - .004);
    for (const [x, y] of [[0, .86], [-.66, .30], [.40, .16], [-.78, -.16], [.78, -.16]]) screw(g, .034, x, y, z + d - .012, M.blue, false, x * 3 + y);
    // chronograph: column wheel, levers, hammer
    const k = grp(g, K[0], K[1], z + .01); H.col = k;
    add(k, ext(gearShape(.078, .094, 18), .012, {}), M.blue); add(k, ext(gearShape(.05, .084, 7, [circPath(0, 0, .02)]), .05, { z: .012, bevel: .004 }), M.blue); screw(k, .018, 0, 0, .055, M.steel);
    const lo = { z: z + d + .004, bevel: .006 };
    add(g, ext(stadium(.88, .42, .715, .525, .05), .018, lo), M.steel); add(g, ext(stadium(.585, .43, .25, .10, .042), .018, lo), M.steel);
    add(g, ext(stadium(.86, -.40, .50, -.24, .046), .018, lo), M.steel); add(g, ext(stadium(.50, -.24, .075, -.035, .036), .018, lo), M.steel);
    add(g, ext(circShape(0, 0, .06, [circPath(0, 0, .03)]), .016, { z: z + d + .006, bevel: .004 }), M.steel);
    for (const [x, y] of [[.88, .42], [.25, .10], [.86, -.40], [.50, -.24]]) screw(g, .02, x, y, z + d + .016, M.blue, false, x * 5);
  }
  // ---------- gear train + barrel ----------
  {
    const g = part('train', 'Gear train and mainspring barrel', 'Gear train', 'The coiled mainspring in the barrel stores the energy. Gold wheels step it down and carry it to the tourbillon.', 1.3, .75, .95);
    const b = grp(g, B[0], B[1], 0); H.barrel = b;
    add(b, ext(gearShape(.33, .352, 72, [circPath(0, 0, .04)]), .028, { z: -.1, bevel: .003 }), M.goldB);
    add(b, lathe([[.04, -.072], [.315, -.072], [.315, -.012]], { segs: 96 }), M.goldB, 0, 0, 0, true); add(b, lathe([[.04, -.066], [.31, -.066]].reverse(), { segs: 64 }), M.dark, 0, 0, 0, true);
    add(b, spiralTube(.05, .19, 5.5, .0075, -.036), M.blue);
    add(b, ext(circShape(0, 0, .315, [...windows(.07, .2, 6, .03), circPath(0, 0, .035)]), .012, { z: -.012, bevel: .003 }), M.dial);
    add(b, annulus(.205, .0006, .312, .0006, .36, { segs: 96 }), ink(T.barrel), 0, 0, 0, true).renderOrder = 2;
    const wh = (key, p, r, n, k, z, mat) => { const w = grp(g, p[0], p[1], z); add(w, ext(wheelShape(r, r * 1.065, n, k), .02, { bevel: .003 }), mat); add(w, ext(gearShape(r * .13, r * .2, 10), .05, { z: -.015 }), M.steel, 0, 0, 0, true); H[key] = w; return w; };
    wh('w1', [0, 0], .30, 84, 5, -.075, M.gold); wh('w2', W2, .2, 64, 4, -.048, M.goldB); wh('w3', W3, .2, 64, 5, -.048, M.goldB);
    wh('w4', [-.6, .22], .115, 40, 4, -.03, M.gold); wh('w5', [.6, .2], .1, 36, 4, -.03, M.gold); wh('w6', [.2, -.3], .09, 30, 3, -.02, M.gold); wh('w7', [-.21, -.3], .075, 26, 3, -.02, M.goldB);
  }
  // ---------- tourbillon ----------
  {
    const g = part('tourb', 'Flying tourbillon', 'Tourbillon', 'The beating heart. The balance and escapement ride in a cage that keeps turning, so gravity never pulls on them from one side for long.', 1.62, .65, .4, Tc);
    const t = grp(g, Tc[0], Tc[1], 0);
    add(t, ext(gearShape(.262, .276, 90, [...windows(.2, .245, 3, .05), circPath(0, 0, .03)]), .012, { z: -.098 }), M.steel);
    const c = grp(t); H.cage = c;
    add(c, ext(circShape(0, 0, .285, [...windows(.05, .255, 3, .034)]), .014, { z: -.07, bevel: .004 }), M.steel);
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5; add(c, ring(0, .015, -.07, .05, 0, { segs: 12 }), M.steel, .268 * Math.cos(a), .268 * Math.sin(a), 0); add(c, ext(stadium(0, 0, .268 * Math.cos(a), .268 * Math.sin(a), .03), .013, { z: .048, bevel: .005 }), M.steel); }
    add(c, ring(0, .045, .044, .066, .006, { segs: 24 }), M.steel); jewel(c, 0, 0, .062, false, .8);
    add(c, ext(poly([[.268 * Math.cos(.5) - .0, .268 * Math.sin(.5)], [.3, .19], [.33, .135]]), .008, { z: .05 }), M.blue);
    const bal = grp(c); H.bal = bal;
    add(bal, ring(.17, .202, -.014, .012, .005, { segs: 72 }), M.gold);
    for (const a of [0, Math.PI / 2]) add(bal, ext(stadium(-.172 * Math.cos(a), -.172 * Math.sin(a), .172 * Math.cos(a), .172 * Math.sin(a), .022), .012, { z: -.007, bevel: .003 }), M.gold, 0, 0, 0, a > 0);
    const gw = new THREE.SphereGeometry(.014, 10, 8); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .785; add(bal, gw, M.gold, .205 * Math.cos(a), .205 * Math.sin(a), 0); }
    add(bal, spiralTube(.022, .125, 8.5, .0027, .024), M.blue);
    const e = grp(c, .19 * Math.cos(3.6), .19 * Math.sin(3.6), -.04); H.esc = e; add(e, ext(gearShape(.04, .06, 15, [circPath(0, 0, .012)]), .008, {}), M.gold);
    add(c, ext(stadium(.105 * Math.cos(3.6), .105 * Math.sin(3.6), .03 * Math.cos(3.6), .03 * Math.sin(3.6), .014), .007, { z: -.036 }), M.steel);
    add(c, new THREE.BoxGeometry(.012, .02, .012), M.ruby, .125 * Math.cos(3.45), .125 * Math.sin(3.45), -.03); add(c, new THREE.BoxGeometry(.012, .02, .012), M.ruby, .125 * Math.cos(3.75), .125 * Math.sin(3.75), -.03);
  }
  // ---------- mainplate ----------
  {
    const g = part('plate', 'Mainplate', 'Mainplate', 'The foundation everything is built on, cut open so light passes through and finished with circular graining.', .7, .9, .98);
    const holes = [circPath(Tc[0], Tc[1], .335), circPath(B[0], B[1], .27), circPath(-.52, 0, .2), circPath(.52, 0, .2), circPath(-.42, -.63, .085), circPath(.42, -.63, .085), circPath(-.58, .5, .07), circPath(.58, .5, .07), circPath(0, 0, .09)];
    add(g, ext(circShape(0, 0, .9, holes), .06, { z: -.17, bevel: .009, curve: 40 }), M.plate);
    add(g, ring(.9, .938, -.17, -.105, .006, { segs: 160 }), M.gold);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .26; screw(g, .03, .8 * Math.cos(a), .8 * Math.sin(a), -.112, M.blue, false, a); }
    for (const [x, y] of [[-.6, .22], [.6, .2], [.2, -.3], [-.21, -.3]]) jewel(g, x, y, -.114, false, .8);
  }
  // ---------- back bridges ----------
  {
    const g = part('backb', 'Back bridges', 'Back bridges', 'Seen through the case back: Geneva-striped bridges, gold chatons and blued screws, with a polished steel bridge carrying the tourbillon.', -.8, .45, .95);
    const s = new THREE.Shape(); s.absarc(0, 0, .88, -.35, Math.PI + .35, false); s.lineTo(-.36, -.13); s.lineTo(.36, -.13); s.closePath();
    [circPath(-.5, .28, .13), circPath(.5, .28, .13), circPath(B[0], B[1], .16), circPath(-.2, -.02, .05), circPath(.2, -.02, .05)].forEach(h => s.holes.push(h));
    add(g, ext(s, .055, { z: -.3, bevel: shell ? .018 : .01, bs: shell ? 1 : 2, curve: 48 }), M.bridgeBack);
    for (const p of [W2, W3, [-.6, .22], [.6, .2], [0, .18]]) jewel(g, p[0], p[1], -.298, true, 1.1);
    for (let i = 0; i < 7; i++) { const a = -.2 + i / 6 * (Math.PI + .4); screw(g, .034, .78 * Math.cos(a), .78 * Math.sin(a), -.29, M.blue, true, a * 2); }
    add(g, ext(stadium(-.47, Tc[1], .47, Tc[1], .085, [circPath(0, Tc[1], .022)]), .045, { z: -.3, bevel: .012 }), M.steel);
    jewel(g, 0, Tc[1], -.298, true, 1.1); screw(g, .03, -.47, Tc[1], -.292, M.blue, true, .5); screw(g, .03, .47, Tc[1], -.292, M.blue, true, 1.4);
    add(g, ring(.06, .13, -.335, -.3, .006, { segs: 40 }), M.steel);
  }
  mkCrystal(3.9, 0); mkRotor(-1.4, .2, T.rotor); mkBack(-1.95, 0, T.caseback, 'Eight screws and a second sapphire window, so the rotor and bridges can be seen from behind.'); mkStrap();
  }
  // ================= Classic automatic =================
  function buildClassic() {
    mkCase(1.5, 1, false, 'Brushed flanks, mirror-polished bevels and a screw-down crown. It carries the movement and keeps water and dust out.');
    { // bezel
      const g = part('bezel', 'Polished bezel', 'Bezel', 'A mirror-polished ring that locks the crystal in place and frames the dial.', 3.55, .12, 1.15);
      if (!shell) {
      add(g, lathe([[.955, .12], [1.10, .12], [1.118, .14], [1.118, .178]], { segs: 200 }), M.caseP);
      add(g, lathe([[1.118, .178], [1.108, .208], [1.08, .236], [1.04, .254], [.99, .262]], { segs: 200, smooth: true }), M.caseP, 0, 0, 0, true);
      add(g, lathe([[.99, .262], [.955, .262], [.955, .12]], { segs: 200 }), M.caseP, 0, 0, 0, true);
      add(g, ring(1.085, 1.122, .146, .172, .004, { segs: 200 }), M.accent); }
    }
    { // dial
      const g = part('dial', 'Sunburst dial', 'Dial', 'Brushed outward from the centre so it catches light like a sunburst, with applied markers and a date at three.', 2.45, .4, 1.0);
      if (!shell) {
      add(g, ring(0, .945, .03, .058, .004, { segs: 128 }), M.dial);
      add(g, annulus(.0001, .0584, .94, .0584, .94, { segs: 128 }), M.sun, 0, 0, 0, true);
      add(g, annulus(.0001, .0592, .94, .0592, .94, { segs: 128 }), ink(T.dialPrint), 0, 0, 0, true).renderOrder = 2;
      for (let h = 0; h < 12; h++) {
        if (h === 3) continue;
        const n = grp(g); n.rotation.z = -h / 12 * TAU;
        for (const dx of h === 0 ? [-.036, .036] : [0]) {
          const w = h % 3 === 0 ? .058 : .046;
          add(n, ext(poly([[dx - w / 2, .63], [dx + w / 2, .63], [dx + w / 2, .86], [dx - w / 2, .86]]), .042, { z: .058, bevel: .013, bs: 1 }), M.accent);
          add(n, ext(poly([[dx - .007, .66], [dx + .007, .66], [dx + .007, .83], [dx - .007, .83]]), .003, { z: .1 }), M.lume, 0, 0, 0, true);
        }
      }
      add(g, ext(poly([[.585, -.085], [.815, -.085], [.815, .085], [.585, .085]], [[[.605, -.065], [.795, -.065], [.795, .065], [.605, .065]]]), .022, { z: .058, bevel: .006 }), M.accent);
      add(g, new THREE.PlaneGeometry(.19, .13), new THREE.MeshStandardMaterial({ map: T.date, roughness: .55, metalness: 0 }), .70, 0, .0605, true);
      const k = .0042, cr = [[183.5, 41.5], [179, 25], [188.5, 32.5], [194, 20], [200, 30.5], [206, 20], [211.5, 32.5], [221, 25], [216.5, 41.5]].map(([x, y]) => [(x - 200) * k, (31 - y) * k]);
      const lg = grp(g, 0, .5, .058);
      add(lg, ext(poly(cr), .02, { bevel: .005 }), M.accent); add(lg, ext(poly([[-17 * k, -13 * k], [17 * k, -13 * k], [17 * k, -18 * k], [-17 * k, -18 * k]]), .02, { bevel: .004 }), M.accent, 0, 0, 0, true); add(lg, new THREE.SphereGeometry(2.4 * k, 12, 8), M.accent, 0, 13.5 * k, .012, true); }
    }
    { // hands
      const g = part('hands', 'Hands', 'Hands', 'Faceted dauphine hands for the hours and minutes, and a blued seconds hand that sweeps round without ticking.', 3.0, .26, .9);
      if (!shell) {
      const mk = (z, L, w, t) => { const n = grp(g, 0, 0, z); add(n, ext(poly([[0, -t], [w, 0], [0, L], [-w, 0]]), .018, { bevel: .0085, bs: 1 }), M.accent); add(n, ext(poly([[-.011, .1], [.011, .1], [0, L * .78]]), .003, { z: .018 }), M.lume, 0, 0, 0, true); return n; };
      H.h = mk(.122, .5, .052, .13); H.m = mk(.143, .82, .042, .16);
      H.sec = grp(g, 0, 0, .165);
      add(H.sec, ext(poly([[-.0065, -.26], [.0065, -.26], [.003, .87], [-.003, .87]]), .008, {}), M.blue);
      add(H.sec, ext(circShape(0, -.2, .04, [circPath(0, -.2, .022)]), .008, {}), M.blue, 0, 0, 0, true);
      add(g, ring(0, .045, .115, .182, .01, { segs: 32 }), M.accent); }
    }
    const BR = [-.38, .30], W1 = [0, 0], W3 = [.34, .14], W4 = [.40, -.26], ES = [.12, -.50], BL = [-.34, -.38];
    { // mainplate
      const g = part('plate', 'Mainplate', 'Mainplate', 'The base of the movement. Every wheel and bridge is located on it by steel pins and ruby jewels.', 0, .9, .98);
      add(g, ext(circShape(0, 0, .9, [circPath(BL[0], BL[1], .2), circPath(.62, .5, .07), circPath(-.62, -.02, .06), circPath(.1, .66, .06)]), .06, { z: -.14, bevel: .009, curve: 40 }), M.plate);
      add(g, ring(.9, .938, -.14, -.075, .006, { segs: 160 }), M.gold);
      add(g, ring(.70, .81, -.082, -.07, .003, { segs: 120 }), M.goldB);
      for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .5; screw(g, .03, .6 * Math.cos(a), .6 * Math.sin(a), -.082, M.blue, false, a); }
      for (const p of [W1, W3, W4, BR]) jewel(g, p[0], p[1], -.084, false, .9);
    }
    { // gear train + balance
      const g = part('train', 'Gear train and balance', 'Gear train', 'The mainspring barrel drives four wheels down to the escapement, where the balance wheel swings back and forth to keep the time.', -.6, .75, .95);
      const b = grp(g, BR[0], BR[1], 0); H.barrel = b;
      add(b, ext(gearShape(.3, .32, 70, [circPath(0, 0, .04)]), .03, { z: -.215, bevel: .003 }), M.goldB);
      add(b, ring(.04, .285, -.235, -.185, .006, { segs: 80 }), M.goldB);
      add(b, ext(circShape(0, 0, .285, [...windows(.06, .19, 5, .03), circPath(0, 0, .035)]), .012, { z: -.248, bevel: .003 }), M.gold);
      add(b, spiralTube(.05, .18, 5, .007, -.225), M.blue);
      const wh = (key, p, r, n, k, z, mat) => { const w = grp(g, p[0], p[1], z); add(w, ext(wheelShape(r, r * 1.065, n, k), .02, { bevel: .003 }), mat); add(w, ext(gearShape(r * .14, r * .22, 10), .05, { z: -.02 }), M.steel, 0, 0, 0, true); H[key] = w; };
      wh('w1', W1, .24, 72, 5, -.215, M.gold); wh('w2', W3, .19, 60, 5, -.19, M.goldB); wh('w3', W4, .15, 50, 4, -.215, M.gold);
      const e = grp(g, ES[0], ES[1], -.2); H.esc = e; add(e, ext(gearShape(.055, .085, 15, [circPath(0, 0, .015)]), .01, {}), M.steel);
      add(g, ext(stadium(ES[0] - .09, ES[1] + .03, BL[0] + .2, BL[1] - .03, .02), .008, { z: -.2 }), M.steel);
      const bal = grp(g, BL[0], BL[1], -.2); H.bal = bal;
      add(bal, ring(.215, .25, -.016, .014, .005, { segs: 80 }), M.gold);
      for (const a of [0, Math.PI / 2]) add(bal, ext(stadium(-.218 * Math.cos(a), -.218 * Math.sin(a), .218 * Math.cos(a), .218 * Math.sin(a), .024), .012, { z: -.007, bevel: .003 }), M.gold, 0, 0, 0, a > 0);
      const gw = new THREE.SphereGeometry(.015, 10, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39; add(bal, gw, M.gold, .254 * Math.cos(a), .254 * Math.sin(a), 0); }
      add(g, spiralTube(.025, .15, 7, .0026, -.232).translate(BL[0], BL[1], 0), M.blue);
    }
    { // bridges
      const g = part('bridges', 'Bridges', 'Bridges', 'Rhodium-finished bridges, striped by hand, hold each wheel in a ruby jewel. Blued screws fasten them down.', -1.2, .5, .95);
      const s = new THREE.Shape(); s.absarc(0, 0, .88, -.82, Math.PI + .3, false); s.lineTo(-.16, -.02); s.lineTo(.06, -.2); s.closePath();
      [circPath(.1, .62, .075), circPath(.62, .2, .06), circPath(-.66, -.02, .05), circPath(.5, .5, .045)].forEach(h => s.holes.push(h));
      add(g, ext(s, .055, { z: -.3, bevel: shell ? .018 : .011, bs: shell ? 1 : 2, curve: 48 }), M.bridgeBack);
      add(g, ext(gearShape(.2, .214, 60, [circPath(0, 0, .03)]), .016, { z: -.322, bevel: .003 }), M.steel, BR[0], BR[1], 0); screw(g, .045, BR[0], BR[1], -.324, M.blue, true, .6);
      add(g, ext(gearShape(.11, .122, 34, [circPath(0, 0, .025)]), .016, { z: -.322, bevel: .003 }), M.steel, -.02, .7, 0); screw(g, .03, -.02, .7, -.324, M.blue, true, 1.2);
      for (const p of [W1, W3, W4]) jewel(g, p[0], p[1], -.298, true, 1.15);
      for (const a of [-.6, .1, .85, 1.6, 2.35, 3.2]) screw(g, .034, .79 * Math.cos(a), .79 * Math.sin(a), -.29, M.blue, true, a * 2);
      add(g, ext(stadium(-.78, -.46, BL[0], BL[1], .13, [circPath(BL[0], BL[1], .024)]), .05, { z: -.3, bevel: shell ? .018 : .012, bs: shell ? 1 : 2 }), M.bridgeBack);
      add(g, ext(circShape(BL[0], BL[1], .1, [circPath(BL[0], BL[1], .024)]), .054, { z: -.302, bevel: shell ? .018 : .012, bs: shell ? 1 : 2 }), M.bridgeBack, 0, 0, 0, true);
      jewel(g, BL[0], BL[1], -.3, true, 1.2); screw(g, .034, -.74, -.45, -.292, M.blue, true, .4);
      add(g, ext(poly([[BL[0] - .012, BL[1]], [BL[0] + .012, BL[1]], [BL[0] + .2, BL[1] - .16], [BL[0] + .18, BL[1] - .18]]), .008, { z: -.312 }), M.blue);
      add(g, ext(stadium(.0, -.66, .34, -.5, .1, [circPath(ES[0], ES[1] - .02, .02)]), .045, { z: -.3, bevel: .01 }), M.bridgeBack);
      jewel(g, ES[0], ES[1] - .02, -.298, true, .9); screw(g, .028, .31, -.51, -.292, M.blue, true, 2);
    }
    mkCrystal(4.1, 0); mkRotor(-1.9, .2, T.rotorC); mkBack(-2.5, 0, T.casebackC, 'Eight screws and a sapphire window, so the rotor and the striped bridges can be seen from behind.'); mkStrap();
  }

  (model === 'classic' ? buildClassic : buildConcept)();
  // merge static meshes that share a material under each moving node: far fewer draw calls
  (function bake() {
    const dyn = new Set(parts.map(p => p.g)); Object.values(H).forEach(o => dyn.add(o));
    if (byId.case.crown) dyn.add(byId.case.crown); (byId.case.push || []).forEach(o => dyn.add(o)); (byId.strap.halves || []).forEach(h => dyn.add(h[0]));
    root.updateMatrixWorld(true);
    for (const D of dyn) {
      const inv = new THREE.Matrix4().copy(D.matrixWorld).invert(), sets = new Map();
      const walk = o => { for (const c of o.children) { if (dyn.has(c) || c.isInstancedMesh) continue; if (c.isMesh) { const k = c.material.uuid + '|' + c.renderOrder; if (!sets.has(k)) sets.set(k, []); sets.get(k).push(c); } walk(c); } };
      walk(D);
      for (const list of sets.values()) {
        if (list.length < 2) { list[0].geometry = weld(list[0].geometry, mapped(list[0].material)); continue; }
        const gs = list.map(m => { const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); return g; });
        const merged = mergeGeometries(gs, false); if (!merged) continue;
        const mm = new THREE.Mesh(weld(merged, mapped(list[0].material)), list[0].material); mm.renderOrder = list[0].renderOrder; D.add(mm);
        for (const m of list) m.parent.remove(m); gs.forEach(g => g.dispose());
      }
      const prune = o => { for (const c of [...o.children]) { if (dyn.has(c)) continue; prune(c); if (!c.isMesh && !c.isInstancedMesh && c.children.length === 0) o.remove(c); } }; prune(D);
    }
  })();
  const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  let zc = 0;
  function setExplode(e) {
    const SP = .7; let lo = 1e9, hi = -1e9;
    for (const p of parts) {
      const k = sm(e * (1 + SP) - p.d * SP); p.k = k;
      p.g.position.set(0, p.lift * .42, p.z1 * k);
      if (p.id !== 'strap') { lo = Math.min(lo, p.z1 * k); hi = Math.max(hi, p.z1 * k); }
    }
    const kc = sm(e * 1.6 - .5);
    byId.case.crown.position.x = 1.125 + .32 * kc;
    for (const p of byId.case.push) { const a = p.userData.a, r = 1.115 + .28 * kc; p.position.set(r * Math.cos(a), r * Math.sin(a), -.17); }
    const so = 1 - sm(e * 2.4); M.strap.opacity = M.stitch.opacity = so; byId.strap.g.visible = so > .01;
    for (const [h, sy] of byId.strap.halves) h.position.set(0, sy * .5 * (1 - so), -.2 * (1 - so));
    zc = (lo + hi) / 2; root.position.z = -zc;
    return hi - lo;
  }
  const t0 = performance.now();
  function tick(now, date, spin = 0) {
    const t = (now - t0) / 1000, d = date || new Date();
    const s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    const R = (k, v) => { if (H[k]) H[k].rotation.z = v; };
    R('h', -h / 12 * TAU); R('m', -m / 60 * TAU); R('sec', -s / 60 * TAU); R('s', -((t % 60) / 60) * TAU); R('min', -((t / 60) % 30) / 30 * TAU);
    R('cage', -t * TAU / 24); R('bal', Math.sin(t * TAU * 2.5) * 1.7); R('esc', t * 2.6);
    R('barrel', t * .02); R('w1', -t * .05); R('w2', t * .16); R('w3', t * .16); R('w4', -t * .4); R('w5', -t * .45); R('w6', -t * .6); R('w7', t * .7);
    H.rotor.rotation.z = spin;
  }
  function tint(mat, c, k) { mat.color.lerp(rgb(c[0], c[1], c[2]), k); }
  const look = { c: CASES.steel, d: DIALS.black };
  function setCase(k) { if (CASES[k]) look.c = CASES[k]; }
  function setDial(k) { if (DIALS[k]) look.d = DIALS[k]; }
  function blend(k = 1) { tint(M.caseP, look.c.p, k); tint(M.caseB, look.c.b, k); tint(M.accent, look.c.a, k); M.caseP.roughness += (look.c.rough - M.caseP.roughness) * k; tint(M.dial, look.d.c, k); tint(M.ceramic, look.d.c, k); tint(M.sun, look.d.s, k); }
  function light(L) { const d = 1 - L; INKS.forEach(m => m.color.setScalar(.05 + .95 * L)); M.lume.emissive.setRGB(.10 - d * .04, .12 + d * .72, .09 + d * .42); M.lume.emissiveIntensity = 1 + d * .7; M.ruby.emissiveIntensity = L; M.stitch.emissive.setRGB(0, 0, 0); }
  setExplode(0); tick(t0);
  return { root, parts, byId, M, H, ink, model, count: () => count, setExplode, tick, setCase, setDial, blend, light, zc: () => zc };
}
