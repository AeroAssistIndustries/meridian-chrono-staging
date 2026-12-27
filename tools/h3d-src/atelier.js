// Watch builder engine: one live watch assembled from interchangeable parts, with its own camera, lights and picture export.
import * as THREE from 'three';
import { makeTextures, studio } from './tex.js';
import { createWatch } from './watch.js';
import { Kit, wipe, makeMats, metalInto, buildCase, buildBezel, buildDial, buildHands, buildStrap, engraveTex } from './atelier-parts.js';
import { clean, METAL } from './atelier-data.js';
const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, TAU = Math.PI * 2, lin = c => new THREE.Color().setRGB(c[0], c[1], c[2]);
// where the camera goes for each step
export const VIEWS = {
  all: { yaw: -.42, pitch: .26, z: 1.1, x: 0, y: 0 }, front: { yaw: -.14, pitch: .12, z: .96, x: 0, y: 0 }, case: { yaw: -.78, pitch: .2, z: .78, x: .1, y: 0 }, bezel: { yaw: -.36, pitch: .5, z: .60, x: 0, y: .14 },
  dial: { yaw: .2, pitch: .25, z: .62, x: 0, y: 0 }, marker: { yaw: .22, pitch: .16, z: .47, x: .04, y: .24 }, hand: { yaw: -.16, pitch: .15, z: .5, x: 0, y: .1 }, strap: { yaw: -.5, pitch: -.36, z: .98, x: 0, y: -.42 }, back: { yaw: Math.PI - .16, pitch: .06, z: .74, x: 0, y: 0 },
};
const PARTS = { arch: ['case', 'bezel', 'dial', 'hands'], metal: ['bezel', 'dial'], bezel: ['bezel', 'dial'], bmetal: ['bezel'], insert: ['bezel'], stone: ['bezel'], finish: ['dial'], color: ['dial'], counter: ['dial'], marker: ['dial', 'hands'], trim: ['bezel', 'dial'], hand: ['hands'], strap: ['strap'], hide: ['strap'] };

export async function mountBuilder(el, opts = {}) {
  const canvas = el.querySelector('canvas'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  if (document.fonts && document.fonts.load) await Promise.race([Promise.all([document.fonts.load('600 40px Cinzel'), document.fonts.load('600 40px Archivo')]).catch(() => 0), new Promise(r => setTimeout(r, 1200))]);
  const scene = new THREE.Scene(); scene.environment = studio(renderer);
  const sun = new THREE.DirectionalLight(0xfff4e4, 1.7); sun.position.set(-2.4, 3.6, 5.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -1.3, right: 1.3, top: 1.3, bottom: -1.3, near: 3, far: 11 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .004; sun.shadow.radius = 3.5; scene.add(sun, sun.target);
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 100), pivot = new THREE.Group(); scene.add(pivot);
  const TX = makeTextures(), M = makeMats(TX), TX2 = Object.create(TX), back = new THREE.CanvasTexture(document.createElement('canvas')); back.colorSpace = THREE.SRGBColorSpace; back.anisotropy = 16;
  for (const k of ['caseback', 'casebackC']) Object.defineProperty(TX2, k, { value: back });
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, shells = {}, anim = {}, tgt = new Map(), moon = { g: null };
  let W = null, B = null, own = {}, glow = null, gctx = null;
  if (!opts.noGlow) { glow = document.createElement('canvas'); glow.className = 'h3-glow'; glow.setAttribute('aria-hidden', 'true'); canvas.after(glow); gctx = glow.getContext('2d'); }
  const st = { yaw: opts.manual ? 0 : -2.6, pitch: .5, z: 1.25, x: 0, y: 0, view: 'all', v: { ...VIEWS.all }, e: 0, eT: 0, L: 1, LT: 1, dist: 9, w: 1, h: 1, drag: false, vy: 0, hx: 0, hy: 0, px: 0, py: 0, rot: Math.PI - .7, rv: 0, sweep: 0, idle: 0, seen: true, zoom: 1, ct: 0, run: false, k: opts.manual ? 1 : 0 };
  const part = id => W.byId[id].g;
  function shell(k) { if (!shells[k]) { const w = shells[k] = createWatch(TX2, k, { shell: true }); own[k] = {}; for (const id of ['case', 'bezel', 'dial', 'hands']) { const g = new THREE.Group(); w.byId[id].g.add(g); own[k][id] = g; }
    w.byId.crystal.g.traverse(o => { if (o.isMesh) o.material = o.material === w.M.glass ? M.glass : o.material; }); w.mainInks = 1; } return shells[k]; }
  const aim = (m, d, now) => { tgt.set(m, d); if (now) { m.color.copy(d.c); m.roughness = d.r; m.metalness = d.m; if (m.clearcoat !== undefined) m.clearcoat = d.cc; } };
  let strapMats = new Set();
  function set(next, o = {}) {
    next = clean(next); const was = B, k = next.arch === 'tourb' ? 'concept' : 'classic', ch = new Set(), sh = shell(k), swap = W !== sh; next.trimM = next.trim === 'match' ? next.metal : next.trim;
    if (swap) { if (W) pivot.remove(W.root); W = sh; pivot.add(W.root); }
    if (!was || swap) ['case', 'bezel', 'dial', 'hands', 'strap'].forEach(x => ch.add(x)); else for (const key in PARTS) if (was[key] !== next[key]) PARTS[key].forEach(x => ch.add(x));
    B = next; const O = own[k], pick = v => v === 'match' ? B.metal : v, now = !was || o.now;
    aim(M.cP, metalInto(0, B.metal), now); aim(M.cB, metalInto(1, B.metal), now); aim(M.zP, metalInto(0, pick(B.bmetal)), now); aim(M.lkP, metalInto(0, pick(B.link)), now); if (M.mesh) aim(M.mesh, { ...metalInto(1, B.metal), r: .24 }, now);
    const t = metalInto(0, B.trimM); t.r = Math.max(t.r, .09); if (B.trimM === 'steel') t.c.multiplyScalar(.82); aim(M.tr, t, now); const S = { match: t, blue: { c: lin([.02, .085, .62]), r: .12, m: 1, cc: 0 }, red: { c: lin([.62, .015, .012]), r: .3, m: .1, cc: 0 }, orange: { c: lin([.85, .2, .012]), r: .3, m: .05, cc: 0 } }[B.second]; aim(M.sec, S, now);
    // the movement shell keeps its own finishes, but follows the chosen metals and colour where they show
    const w = W.M; w.caseP.color.copy(M.cP.color); w.accent = w.accent; aim(w.caseP, metalInto(0, B.metal), now); aim(w.caseB, metalInto(1, B.metal), now); aim(w.accent, t, now); if (k === 'concept') { const c = metalInto(0, 'steel'); c.c = lin(DARK(B.color)); aim(w.dial, { c: c.c, r: .22, m: .4, cc: 1 }, now); }
    if (ch.has('case')) { wipe(O.case); buildCase(O.case, M, W, B.arch === 'chrono' || B.arch === 'tourb'); }
    if (ch.has('bezel')) { wipe(O.bezel); buildBezel(O.bezel, M, B); }
    if (ch.has('dial')) { wipe(O.dial); buildDial(O.dial, M, TX, B, W, moon); }
    if (ch.has('hands')) { wipe(O.hands); buildHands(O.hands, M, B, W); }
    if (ch.has('strap')) { strapMats = buildStrap(W, M, TX, B); if (M.mesh && !tgt.has(M.mesh)) aim(M.mesh, { ...metalInto(1, B.metal), r: .24 }, true); }
    if (!was || was.engrave !== B.engrave || was.metal !== B.metal || swap) { const x = engraveTex(B.engrave, !!METAL[B.metal].dk); back.image = x.image; back.needsUpdate = true; }
    if (!now && !o.quiet) { const lead = { arch: ['bezel', 'dial', 'hands'] }; ch.forEach(x => { if (x !== 'case') anim[x] = 0; }); if (swap || was.arch !== B.arch) lead.arch.forEach((x, i) => { anim[x] = -.12 * i; }); st.sweep += 1.1; }
    if (!st.run) st.ct = B.arch === 'tourb' ? 24 : 0; if (now || opts.manual) light(st.L); return B;
  }
  const DARK = key => ({ black: [.012, .012, .014], blue: [.008, .03, .115], green: [.006, .055, .03], burgundy: [.09, .006, .015], white: [.10, .10, .105], silver: [.09, .092, .1], slate: [.035, .037, .042], ice: [.03, .075, .1], turquoise: [.008, .085, .08], champagne: [.095, .062, .022], salmon: [.12, .04, .022], pink: [.12, .045, .06] }[key]);
  const GL = { green: [.05, .95, .34], blue: [.03, .36, 1] };
  function light(L) { const d = 1 - L; W.light(L); const g = GL[B.glow]; for (const m of [M.lume, W.M.lume]) { m.emissive.setRGB(.10 * L + g[0] * d, .12 * L + g[1] * d, .09 * L + g[2] * d); m.emissiveIntensity = 1 + d * .7; } sun.intensity = 1.7 * L; scene.environmentIntensity = .03 + .97 * L; }
  function size() { const r = canvas.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height)); if (w === st.w && h === st.h) return; st.w = w; st.h = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const slow = { n: 0, ema: .016, lvl: 0, run: 0 }; let pr = Math.min(devicePixelRatio || 1, opts.maxDpr || 2);
  const vec = new THREE.Vector3();
  function fitAll() { const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; return Math.max(1.78 / tv, 1.5 / th); }
  function fitOpen() { const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let need = 0; for (const p of W.parts) { if (p.id === 'strap') continue; vec.set(0, 0, 0); p.g.localToWorld(vec); const R = p.id === 'case' ? 1.4 : p.R; need = Math.max(need, (Math.abs(vec.x) + R * (.55 + .45 * Math.abs(Math.cos(st.yaw)))) / th + vec.z, (Math.abs(vec.y) + R * 1.2) / tv + vec.z); } return need; }
  const synod = 29.530588853, moonAge = d => (((d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % synod + synod) % synod;
  let last = 0; const t00 = performance.now();
  function frame(now, force) {
    const raw = force ? 0 : Math.max(0, (now - last) / 1000 || 0), dt = Math.min(.05, raw); last = Math.max(last, now); if (!st.hold) size();
    slow.run = raw > .1 ? slow.run + 1 : 0; if (raw > 0 && raw < .5 && (raw <= .1 || slow.run > 40)) { slow.n++; slow.ema += (raw - slow.ema) * .05; if (slow.n > 150 && slow.ema > .042 && slow.lvl < 3) { slow.lvl++; slow.n = 0; if (slow.lvl === 1 && glow) { glow.remove(); glow = gctx = null; } else if (slow.lvl === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } else { pr = Math.max(Math.min(1, pr), pr * .7); st.w = -1; size(); } } }
    const ex = r => dt ? 1 - Math.exp(-dt * r) : 1, tt = (now - t00) / 1000;
    if (!st.drag) { st.idle += dt; st.v.yaw += st.vy * dt; st.vy *= Math.exp(-dt * 2.6); }
    if (st.spin && !st.drag) st.v.yaw += dt * .55;
    const sway = !reduce && !st.spin && !opts.manual ? Math.min(1, Math.max(0, st.idle - 3) / 3) : 0, q = ex(st.drag ? 30 : 3.6), y0 = st.yaw, vz = st.v.z * st.zoom;
    st.yaw += (st.v.yaw + sway * .11 * Math.sin(tt * .5) - st.yaw) * q; st.pitch += (st.v.pitch + sway * .04 * Math.sin(tt * .37) - st.pitch) * q; const qz = ex(3.4); st.z += (vz - st.z) * qz; st.x += (st.v.x - st.x) * qz; st.y += (st.v.y - st.y) * qz; st.e += (st.eT - st.e) * ex(2.8); st.L += (st.LT - st.L) * ex(3.5);
    st.rv += (-7 * Math.sin(st.rot - Math.PI) - 1.1 * st.rv) * dt + (st.yaw - y0) * 5; st.rot += st.rv * dt; st.px += (st.hx - st.px) * ex(5); st.py += (st.hy - st.py) * ex(5);
    const qc = ex(6); for (const [m, d] of tgt) { m.color.lerp(d.c, qc); m.roughness += (d.r - m.roughness) * qc; m.metalness += (d.m - m.metalness) * qc; if (m.clearcoat !== undefined && d.cc !== undefined) m.clearcoat = d.cc; }
    light(st.L); if (glow) glow.style.opacity = st.L > .995 ? '' : String(.42 + .55 * (1 - st.L));
    pivot.rotation.set(st.pitch + st.py * .05, st.yaw + st.px * .08, -.06 * (1 - st.e) * Math.cos(st.yaw), 'XYZ'); W.setExplode(st.e);
    // parts settle into place after a change
    for (const id of ['bezel', 'dial', 'hands', 'strap']) { if (anim[id] === undefined) continue; anim[id] += dt / .75; const a = Math.max(0, anim[id]), f = a >= 1 ? 0 : (1 - a) * (1 - a) * (1 - a) * Math.cos(a * 5); if (id === 'strap') W.byId.strap.halves.forEach(([h, sy]) => { h.position.y += sy * .5 * f; }); else { const z = { bezel: .34, dial: .42, hands: .62 }[id]; W.byId[id].g.position.z += z * f; if (id === 'dial') { const c = W.byId.crystal.g; c.position.z += Math.max(0, .5 * f); } } if (anim[id] >= 1) delete anim[id]; }
    if (st.run) st.ct += dt; const D = opts.date || new Date(); W.tick(now, D, st.rot); const H = W.H, R = (k, v) => { if (H[k]) H[k].rotation.z = v; };
    if (B.arch === 'chrono' || B.arch === 'tourb') { st.cs = st.cs === undefined ? 0 : st.cs; const cs = st.run ? Math.floor(st.ct * 8) / 8 : st.ct; R('s', -(cs % 60) / 60 * TAU); R('min', -((st.ct / 60) % 30) / 30 * TAU); R('hr', -((st.ct / 3600) % 12) / 12 * TAU); }
    if (B.arch === 'moon' && moon.g) moon.g.rotation.z = Math.PI / 2 - moonAge(D) / synod * Math.PI;
    W.byId.case.push.forEach((p, i) => { p.userData.p = (p.userData.p || 0) * Math.exp(-dt * 9); const k = p.userData.p; p.position.x -= k * .05 * Math.cos(p.userData.a); p.position.y -= k * .05 * Math.sin(p.userData.a); });
    const fade = W.byId.strap.g.visible ? W.M.strap.opacity : 0; strapMats.forEach(m => { if (m === M.cB || m === M.cP || m === M.dark) return; }); W.byId.strap.g.visible = fade > .25;
    st.sweep *= Math.exp(-dt * 1.6); scene.environmentRotation.set(reduce ? 0 : .05 * Math.sin(tt * .23), (reduce ? 0 : .4 * Math.sin(tt * .29) + .2 * Math.sin(tt * .13)) + st.sweep, 0);
    pivot.updateMatrixWorld(true); const o = sm(st.e * 1.4), base = fitAll() * st.z, want = o > .001 ? base + (fitOpen() * 1.03 - base) * o : base; st.dist = want; const pan = 1 - o; cam.position.set(st.x * pan, st.y * pan, st.dist); cam.lookAt(st.x * pan, st.y * pan, 0);
    renderer.render(scene, cam);
    if (gctx && !st.hold) { const gw = Math.max(2, Math.round(st.w / 5)), gh = Math.max(2, Math.round(st.h / 5)); if (glow.width !== gw || glow.height !== gh) { glow.width = gw; glow.height = gh; } gctx.clearRect(0, 0, gw, gh); gctx.drawImage(canvas, 0, 0, gw, gh); }
  }
  let raf = 0, running = false; const loop = now => { raf = requestAnimationFrame(loop); if (!document.hidden && st.seen) frame(now); };
  function run(on) { if (on && !running && !opts.manual) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } else if (!on && running) { running = false; cancelAnimationFrame(raf); } }
  // drag to turn, tap a part to edit it, pinch to zoom
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(), pts = new Map(); let moved = 0, pinch = 0;
  canvas.addEventListener('pointerdown', e => { if (e.button) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; else { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = 99; } st.drag = true; st.vy = 0; st.idle = 0; st.spin = false; if (opts.onSpin) opts.onSpin(false); try { canvas.setPointerCapture(e.pointerId); } catch (_) { } });
  canvas.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) { if (e.pointerType === 'mouse') { const r = canvas.getBoundingClientRect(); st.hx = ((e.clientX - r.left) / r.width - .5) * 2; st.hy = ((e.clientY - r.top) / r.height - .5) * 2; } return; }
    const p = pts.get(e.pointerId), dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size > 1) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) api.zoom(pinch / d); pinch = d; return; }
    moved += Math.abs(dx) + Math.abs(dy); if (moved < 4) return; st.v.yaw += dx * .0085; st.vy = dx * .0085 * 60 * .35; if (e.pointerType !== 'touch') st.v.pitch = Math.max(-.9, Math.min(1.1, st.v.pitch + dy * .006));
  });
  const up = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (!pts.size) st.drag = false; pinch = 0; if (moved >= 6 || e.type !== 'pointerup') return;
    const r = canvas.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(nd, cam); const hit = ray.intersectObject(pivot, true).find(h => h.object.material !== M.glass && h.object.material !== W.M.glassEdge && !(h.object.material.transparent && h.object.material.isMeshBasicMaterial)); if (!hit) return;
    let o = hit.object; const pu = W.byId.case.push; while (o && o.parent !== W.root) { if (pu.includes(o)) { api.chrono(pu.indexOf(o)); return; } o = o.parent; } const p = W.parts.find(p => p.g === o); if (p && opts.onPick) opts.onPick(p.id);
  };
  ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, up)); canvas.addEventListener('pointerleave', () => { st.hx = st.hy = 0; });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { st.seen = es[es.length - 1].isIntersecting; }, { threshold: .01 }).observe(canvas);
  const near = (from, to) => { while (to - from > Math.PI) to -= TAU; while (to - from < -Math.PI) to += TAU; return to; };
  const api = {
    state: st, V: VIEWS, get build() { return B; }, set,
    view(k, o = {}) { const v = VIEWS[k] || VIEWS.all; st.view = k; st.v = { ...v, yaw: near(st.yaw, v.yaw) }; st.vy = 0; st.idle = 0; st.zoom = 1; if (!o.keep) { st.eT = 0; if (opts.onOpen) opts.onOpen(false); } },
    zoom(f) { st.zoom = Math.max(.5 / st.v.z * .62, Math.min(1.35 / st.v.z, st.zoom * f)); st.idle = 0; },
    open(on) { st.eT = on === undefined ? (st.eT > .5 ? 0 : 1) : on ? 1 : 0; st.v = { ...(st.eT ? { ...VIEWS.all, yaw: -1.02, pitch: .2 } : VIEWS.all) }; st.v.yaw = near(st.yaw, st.v.yaw); st.zoom = 1; if (opts.onOpen) opts.onOpen(st.eT > .5); return st.eT > .5; },
    lights(on) { st.LT = on === undefined ? (st.LT > .5 ? 0 : 1) : on ? 1 : 0; return st.LT > .5; },
    spin(on) { st.spin = on === undefined ? !st.spin : on; return st.spin; },
    chrono(i = 0) { const P = W.byId.case.push; if (!P.length) return; if (P[i]) P[i].userData.p = 1; if (i === 0) st.run = !st.run; else { st.run = false; st.ct = 0; } if (opts.onChrono) opts.onChrono(st.run); return st.run; },
    // a still at any size; returns a canvas
    shot(o = {}) {
      const w = o.w || 1200, h = o.h || 1200, s = { yaw: st.yaw, pitch: st.pitch, z: st.z, x: st.x, y: st.y, e: st.e, L: st.L, w: st.w, h: st.h, px: st.px, py: st.py, sweep: st.sweep, v: st.v, zoom: st.zoom, eT: st.eT, LT: st.LT }, v = { ...VIEWS.all, ...o }, pp = renderer.getPixelRatio(); for (const k in anim) delete anim[k];
      st.hold = true; st.v = { yaw: v.yaw, pitch: v.pitch, z: v.z, x: v.x, y: v.y }; Object.assign(st, { zoom: 1, px: 0, py: 0, e: o.e || 0, eT: o.e || 0, L: o.dark ? 0 : 1, LT: o.dark ? 0 : 1, sweep: o.sweep || 0 }); renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); frame(o.now || last, true);
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(canvas, 0, 0); Object.assign(st, s); st.hold = false; renderer.setPixelRatio(pp); renderer.setSize(s.w, s.h, false); cam.aspect = s.w / s.h; cam.updateProjectionMatrix(); frame(last, true); return c;
    },
    render(now) { frame(now === undefined ? performance.now() : now, true); }, info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, tex: renderer.info.memory.textures, geos: renderer.info.memory.geometries }; }, start() { run(true); }, stop() { run(false); },
  };
  set(opts.build || {}, { now: true }); frame(performance.now(), true); run(true); return api;
}
