// Watch builder engine: the three signature watches, with a camera, lights and picture export.
import * as THREE from 'three';
import { makeTextures, studio, dim, ready, fine } from './tex.js';
import { makeWatch } from './signature.js';
import { clean, SIG } from './signature-data.js';
const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, TAU = Math.PI * 2;
// where the camera goes for each choice
export const VIEWS = {
  all: { yaw: -.42, pitch: .26, z: 1.1, x: 0, y: 0 }, front: { yaw: -.14, pitch: .12, z: 1.0, x: 0, y: 0 }, case: { yaw: -.72, pitch: .24, z: .80, x: .08, y: 0 },
  dial: { yaw: .2, pitch: .25, z: .60, x: 0, y: 0 }, strap: { yaw: -.5, pitch: -.32, z: 1.0, x: 0, y: -.42 }, back: { yaw: Math.PI - .16, pitch: .06, z: .74, x: 0, y: 0 },
  macro1: { yaw: -.34, pitch: .30, z: .30, x: .30, y: .34 }, macro2: { yaw: .30, pitch: .22, z: .30, x: -.34, y: -.34 },
};

export async function mountBuilder(el, opts = {}) {
  const canvas = el.querySelector('canvas'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  if (document.fonts && document.fonts.load) await Promise.race([Promise.all([document.fonts.load('600 40px Cinzel'), document.fonts.load('600 40px Archivo')]).catch(() => 0), new Promise(r => setTimeout(r, 1200))]);
  const scene = new THREE.Scene(); scene.environment = studio(renderer);
  const sun = new THREE.DirectionalLight(0xfff4e4, 1.7); sun.position.set(-2.4, 3.6, 5.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -1.3, right: 1.3, top: 1.3, bottom: -1.3, near: 3, far: 11 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .004; sun.shadow.radius = 3.5; scene.add(sun, sun.target);
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 100), pivot = new THREE.Group(); scene.add(pivot);
  const TX = makeTextures();
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, cache = {}, anim = {};
  let turn = 0, Q = null, W = null, M = null, B = null, glow = null, gctx = null;
  if (!opts.noGlow) { glow = document.createElement('canvas'); glow.className = 'h3-glow'; glow.setAttribute('aria-hidden', 'true'); canvas.after(glow); gctx = glow.getContext('2d'); }
  const st = { yaw: opts.manual ? 0 : -2.6, pitch: .5, z: 1.25, x: 0, y: 0, view: 'all', v: { ...VIEWS.all }, e: 0, eT: 0, L: 1, LT: 1, dist: 9, w: 1, h: 1, drag: false, vy: 0, hx: 0, hy: 0, px: 0, py: 0, rot: Math.PI - .7, rv: 0, sweep: 0, idle: 0, seen: true, zoom: 1, ct: 0, run: false, k: opts.manual ? 1 : 0 };
  function set(next, o = {}) {
    next = clean(next); const swap = !Q || Q.build.sig !== next.sig, first = !Q; let ch = null;
    B = next; const wait = ++turn;
    const show = () => { if (W) pivot.remove(W.root); Q = cache[B.sig]; W = Q.W; M = Q.M; pivot.add(W.root); Q.set(B, true); st.run = false; st.ct = 0; if (!first && !o.now) { ['bezel', 'dial', 'hands', 'strap'].forEach((k, i) => { anim[k] = -.1 * i; }); st.sweep += 1.1; } light(st.L); if (opts.onChrono) opts.onChrono(false); };
    if (swap) {
      if (first || o.now) { cache[next.sig] = cache[next.sig] || makeWatch(TX, next, { date: opts.date }); show(); return B; }
      // keep the current watch on stage until the next one is ready
      el.classList.add('busy'); setTimeout(async () => { if (wait !== turn && B.sig !== next.sig) return; const c = cache[next.sig] || (cache[next.sig] = makeWatch(TX, B.sig === next.sig ? B : next, { date: opts.date })); dim(c.W.root, scene); if (!c.warm) { await ready(renderer, c.W.root, cam, scene); c.warm = true; } if (B.sig !== next.sig || Q === c) { if (B.sig === Q.build.sig) el.classList.remove('busy'); return; } show(); el.classList.remove('busy'); }, 30); return B;
    }
    ch = Q.set(next, !!o.now); el.classList.remove('busy'); if (!first && !o.now && !o.quiet) { st.sweep += 1.1; if (ch) for (const k in ch) if (ch[k]) anim[k] = 0; } light(st.L); return B;
  }
  function light(L) { Q.light(L); dim(pivot, scene, .03 + .97 * L); sun.intensity = 1.7 * L; scene.environmentIntensity = .03 + .97 * L; }
  function size() { const r = canvas.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height)); if (w === st.w && h === st.h) return; st.w = w; st.h = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const slow = { n: 0, ema: .016, lvl: 0, run: 0 }; const full = Math.min(devicePixelRatio || 1, opts.maxDpr || 2); let pr = opts.manual ? full : full < 1.5 && fine.ok ? full * 1.5 : full; // on ordinary screens draw larger and let the browser scale down: finer edges
  const vec = new THREE.Vector3();
  function fitAll() { const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; return Math.max(1.78 / tv, 1.5 / th); }
  function fitOpen() { const tv = Math.tan(cam.fov * Math.PI / 360), th = tv * cam.aspect; let need = 0; for (const p of W.parts) { if (p.id === 'strap') continue; vec.set(0, 0, 0); p.g.localToWorld(vec); const R = p.id === 'case' ? 1.4 : p.R; need = Math.max(need, (Math.abs(vec.x) + R * (.55 + .45 * Math.abs(Math.cos(st.yaw)))) / th + vec.z, (Math.abs(vec.y) + R * 1.2) / tv + vec.z); } return need; }
  let last = 0; const t00 = performance.now();
  function frame(now, force) {
    const raw = force ? 0 : Math.max(0, (now - last) / 1000 || 0), dt = Math.min(.05, raw); last = Math.max(last, now); if (!st.hold) size();
    slow.run = raw > .1 ? slow.run + 1 : 0; if (raw > 0 && raw < .5 && (raw <= .1 || slow.run > 40)) { slow.n++; slow.ema += (raw - slow.ema) * .05; if (slow.n > (pr > full ? 35 : 90) && slow.ema > (pr > full ? .024 : .042) && slow.lvl < 4) { slow.n = 0; if (pr > full) { fine.off(); pr = full; st.w = -1; size(); } else { slow.lvl++; if (slow.lvl === 1 && glow) { glow.remove(); glow = gctx = null; } else if (slow.lvl === 2) { sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } else { pr = Math.max(.7, pr * .75); st.w = -1; size(); } } } }
    const ex = r => dt ? 1 - Math.exp(-dt * r) : 1, tt = (now - t00) / 1000;
    if (!st.drag) { st.idle += dt; st.v.yaw += st.vy * dt; st.vy *= Math.exp(-dt * 2.6); }
    if (st.spin && !st.drag) st.v.yaw += dt * .55;
    const sway = !reduce && !st.spin && !opts.manual ? Math.min(1, Math.max(0, st.idle - 3) / 3) : 0, q = ex(st.drag ? 30 : 3.6), y0 = st.yaw, vz = st.v.z * st.zoom;
    st.yaw += (st.v.yaw + sway * .11 * Math.sin(tt * .5) - st.yaw) * q; st.pitch += (st.v.pitch + sway * .04 * Math.sin(tt * .37) - st.pitch) * q; const qz = ex(3.4); st.z += (vz - st.z) * qz; st.x += (st.v.x - st.x) * qz; st.y += (st.v.y - st.y) * qz; st.e += (st.eT - st.e) * ex(2.8); st.L += (st.LT - st.L) * ex(3.5);
    st.rv += (-7 * Math.sin(st.rot - Math.PI) - 1.1 * st.rv) * dt + (st.yaw - y0) * 5; st.rot += st.rv * dt; st.px += (st.hx - st.px) * ex(5); st.py += (st.hy - st.py) * ex(5);
    light(st.L); if (glow) glow.style.opacity = st.L > .995 ? '' : String(.42 + .55 * (1 - st.L));
    pivot.rotation.set(st.pitch + st.py * .05, st.yaw + st.px * .08, -.06 * (1 - st.e) * Math.cos(st.yaw), 'XYZ'); W.setExplode(st.e);
    // parts settle into place after a change
    for (const id of ['bezel', 'dial', 'hands', 'strap']) { if (anim[id] === undefined) continue; anim[id] += dt / .75; const a = Math.max(0, anim[id]), f = a >= 1 ? 0 : (1 - a) * (1 - a) * (1 - a) * Math.cos(a * 5); if (id === 'strap') W.byId.strap.halves.forEach(([h, sy]) => { h.position.y += sy * .5 * f; }); else { const z = { bezel: .34, dial: .42, hands: .62 }[id]; W.byId[id].g.position.z += z * f; if (id === 'dial') { const c = W.byId.crystal.g; c.position.z += Math.max(0, .5 * f); } } if (anim[id] >= 1) delete anim[id]; }
    if (st.run) st.ct += dt; const D = opts.date || new Date(); Q.tick(now, force ? 0 : dt, D, st.rot, st.ct);
    W.byId.case.push.forEach((p, i) => { p.userData.p = (p.userData.p || 0) * Math.exp(-dt * 9); const k = p.userData.p; p.position.x -= k * .05 * Math.cos(p.userData.a); p.position.y -= k * .05 * Math.sin(p.userData.a); });
    const fade = W.byId.strap.g.visible ? W.M.strap.opacity : 0; W.byId.strap.g.visible = fade > .25;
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
  set(opts.build || {}, { now: true }); if (!opts.manual) { size(); await ready(renderer, scene, cam, scene); } Q.warm = true; frame(performance.now(), true); run(true); return api;
}
