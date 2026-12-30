# Meridian Chrono Group website (staging)

The whole site is `index.html` (markup, styles and script in one file). Logo files are in `brand/`.

## Pages

Home, Buy, Sell or trade, Source a watch, Authentication, Learn (journal and glossary), Questions, About us, Contact, Terms of use and Privacy policy. Pages switch on the URL hash, for example `#shop`, `#about`, `#watch-8` and `#article-2`.

## Photos and 3D

- `photos/` holds the studio photographs (the DSC series, December 2026) in three sizes: `NNNN.webp` (2000 px, full-screen viewer), `NNNN-m.webp` (1100 px, cards and gallery) and `NNNN-t.webp` (320 px, thumbnails). `hero-N.webp` (2000 x 1500) and `hero-N-m.webp` (1200 x 900) are the hero slides, all 4:3; `s-*.webp` are page banners.
- A watch in the `W` array with a `g` list (photo ids) is real stock: it gets the photo gallery and the full-screen viewer. Its `ph` is the card photo. The serial number on the Datejust card and tag in photo 1336 is blurred.
- Watches without `g` are the earlier sample listings; their photos still load from Unsplash (the long `ph` ids).
- Pictures keep one shape per use: product photos are square everywhere (cards, mosaic, gallery, collections), hero slides and journal pictures are 4:3, page banners are 21:8. Words sit beside or below pictures, never on them.
- The hero slider has six slides. Three are stock photographs from Unsplash, loaded from images.unsplash.com by photo id (the `p` value in `HS`). Three are the real studio photographs (`hero-2`, `hero-3`, `hero-4`, 2400 x 1800 with a 1200 x 900 phone copy), darkened around the watches so they sit on the black page.
- `photos/hero-1.webp` and `photos/seq/f00-f71.webp` are 3D renders (Blender, Cycles). The sequence plays by itself in the "Opened, measured, checked" band on the home page, with a stage bar to drag; it does not follow the scroll.

## Still to settle

- Prices for the photographed watches (they show "Price on request"), and year and condition where the photos do not show them.
- The 13 sample listings and their sample prices.
- Forms do not send anywhere yet. Each one prepares the request text for the visitor to copy or send on Instagram.
- Terms of use and Privacy policy are drafts and need legal review.
- The page carries `<meta name="robots" content="noindex">` on staging. The live copy removes it.

## Search

The search field in the header (or `/`, or Ctrl/Cmd+K) opens one search over watches, brands, collections, pages, journal articles, the glossary and the questions. It tolerates typos and plurals. The index is built in the page from the same data the site shows, so new watches and articles are searchable without extra work.

## Going live (meridianchrono.com)

- `tools/build_live.py index.html out.html` makes the live copy: clean addresses (`/shop/`, `/rolex/`), absolute `/photos/` and `/brand/` paths, canonical link, no `noindex`.
- The live host has a real folder with its own `index.html` for every page and article (about, shop, each brand, each journal article). Each is the live copy with that page's own title, canonical, description and share lines in the head. When the site changes, every one of those files is replaced, keeping its own head lines, not only the root `index.html`.
- `photos/` and `brand/` are uploaded as they are.
- Last pushed live: 21 December 2026 (photos, tear-down, dark theme, search, then the photograph hero slider).

## 3D hero (staging only, 23 Dec 2026)

The home page hero on staging is an interactive 3D concept watch ("Concept 01", an original open-worked flying tourbillon chronograph, 165 modelled components). It replaces the photo slider on the home view; the slider code is still in `index.html` and runs if the `#h3` section is removed. The live site still has the photo slider.

- `h3d/hero3d.js`: the bundled module (three.js included, about 160 KB compressed), loaded only when the hero is on screen.
- `tools/h3d-src/`: source (`watch.js` model, `tex.js` textures and studio lighting, `geo.js` geometry helpers, `main.js` controller). Build: `npx esbuild main.js --bundle --format=esm --minify --outfile=../../h3d/hero3d.js` with `three` installed.
- `photos/hero3d.webp`, `photos/hero3d-m.webp`: poster shown until the 3D starts, and kept if WebGL is unavailable.
- The same module also drives the "Opened, measured, checked" section in the middle of the home page (24 Dec 2026). It replaces the 72-frame image sequence (`photos/seq`, removed from this repo) and offers two watches: "Classic automatic" (113 components, the earlier watch rebuilt in the live engine) and "Concept 01 tourbillon". Both stages have case and dial finishes and a lights-off mode that shows the lume.
- `photos/classic3d.webp`: poster for the middle section.
- Going live needs `h3d/hero3d.js` and the three poster files uploaded as well as the 48 page files.

## Type system (24 Dec 2026)

Two families only: Cinzel for every h1 and h2 and for display figures, Archivo for everything else (body, labels, buttons, form controls). Cormorant Garamond was removed, including from the Google Fonts request. The rules are in the `v36 type system` block at the end of the stylesheet.

## Live deploy, 23 Dec 2026 (local) / 24 Dec UTC

meridianchrono.com now carries the 3D hero, the live 3D inspection section with both watches, and the two-font type system. Uploaded: all 48 page files (each keeps its own title, description, canonical and Open Graph lines), `h3d/hero3d.js`, and `photos/hero3d.webp`, `hero3d-m.webp`, `classic3d.webp`. Backup of the previous pages on the host, outside the web root: `site-backups/meridianchrono-before-3d-hero-20261223.zip`. `.htaccess`, `sitemap.xml`, `robots.txt` and `404.html` were not changed. The old `photos/seq` frames and unused slider images are still on the host.

## Polish and QA round (24 Dec 2026, staging only)

- Light theme: shop card status badges use a darker gold (`#7a5f2c`, was `#a5854a`) and the header search pill stays readable over the dark hero. Contrast scan: 0 failures in both themes (was 74 in light).
- Search dialog and the journal anatomy diagram: group wrappers marked `role="presentation"`, diagram is `role="group"` (clears the two remaining structure findings).
- Search: everyday words now map to what the site has (refund, exchange, location, address, hours, showroom, crypto, financing, payment); more filler words ignored.
- Glossary: 10 movement terms added (tourbillon, rotor, mainspring, escapement, bridge, mainplate, gear train, column wheel, skeleton dial, jewels), 42 in total.
- Questions: "How do delivery and returns work?" added, using the sentence already on every watch page.
- Shop toolbar: grid-size buttons sit side by side (the `.vt` class was shared with the video tiles and stacked them), link aligned with them; dial label no longer clipped on phones.
- Hero on phones: the "Drag to turn / tap a part" hint sits in the top-right corner, clear of the strap.
- Footer (desktop): bottom row sits above the floating Concierge button.
- 3D engine (`hero3d.js?v=4`, 635,069 B): the slow-device step-down ignores one-off stutters (frames over 100 ms count only when more than 40 come in a row), needs 180 slow frames under about 24 fps, and never renders below the screen's own resolution on pixel-ratio-1 screens. An earlier version of this round lowered resolution to 62% and looked soft on the owner's PC (Intel UHD) for no speed gain; steady speed there is 58-60 fps at full resolution.

## Live deploy, 24 Dec 2026

All 48 `index.html` files replaced with this build (per-page head lines kept), `h3d/hero3d.js` replaced. Backup on the host: `site-backups/meridianchrono-before-polish-20261224.zip`. `/blog/` is a separate WordPress install and is not part of this build.

## ChronoClub and Chrono Plus (26 Dec 2026, staging only)

Two linked programs, on a new page `#club` (live: `/club/`), plus hooks across the site.

- **ChronoClub**: free, open to everyone. First look at new arrivals, a first-purchase credit, saved-watch alerts, a personal member card.
- **Chrono Plus**: owners only, switched on by a purchase (past buyers activate with a form). First call on rare pieces, Chrono Credit on every purchase, priority sourcing, annual care check, valuation letter.
- **All figures live in one line** of `index.html`: `const CLUB={credit:250,early:48,plusEarly:24,back:1,first:[6,7]}` (US$ credit, hours of first look, hours of owners' first call, % credit back, ids of the watches currently in first look). The page copy, shop, watch pages and card studio all read from it. These figures and the Chrono Plus benefits are stand-ins until Rushik confirms them.
- **3D member cards** (rebuilt 26 Dec as real parts, in the manner of the AeroAssist investor portal card): `mountCards()` in `h3d/hero3d.js` (source `tools/h3d-src/cards.js`, letter outlines in `glyphs.js`, made by `tools/club/mkglyphs.py`). Each card has a watch dial set into it (bezel, applied markers, hands that keep real time, a low crystal), raised lettering and logo, a raised frame and a ring of light. ChronoClub: brushed steel, blue sunray dial, polished bezel, black-chrome lettering. Chrono Plus: black hobnail lacquer, black dial, fluted gold bezel, gold lettering. The back carries a stepped caseback medallion behind the dial. Name, number and year are raised type; a name the card's type cannot set (other scripts) is printed instead. About 100,000 triangles and 32 draw calls for the pair. Cards export as PNG at any size. Still images: `photos/club-cards.webp`, `club-cards-m.webp`, `club-card.webp` (made with `tools/club/cposter.py`).
- **Joining** saves the member (name, email, mobile, interest, number) in the visitor's browser only, key `mcg-club`. Nothing is sent to a server: like every form on the site, the member sends the details on by email, text or Instagram. A member list therefore exists only once members send that message. Collecting sign-ups automatically needs a small sign-up service on the host, which is not built.
- **First look in the shop**: watches listed in `CLUB.first` show as locked cards to visitors and open for members; a banner above the grid, a gate dialog, and locked pieces are left out of visitor search. This is a courtesy gate in the browser, not security.
- **Watch pages** show the first-purchase credit (members) or a join prompt (visitors). Every enquiry, offer and reservation message carries the member number.
- **Card studio** at `#cardstudio` (live: `/cardstudio/`, not linked from anywhere): type a name, number and year, download the front and back of either card, copy a welcome message. For issuing Chrono Plus cards by hand.
- Terms and Privacy each gained a membership paragraph. Search knows membership, rewards, discount, deals.
- Source for all of it is in `tools/club/`; `patch_club.py` re-applies it to `index.html` and is safe to re-run. Tests: `tools/tests/t40.py` (end to end), `t41.py` (live build), `t42.py` (member-state accessibility).
- For the live site this adds two page folders (`club/`, `cardstudio/`), three images and the new `hero3d.js?v=6`; `cardstudio/` should carry `noindex` and `club/` should be added to `sitemap.xml`.

## Watch builder, second version (27 Dec 2026, staging only)

`#builder` (live: `/builder/`): three Meridian signature watches, each with three metals, three dials and two straps, plus case back engraving. A visitor finishes one, saves or shares it, downloads a picture, and sends it as a sourcing brief.

- **Meridian One** (integrated case and bracelet, globe-line dial), **Meridian Chronograph** (enamel, smoked sapphire counters with turning wheels), **Meridian Tourbillon** (open-worked, bevelled bridges). Names, choices and wording: `tools/h3d-src/signature-data.js`. Geometry: `signature-parts.js`, on shared helpers in `atelier-parts.js`. Assembly: `signature.js`. Camera and export: `atelier.js`. Page: `builder.js`.
- Sizes and movement descriptions are the design of these concept watches, not of stock.

## 3D stories (27 Dec 2026, staging only)

`mountStory()` in `h3d/hero3d.js` (source `tools/h3d-src/story.js`): `qa` shows the four checks, `ship` shows the journey to the client. There is one stage for each; it moves between the home page and its own page (`#authentication`, `#delivery`), so only one copy of each runs. They play by themselves; choosing a step pauses them.

- The four checks use the wording already on the authentication page. **The delivery steps "Set in its box" and "Packed and sealed", and the arrival advice on `#delivery`, are drafted and need Rushik's confirmation.** Terms are described only as agreed and stated on the invoice.
- The readings on the timing machine and the warranty card in the scene are illustrations.
- The take-apart section moved from the home page to the authentication page.
- Globe: Natural Earth land outlines (public domain), sampled to points in `land.js`.
- Build both bundles with esbuild from `tools/h3d-src` (`main.js` to `h3d/hero3d.js`, `builder.js` to `h3d/builder.js`), then raise the `?v=` numbers. Wiring: `tools/builder/patch_builder.py`. Pictures: `tools/builder/render_images.py`. Test: `tools/tests/t51.py`.
- Going live also needs page folders `builder/` and `delivery/`, both bundles, `photos/builder/`, `photos/story/` and two `sitemap.xml` entries.

## 3D watches as displays only (29 Dec 2026, Rushik's request)

The case and dial colours, the watch picker, lights-off and "Hear the beat" are gone, and the watch builder page is off the site. The 3D watches still turn, come apart on their own or with the bar, and name each part when tapped. `tools/simple_watch.py` does this and must run last, after `patch_club.py` and `patch_builder.py`. The builder source stays in `tools/builder/` and `h3d/builder.js`.

## Carbon member cards (29 Dec 2026)

- **Digital cards** (`cards.js`): 2 x 2 twill carbon under a gloss coat (`carbon.js`, same recipe as the AeroAssist unit holder card). Chrono Plus is black with gold, ChronoClub is midnight blue with steel. The dial is now the open-worked Meridian Tourbillon from `signature.js`, flattened to sit in the card, running in real time behind a rifled bezel.
- **Cards in the hand** (`handcards.js`): no watch parts. Two designs, The Crown and The Meridian, in the same carbon. The Dial and The Movement were removed.
- Both use the `noir` option of `studio()` in `tex.js`: a dark room with long thin lights, so gloss black stays black.

## Live deploy, 29 Dec 2026

meridianchrono.com now matches staging: ChronoClub and Chrono Plus (`/club/`), the card studio (`/cardstudio/`, noindex, not linked), `/delivery/`, the 3D stories and the carbon cards. 51 page files; each keeps its own head lines and shares everything from the first `<style` on. `sitemap.xml` gained `/club/` and `/delivery/`. Backup on the host: `site-backups/meridianchrono-before-club-20261229/` (48 pages, the old `hero3d.js` and `sitemap.xml`), and `site-backups/meridianchrono-pages-20261229/` from before the builder options were removed.

## Rewards and card studio on the ChronoClub page (29 Dec 2026)
- `#club` (live `/club/`) holds everything: figures, comparison table, close-ups, credit calculator, first-look timeline, public card studio, joining, Chrono Plus activation and questions. Source: `tools/club/club-view.html`, `club.css`, `ui.js`. Close-ups: `tools/club/render_macro.py`. Tests: `tools/tests/t40.py`, `t60.py`.
- The separate rewards page was removed the same day; live `/rewards/` forwards to `/club/`.
- `#cardstudio` stays the unlinked team page with real numbers and maker files.
- 3D engine v16: repeated corners are shared (`weld` in `geo.js`).
- Site-wide checks: `tools/tests/t70.py` (every page, six widths, two themes), `t71.py` (ChronoClub edge cases), `t72.py` (shop, bag, forms, menu).
- 30 Dec 2026 polish: placeholder team removed from About (never real people), home shows in-hand watches once plus New arrivals, finer world map (`tools/h3d-src/land.js`), tools page re-laid, watch pop-up gallery and scrolling fixed, concierge folds to an icon. The 13 listings without `g` are still samples.
