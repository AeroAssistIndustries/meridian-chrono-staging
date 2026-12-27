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
    i = s.rindex(before) if before == '</style>' else s.index(before)
    s = s[:i] + full + '\n' + s[i:]


block('/* builder-css:start */', '/* builder-css:end */', rd('builder.css'), '</style>')
block('<!-- builder-view:start -->', '<!-- builder-view:end -->', rd('view.html'), '<section class="band" id="terms" data-view="terms">')
block('<!-- builder-home:start -->', '<!-- builder-home:end -->', rd('home.html'), '<section class="band stband" data-view="home">')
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
once('"club","cardstudio"];let view', '"club","cardstudio","builder"];let view')
once('cardstudio:"Card studio"};', 'cardstudio:"Card studio",builder:"Watch Builder: Design Your Watch in 3D"};')
once('const DS={club:', 'const DS={builder:"Design a watch in 3D: choose the movement, metal, bezel, dial, hands and strap, engrave the case back, then send it to Meridian Chrono Group and we find the closest real piece.",club:')
once('["Terms of use","","terms","terms legal conditions"]', '["Watch builder","Design a watch in 3D and send it to us","builder","builder build your own watch design custom configurator configure customize bespoke 3d engraving dial bezel strap"],["Terms of use","","terms","terms legal conditions"]')
s = s.replace('hero3d.js?v=6', 'hero3d.js?v=7')
open(P, 'w').write(s); print('patched', len(s))
