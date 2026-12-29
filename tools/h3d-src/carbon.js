// Woven carbon fibre under a deep clear coat: the same 2 x 2 twill as the AeroAssist unit holder card, in two dark colours.
// One tile is 8 x 8 tows; a tow is 1.05 mm wide on a card.
import * as THREE from 'three';
const TOW = 25, TILE = TOW * 8, C = {};   // in the card artboard's pixels (2048 wide)
const TONE = { black: { a: [46, 48, 55], b: [13, 13, 15] }, navy: { a: [20, 42, 100], b: [7, 11, 24] } };
function tile(normal, T) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const a = c.getContext('2d');
  for (let o = 0; o < 8; o++) for (let l = 0; l < 8; l++) {
    const up = (l + o) % 4 < 2, x = l * 64, y = o * 64; a.save(); a.beginPath(); a.rect(x, y, 64, 64); a.clip();
    for (let d = 0; d < 64; d += 2) {
      const f = d / 64, s = Math.sin(Math.PI * (f + .015)), n = (l * 7 + o * 13 + d * 5) % 9 / 9;
      if (normal) { const m = Math.pow(Math.abs(f - .5) * 2, 3) * Math.sign(f - .5), p = 128 + (up ? m * 26 + 7 : -5), v = 128 + (up ? -5 : m * 26 + 7); a.fillStyle = `rgb(${p | 0},${v | 0},${244 - Math.abs(m) * 14 | 0})`; }
      else { const q = up ? T.a : T.b, k = .7 + .3 * Math.min(1, s * 2.2), w = n * 5; a.fillStyle = `rgb(${q[0] * k + w | 0},${q[1] * k + w | 0},${q[2] * k + w * 1.1 | 0})`; }
      up ? a.fillRect(x + d, y, 2, 64) : a.fillRect(x, y + d, 64, 2);
    }
    if (!normal) { const g = up ? a.createLinearGradient(0, y, 0, y + 64) : a.createLinearGradient(x, 0, x + 64, 0), e = (l + o) % 4 % 2; g.addColorStop(e ? 1 : 0, 'rgba(0,0,0,.55)'); g.addColorStop(e ? .84 : .16, 'rgba(0,0,0,0)'); a.fillStyle = g; a.fillRect(x, y, 64, 64); }
    a.restore();
  }
  return c;
}
const get = (k, f) => C[k] || (C[k] = f());
// paint the weave onto a card face (colour and surface sheets)
export function paintCarbon(L, kind, AW, AH) {
  const c = get(kind, () => tile(false, TONE[kind])); L.put(g => g.fillRect(0, 0, AW, AH), '#0a0a0c', .33, .5, .5);
  const g = L.gC; g.save(); const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().scale(TILE / 512)); g.fillStyle = p; g.fillRect(0, 0, AW, AH);
  const v = g.createRadialGradient(AW * .42, AH * .3, AH * .1, AW * .5, AH * .5, AW * .62); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); g.fillStyle = v; g.fillRect(0, 0, AW, AH); g.restore();
}
// what turns the painted sheets into carbon: tow-by-tow normals and a lacquer coat
export function carbonFinish(AW, AH) {
  const t = new THREE.CanvasTexture(get('n', () => tile(true))); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(AW / TILE, AH / TILE); t.offset.y = 1 - (AH / TILE) % 1; t.anisotropy = 16;
  return { normalMap: t, normalScale: new THREE.Vector2(.85, .85), clearcoat: 1, clearcoatRoughness: .03 };
}
