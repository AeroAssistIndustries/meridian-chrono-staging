// The watch builder page. Loads fast on its own; the 3D engine (hero3d.js) is fetched when the page opens.
import * as D from './atelier-data.js';
const TH = 'builder/', I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = { undo: I('<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6"/>'), redo: I('<path d="M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6"/>'), dice: I('<path d="M4 7h3.5c5 0 5.500 10 10.500 10H20M4 17h3.500c1.700 0 2.900-1.100 3.900-2.600M20 7h-2c-2 0-3.300 1.200-4.400 2.800M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500"/>'), apart: I('<path d="M12 3l8 4-8 4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4"/>'), moon: I('<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>'), back: I('<path d="M4 9a8 8 0 0 1 14-2l2 2M20 4v5h-5M20 15a8 8 0 0 1-14 2l-2-2M4 20v-5h5"/>'), plus: I('<path d="M12 5v14M5 12h14"/>'), minus: I('<path d="M5 12h14"/>'), save: I('<path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>'), link: I('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'), pic: I('<path d="M12 4v11M7.500 11L12 15.500 16.500 11M5 20h14"/>'), stop: I('<circle cx="12" cy="13.500" r="7"/><path d="M12 13.500V9.500M9.500 3h5M12 3v3.500"/>'), full: I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>') };
const STEPS = [
  { id: 'type', t: 'Movement', v: 'all', g: [{ k: 'arch', t: 'What should it do?', img: 1, two: 1, v: 'front' }, { k: 'preset', t: 'Or start from one of ours', pre: 1 }] },
  { id: 'case', t: 'Case', v: 'case', g: [{ k: 'metal', t: 'Case metal', v: 'case' }, { k: 'bezel', t: 'Bezel', img: 1, v: 'bezel' }, { k: 'insert', t: 'Bezel colour', v: 'bezel', if: b => D.BEZEL[b.bezel].i }, { k: 'stone', t: 'Stones', v: 'bezel', if: b => D.BEZEL[b.bezel].j }, { k: 'bmetal', t: 'Bezel metal', trim: 1, v: 'bezel' }] },
  { id: 'dial', t: 'Dial', v: 'dial', g: [{ k: 'color', t: 'Colour', v: 'dial' }, { k: 'finish', t: 'Finish', img: 1, v: 'dial', if: b => b.arch !== 'tourb', no: 'On the open-worked tourbillon the movement is the dial, so there is no finish to choose.' }, { k: 'counter', t: 'Counters', v: 'dial', if: b => b.arch === 'chrono' }] },
  { id: 'hands', t: 'Hands', v: 'hand', g: [{ k: 'marker', t: 'Hour markers', img: 1, v: 'marker' }, { k: 'hand', t: 'Hands', img: 1, v: 'hand' }, { k: 'trim', t: 'Metal for markers and hands', trim: 1, v: 'marker' }, { k: 'second', t: 'Seconds hand', v: 'hand' }, { k: 'glow', t: 'Glow in the dark', v: 'hand', glow: 1 }] },
  { id: 'strap', t: 'Strap', v: 'strap', g: [{ k: 'strap', t: 'Strap or bracelet', img: 1, v: 'strap' }, { k: 'hide', t: 'Colour', v: 'strap', if: b => !D.STRAP[b.strap].b }, { k: 'link', t: 'Centre links', trim: 1, v: 'strap', if: b => ['link3', 'link5'].includes(b.strap) }] },
  { id: 'back', t: 'Engraving', v: 'back', g: [{ k: 'engrave', t: 'Case back', text: 1, v: 'back' }] },
];
const PICK = { case: 'case', bezel: 'case', dial: 'dial', crystal: 'dial', hands: 'hands', strap: 'strap', back: 'back', rotor: 'back', bridges: 'type', train: 'type', tourb: 'type', plate: 'type', backb: 'back' };
const low = s => s.charAt(0).toLowerCase() + s.slice(1);

export function init(C) { // C: { W, usd, esc, toast, done, openPD, dialOf, locked, memLine, ls, photos, engine, base, card }
  const R = document.querySelector('#builder'), $ = q => R.querySelector(q), $$ = q => [...R.querySelectorAll(q)], ls = C.ls, S = $('#blS'), esc = C.esc;
  const mname = k => D.METAL[k].n, metalOf = (b, v) => v === 'match' ? b.metal : v;
  let b = null, step = 0, eng = null, hist = [], fut = [], name = '';
  const same = (x, y) => D.encode(x) === D.encode(y) && (x.engrave || '') === (y.engrave || '');
  const fromHash = () => { const m = /^#builder\?(.+)$/.exec(location.hash); if (!m) return null; const P = new URLSearchParams(m[1]); if (!P.get('b')) return null; name = (P.get('n') || '').slice(0, 24); return D.clean({ ...D.decode(P.get('b')), engrave: P.get('e') || '' }); };
  const link = () => C.base + '#builder?b=' + D.encode(b) + (b.engrave ? '&e=' + encodeURIComponent(b.engrave) : '') + (name ? '&n=' + encodeURIComponent(name) : '');
  const presetOf = x => Object.keys(D.PRESET).find(k => D.encode(D.clean(D.PRESET[k])) === D.encode(x));
  const title = () => name || (presetOf(b) ? D.PRESET[presetOf(b)].n : 'Your watch');

  // ---- what the build is, in words
  function spec(x = b) {
    const B = D.BEZEL[x.bezel], bm = metalOf(x, x.bmetal), tm = metalOf(x, x.trim), open = x.arch === 'tourb', br = D.STRAP[x.strap].b;
    let bz = B.n + (x.bmetal === 'match' || bm === x.metal ? '' : ', ' + low(mname(bm))); if (B.i) bz = `${B.n}, ${low(D.INSERT[x.insert].n)}` + (bm === x.metal ? '' : ` on ${low(mname(bm))}`); if (B.j) bz = `${B.n}, ${low(D.STONE[x.stone].n)}` + (bm === x.metal ? '' : ` in ${low(mname(bm))}`);
    let st = D.STRAP[x.strap].n; if (!br) st = `${D.HIDE[x.hide].n} ${low(D.STRAP[x.strap].n)}`; else if (x.strap !== 'mesh' && metalOf(x, x.link) !== x.metal) st += `, ${low(mname(x.link))} centre links`; else st += `, ${low(mname(x.metal))}`;
    return [['Movement', D.ARCH[x.arch].n], ['Case', mname(x.metal)], ['Bezel', bz], ['Dial', open ? `Open-worked, ${low(D.COLOR[x.color].n)} rings` : `${D.COLOR[x.color].n} ${low(D.FINISH[x.finish].n)}` + (x.arch === 'chrono' && x.counter !== 'match' ? `, ${low(D.COUNTER[x.counter].n)} counters` : '')], ['Markers', `${D.MARKER[x.marker].n}, ${low(mname(tm))}`], ['Hands', D.HAND[x.hand].n + (x.second === 'match' ? '' : `, ${low(D.SECOND[x.second].n)} seconds`)], ['Glow', D.GLOW[x.glow].n], ['Strap', st], ['Case back', x.engrave ? `Engraved "${x.engrave}"` : 'Not engraved']];
  }

  // ---- option panel
  const sw = (o, extra = '') => { const c = o.s2 ? `linear-gradient(90deg,${o.s2} 50%,${o.s} 50%)` : o.s; return `<i class="bl-sw${extra}" style="--c:${c}"></i>`; };
  function group(g) {
    if (g.if && !g.if(b)) return g.no ? `<p class="bl-no">${g.no}</p>` : '';
    if (g.pre) return `<div class="bl-g"><h3>${g.t}</h3><div class="bl-ti bl-pre" id="blP">${Object.entries(D.PRESET).map(([k, p]) => `<button type="button" data-p="${k}" aria-pressed="${presetOf(b) === k}" title="${p.d}"><img src="${C.photos}${TH}p-${k}-s.webp" alt="" width="400" height="500" loading="lazy"><span>${p.n}</span></button>`).join('')}</div></div>`;
    if (g.text) return `<div class="bl-g"><h3>${g.t}</h3><p class="bl-hp">Initials, a date, a few words. Up to 26 characters.</p><input id="blEn" maxlength="26" autocomplete="off" value="${esc(b.engrave)}" placeholder="For Dad, 2026" aria-label="Case back engraving"><h3 style="margin-top:26px">Name your watch</h3><p class="bl-hp">It goes on the picture and in the message to us.</p><input id="blNm" maxlength="24" autocomplete="off" value="${esc(name)}" placeholder="${esc(presetOf(b) ? D.PRESET[presetOf(b)].n : 'Your watch')}" aria-label="Name your watch"></div>`;
    const O = D.SETS[g.k], ids = Array.isArray(O) ? O.filter(k => k === 'match' || k !== b.metal || b[g.k] === k) : Object.keys(O), cur = k => b[g.k] === k;
    const nm = k => Array.isArray(O) ? (k === 'match' ? 'Same as case' : mname(k)) : O[k].n;
    if (g.img) return `<div class="bl-g"><h3 id="blg-${g.k}">${g.t}</h3><div class="bl-ti${g.two ? ' two' : ''}" role="group" aria-labelledby="blg-${g.k}">${ids.map(k => `<button type="button" data-k="${g.k}" data-o="${k}" aria-pressed="${cur(k)}"><img src="${C.photos}${TH}${g.k}-${k}.webp" alt="" width="300" height="300" loading="lazy"><span>${nm(k)}</span></button>`).join('')}</div></div>`;
    const sws = k => { if (g.k === 'counter' && k === 'match') return { s: D.COLOR[b.color].s }; if (g.k === 'second' && k === 'match') return { s: D.METAL[metalOf(b, b.trim)].s }; if (Array.isArray(O)) return { s: D.METAL[k === 'match' ? b.metal : k].s }; return O[k]; };
    const metal = g.trim || g.k === 'metal' || (g.k === 'second'), gem = g.k === 'stone';
    return `<div class="bl-g"><h3 id="blg-${g.k}">${g.t}<em>${nm(b[g.k])}</em></h3><div class="bl-cs" role="group" aria-labelledby="blg-${g.k}">${ids.map(k => `<button type="button" data-k="${g.k}" data-o="${k}" aria-pressed="${cur(k)}" aria-label="${nm(k)}" title="${nm(k)}">${sw(sws(k), metal && !['red', 'orange'].includes(k) ? ' mt' : gem ? ' gm' : g.glow ? ' gl' : '')}</button>`).join('')}</div></div>`;
  }
  function panel(keep) {
    const s = STEPS[step], P = $('#blO'), y = P.scrollTop, f = keep && document.activeElement && P.contains(document.activeElement) ? [document.activeElement.dataset.k, document.activeElement.dataset.o] : null;
    $$('#blT button').forEach((x, i) => { x.setAttribute('aria-selected', i === step); x.tabIndex = i === step ? 0 : -1; x.classList.toggle('dn', i < step); }); P.setAttribute('aria-labelledby', 'blt-' + s.id);
    P.innerHTML = s.g.map(group).join(''); P.scrollTop = keep ? y : 0; if (f && f[0]) { const q = P.querySelector(`[data-k="${f[0]}"][data-o="${f[1]}"]`); if (q) q.focus({ preventScroll: true }); }
    $('#blPrev').disabled = step === 0; $('#blNext').textContent = step === STEPS.length - 1 ? 'Finish' : 'Next: ' + STEPS[step + 1].t;
    if (!keep && R.clientWidth < 901) { const t = $$('#blT button')[step], T = $('#blT'); T.scrollTo({ left: t.offsetLeft - (T.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' }); }
  }
  function go(i, view = true) { step = Math.max(0, Math.min(STEPS.length - 1, i)); panel(); if (view && eng) { eng.view(STEPS[step].v); darkOff(); } }
  function text() {
    $('#blName').textContent = title(); $('#blLine').textContent = [mname(b.metal), b.arch === 'tourb' ? 'open-worked' : low(D.COLOR[b.color].n) + ' dial', low(D.STRAP[b.strap].n)].join(' · ');
    $('#blSpec').innerHTML = spec().map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join(''); $('#blST').textContent = title();
    $('#blUndo').disabled = !hist.length; $('#blRedo').disabled = !fut.length; $('#blStop').hidden = !(b.arch === 'chrono' || b.arch === 'tourb'); matches();
  }
  function apply(n, o = {}) {
    n = D.clean(n); if (b && same(n, b)) return; if (b && !o.silent) { hist.push(b); if (hist.length > 60) hist.shift(); fut = []; } b = n; ls.set('mcg-build', { ...b, name }); if (eng) eng.set(b); panel(true); text(); sent(false);
  }

  // ---- closest pieces in hand
  const FAM = { black: 'Black', slate: 'Grey', white: 'White and silver', silver: 'White and silver', blue: 'Blue', ice: 'Blue', turquoise: 'Blue', green: 'Green', burgundy: 'Red', champagne: 'Gold', salmon: 'Pink', pink: 'Pink' };
  function score(w) {
    const m = (w.mat || '').toLowerCase(), gold = b.metal === 'yellow', rose = b.metal === 'rose', two = [b.bmetal, b.link].some(x => x === 'yellow' || x === 'rose') && !gold && !rose; let s = 0;
    const hex = (w.d || '#888').slice(1), H = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)), a = H(hex.padEnd(6, '8')), t = H(D.COLOR[b.color].s.slice(1)), d = Math.hypot(a[0] - t[0], a[1] - t[1], a[2] - t[2]); s += Math.max(0, 5 - d / 34); if (b.arch !== 'tourb' && C.dialOf(w) === FAM[b.color]) s += 2.5;
    if ((b.arch === 'chrono' || b.arch === 'tourb') === !!w.ch) s += 3.2; if (b.arch === 'moon' && /perpetual|moon/i.test(w.m)) s += 4;
    const wy = /yellow gold/.test(m), wr = /rose|everose/.test(m), ws = /steel/.test(m), wt = /titanium/.test(m); if (gold && wy && !ws) s += 4; if (rose && wr) s += 4; if (two && ws && (wy || wr)) s += 3.6; if (!gold && !rose && !two && !wy && !wr) s += 2.6; if (b.metal === 'titanium' && wt) s += 2.5; if (b.metal === 'black' && /carbon|ceramic/.test(m)) s += 2.5;
    if (b.bezel === 'fluted' && w.bz === 'flute') s += 2.8; if (D.BEZEL[b.bezel].i && w.bz === 'cer') s += 2; if (b.bezel === 'polished' && w.bz !== 'cer' && w.bz !== 'flute') s += 1.2;
    if (D.STRAP[b.strap].b ? w.st !== 'leather' : w.st === 'leather') s += 1.4; if (w.g) s += 1.1; return s;
  }
  let mk = ''; function matches() { const T = C.W.filter(w => !C.locked(w.id)).map(w => [score(w), w]).sort((x, y) => y[0] - x[0]).slice(0, 4).map(x => x[1]), k = T.map(w => w.id).join(); if (k === mk) return; mk = k; $('#blM').innerHTML = T.map(C.card).join(''); }

  // ---- saved builds
  const saved = () => ls.get('mcg-builds', []) || [];
  function drawSaved() { const L = saved(), B = $('#blV'); B.hidden = !L.length; $('#blVL').innerHTML = L.map((x, i) => `<li><button type="button" data-load="${i}"><img src="${esc(x.i)}" alt="" width="240" height="240"><b>${esc(x.n)}</b><span>${esc(x.d)}</span></button><button type="button" class="bl-x" data-del="${i}" aria-label="Remove ${esc(x.n)}">×</button></li>`).join(''); }
  function save() { const L = saved(), i = eng ? eng.shot({ w: 300, h: 300 }) : null; let u = C.photos + TH + 'stage-s.webp'; if (i) { const c = document.createElement('canvas'); c.width = c.height = 300; const g = c.getContext('2d'); g.fillStyle = '#101012'; g.fillRect(0, 0, 300, 300); g.drawImage(i, 0, 0); u = c.toDataURL('image/jpeg', .84); } const k = D.encode(b) + b.engrave, N = L.filter(x => x.k !== k); N.unshift({ k, b, n: title(), nm: name, d: $('#blLine').textContent, i: u }); ls.set('mcg-builds', N.slice(0, 12)); drawSaved(); C.toast('Saved. Find it under Your saved watches.'); }

  // ---- the picture: a finished poster with the specification
  async function picture() {
    if (!eng) return; const W = 1600, H = 2000, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), q = g.createRadialGradient(W / 2, 800, 60, W / 2, 800, 1250); q.addColorStop(0, '#2a2a2e'); q.addColorStop(.5, '#121214'); q.addColorStop(1, '#050506'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const s = eng.shot({ w: 1600, h: 1600, z: 1.02 }), m = document.createElement('canvas'); m.width = m.height = 1600; const x = m.getContext('2d'); x.drawImage(s, 0, 0); x.globalCompositeOperation = 'destination-in'; const f = x.createLinearGradient(0, 0, 0, 1600); f.addColorStop(0, 'transparent'); f.addColorStop(.1, '#000'); f.addColorStop(.88, '#000'); f.addColorStop(1, 'transparent'); x.fillStyle = f; x.fillRect(0, 0, 1600, 1600); g.drawImage(m, 75, 178, 1450, 1450);
    const lg = new Image(); lg.src = C.photos.replace('photos/', 'brand/') + 'meridian-logo-white.png'; await lg.decode().catch(() => 0); if (lg.naturalWidth) { const w = 240; g.drawImage(lg, (W - w) / 2, 62, w, w * lg.naturalHeight / lg.naturalWidth); }
    g.textAlign = 'center'; g.fillStyle = '#fff'; let z = 78; g.font = `500 ${z}px Cinzel, Georgia, serif`; const T = title().toUpperCase(); while (g.measureText(T).width > 1360 && z > 30) g.font = `500 ${z -= 3}px Cinzel, Georgia, serif`; g.fillText(T, W / 2, 1685);
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(130, 1730); g.lineTo(W - 130, 1730); g.stroke(); const sp = spec().filter(r => ['Movement', 'Case', 'Bezel', 'Dial', 'Hands', 'Strap'].includes(r[0])); sp.forEach(([k, v], i) => { const cx = 130 + (i % 3) * 460, y = 1782 + (i / 3 | 0) * 82; g.textAlign = 'left'; g.fillStyle = '#9b9b9f'; g.font = '600 19px Archivo, sans-serif'; g.fillText(k.toUpperCase(), cx, y); g.fillStyle = '#f1f1ef'; let n = 26; g.font = `500 ${n}px Archivo, sans-serif`; while (g.measureText(v).width > 432 && n > 15) g.font = `500 ${--n}px Archivo, sans-serif`; g.fillText(v, cx, y + 33); });
    g.textAlign = 'center'; g.fillStyle = '#9b9b9f'; g.font = '500 20px Archivo, sans-serif'; g.fillText('meridianchrono.com', W / 2, 1968);
    c.toBlob(B => { const a = document.createElement('a'); a.href = URL.createObjectURL(B); a.download = 'Meridian ' + title().replace(/[^\p{L}\p{N} _-]/gu, '').trim() + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); C.toast('Picture saved'); }, 'image/png');
  }
  async function share() { const u = link(); try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: title() + ' | Meridian watch builder', url: u }); return; } await navigator.clipboard.writeText(u); C.toast('Link copied. Anyone who opens it sees this watch.'); } catch (e) { if (e && e.name === 'AbortError') return; prompt2(u); } }
  const prompt2 = u => { const o = $('#blLk'); o.hidden = false; o.querySelector('input').value = u; o.querySelector('input').select(); };

  function dice() { const r = a => a[Math.random() * a.length | 0], K = o => Object.keys(o), n = {}; n.arch = r(['date', 'date', 'moon', 'chrono', 'chrono', 'tourb']); n.metal = r(K(D.METAL)); const G = r([null, null, 'yellow', 'rose']); const tone = G && !['yellow', 'rose', 'bronze'].includes(n.metal) ? G : 'match'; n.bezel = r(n.arch === 'chrono' || n.arch === 'tourb' ? ['tachy', 'tachy', 'polished', 'baguette', 'brilliant'] : ['polished', 'fluted', 'fluted', 'diver', 'baguette', 'brilliant']); n.bmetal = tone; n.color = r(K(D.COLOR)); n.finish = r(K(D.FINISH)); const h = ({ blue: 'navy', ice: 'navy', green: 'green', burgundy: 'burgundy', champagne: 'cognac', salmon: 'brown', slate: 'grey' })[n.color] || r(['black', 'cognac', 'brown']); n.hide = h; n.insert = ({ blue: 'blue', ice: 'blue', green: 'green', burgundy: 'burgundy', slate: 'grey' })[n.color] || 'black'; n.stone = r(['diamond', 'diamond', 'diamond', 'rainbow', ...(n.color === 'blue' ? ['sapphire'] : n.color === 'green' ? ['emerald'] : n.color === 'burgundy' ? ['ruby'] : [])]); n.counter = D.COLOR[n.color].lt ? r(['match', 'black']) : r(['match', 'match', 'white']); n.marker = n.bezel === 'diver' ? 'dots' : r(['baton', 'baton', 'wedge', 'roman', 'arabic', 'gem']); n.trim = tone; n.hand = n.bezel === 'diver' ? 'sword' : r(K(D.HAND)); n.second = r(['match', 'match', 'blue', 'red']); n.glow = r(['green', 'blue']); n.strap = n.bezel === 'diver' ? r(['rubber', 'link3', 'mesh']) : r(K(D.STRAP)); n.link = tone; n.engrave = b.engrave; name = ''; apply(n); if (eng) { eng.view('all'); eng.state.v.yaw += Math.PI * 2; } }

  const darkOff = () => { if (eng) { eng.lights(true); $('#blDark').setAttribute('aria-pressed', 'false'); S.classList.remove('dark'); } };
  function sent(on) { if (!on) { const d = $('#blF .done'); if (d) d.remove(); } }

  // ---- markup that depends on the catalogue
  $('#blT').innerHTML = STEPS.map((s, i) => `<button type="button" role="tab" id="blt-${s.id}" aria-controls="blO" aria-selected="false" data-s="${i}">${s.t}</button>`).join('');
  $$('[data-ic]').forEach(x => { x.insertAdjacentHTML('afterbegin', IC[x.dataset.ic]); });

  b = null; const start = fromHash(), kept = ls.get('mcg-build', null); if (!start && kept) name = kept.name || ''; const first = D.clean(start || kept || D.PRESET.meridian); b = first; panel(); text(); drawSaved();

  R.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if (d.k) { const s = STEPS[step], g = s.g.find(q => q.k === d.k), n = { ...b, [d.k]: d.o };
      if (d.k === 'arch' && d.o === 'chrono' && b.bezel === 'diver') n.bezel = 'tachy'; if (d.k === 'metal') for (const t of D.KEYS.filter(k => ['bmetal', 'trim', 'link'].includes(k))) if (n[t] === d.o) n[t] = 'match';
      apply(n); if (eng) { eng.view(g.v); if (g.glow) { eng.lights(false); $('#blDark').setAttribute('aria-pressed', 'true'); S.classList.add('dark'); } else darkOff(); } }
    else if (d.s !== undefined) go(+d.s); else if (d.p) { name = ''; apply({ ...D.PRESET[d.p], engrave: b.engrave }); if (eng) { eng.view('all'); eng.state.v.yaw += Math.PI * 2; darkOff(); } }
    else if (d.load) { const L = saved()[+d.load]; if (L) { name = L.nm || ''; apply(L.b); text(); if (eng) eng.view('all'); $('#blS').scrollIntoView({ block: 'center', behavior: 'smooth' }); } } else if (d.del) { const L = saved(); L.splice(+d.del, 1); ls.set('mcg-builds', L); drawSaved(); }
    else if (x.id === 'blPrev') go(step - 1); else if (x.id === 'blNext') { if (step < STEPS.length - 1) go(step + 1); else { if (eng) eng.view('all'); $('#blE').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
    else if (x.id === 'blUndo' && hist.length) { fut.push(b); const h = hist.pop(); apply(h, { silent: 1 }); } else if (x.id === 'blRedo' && fut.length) { hist.push(b); const h = fut.pop(); apply(h, { silent: 1 }); }
    else if (x.id === 'blDice') dice(); else if (d.a === 'save') save(); else if (d.a === 'share') share(); else if (d.a === 'pic') picture();
    else if (x.id === 'blLkX') $('#blLk').hidden = true;
    else if (!eng) return; else if (x.id === 'blApart') { darkOff(); x.setAttribute('aria-pressed', String(eng.open())); } else if (x.id === 'blDark') { const on = eng.lights(); x.setAttribute('aria-pressed', String(!on)); S.classList.toggle('dark', !on); }
    else if (x.id === 'blBack') { const bk = Math.cos(eng.state.v.yaw) < 0; eng.view(bk ? 'all' : 'back'); } else if (x.id === 'blIn') eng.zoom(.8); else if (x.id === 'blOut') eng.zoom(1.25); else if (x.id === 'blStop') eng.chrono(0);
    else if (x.id === 'blFull') { const E = $('.bl-app'); document.fullscreenElement ? document.exitFullscreen() : E.requestFullscreen && E.requestFullscreen().catch(() => 0); }
  });
  $('#blT').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); go((step + d + STEPS.length) % STEPS.length); $$('#blT button')[step].focus(); });
  let et = 0; $('#blO').addEventListener('input', e => { if (e.target.id === 'blEn') { clearTimeout(et); et = setTimeout(() => { const n = D.clean({ ...b, engrave: e.target.value }); if (n.engrave !== b.engrave) { b = n; ls.set('mcg-build', { ...b, name }); if (eng) { eng.set(b, { quiet: 1 }); if (eng.state.view !== 'back') eng.view('back'); } text(); sent(false); } }, 180); } if (e.target.id === 'blNm') { name = e.target.value.replace(/[<>]/g, '').slice(0, 24); ls.set('mcg-build', { ...b, name }); text(); } });
  addEventListener('keydown', e => { if (R.hidden || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; e.preventDefault(); (e.shiftKey ? $('#blRedo') : $('#blUndo')).click(); });
  addEventListener('hashchange', () => { const h = fromHash(); if (h) { apply(h); text(); if (eng) eng.view('all'); } else if (/^#builder$/.test(location.hash)) { const k = ls.get('mcg-build', null); if (k && b && D.encode(D.clean(k)) !== D.encode(b)) { name = k.name || ''; apply(k); } } });
  const F = $('#blF'); F.addEventListener('submit', e => {
    e.preventDefault(); let bad = null; for (const q of ['#blN', '#blC']) { const x = $(q), ok = !!x.value.trim(); x.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) bad = x; } if (bad) { bad.focus(); return; }
    const t = `Watch build: ${title()}\n${spec().map(([k, v]) => k + ': ' + v).join('\n')}\n\nSee it in 3D: ${link()}\n\nBudget: ${$('#blB').value}\nName: ${$('#blN').value.trim()}\nContact: ${$('#blC').value.trim()}${$('#blX').value.trim() ? '\nNotes: ' + $('#blX').value.trim() : ''}${C.memLine()}`; sent(false); F.insertAdjacentHTML('beforeend', C.done(t, 'Your watch build is ready')); const d = F.querySelector('.done'); d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  const boot = () => { if (boot.on) return; boot.on = 1; C.engine().then(m => m.mountBuilder(S, { build: b, onPick: id => { const i = STEPS.findIndex(s => s.id === PICK[id]); if (i >= 0) { go(i, false); eng.view(id === 'bezel' ? 'bezel' : STEPS[i].v); } }, onOpen: on => { $('#blApart').setAttribute('aria-pressed', String(on)); S.classList.toggle('open', on); }, onChrono: on => { $('#blStop').setAttribute('aria-pressed', String(on)); $('#blStop').querySelector('span').textContent = on ? 'Stop' : 'Start'; } })).then(a => { eng = a; S.bl = a; if (!same(a.build, b)) a.set(b, { quiet: 1 }); S.classList.add('on'); }).catch(e => { S.classList.add('nogl'); console.warn('3D unavailable', e); }); };
  S.querySelector('canvas').addEventListener('pointerdown', () => S.classList.add('used')); boot();
  return { get build() { return b; }, apply, go, link, rematch() { mk = ''; matches(); } };
}
