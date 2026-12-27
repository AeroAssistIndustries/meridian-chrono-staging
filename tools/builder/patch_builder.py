"""Wire the watch builder into index.html. Safe to re-run: marked blocks are replaced, one-off edits are skipped once made."""
import re, sys, os
P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../index.html')
D = os.path.dirname(os.path.abspath(__file__)) + '/'
s = open(P).read(); rd = lambda n: open(D + n).read().rstrip('\n')


def once(a, b):
    global s
    if b in s: return
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)


def block(o, c, body, before):
    global s
    full = o + '\n' + body + '\n' + c
    if o in s:
        i, j = s.index(o), s.index(c) + len(c); s = s[:i] + full + s[j:]; return
    assert before, o
    i = s.rindex(before) if before == '</style>' else s.index(before)
    s = s[:i] + full + '\n' + s[i:]


block('/* builder-css:start */', '/* builder-css:end */', rd('builder.css'), '</style>')
block('<!-- builder-view:start -->', '<!-- builder-view:end -->', rd('view.html'), '<section class="band" id="terms" data-view="terms">')
block('<!-- builder-home:start -->', '<!-- builder-home:end -->', rd('home.html'), '<section class="band stband" data-view="home">')
block('<!-- delivery-view:start -->', '<!-- delivery-view:end -->', rd('delivery.html'), '<section class="band" id="terms" data-view="terms">')
block('<!-- story-stages:start -->', '<!-- story-stages:end -->', rd('story.html'), '<dialog id="gs"')
block('<!-- home-qa:start -->', '<!-- home-qa:end -->', rd('home-qa.html'), '<div class="mvpin" data-view=')
m = re.search(r'<section class="band hbw" data-view="home">.*?</section>\n', s, re.S)
if '<!-- home-ship:start -->' not in s: s = s[:m.end()] + '<!-- home-ship:start -->\n<!-- home-ship:end -->\n' + s[m.end():]
block('<!-- home-ship:start -->', '<!-- home-ship:end -->', rd('home-ship.html'), None)
# the take-apart section moves to the authentication page; the four checks there are now the 3D story
if '<div class="mvpin" data-view="home">' in s:
    i = s.index('<div class="mvpin" data-view="home">'); j = s.index('</section>', i); j = s.index('</div>', j) + 6; mv = s[i:j]; s = s[:i] + s[j:].lstrip('\n')
    mv = mv.replace('data-view="home"', 'data-view="authentication"').replace('<p class="eyebrow">Inside every watch we sell</p>', '').replace('Opened, measured, checked.', 'Take one apart.').replace("A watch is a few hundred parts working to a tolerance finer than a hair. Before any piece is offered, ours go on the bench: the movement is inspected, the case and bracelet are measured against the reference, and a second specialist signs it off.", "A watch is a few hundred parts working to a tolerance finer than a hair. Pull this one into its layers and tap any part to see what it does.").replace('<a class="btn" href="#authentication">How we authenticate</a>', '')
    k = s.index('</section>', s.index('id="authentication"')) + 10; s = s[:k] + '\n' + mv + s[k:]
i = s.index('id="authentication"')
if 'data-slot="qa"></div><!-- auth -->' not in s:
    a = s.index('<img class="strip" alt="" src="photos/s-auth.webp"', i); b = s.index('<div class="sechead" style="margin-top:64px"><h2>What we look at', a); s = s[:a] + '</div></section>\n<section class="stb stp" data-view="authentication"><div class="wrap"><div data-slot="qa"></div><!-- auth --></div></section>\n<section class="band" data-view="authentication" style="background:var(--panel);border-block:1px solid var(--line)"><div class="wrap">\n    ' + s[b:].replace(' style="margin-top:64px"><h2>What we look at', '><h2>What we look at', 1)
# authentication: heading and 3D stage in one section
s = re.sub(r'<section class="band" data-view="authentication" id="authentication"[^>]*>\s*<div class="wrap">\s*<div class="sechead"><h1 class="pg">(.*?)</h1><p class="lede"[^>]*>(.*?)</p></div>\s*</div></section>\s*<section class="stb stp" data-view="authentication"><div class="wrap">', r'<section class="stb stp" data-view="authentication" id="authentication"><div class="wrap"><div class="stb-h"><h1 class="pg">\1</h1><p class="lede">\2</p></div>', s, flags=re.S)
s = s.replace('.wrap><div class="stb-h">', '.wrap><div class="stb-h">')
js = rd('ui.js')
if '/* builder-js:start' in s:
    i, j = s.index('/* builder-js:start'), s.index('/* builder-js:end */') + len('/* builder-js:end */'); s = s[:i] + js + s[j:]
else:
    i = s.index('/* site search: watches, brands'); s = s[:i] + js + '\n' + s[i:]
once('<a href="#source">Source</a><a href="#club">Club</a>', '<a href="#source">Source</a><a href="#builder">Build</a><a href="#club">Club</a>')
once('<a href="#source">Source a watch</a><a href="#club">ChronoClub membership</a><a href="#authentication">', '<a href="#source">Source a watch</a><a href="#builder">Build your watch</a><a href="#club">ChronoClub membership</a><a href="#authentication">')
once('<a href="#club">ChronoClub membership</a><a href="#tools">Virtual try-on</a></div>', '<a href="#club">ChronoClub membership</a><a href="#builder">Watch builder</a><a href="#tools">Virtual try-on</a></div>')
once('<a class="btn" href="#shop">Shop now</a><a class="btn ghost" href="#source">Source a watch</a></div>\n<div class="h3-fin">', '<a class="btn" href="#shop">Shop now</a><a class="btn ghost" href="#builder">Build your watch</a></div>\n<div class="h3-fin">')
s = re.sub(r'<a class="h3-src" href="#[a-z]+" id="h3src">[^<]*</a>', '<a class="h3-src" href="#builder" id="h3src">Change every part in the watch builder</a>', s)
s = re.sub(r'(boot,\(\)=>\{)A\.textContent=`Source this style:[^`]*`(\}\);)', r'\1\2', s)
s = re.sub(r'\nA\.addEventListener\("click",\(\)=>\{const n=\$\("#sNotes"\);if\(n&&!n\.value\)n\.value=`Style I built on the home page:[^\n]*', '', s)
0 and once('"club","cardstudio"];let view', '"club","cardstudio","builder"];let view')
s = s.replace('"cardstudio","builder"];let view', '"cardstudio","builder","delivery"];let view')
if 'delivery:"How Delivery Works"' not in s: s = s.replace('builder:"Watch Builder: Design Your Watch in 3D"', 'builder:"Watch Builder: Three Signature Watches in 3D",delivery:"How Delivery Works"').replace('const DS={builder:"Design a watch in 3D: choose the movement, metal, bezel, dial, hands and strap, engrave the case back, then send it to Meridian Chrono Group and we find the closest real piece.",', 'const DS={builder:"Three Meridian signature watches in 3D. Choose the metal, dial and strap, engrave the case back, then send it to us and we find the closest real piece.",delivery:"How your watch travels from Meridian Chrono Group to you: photographed, set in its box, sealed, and sent on the terms on your invoice.",')
s = s.replace('["Watch builder","Design a watch in 3D and send it to us","builder","builder', '["How delivery works","From our bench to your door","delivery","delivery shipping insured insurance courier box carton sealed arrive international"],["Watch builder","Three signature watches in 3D, finished your way","builder","meridian one chronograph tourbillon signature builder', 1) if '"How delivery works"' not in s else s
s = s.replace('<a href="#authentication">Authentication</a><a href="#contact">Book an appointment</a>', '<a href="#authentication">Authentication</a><a href="#delivery">Delivery</a><a href="#contact">Book an appointment</a>').replace('<a href="#authentication">Authentication</a><a href="#journal">Learn</a>', '<a href="#authentication">Authentication</a><a href="#delivery">Delivery</a><a href="#journal">Learn</a>')
0 and once('cardstudio:"Card studio"};', 'cardstudio:"Card studio",builder:"Watch Builder: Design Your Watch in 3D"};')
0 and once('const DS={club:', 'const DS={builder:"Design a watch in 3D: choose the movement, metal, bezel, dial, hands and strap, engrave the case back, then send it to Meridian Chrono Group and we find the closest real piece.",club:')
0 and once('["Terms of use","","terms","terms legal conditions"]', '["Watch builder","Design a watch in 3D and send it to us","builder","builder build your own watch design custom configurator configure customize bespoke 3d engraving dial bezel strap"],["Terms of use","","terms","terms legal conditions"]')
s = re.sub(r'hero3d\.js\?v=\d+', 'hero3d.js?v=10', s)
open(P, 'w').write(s); print('patched', len(s))
