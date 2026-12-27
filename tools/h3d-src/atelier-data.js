// Catalogue for the watch builder. Shared by the page (names, swatches) and the 3D engine (colours, finishes).
// p polished colour, b brushed colour, r polished roughness, m metalness, s swatch
export const METAL = {
  steel: { n: 'Steel', p: [.82, .83, .86], b: [.70, .71, .74], r: .045, m: 1, s: '#c9ccd2' },
  titanium: { n: 'Titanium', p: [.52, .51, .50], b: [.42, .415, .41], r: .24, m: 1, s: '#85827e' },
  yellow: { n: 'Yellow gold', p: [1, .73, .29], b: [.95, .68, .27], r: .05, m: 1, s: '#d9b25a' },
  rose: { n: 'Rose gold', p: [.98, .60, .46], b: [.93, .56, .43], r: .05, m: 1, s: '#d49a82' },
  bronze: { n: 'Bronze', p: [.72, .45, .22], b: [.60, .37, .18], r: .15, m: 1, s: '#9a6a3a' },
  black: { n: 'Black ceramic', p: [.014, .014, .016], b: [.018, .018, .02], r: .07, m: .25, s: '#1b1b1e', dk: 1 },
  white: { n: 'White ceramic', p: [.60, .60, .59], b: [.55, .55, .54], r: .1, m: 0, s: '#f0efeb' },
  blue: { n: 'Blue ceramic', p: [.012, .045, .17], b: [.014, .045, .15], r: .07, m: .25, s: '#1c3f86', dk: 1 },
};
export const TRIM = ['match', 'steel', 'yellow', 'rose', 'black'];
export const ARCH = { date: { n: 'Three hands and date' }, moon: { n: 'Moon phase' }, chrono: { n: 'Chronograph' }, tourb: { n: 'Open-worked tourbillon' } };
export const BEZEL = { polished: { n: 'Polished' }, fluted: { n: 'Fluted' }, diver: { n: 'Diver, 60 minutes', i: 1 }, tachy: { n: 'Tachymeter', i: 1 }, brilliant: { n: 'Round brilliants', j: 1 }, baguette: { n: 'Baguettes', j: 1 } };
export const INSERT = { black: { n: 'Black', s: '#121214' }, blue: { n: 'Blue', s: '#14306e' }, green: { n: 'Green', s: '#0f4a30' }, burgundy: { n: 'Burgundy', s: '#5c1120' }, grey: { n: 'Slate', s: '#4a4d53' }, split: { n: 'Blue and black', s: '#14306e', s2: '#121214' } };
export const STONE = { diamond: { n: 'Diamond', c: [.95, .97, 1], s: '#eef3fa' }, sapphire: { n: 'Blue sapphire', c: [.05, .16, .85], s: '#2348c4' }, emerald: { n: 'Emerald', c: [.02, .55, .25], s: '#128a52' }, ruby: { n: 'Ruby', c: [.8, .02, .10], s: '#c4142f' }, rainbow: { n: 'Rainbow sapphire', c: null, s: 'conic-gradient(#e5383b,#f6a21a,#f4e04d,#3cb371,#2f6fe0,#8a4fd6,#e5383b)' } };
export const FINISH = { sunray: { n: 'Sunray' }, lacquer: { n: 'Lacquer' }, fume: { n: 'Smoked' }, hobnail: { n: 'Hobnail' }, wave: { n: 'Wave guilloché' }, meteor: { n: 'Meteorite' }, pearl: { n: 'Mother-of-pearl' } };
export const COLOR = { // c linear colour, lt light dial (dark printing)
  black: { n: 'Black', c: [.022, .022, .026], s: '#141416' }, white: { n: 'White', c: [.66, .65, .62], lt: 1, s: '#f2f0ea' }, silver: { n: 'Silver', c: [.56, .57, .59], lt: 1, s: '#b9bcc1' }, slate: { n: 'Slate', c: [.10, .105, .118], s: '#53565d' },
  blue: { n: 'Blue', c: [.012, .055, .24], s: '#16377f' }, ice: { n: 'Ice blue', c: [.36, .58, .68], lt: 1, s: '#a5c9d6' }, turquoise: { n: 'Turquoise', c: [.10, .56, .52], lt: 1, s: '#5cc6be' }, green: { n: 'Green', c: [.008, .10, .052], s: '#12533a' },
  burgundy: { n: 'Burgundy', c: [.105, .005, .014], s: '#6b1424' }, champagne: { n: 'Champagne', c: [.70, .50, .24], lt: 1, s: '#d8bd86' }, salmon: { n: 'Salmon', c: [.76, .36, .23], lt: 1, s: '#e0a184' }, pink: { n: 'Pink', c: [.78, .42, .48], lt: 1, s: '#eab6c0' },
};
export const COUNTER = { match: { n: 'Same as dial' }, black: { n: 'Black', s: '#141416' }, white: { n: 'White', s: '#f2f0ea' } };
export const MARKER = { baton: { n: 'Batons' }, wedge: { n: 'Wedges' }, roman: { n: 'Roman' }, arabic: { n: 'Arabic' }, dots: { n: 'Diver dots' }, gem: { n: 'Diamonds' } };
export const HAND = { dauphine: { n: 'Dauphine' }, sword: { n: 'Sword' }, leaf: { n: 'Leaf' }, open: { n: 'Open-worked' } };
export const SECOND = { match: { n: 'Same metal' }, blue: { n: 'Blued', s: '#1f49c8' }, red: { n: 'Red', s: '#c9201c' }, orange: { n: 'Orange', s: '#e8741a' } };
export const GLOW = { green: { n: 'Green', s: '#8fffc8' }, blue: { n: 'Blue', s: '#7fd0ff' } };
export const STRAP = { alligator: { n: 'Alligator' }, calf: { n: 'Stitched calf' }, rubber: { n: 'Rubber' }, link3: { n: 'Three-link bracelet', b: 1 }, link5: { n: 'Five-link bracelet', b: 1 }, mesh: { n: 'Mesh bracelet', b: 1 } };
export const HIDE = { black: { n: 'Black', c: [.011, .011, .012], s: '#17171a' }, navy: { n: 'Navy', c: [.008, .016, .045], s: '#1c2a4d' }, cognac: { n: 'Cognac', c: [.15, .045, .011], s: '#97552a' }, brown: { n: 'Dark brown', c: [.062, .024, .011], s: '#452a1b' }, green: { n: 'Green', c: [.014, .055, .030], s: '#1c4330' }, burgundy: { n: 'Burgundy', c: [.075, .006, .011], s: '#5d1a24' }, grey: { n: 'Grey', c: [.12, .12, .125], s: '#5f6064' }, white: { n: 'White', c: [.55, .545, .52], s: '#ecebe6' } };
// order of a build in a link
export const KEYS = ['arch', 'metal', 'bezel', 'bmetal', 'insert', 'stone', 'finish', 'color', 'counter', 'marker', 'trim', 'hand', 'second', 'glow', 'strap', 'hide', 'link'];
export const SETS = { arch: ARCH, metal: METAL, bezel: BEZEL, bmetal: TRIM, insert: INSERT, stone: STONE, finish: FINISH, color: COLOR, counter: COUNTER, marker: MARKER, trim: TRIM, hand: HAND, second: SECOND, glow: GLOW, strap: STRAP, hide: HIDE, link: TRIM };
const B = (n, d, v) => { const o = { n, d }; v.split(' ').forEach((x, i) => { o[KEYS[i]] = x; }); return o; };
export const PRESET = {
  meridian: B('The Meridian', 'Steel, blue sunray, fluted gold', 'date steel fluted yellow black diamond sunray blue match baton yellow dauphine match green link5 black yellow'),
  circuit: B('Circuit', 'White dial, black counters', 'chrono steel tachy match black diamond lacquer white black baton steel sword red blue link3 black match'),
  abyss: B('Abyss', 'Blue diver on rubber', 'date titanium diver match blue diamond fume blue match dots steel sword orange blue rubber navy match'),
  nocturne: B('Nocturne', 'Moon phase in rose gold', 'moon rose polished match black diamond fume burgundy match roman rose leaf match green alligator burgundy match'),
  atelier: B('Atelier', 'Open-worked, black and gold', 'tourb black tachy yellow black diamond sunray black match baton yellow open match green alligator black match'),
  spectrum: B('Spectrum', 'Rainbow baguettes, gold', 'date yellow baguette match black rainbow lacquer black match gem yellow dauphine match green link3 black match'),
  meteor: B('Fallen Star', 'Meteorite dial, diamond bezel', 'chrono steel brilliant match black diamond meteor silver black wedge steel dauphine blue blue alligator navy match'),
  lagoon: B('Lagoon', 'Mother-of-pearl, white ceramic', 'date white baguette rose black diamond pearl ice match gem rose leaf match blue rubber white match'),
};
export const clean = b => { const o = {}; for (const k of KEYS) { const S = SETS[k], ok = v => Array.isArray(S) ? S.includes(v) : Object.prototype.hasOwnProperty.call(S, v); o[k] = ok(b[k]) ? b[k] : PRESET.meridian[k]; } o.engrave = String(b.engrave || '').replace(/[^\p{L}\p{N} .,&'’+\-\/·:]/gu, '').slice(0, 26); return o; };
export const encode = b => KEYS.map(k => b[k]).join('-');
export const decode = s => { const o = {}; String(s || '').split('-').forEach((v, i) => { if (KEYS[i]) o[KEYS[i]] = v; }); return o; };
