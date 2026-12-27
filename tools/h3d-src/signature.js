// Assembles a signature watch. Used by the builder and by the inspection and delivery scenes.
import * as THREE from 'three';
import { createWatch } from './watch.js';
import { wipe, makeMats, engraveTex, lin } from './atelier-parts.js';
import { sigCase, sigBezel, sigDial, sigHands, sigStrap, wrap } from './signature-parts.js';
import { METAL, SIG, clean } from './signature-data.js';
const TAU = Math.PI * 2;
export function makeWatch(TX, build, opts = {}) {
  wrap(opts.wrap);
  const M = makeMats(TX), TX2 = Object.create(TX), back = new THREE.CanvasTexture(document.createElement('canvas')); back.colorSpace = THREE.SRGBColorSpace; back.anisotropy = 16; for (const k of ['caseback', 'casebackC']) Object.defineProperty(TX2, k, { value: back });
  const br = TX.brushed.clone(); br.repeat.set(1, 1); br.rotation = 0; br.center.set(.5, .5); br.needsUpdate = true; const lk = br.clone(); lk.rotation = Math.PI / 2; lk.needsUpdate = true;
  const S = o => new THREE.MeshStandardMaterial(o); M.cL = S({ metalness: 1, roughness: .42, roughnessMap: lk, bumpMap: lk, bumpScale: .3 }); M.cS = S({ metalness: 1, roughness: .36, roughnessMap: TX.sun, bumpMap: TX.sun, bumpScale: .12 }); M.gold = S({ color: lin([1, .72, .30]), metalness: 1, roughness: .16 }); M.ruby = new THREE.MeshPhysicalMaterial({ color: lin([.72, .02, .08]), roughness: .05, clearcoat: 1, emissive: lin([.25, 0, .02]) });
  let b = clean(build); const model = b.sig === 'tourb' ? 'concept' : 'classic', W = createWatch(TX2, model, { shell: true }), own = {}, X = { wheels: [], date: opts.date }, tgt = new Map(); for (const id of ['case', 'bezel', 'dial', 'hands']) { const g = new THREE.Group(); W.byId[id].g.add(g); own[id] = g; }
  W.byId.crystal.g.traverse(o => { if (o.isMesh && o.material === W.M.glass) o.material = M.glass; });
  const tri = k => k === 'match' ? b.metal : k, trimOf = () => b.sig === 'tourb' ? { rose: 'rose', titanium: 'steel', black: 'yellow' }[b.metal] : b.metal;
  const aim = (m, c, r, me, cc, now) => { tgt.set(m, { c: lin(c), r, m: me }); if (m.clearcoat !== undefined) m.clearcoat = cc || 0; if (now) { m.color.copy(lin(c)); m.roughness = r; m.metalness = me; } };
  function set(n, now) {
    n = clean(n); const was = b, first = !api.ready; if (n.sig !== b.sig) throw Error('other watch'); b = n; const m = METAL[b.metal], me = m.m === undefined ? 1 : m.m, cc = me < .5 ? 1 : 0; now = now || first;
    for (const x of [M.cP, W.M.caseP]) aim(x, m.p, m.r, me, cc, now); for (const x of [M.cB, M.cL, W.M.caseB]) aim(x, m.b, cc ? .3 : .42, me, cc, now); aim(M.cS, m.b, cc ? .3 : .36, me, 0, now);
    const t = METAL[trimOf()], tc = t === METAL.steel ? t.p.map(v => v * .86) : t.p; aim(M.tr, tc, Math.max(.07, t.r), 1, 0, now); aim(W.M.accent, tc, .08, 1, 0, now); const D = SIG[b.sig].dial[b.dial];
    if (b.sig === 'chrono') aim(M.sec, [.02, .085, .62], .12, 1, 0, now); else if (b.sig === 'tourb') aim(M.sec, [.62, .015, .012], .3, .1, 0, now); else aim(M.sec, tc, .08, 1, 0, now);
    if (b.sig === 'tourb') { aim(W.M.bridge, D.c.map(v => v * 1.15), .17, 1, 0, now); aim(W.M.plate, D.c.map(v => v * .42), .24, 1, 0, now); aim(W.M.dial, D.r, .22, .4, 1, now); aim(W.M.edge, b.dial === 'rhodium' ? [.9, .9, .93] : t.p, .05, 1, 0, now); }
    if (first) { sigCase(own.case, M, W, b); sigBezel(own.bezel, M, b); sigHands(own.hands, M, b, W); }
    const ch = { dial: first || was.dial !== b.dial || was.metal !== b.metal, strap: first || was.strap !== b.strap || was.dial !== b.dial };
    if (ch.dial) { X.wheels.length = 0; wipe(own.dial); sigDial(own.dial, M, TX, b, W, X); } if (ch.strap) { wrap(opts.wrap); sigStrap(W, M, TX, b); }
    if (first || was.engrave !== b.engrave || was.metal !== b.metal) { const e = engraveTex(b.engrave || (opts.blank ? 'SAPPHIRE  ·  AUTOMATIC' : ''), !!m.dk); back.image = e.image; back.needsUpdate = true; } api.ready = true; return { dial: ch.dial && !first && was.dial !== b.dial, strap: ch.strap && !first && was.strap !== b.strap };
  }
  const api = { W, M, own, set, get build() { return b; },
    light(L) { const d = 1 - L; W.light(L); for (const m of [M.lume, W.M.lume]) { m.emissive.setRGB(.10 * L + .04 * d, .12 * L + .5 * d, .09 * L + .95 * d); m.emissiveIntensity = 1 + d * .7; } M.ruby.emissiveIntensity = L; if (X.smoke) X.smoke.opacity = .26 + .2 * d; },
    // chrono: seconds run on the chronograph
    tick(now, dt, date, spin, ct) { const q = dt ? 1 - Math.exp(-dt * 6) : 1; for (const [m, d] of tgt) { m.color.lerp(d.c, q); m.roughness += (d.r - m.roughness) * q; m.metalness += (d.m - m.metalness) * q; } W.tick(now, date, spin); const H = W.H, R = (k, v) => { if (H[k]) H[k].rotation.z = v; }; if (b.sig !== 'one') { R('s', -((Math.floor(ct * 8) / 8) % 60) / 60 * TAU); R('min', -((ct / 60) % 30) / 30 * TAU); R('hr', -((ct / 3600) % 12) / 12 * TAU); } X.wheels.forEach(([w, s]) => { w.rotation.z = s * (now / 1000) * .22; }); } };
  set(b, true); return api;
}
