// The three Meridian signature watches and their choices. Shared by the page and the 3D engine.
export const METAL = {
  steel: { n: 'Steel', p: [.82, .83, .86], b: [.68, .69, .72], r: .045, s: '#c9ccd2' }, titanium: { n: 'Titanium', p: [.50, .49, .48], b: [.36, .355, .35], r: .2, s: '#85827e' },
  rose: { n: 'Rose gold', p: [.98, .60, .46], b: [.90, .53, .40], r: .05, s: '#d49a82' }, yellow: { n: 'Yellow gold', p: [1, .73, .29], b: [.93, .66, .26], r: .05, s: '#d9b25a' },
  black: { n: 'Black ceramic', p: [.016, .016, .018], b: [.022, .022, .025], r: .07, m: .3, dk: 1, s: '#1b1b1e' },
};
export const SIG = {
  one: { n: 'Meridian One', k: 'Integrated sports watch', d: 'A case that runs straight into its bracelet, and a dial cut with the lines of a globe.', metal: ['steel', 'titanium', 'rose'],
    dial: { blue: { n: 'Deep blue', s: '#16377f', c: [.010, .046, .20] }, green: { n: 'Forest green', s: '#12533a', c: [.007, .082, .044] }, silver: { n: 'Silver', s: '#c4c6ca', c: [.60, .605, .62], lt: 1 } },
    strap: { bracelet: 'Integrated bracelet', rubber: 'Rubber' },
    spec: [['Movement', 'Automatic, date at six'], ['Case', '39 mm, brushed with polished bevels'], ['Dial', 'Globe-line guilloché'], ['Bezel', 'Brushed, with a fluted inner ring'], ['Hands', 'Faceted, luminous']] },
  chrono: { n: 'Meridian Chronograph', k: 'Enamel and smoked sapphire', d: 'An enamel dial with three smoked sapphire counters. Look through them and the wheels are turning.', metal: ['steel', 'rose', 'yellow'],
    dial: { storm: { n: 'Storm blue enamel', s: '#24476b', c: [.012, .050, .118] }, ivory: { n: 'Ivory enamel', s: '#efe9da', c: [.66, .625, .54], lt: 1 }, black: { n: 'Black enamel', s: '#141416', c: [.006, .006, .007] } },
    strap: { alligator: 'Alligator', link: 'Bracelet' },
    spec: [['Movement', 'Automatic chronograph, three counters'], ['Case', '40 mm, bevelled lugs, pump pushers'], ['Dial', 'Enamel, smoked sapphire counters'], ['Bezel', 'Polished, stepped'], ['Hands', 'Faceted dauphine, blued seconds']] },
  tourb: { n: 'Meridian Tourbillon', k: 'Open-worked flying tourbillon', d: 'No dial at all. Bevelled bridges, ruby jewels and a tourbillon that turns in full view.', metal: ['rose', 'titanium', 'black'],
    dial: { black: { n: 'Black bridges', s: '#1d1d20', c: [.05, .05, .056], r: [.012, .012, .014] }, rhodium: { n: 'Rhodium bridges', s: '#b9bcc1', c: [.60, .61, .64], r: [.03, .031, .035] }, blue: { n: 'Blue bridges', s: '#1c3f86', c: [.035, .11, .36], r: [.006, .018, .06] } },
    strap: { alligator: 'Alligator', rubber: 'Rubber' },
    spec: [['Movement', 'Flying tourbillon chronograph, open-worked'], ['Case', '42 mm, open-worked lugs'], ['Dial', 'None. The movement is the dial'], ['Bezel', 'Knurled edge, polished slope'], ['Hands', 'Faceted and open, luminous tips']] },
};
export const ORDER = ['one', 'chrono', 'tourb'];
export const base = s => ({ sig: s, metal: SIG[s].metal[0], dial: Object.keys(SIG[s].dial)[0], strap: Object.keys(SIG[s].strap)[0], engrave: '' });
export const clean = b => { const s = Object.prototype.hasOwnProperty.call(SIG, b && b.sig) ? b.sig : 'one', S = SIG[s], o = base(s), own = (x, k) => Object.prototype.hasOwnProperty.call(x, k); if (S.metal.includes(b && b.metal)) o.metal = b.metal; if (b && own(S.dial, b.dial)) o.dial = b.dial; if (b && own(S.strap, b.strap)) o.strap = b.strap; o.engrave = String((b && b.engrave) || '').replace(/[^\p{L}\p{N} .,&'’+\-\/·:]/gu, '').slice(0, 26); return o; };
export const encode = b => [b.sig, b.metal, b.dial, b.strap].join('-');
export const decode = s => { const [sig, metal, dial, strap] = String(s || '').split('-'); return { sig, metal, dial, strap }; };
