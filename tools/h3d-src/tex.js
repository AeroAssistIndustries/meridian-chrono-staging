import * as THREE from 'three';
const TAU = Math.PI * 2;
function cv(S, H = S) { const c = document.createElement('canvas'); c.width = S; c.height = H; return [c, c.getContext('2d')]; }
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function tex(c, o = {}) {
  const t = new THREE.CanvasTexture(c);
  if (o.color) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
  t.anisotropy = o.aniso || 8; t.needsUpdate = true; return t;
}
// text along a circle, centred at angle a (0 = 12 o'clock, clockwise), reading from outside
function arcText(g, str, R, a, size, font, spacing = 1.12, flip = false) {
  g.save(); const fm = /^(\d+) (.*)$/.exec(font); g.font = fm ? `${fm[1]} ${size}px ${fm[2]}` : `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ws = [...str].map(ch => g.measureText(ch).width * spacing), total = ws.reduce((x, y) => x + y, 0);
  let ang = a - (flip ? -1 : 1) * total / R / 2;
  [...str].forEach((ch, i) => {
    const d = ws[i] / R; ang += (flip ? -1 : 1) * d / 2;
    g.save(); g.rotate(flip ? ang - Math.PI : ang); g.translate(0, flip ? R : -R); g.fillText(ch, 0, 0); g.restore();
    ang += (flip ? -1 : 1) * d / 2;
  });
  g.restore();
}
const SERIF = '"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif';
const SANS = 'Archivo,"Helvetica Neue",Arial,sans-serif';

let shared = null; // drawn once, used by every 3D view on the page
export const makeTextures = () => shared || (shared = drawTextures());
function drawTextures() {
  const T = {}, BIG = (navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 820) ? 1024 : 1536;
  const lazy = (k, f) => Object.defineProperty(T, k, { configurable: true, enumerable: true, get() { const v = f(); Object.defineProperty(T, k, { value: v }); return v; } });
  const lineText = (g, str, y, size, font, sp, col) => { g.save(); g.font = font.replace('SIZE', size + 'px'); g.fillStyle = col; g.textBaseline = 'middle'; g.textAlign = 'left'; const ws = [...str].map(ch => g.measureText(ch).width + sp * size); let x = -(ws.reduce((a, b) => a + b, 0) - sp * size) / 2; [...str].forEach((ch, i) => { g.fillText(ch, x, y); x += ws[i]; }); g.restore(); };
  { // brushed: streaks along u
    const [c, g] = cv(512, 512), r = rng(11); g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { const y = r() * 512, x = r() * 512, w = 60 + r() * 380, v = r(); g.fillStyle = `rgba(${v > .5 ? '255,255,255' : '0,0,0'},${.05 + r() * .12})`; g.fillRect(x, y, w, .6 + r() * 1.2); if (x + w > 512) g.fillRect(x - 512, y, w, 1); }
    T.brushed = tex(c, { repeat: [3, 7] });
  }
  { // Geneva stripes
    const [c, g] = cv(256, 256), r = rng(5);
    for (let k = 0; k < 4; k++) { const gr = g.createLinearGradient(k * 64, 0, k * 64 + 64, 0); gr.addColorStop(0, '#5c5c5c'); gr.addColorStop(.45, '#f2f2f2'); gr.addColorStop(.55, '#ffffff'); gr.addColorStop(1, '#6a6a6a'); g.fillStyle = gr; g.fillRect(k * 64, 0, 64, 256); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${r() * .08})`; g.fillRect(r() * 256, r() * 256, 1, 8 + r() * 30); }
    T.stripes = tex(c, { repeat: [1.6, 1.6], color: true }); T.stripes.rotation = .5;
    T.stripes2 = tex(c, { repeat: [1.9, 1.9], color: true }); T.stripes2.rotation = -.35;
  }
  { // perlage
    const [c, g] = cv(256, 256); g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, 256, 256);
    for (let y = -1; y < 9; y++) for (let x = -1; x < 9; x++) {
      const cx = x * 32 + (y % 2 ? 16 : 0), cy = y * 28; const gr = g.createRadialGradient(cx - 5, cy - 5, 1, cx, cy, 22);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, '#b8b8b8'); gr.addColorStop(.9, '#6e6e6e'); gr.addColorStop(1, '#9a9a9a'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 21, 0, TAU); g.fill();
    }
    T.perlage = tex(c, { repeat: [3.2, 3.6], color: true });
  }
  { // strap grain
    const [c, g] = cv(256, 256), r = rng(3); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5000; i++) { const v = r(); g.fillStyle = `rgba(${v > .5 ? '255,255,255' : '0,0,0'},${r() * .22})`; g.beginPath(); g.arc(r() * 256, r() * 256, .6 + r() * 2.2, 0, TAU); g.fill(); }
    T.grain = tex(c, { repeat: [5, 5] });
  }
  const polar = (S, draw) => { const [c, g] = cv(S, S); g.translate(S / 2, S / 2); draw(g, S / 2); return tex(c, { color: true, aniso: 16 }); };
  // bezel insert scale, texture radius = 1.10
  lazy('bezel', () => polar(BIG, (g, R) => {
    const k = R / 1.10, ink = '#e9cf95'; g.fillStyle = ink; g.strokeStyle = ink;
    const nums = [[400, 9], [300, 12], [240, 15], [200, 18], [180, 20], [160, 22.5], [140, 25.7], [130, 27.7], [120, 30], [110, 32.7], [100, 36], [90, 40], [85, 42.35], [80, 45], [75, 48], [70, 51.4], [65, 55.4], [60, 60]];
    nums.forEach(([n, s]) => { arcText(g, String(n), 1.036 * k, s / 60 * TAU, .058 * k, `600 ${SANS}`, 1.05); });
    arcText(g, 'TACHYMETRE', 1.036 * k, 3.6 / 60 * TAU, .046 * k, SANS, 1.25);
    for (let s = 7; s <= 60; s += .5) { const a = s / 60 * TAU, major = nums.some(n => Math.abs(n[1] - s) < .2); if (!major && s % 1) continue; g.save(); g.rotate(a); g.fillRect(-(major ? .006 : .003) * k, -1.082 * k, (major ? .012 : .006) * k, (major ? .02 : .012) * k); g.restore(); }
  }));
  // chapter ring: minute track, texture radius 1.0
  lazy('chapter', () => polar(BIG, (g, R) => {
    g.fillStyle = '#f4f1ea';
    for (let i = 0; i < 300; i++) { const a = i / 300 * TAU, five = i % 25 === 0, one = i % 5 === 0; if (!one && i % 5 !== 0) { g.save(); g.rotate(a); g.globalAlpha = .55; g.fillRect(-.0012 * R, -.948 * R, .0024 * R, .014 * R); g.restore(); continue; } g.save(); g.rotate(a); g.globalAlpha = 1; g.fillRect(-(five ? .005 : .0028) * R, -.948 * R, (five ? .01 : .0056) * R, (five ? .05 : .034) * R); g.restore(); }
    g.fillStyle = '#e9cf95';
    for (let h = 1; h <= 12; h++) arcText(g, String(h * 5).padStart(2, '0'), .884 * R, h / 12 * TAU, .026 * R, `600 ${SANS}`, 1.1);
  }));
  // sub-dials, texture radius .27
  const sub = (labels, title) => polar(512, (g, R) => {
    const k = R / .27; g.fillStyle = '#f4f1ea';
    for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, five = i % 5 === 0; g.save(); g.rotate(a); g.globalAlpha = five ? 1 : .6; g.fillRect(-(five ? .0035 : .0016) * k, -.246 * k, (five ? .007 : .0032) * k, (five ? .03 : .018) * k); g.restore(); }
    g.fillStyle = '#e9cf95'; labels.forEach(([s, a]) => { g.save(); g.rotate(a); g.translate(0, -.193 * k); g.rotate(-a); g.font = `600 ${.04 * k}px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); });
  });
  lazy('subMin', () => sub([['10', TAU / 3], ['20', TAU * 2 / 3], ['30', 0]]));
  lazy('subSec', () => sub([['20', TAU / 3], ['40', TAU * 2 / 3], ['60', 0]]));
  // barrel cover, texture radius .36
  lazy('barrel', () => polar(1024, (g, R) => {
    const k = R / .36; g.fillStyle = '#e9cf95';
    arcText(g, 'MERIDIAN', .262 * k, 0, .062 * k, `600 ${SERIF}`, 1.22);
    arcText(g, 'CHRONO GROUP', .262 * k, Math.PI, .034 * k, `500 ${SERIF}`, 1.3, true);
    g.beginPath(); g.arc(.262 * k, 0, .008 * k, 0, TAU); g.arc(-.262 * k, 0, .008 * k, 0, TAU); g.fill();
  }));
  // caseback engraving, texture radius 1.06
  lazy('caseback', () => polar(BIG, (g, R) => {
    const k = R / 1.06; g.fillStyle = 'rgba(12,12,14,.82)';
    arcText(g, 'MERIDIAN CHRONO GROUP', .905 * k, 0, .058 * k, `600 ${SERIF}`, 1.25);
    arcText(g, 'FLYING TOURBILLON  ·  CHRONOGRAPH  ·  CONCEPT 01', .905 * k, Math.PI, .04 * k, `500 ${SANS}`, 1.3, true);
  }));
  // rotor engraving, texture radius .9
  lazy('rotor', () => polar(1024, (g, R) => {
    const k = R / .9; g.fillStyle = 'rgba(40,24,4,.8)';
    arcText(g, 'MERIDIAN  ·  CONCEPT 01  ·  AUTOMATIC', .81 * k, 0, .04 * k, `600 ${SERIF}`, 1.3);
  }));
  // ---- classic model ----
  lazy('sun', () => {
    const [c, g] = cv(1024, 1024), r = rng(7); g.fillStyle = '#8c8c8c'; g.fillRect(0, 0, 1024, 1024); g.translate(512, 512);
    for (let i = 0; i < 1440; i++) { const a = i / 1440 * TAU, v = r(); g.fillStyle = v > .5 ? `rgba(255,255,255,${(v - .5) * .55})` : `rgba(0,0,0,${(.5 - v) * .65})`; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 740, a, a + TAU / 1440 * 1.8); g.closePath(); g.fill(); }
    for (let i = 0; i < 360; i++) { const a = i / 360 * TAU, l = Math.pow(Math.abs(Math.cos(a - .6)), 4), d = Math.pow(Math.abs(Math.sin(a - .6)), 4); g.fillStyle = `rgba(255,255,255,${l * .3})`; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 740, a, a + TAU / 360 * 1.3); g.closePath(); g.fill(); g.fillStyle = `rgba(0,0,0,${d * .34})`; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 740, a, a + TAU / 360 * 1.3); g.closePath(); g.fill(); }
    return tex(c, { color: true, aniso: 16 });
  });
  lazy('dialPrint', () => polar(BIG, (g, R) => {
    const k = R / .94;
    for (let i = 0; i < 60; i++) { const five = i % 5 === 0; g.save(); g.rotate(i / 60 * TAU); g.fillStyle = '#f4f1ea'; g.globalAlpha = five ? 1 : .7; g.fillRect(-(five ? .006 : .0028) * k, -.925 * k, (five ? .012 : .0056) * k, (five ? .05 : .032) * k); g.restore(); }
    lineText(g, 'MERIDIAN', -.3 * k, .092 * k, `600 SIZE ${SERIF}`, .16, '#f4f1ea');
    lineText(g, 'CHRONO GROUP', -.215 * k, .034 * k, `500 SIZE ${SERIF}`, .34, '#e9cf95');
    g.fillStyle = '#e9cf95'; g.fillRect(-.09 * k, .295 * k, .18 * k, .003 * k);
    lineText(g, 'AUTOMATIC', .345 * k, .04 * k, `600 SIZE ${SANS}`, .3, '#f4f1ea');
  }));
  lazy('date', () => { const [c, g] = cv(256, 176); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 256, 176); g.fillStyle = '#0b0b0d'; g.font = `700 128px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(new Date().getDate()), 128, 96); return tex(c, { color: true }); });
  lazy('casebackC', () => polar(BIG, (g, R) => {
    const k = R / 1.06; g.fillStyle = 'rgba(12,12,14,.82)';
    arcText(g, 'MERIDIAN CHRONO GROUP', .905 * k, 0, .058 * k, `600 ${SERIF}`, 1.25);
    arcText(g, 'AUTOMATIC  ·  SAPPHIRE CRYSTAL  ·  CLASSIC 01', .905 * k, Math.PI, .04 * k, `500 ${SANS}`, 1.3, true);
  }));
  lazy('rotorC', () => polar(1024, (g, R) => { const k = R / .9; g.fillStyle = 'rgba(40,24,4,.8)'; arcText(g, 'MERIDIAN  ·  CHRONO GROUP  ·  AUTOMATIC', .81 * k, 0, .04 * k, `600 ${SERIF}`, 1.3); }));
  return T;
}

// studio environment for reflections: dark room with softboxes
// envMapIntensity only works on a material that holds the environment itself: hand it over to the ones that ask for less
export function dim(root, scene, L = 1) { root.traverse(o => { if (!o.isMesh) return; const m = o.material; if (!m || m.isMeshBasicMaterial || (m.envMapIntensity === 1 && m.userData.ei === undefined)) return; if (m.userData.ei === undefined) m.userData.ei = m.envMapIntensity; if (m.envMap !== scene.environment) { m.envMap = scene.environment; m.envMapRotation = scene.environmentRotation; m.needsUpdate = true; } m.envMapIntensity = m.userData.ei * L; }); }
// finer edges on ordinary screens, unless this device has already shown it cannot keep up
export const fine = { get ok() { try { return sessionStorage.getItem('mcg-fine') !== '0'; } catch (e) { return true; } }, off() { try { sessionStorage.setItem('mcg-fine', '0'); } catch (e) { } } };
// get a watch ready before it is shown: textures on the graphics card, shaders built without holding up the page
export async function ready(renderer, root, cam, scene, wait = 9000) {
  const T = new Set(); root.traverse(o => { if (o.isMesh) for (const k of ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'clearcoatNormalMap', 'alphaMap']) if (o.material[k]) T.add(o.material[k]); }); let n = 0; for (const t of T) { renderer.initTexture(t); if (++n % 3 === 0) await new Promise(r => setTimeout(r, 0)); }
  await Promise.race([renderer.compileAsync(root, cam, scene).catch(() => 0), new Promise(r => setTimeout(r, wait))]);
}
export function studio(renderer, o = {}) {
  const s = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(40, 24, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(.05, .05, .056), side: THREE.BackSide }));
  s.add(room);
  const panel = (w, h, pos, col, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col[0] * k, col[1] * k, col[2] * k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m); return m; };
  if (o.noir) {   // a dark room with a few long, soft strips: flat glossy faces stay black and pick up one line of light at a time
    room.material.color.setRGB(.030, .031, .036);
    panel(26, 1.5, [0, 9.5, 9], [1, .985, .96], 7); panel(26, .5, [0, 13, 5], [1, .98, .95], 9); panel(1.5, 18, [-13, 2, 8], [1, .95, .88], 4.6); panel(1.5, 18, [13, 3, 6], [.84, .91, 1], 4.6); panel(.6, 14, [-7.5, 1, 15], [1, .97, .92], 7); panel(.6, 14, [8.5, 2, 14], [.92, .96, 1], 6);
    panel(22, 12, [0, 2, 19.5], [.96, .97, 1], .62); panel(14, 1, [0, -5, 16], [1, .96, .9], 3.2); panel(22, 1.4, [0, -9, 9], [.8, .86, 1], 2.4); panel(9, 6, [9, 7, -13], [1, .86, .68], 5); panel(9, 6, [-10, 6, -13], [.78, .87, 1], 4); panel(14, 9, [0, 1, -19], [.9, .93, 1], .5);
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s, .02); pm.dispose(); s.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) q.material.dispose(); }); return rt.texture;
  }
  panel(15, 9, [0, 11, 5], [1, .98, .95], 8.5);         // big top softbox
  panel(2.6, 16, [-14, 2, 7], [1, .86, .66], 15);       // warm strip left
  panel(2.6, 16, [14, 3, 4], [.78, .88, 1], 13);        // cool strip right
  panel(1.1, 13, [-9, 1, 14], [1, .95, .86], 12);       // thin strip, front left
  panel(1.1, 13, [10, 2, 13], [.9, .95, 1], 10);        // thin strip, front right
  panel(20, 9, [0, 3, 19], [1, .97, .93], 1.3);         // broad front fill behind the camera
  panel(12, 1.2, [0, -3, 17], [1, .95, .88], 6);        // thin front strip
  panel(9, 6, [9, 7, -13], [1, .82, .6], 6);            // warm back kicker
  panel(9, 6, [-10, 6, -13], [.75, .85, 1], 5);         // cool back kicker
  panel(14, 9, [0, 1, -19], [.9, .93, 1], 1.4);         // back fill
  panel(18, 10, [0, -11, 3], [.6, .6, .66], 1.2);       // floor bounce
  if (!o.noSparkle) {
  panel(1.2, 1.2, [5, 6, 13], [1, 1, 1], 60);           // sparkles
  panel(1, 1, [-7, 8, 9], [1, .95, .85], 55);
  panel(.8, .8, [2, 9, -10], [1, .9, .75], 50);
  panel(.8, .8, [-11, -2, 10], [.9, .95, 1], 40);
  }
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.012);
  pm.dispose(); s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return rt.texture;
}
