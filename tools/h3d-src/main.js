import * as THREE from 'three';
import { makeTextures, studio } from './tex.js';
import { createWatch, CASES, DIALS } from './watch.js';
export { CASES, DIALS };
export { mountCards, CARDS } from './cards.js';
export { mountBuilder } from './atelier.js';
export { mountStory } from './story.js';
export { mountHand, HANDCARDS } from './handcards.js';

const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const KEYS = [[0, 0, .30], [4, 0, .52], [9.5, 1, .98], [13.5, 1, 1.10], [18, 1, 2.14], [21, 1, 2.26], [27, 0, .30]];

export async function mount(el, opts = {}) {
  const canvas = el.querySelector('canvas'), labelBox = el.querySelector('.h3-labels');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = opts.exposure || 1.12;
  if (document.fonts && document.fonts.load) await Promise.race([Promise.all([document.fonts.load('600 40px Cinzel'), document.fonts.load('600 40px Archivo')]).catch(() => 0), new Promise(r => setTimeout(r, 1200))]);
  const scene = new THREE.Scene(); scene.environment = studio(renderer);
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 100);
  const TX = makeTextures(), cache = {};
  let W = cache[opts.model || 'concept'] = createWatch(TX, opts.model || 'concept');
  const pivot = new THREE.Group(); pivot.add(W.root); scene.add(pivot);
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // soft glow on highlights: a small blurred copy of each frame, screened over the canvas
  let glow = null, gctx = null;
  if (!opts.noGlow) { glow = document.createElement('canvas'); glow.className = 'h3-glow'; glow.setAttribute('aria-hidden', 'true'); canvas.after(glow); gctx = glow.getContext('2d'); }
  const t00 = performance.now();
  const st = { e: 0, eT: 0, yaw: .3, yawT: .3, pitch: .2, pitchT: .2, dist: 9, auto: !reduce && !opts.manual && opts.auto !== false, t: 0, L: 1, LT: 1, hx: 0, hy: 0, px: 0, py: 0, kc: 'steel', kd: 'black', focus: null, vyaw: 0, rot: Math.PI - .7, rv: 0, w: 1, h: 1, lab: 0, drag: false, seen: true };
  let labels = [];
  function mkLabels() {
    labelBox.textContent = '';
    labels = W.parts.filter(p => p.id !== 'strap').map(p => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'h3-l'; b.dataset.p = p.id; b.innerHTML = '<span></span>'; b.firstChild.textContent = p.short; b.setAttribute('aria-label', p.name);
      b.addEventListener('click', ev => { ev.stopPropagation(); api.focus(st.focus === p.id ? null : p.id); }); labelBox.appendChild(b); return { p, b };
    });
    wk = -1;
  }
  const v = new THREE.Vector3(); let wk = -1; mkLabels();
  const slow = { n: 0, ema: .016, lvl: 0 }; let pr = Math.min(devicePixelRatio || 1, opts.maxDpr || 2);
  function size() {
    const r = canvas.getBoundingClientRect(), w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
    if (w === st.w && h === st.h) return; st.w = w; st.h = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  function fit(dt) {
    const tv = Math.tan(cam.fov * Math.PI / 360), pad = 1 - Math.min(.3, 2 * (34 * st.lab) / st.h), th = tv * cam.aspect;
    let need = 0;
    for (const p of W.parts) {
      if (p.id === 'strap') continue;
      v.set(0, 0, 0); p.g.localToWorld(v);
      const R = p.id === 'case' ? 1.42 : p.id === 'tourb' ? 1.0 : p.R;
      need = Math.max(need, (Math.abs(v.x) + R * (.55 + .45 * Math.abs(Math.cos(st.yaw)))) / th + v.z, (Math.abs(v.y) + R * 1.34) / (tv * pad) + v.z);
    }
    need *= 1.04; st.dist += (need - st.dist) * (dt ? 1 - Math.exp(-dt * 4) : 1);
    cam.position.set(0, 0, st.dist); cam.lookAt(0, 0, 0);
  }
  function place() {
    const a = sm((st.e - .72) / .2); st.lab = a; labelBox.style.opacity = a; labelBox.style.visibility = a > .02 ? 'visible' : 'hidden'; if (a <= .02) return;
    const ppu = (st.h / 2) / Math.tan(cam.fov * Math.PI / 360);
    const items = labels.map(l => { v.set(l.p.anchor[0], l.p.anchor[1], 0); l.p.g.localToWorld(v); const d = st.dist - v.z; v.project(cam); return { l, x: (v.x * .5 + .5) * st.w, y: (-v.y * .5 + .5) * st.h, r: (l.p.id === 'case' ? 1.0 : l.p.R) * ppu / d }; }).sort((p, q) => p.x - q.x);
    let top = 1e9, bot = -1e9; items.forEach(it => { top = Math.min(top, it.y - it.r); bot = Math.max(bot, it.y + it.r); });
    top = Math.max(44, top - 16); bot = Math.min(st.h - 44, bot + 16);
    if (wk !== st.w) { wk = st.w; labels.forEach(l => { l.w = l.b.firstChild.offsetWidth || l.p.short.length * 7.2 + 14; }); }
    const rows = { up: [-1e9, -1e9, -1e9], dn: [-1e9, -1e9, -1e9] };
    items.forEach((it, i) => {
      const up = i % 2 === 0, k = up ? 'up' : 'dn', w = it.l.w - 8, L = it.x - w / 2, row = rows[k];
      let lv = row.findIndex(r => L > r + 3); if (lv < 0) lv = row.indexOf(Math.min(...row)); row[lv] = it.x + w / 2;
      const y = up ? top - lv * 15 : bot + lv * 15, edge = up ? it.y - it.r : it.y + it.r;
      it.l.b.className = 'h3-l ' + k + (st.focus === it.l.p.id ? ' on' : '');
      it.l.b.style.setProperty('--len', Math.max(6, Math.abs(edge - y) - 2).toFixed(0) + 'px');
      const hx = Math.max(w / 2 + 6, Math.min(st.w - w / 2 - 6, it.x)); it.l.b.firstChild.style.marginLeft = (hx - it.x).toFixed(1) + 'px';
      it.l.b.style.transform = `translate(${it.x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }
  let last = 0, gk = 0;
  function frame(now, force) {
    const raw = force ? 0 : Math.max(0, (now - last) / 1000 || 0), dt = Math.min(.05, raw); last = Math.max(last, now); size();
    slow.run = raw > .1 ? (slow.run || 0) + 1 : 0; if (raw > 0 && raw < .5 && (raw <= .1 || slow.run > 40)) { slow.n++; slow.ema += (raw - slow.ema) * .05; if (slow.n > 180 && slow.ema > .042 && slow.lvl < 2) { slow.lvl++; slow.n = 0; if (slow.lvl === 1 && glow) { glow.remove(); glow = gctx = null; } else { pr = Math.max(Math.min(1, pr), pr * .7); st.w = -1; size(); } } }
    if (st.auto && !force) {
      st.t = (st.t + dt) % KEYS[KEYS.length - 1][0];
      let i = 0; while (i < KEYS.length - 2 && st.t > KEYS[i + 1][0]) i++;
      const k0 = KEYS[i], k1 = KEYS[i + 1], f = sm((st.t - k0[0]) / (k1[0] - k0[0])); st.eT = k0[1] + (k1[1] - k0[1]) * f; st.yawT = k0[2] + (k1[2] - k0[2]) * f; st.pitchT = .2;
    }
    const q = dt ? 1 - Math.exp(-dt * (st.auto ? 9 : 6)) : 1, y0 = st.yaw;
    if (!st.drag) { if (!st.auto) { st.yawT += st.vyaw * dt; st.vyaw *= Math.exp(-dt * 2.4); } st.yaw += (st.yawT - st.yaw) * q; st.pitch += (st.pitchT - st.pitch) * q; }
    st.e += (st.eT - st.e) * (dt ? 1 - Math.exp(-dt * (st.auto ? 12 : 3.2)) : 1);
    const dy = st.yaw - y0; st.rv += (-7 * Math.sin(st.rot - Math.PI) - 1.1 * st.rv) * dt + dy * 5; st.rot += st.rv * dt;
    for (const p of W.parts) { const tgt = st.focus === p.id ? 1 : 0; p.lift += (tgt - p.lift) * (dt ? 1 - Math.exp(-dt * 7) : 1); }
    const qh = dt ? 1 - Math.exp(-dt * 5) : 1; st.px += (st.hx - st.px) * qh; st.py += (st.hy - st.py) * qh; st.L += (st.LT - st.L) * (dt ? 1 - Math.exp(-dt * 3.5) : 1);
    scene.environmentIntensity = .035 + .965 * st.L; W.light(st.L); if (glow) glow.style.opacity = st.L > .995 ? '' : String(.42 + .55 * (1 - st.L));
    pivot.rotation.set(st.pitch + st.py * .07, st.yaw + st.px * .13, -.1 * (1 - st.e), 'XYZ');
    W.blend(dt ? 1 - Math.exp(-dt * 5) : 1); W.setExplode(st.e); W.tick(now, opts.date, st.rot);
    const tt = (now - t00) / 1000; if (!reduce) scene.environmentRotation.set(.05 * Math.sin(tt * .23), .55 * Math.sin(tt * .31) + .25 * Math.sin(tt * .13), 0);
    pivot.updateMatrixWorld(true); fit(dt); place(); renderer.render(scene, cam);
    if (gctx && (force || (gk = (gk + 1) % 3) === 0)) { const gw = Math.max(2, Math.round(st.w / 5)), gh = Math.max(2, Math.round(st.h / 5)); if (glow.width !== gw || glow.height !== gh) { glow.width = gw; glow.height = gh; } gctx.clearRect(0, 0, gw, gh); gctx.drawImage(canvas, 0, 0, gw, gh); }
    if (opts.onState) opts.onState(st);
  }
  let raf = 0, running = false;
  const loop = now => { raf = requestAnimationFrame(loop); if (!document.hidden && st.seen) frame(now); };
  function run(on) { if (on && !running && !opts.manual) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } else if (!on && running) { running = false; cancelAnimationFrame(raf); } }
  // interaction
  let px = 0, py = 0, moved = 0, pid = null;
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2();
  canvas.addEventListener('pointerdown', e => { if (e.button) return; pid = e.pointerId; px = e.clientX; py = e.clientY; moved = 0; st.drag = true; st.vyaw = 0; if (st.auto) { st.auto = false; } try { canvas.setPointerCapture(pid); } catch (_) { } });
  canvas.addEventListener('pointermove', e => { if (!st.drag || e.pointerId !== pid) return; const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (moved > 6) st.turned = true; st.yaw += dx * .0085; st.yawT = st.yaw; st.vyaw = dx * .0085 * 60 * .5; if (e.pointerType !== 'touch') { st.pitch = Math.max(-.7, Math.min(.9, st.pitch + dy * .005)); st.pitchT = st.pitch; } });
  const up = e => {
    if (!st.drag || (e.pointerId !== undefined && e.pointerId !== pid)) return; st.drag = false;
    if (moved < 6 && e.type === 'pointerup') {
      const r = canvas.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(nd, cam);
      const hit = ray.intersectObject(pivot, true).find(h => !(h.object.material.transparent)); let id = null;
      if (hit) { let o = hit.object; while (o && o.parent !== W.root) o = o.parent; const p = W.parts.find(p => p.g === o); if (p && p.id !== 'strap') id = p.id; }
      api.focus(id && id !== st.focus ? id : null, true);
    }
  };
  canvas.addEventListener('pointermove', e => { if (st.drag || e.pointerType !== 'mouse') return; const r = canvas.getBoundingClientRect(); st.hx = ((e.clientX - r.left) / r.width - .5) * 2; st.hy = ((e.clientY - r.top) / r.height - .5) * 2; });
  canvas.addEventListener('pointerleave', () => { st.hx = st.hy = 0; });
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', up);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { st.seen = es[0].isIntersecting; }, { threshold: .02 }).observe(canvas);
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (opts.manual) return; size(); }).observe(canvas);
  const api = {
    get count() { return W.count(); }, get model() { return W.model; }, state: st,
    setModel(k) {
      if (k === W.model) return; pivot.remove(W.root); W = cache[k] || (cache[k] = createWatch(TX, k)); pivot.add(W.root);
      W.setCase(st.kc); W.setDial(st.kd); W.blend(1); st.focus = null; if (opts.onFocus) opts.onFocus(null); mkLabels(); if (opts.onModel) opts.onModel(k, W.count());
    },
    lights(on) { st.LT = on === undefined ? (st.LT > .5 ? 0 : 1) : (on ? 1 : 0); return st.LT > .5; },
    scrub(e, yaw) { st.auto = false; st.e = st.eT = Math.max(0, Math.min(1, e)); if (!st.turned && yaw !== undefined) { st.yawT = yaw; st.pitchT = .2; st.vyaw = 0; } },
    unturn() { st.turned = false; },
    explode(x) { st.auto = false; st.eT = Math.max(0, Math.min(1, x)); if (!st.turned) { st.yawT = .42 + .56 * sm(st.eT); st.pitchT = .2; st.vyaw = 0; } if (x < .6 && st.focus) api.focus(null); },
    play(on) { st.auto = on === undefined ? !st.auto : !!on; if (st.auto) { st.turned = false; if (st.focus) api.focus(null); st.t = st.e > .5 ? 21 : 0; while (st.yaw > Math.PI) { st.yaw -= 2 * Math.PI; } while (st.yaw < -Math.PI) { st.yaw += 2 * Math.PI; } } },
    focus(id, soft) { st.focus = id; if (id) { st.auto = false; if (st.eT < .9) { st.eT = 1; if (!st.turned) { st.yawT = .98; st.pitchT = .2; st.vyaw = 0; } } } if (opts.onFocus) opts.onFocus(id ? W.byId[id] : null); },
    setCase(k) { st.kc = k; W.setCase(k); }, setDial(k) { st.kd = k; W.setDial(k); },
    set(o) { Object.assign(st, o); if (o.e !== undefined) st.eT = o.e; if (o.yaw !== undefined) st.yawT = o.yaw; if (o.pitch !== undefined) st.pitchT = o.pitch; }, render(now) { frame(now === undefined ? performance.now() : now, true); },
    info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; },
    shot(type = 'image/png', q) { frame(performance.now(), true); return canvas.toDataURL(type, q); }, stop() { run(false); }, start() { run(true); },
  };
  frame(performance.now(), true); run(true);
  return api;
}
