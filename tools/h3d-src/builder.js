// The watch builder page: three signature watches, a few considered choices each. The 3D engine (hero3d.js) is fetched when the page opens.
import * as D from './signature-data.js';
const TH = 'builder/', I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = { undo: I('<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6"/>'), redo: I('<path d="M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6"/>'), apart: I('<path d="M12 3l8 4-8 4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4"/>'), moon: I('<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>'), back: I('<path d="M4 9a8 8 0 0 1 14-2l2 2M20 4v5h-5M20 15a8 8 0 0 1-14 2l-2-2M4 20v-5h5"/>'), plus: I('<path d="M12 5v14M5 12h14"/>'), minus: I('<path d="M5 12h14"/>'), save: I('<path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>'), link: I('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'), pic: I('<path d="M12 4v11M7.500 11L12 15.500 16.500 11M5 20h14"/>'), stop: I('<circle cx="12" cy="13.500" r="7"/><path d="M12 13.500V9.500M9.500 3h5M12 3v3.500"/>'), full: I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>') };
const STEPS = [{ id: 'watch', t: 'Watch', v: 'all' }, { id: 'finish', t: 'Finish', v: 'all' }, { id: 'back', t: 'Engraving', v: 'back' }];
const PICK = { case: 1, bezel: 1, dial: 1, crystal: 1, hands: 1, strap: 1, back: 2, rotor: 2, backb: 2, bridges: 1, train: 1, tourb: 1, plate: 1 };
// close-ups: file, title, sentence
const CLOSE = {
  one: [['The globe dial', 'The pattern is cut along the meridians and parallels of a globe, so the light bends across it as you turn the watch.'], ['One line', 'Case and bracelet are drawn as a single shape. One polished bevel runs its whole length.'], ['The other side', 'Striped bridges with polished edges, ruby jewels and a gold rotor, seen through sapphire.']],
  chrono: [['Smoked sapphire', 'Each counter is a window of tinted sapphire. The wheels behind it keep turning.'], ['Enamel', 'A deep, glassy surface that darkens toward the edge, with applied markers standing on top.'], ['Pump pushers', 'Press the upper one to start and stop. The blued hand runs from the centre.']],
  tourb: [['Flying tourbillon', 'The balance rides in a cage that turns with nothing above it, in full view at six.'], ['Bevelled bridges', 'Every edge is cut at an angle and polished, so the movement draws itself in lines of light.'], ['From behind', 'The same bevelled bridges, with the tourbillon carried on a single polished bar.']],
};
const low = s => s.charAt(0).toLowerCase() + s.slice(1);

export function init(C) { // C: { W, esc, toast, done, dialOf, locked, memLine, ls, photos, engine, base, card }
  const R = document.querySelector('#builder'), $ = q => R.querySelector(q), $$ = q => [...R.querySelectorAll(q)], ls = C.ls, S = $('#blS'), esc = C.esc;
  let b = null, step = 0, eng = null, hist = [], fut = [], name = ''; const sig = (x = b) => D.SIG[x.sig];
  const same = (x, y) => D.encode(x) === D.encode(y) && (x.engrave || '') === (y.engrave || '');
  const fromHash = () => { const m = /^#builder\?(.+)$/.exec(location.hash); if (!m) return null; const P = new URLSearchParams(m[1]); if (!P.get('b')) return null; name = (P.get('n') || '').slice(0, 24); return D.clean({ ...D.decode(P.get('b')), engrave: P.get('e') || '' }); };
  const link = () => C.base + '#builder?b=' + D.encode(b) + (b.engrave ? '&e=' + encodeURIComponent(b.engrave) : '') + (name ? '&n=' + encodeURIComponent(name) : '');
  const title = () => name || sig().n;
  const spec = (x = b) => { const s = sig(x), L = [['Watch', s.n]]; for (const [k, v] of s.spec) L.push([k, k === 'Case' ? `${D.METAL[x.metal].n}, ${v}` : k === 'Dial' ? (x.sig === 'tourb' ? `${s.dial[x.dial].n}, no dial` : x.sig === 'one' ? `${s.dial[x.dial].n}, ${low(v)}` : `${s.dial[x.dial].n}, smoked sapphire counters`) : v]); L.push(['Strap', s.strap[x.strap]], ['Case back', x.engrave ? `Engraved "${x.engrave}"` : 'Not engraved']); return L; };

  const sw = (k, id, o, nm, c) => `<button type="button" data-k="${k}" data-o="${id}" aria-pressed="${b[k] === id}"><i class="bl-sw${c}" style="--c:${o.s}"></i><span>${nm}</span></button>`;
  const tile = (k, id, nm) => `<button type="button" data-k="${k}" data-o="${id}" aria-pressed="${b[k] === id}"><img src="${C.photos}${TH}${b.sig}-${k}-${id}.webp" alt="" width="360" height="360" loading="lazy"><span>${nm}</span></button>`;
  const PG = [
    () => `<div class="bl-w3" role="group" aria-label="Choose a watch">${D.ORDER.map(k => { const s = D.SIG[k]; return `<button type="button" data-w="${k}" aria-pressed="${b.sig === k}"><img src="${C.photos}${TH}card-${k}.webp" alt="" width="480" height="480"><span><b>${s.n}</b><em>${s.k}</em><small>${s.d}</small></span></button>`; }).join('')}</div>`,
    () => { const s = sig(); return `<div class="bl-g"><h3>${b.sig === 'tourb' ? 'Bridges' : 'Dial'}</h3><div class="bl-ti" role="group" aria-label="Dial">${Object.entries(s.dial).map(([k, d]) => tile('dial', k, d.n)).join('')}</div></div><div class="bl-g"><h3>Metal</h3><div class="bl-mt" role="group" aria-label="Metal">${s.metal.map(k => sw('metal', k, D.METAL[k], D.METAL[k].n, ' mt')).join('')}</div></div><div class="bl-g"><h3>Strap</h3><div class="bl-ti two" role="group" aria-label="Strap">${Object.entries(s.strap).map(([k, n]) => tile('strap', k, n)).join('')}</div></div>`; },
    () => `<div class="bl-g"><h3>Case back</h3><p class="bl-hp">Initials, a date, a few words. Up to 26 characters.</p><input id="blEn" maxlength="26" autocomplete="off" value="${esc(b.engrave)}" placeholder="For Dad, 2026" aria-label="Case back engraving"></div><div class="bl-g"><h3>Name your watch</h3><p class="bl-hp">It goes on the picture and in the message to us.</p><input id="blNm" maxlength="24" autocomplete="off" value="${esc(name)}" placeholder="${esc(sig().n)}" aria-label="Name your watch"></div>`,
  ];
  function panel(keep) {
    const P = $('#blO'), y = P.scrollTop, a = document.activeElement, f = keep && a && P.contains(a) ? (a.dataset.k ? `[data-k="${a.dataset.k}"][data-o="${a.dataset.o}"]` : a.dataset.w ? `[data-w="${a.dataset.w}"]` : null) : null;
    $$('#blT button').forEach((x, i) => { x.setAttribute('aria-selected', i === step); x.tabIndex = i === step ? 0 : -1; }); P.setAttribute('aria-labelledby', 'blt-' + STEPS[step].id); P.innerHTML = PG[step](); P.scrollTop = keep ? y : 0; if (f) { const q = P.querySelector(f); if (q) q.focus({ preventScroll: true }); }
    $('#blPrev').disabled = step === 0; $('#blNext').textContent = step === 2 ? 'Finish' : 'Next: ' + STEPS[step + 1].t;
  }
  const darkOff = () => { if (eng) { eng.lights(true); $('#blDark').setAttribute('aria-pressed', 'false'); S.classList.remove('dark'); } };
  function go(i, view = true) { step = Math.max(0, Math.min(2, i)); panel(); if (view && eng) { eng.view(STEPS[step].v); darkOff(); } }
  let cs = ''; function closer() { if (cs === b.sig) return; cs = b.sig; $('#blCH').textContent = `${sig().n}, up close`; $('#blC3').innerHTML = CLOSE[b.sig].map(([t, d], i) => `<figure><img src="${C.photos}${TH}close-${b.sig}-${i + 1}.webp" alt="${t}: ${sig().n}" width="900" height="1125" loading="lazy"><figcaption><b>${t}</b><span>${d}</span></figcaption></figure>`).join(''); }
  function text() {
    $('#blName').textContent = title(); $('#blLine').textContent = [D.METAL[b.metal].n, low(sig().dial[b.dial].n), low(sig().strap[b.strap])].join(' · '); $('#blSpec').innerHTML = spec().map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join(''); $('#blST').textContent = title();
    $('#blUndo').disabled = !hist.length; $('#blRedo').disabled = !fut.length; $('#blStop').hidden = b.sig === 'one'; closer(); matches();
  }
  const keepB = () => ls.set('mcg-build', { ...b, name });
  function apply(n, o = {}) { n = D.clean(n); if (b && same(n, b)) return; if (b && !o.silent) { hist.push(b); if (hist.length > 60) hist.shift(); fut = []; } b = n; keepB(); if (eng) eng.set(b); panel(true); text(); sent(); }

  // closest pieces in hand
  function score(w) {
    const m = (w.mat || '').toLowerCase(), H = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)), a = H((w.d || '#888888').slice(1).padEnd(6, '8')), t = H(sig().dial[b.dial].s.slice(1)), d = Math.hypot(a[0] - t[0], a[1] - t[1], a[2] - t[2]); let s = b.sig === 'tourb' ? 0 : Math.max(0, 6 - d / 30); if ((b.sig !== 'one') === !!w.ch) s += 4;
    const y = /yellow gold/.test(m), r = /rose|everose/.test(m), st = /steel/.test(m), ti = /titanium/.test(m), ca = /carbon|ceramic/.test(m); s += { steel: st && !y && !r ? 3 : 0, titanium: ti ? 6 : st ? 1 : 0, rose: r ? 5 : 0, yellow: y ? 5 : 0, black: ca ? 6 : 0 }[b.metal]; if (b.sig === 'one' && /nautilus|royal oak|santos/i.test(w.m)) s += 4; if (b.sig === 'tourb' && /m\.a\.d|perpetual/i.test(w.m)) s += 4; if (['bracelet', 'link'].includes(b.strap) === (w.st !== 'leather')) s += 1.2; if (w.g) s += 1.2; return s;
  }
  let mk = ''; function matches() { const T = C.W.filter(w => !C.locked(w.id)).map(w => [score(w), w]).sort((x, y) => y[0] - x[0]).slice(0, 4).map(x => x[1]), k = T.map(w => w.id).join(); if (k === mk) return; mk = k; $('#blM').innerHTML = T.map(C.card).join(''); }

  const saved = () => (ls.get('mcg-builds', []) || []).filter(x => x && x.b && x.b.sig);
  function drawSaved() { const L = saved(); $('#blV').hidden = !L.length; $('#blVL').innerHTML = L.map((x, i) => `<li><button type="button" data-load="${i}"><img src="${esc(x.i)}" alt="" width="240" height="240"><b>${esc(x.n)}</b><span>${esc(x.d)}</span></button><button type="button" class="bl-x" data-del="${i}" aria-label="Remove ${esc(x.n)}">×</button></li>`).join(''); }
  function save() { const i = eng ? eng.shot({ w: 300, h: 300 }) : null; let u = `${C.photos}${TH}card-${b.sig}.webp`; if (i) { const c = document.createElement('canvas'); c.width = c.height = 300; const g = c.getContext('2d'); g.fillStyle = '#101012'; g.fillRect(0, 0, 300, 300); g.drawImage(i, 0, 0); u = c.toDataURL('image/jpeg', .84); } const k = D.encode(b) + b.engrave, N = saved().filter(x => x.k !== k); N.unshift({ k, b, n: title(), nm: name, d: $('#blLine').textContent, i: u }); ls.set('mcg-builds', N.slice(0, 12)); drawSaved(); C.toast('Saved. Find it under Your saved watches.'); }

  async function picture() {
    if (!eng) return; const W = 1600, H = 2000, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), q = g.createRadialGradient(W / 2, 800, 60, W / 2, 800, 1250); q.addColorStop(0, '#2a2a2e'); q.addColorStop(.5, '#121214'); q.addColorStop(1, '#050506'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const s = eng.shot({ w: 1600, h: 1600, z: 1.02 }), m = document.createElement('canvas'); m.width = m.height = 1600; const x = m.getContext('2d'); x.drawImage(s, 0, 0); x.globalCompositeOperation = 'destination-in'; const f = x.createLinearGradient(0, 0, 0, 1600); f.addColorStop(0, 'transparent'); f.addColorStop(.1, '#000'); f.addColorStop(.86, '#000'); f.addColorStop(1, 'transparent'); x.fillStyle = f; x.fillRect(0, 0, 1600, 1600); g.drawImage(m, 75, 178, 1450, 1450);
    const lg = new Image(); lg.src = C.photos.replace('photos/', 'brand/') + 'meridian-logo-white.png'; await lg.decode().catch(() => 0); if (lg.naturalWidth) { const w = 240; g.drawImage(lg, (W - w) / 2, 62, w, w * lg.naturalHeight / lg.naturalWidth); }
    g.textAlign = 'center'; g.fillStyle = '#fff'; let z = 74; g.font = `500 ${z}px Cinzel, Georgia, serif`; const T = title().toUpperCase(); while (g.measureText(T).width > 1360 && z > 30) g.font = `500 ${z -= 3}px Cinzel, Georgia, serif`; g.fillText(T, W / 2, 1690);
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(130, 1734); g.lineTo(W - 130, 1734); g.stroke(); const sp = [['Watch', sig().n], ['Metal', D.METAL[b.metal].n], ['Dial', sig().dial[b.dial].n], ['Strap', sig().strap[b.strap]], ['Case back', b.engrave ? `"${b.engrave}"` : 'Not engraved'], ['Movement', sig().spec[0][1]]]; sp.forEach(([k, v], i) => { const cx = 130 + (i % 3) * 460, y = 1786 + (i / 3 | 0) * 82; g.textAlign = 'left'; g.fillStyle = '#9b9b9f'; g.font = '600 19px Archivo, sans-serif'; g.fillText(k.toUpperCase(), cx, y); g.fillStyle = '#f1f1ef'; let n = 26; g.font = `500 ${n}px Archivo, sans-serif`; while (g.measureText(v).width > 432 && n > 15) g.font = `500 ${--n}px Archivo, sans-serif`; g.fillText(v, cx, y + 33); });
    g.textAlign = 'center'; g.fillStyle = '#9b9b9f'; g.font = '500 20px Archivo, sans-serif'; g.fillText('meridianchrono.com', W / 2, 1970);
    c.toBlob(B => { const a = document.createElement('a'); a.href = URL.createObjectURL(B); a.download = title().replace(/[^\p{L}\p{N} _-]/gu, '').trim() + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); C.toast('Picture saved'); }, 'image/png');
  }
  async function share() { const u = link(); try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: title() + ' | Meridian watch builder', url: u }); return; } await navigator.clipboard.writeText(u); C.toast('Link copied. Anyone who opens it sees this watch.'); } catch (e) { if (e && e.name === 'AbortError') return; const o = $('#blLk'); o.hidden = false; o.querySelector('input').value = u; o.querySelector('input').select(); } }
  function sent() { const d = $('#blF .done'); if (d) d.remove(); }

  $('#blT').innerHTML = STEPS.map((s, i) => `<button type="button" role="tab" id="blt-${s.id}" aria-controls="blO" aria-selected="false" data-s="${i}"><i>${i + 1}</i>${s.t}</button>`).join(''); $$('[data-ic]').forEach(x => { x.insertAdjacentHTML('afterbegin', IC[x.dataset.ic]); });
  const start = fromHash(), kept = ls.get('mcg-build', null); if (!start && kept && kept.sig) name = kept.name || ''; b = D.clean(start || kept || D.base('one')); panel(); text(); drawSaved();
  const spinTo = v => { if (eng) { eng.view(v); eng.state.v.yaw += Math.PI * 2; darkOff(); } };
  R.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if (d.w) { if (d.w !== b.sig) { apply({ ...D.base(d.w), engrave: b.engrave }); spinTo('all'); } }
    else if (d.k) { apply({ ...b, [d.k]: d.o }); if (eng) { eng.view({ dial: 'dial', metal: 'case', strap: 'strap' }[d.k]); darkOff(); } }
    else if (d.s !== undefined) go(+d.s); else if (d.load) { const L = saved()[+d.load]; if (L) { name = L.nm || ''; apply(L.b); text(); if (eng) eng.view('all'); S.scrollIntoView({ block: 'center', behavior: 'smooth' }); } } else if (d.del) { const L = saved(); L.splice(+d.del, 1); ls.set('mcg-builds', L); drawSaved(); }
    else if (x.id === 'blPrev') go(step - 1); else if (x.id === 'blNext') { if (step < 2) go(step + 1); else { if (eng) eng.view('all'); $('#blE').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
    else if (x.id === 'blUndo' && hist.length) { fut.push(b); apply(hist.pop(), { silent: 1 }); } else if (x.id === 'blRedo' && fut.length) { hist.push(b); apply(fut.pop(), { silent: 1 }); }
    else if (d.a === 'save') save(); else if (d.a === 'share') share(); else if (d.a === 'pic') picture(); else if (x.id === 'blLkX') $('#blLk').hidden = true;
    else if (!eng) return; else if (x.id === 'blApart') { darkOff(); x.setAttribute('aria-pressed', String(eng.open())); } else if (x.id === 'blDark') { const on = eng.lights(); x.setAttribute('aria-pressed', String(!on)); S.classList.toggle('dark', !on); }
    else if (x.id === 'blBack') eng.view(Math.cos(eng.state.v.yaw) < 0 ? 'all' : 'back'); else if (x.id === 'blIn') eng.zoom(.8); else if (x.id === 'blOut') eng.zoom(1.25); else if (x.id === 'blStop') eng.chrono(0);
    else if (x.id === 'blFull') { const E = $('.bl-app'); document.fullscreenElement ? document.exitFullscreen() : E.requestFullscreen && E.requestFullscreen().catch(() => 0); }
  });
  $('#blT').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); go((step + d + 3) % 3); $$('#blT button')[step].focus(); });
  let et = 0; $('#blO').addEventListener('input', e => { if (e.target.id === 'blEn') { clearTimeout(et); et = setTimeout(() => { const n = D.clean({ ...b, engrave: e.target.value }); if (n.engrave !== b.engrave) { b = n; keepB(); if (eng) { eng.set(b, { quiet: 1 }); if (eng.state.view !== 'back') eng.view('back'); } text(); sent(); } }, 180); } if (e.target.id === 'blNm') { name = e.target.value.replace(/[<>]/g, '').slice(0, 24); keepB(); text(); } });
  addEventListener('keydown', e => { if (R.hidden || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; e.preventDefault(); (e.shiftKey ? $('#blRedo') : $('#blUndo')).click(); });
  addEventListener('hashchange', () => { const h = fromHash(); if (h) { apply(h); text(); if (eng) eng.view('all'); } else if (location.hash === '#builder') { const k = ls.get('mcg-build', null); if (k && k.sig && D.encode(D.clean(k)) !== D.encode(b)) { name = k.name || ''; apply(k); } } });
  const F = $('#blF'); F.addEventListener('submit', e => {
    e.preventDefault(); let bad = null; for (const q of ['#blN', '#blC']) { const x = $(q), ok = !!x.value.trim(); x.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) bad = x; } if (bad) { bad.focus(); return; }
    const t = `Watch build: ${title()}\n${spec().map(([k, v]) => k + ': ' + v).join('\n')}\n\nSee it in 3D: ${link()}\n\nBudget: ${$('#blB').value}\nName: ${$('#blN').value.trim()}\nContact: ${$('#blC').value.trim()}${$('#blX').value.trim() ? '\nNotes: ' + $('#blX').value.trim() : ''}${C.memLine()}`; sent(); F.insertAdjacentHTML('beforeend', C.done(t, 'Your watch build is ready')); const d = F.querySelector('.done'); d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  C.engine().then(m => m.mountBuilder(S, { build: b, onPick: id => { const i = PICK[id]; if (i === undefined) return; go(i, false); eng.view(i === 2 ? 'back' : id === 'strap' ? 'strap' : ['case', 'bezel'].includes(id) ? 'case' : 'dial'); }, onOpen: on => { $('#blApart').setAttribute('aria-pressed', String(on)); }, onChrono: on => { $('#blStop').setAttribute('aria-pressed', String(on)); $('#blStop').querySelector('span').textContent = on ? 'Stop' : 'Start'; } })).then(a => { eng = a; S.bl = a; if (!same(a.build, b)) a.set(b, { quiet: 1 }); S.classList.add('on'); }).catch(e => { S.classList.add('nogl'); console.warn('3D unavailable', e); });
  S.querySelector('canvas').addEventListener('pointerdown', () => S.classList.add('used'));
  return { get build() { return b; }, apply, go, link, rematch() { mk = ''; matches(); } };
}
