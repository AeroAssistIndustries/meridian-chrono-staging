"""Add the Membership rewards and card studio page. Run after patch_club.py, patch_builder.py and simple_watch.py. Safe to re-run."""
import os, re, sys
D = os.path.dirname(os.path.abspath(__file__)) + '/'; P = sys.argv[1] if len(sys.argv) > 1 else D + '../../index.html'
s = open(P).read(); rd = lambda n: open(D + n).read().rstrip('\n')


def put(o, c, body, before, last=False):
    global s
    if o in s: i, j = s.index(o), s.index(c) + len(c); s = s[:i] + body + s[j:]; return
    i = s.rindex(before) if last else s.index(before); s = s[:i] + body + '\n' + s[i:]


def swap(a, b, n=1):
    global s
    if b in s: return
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)


put('/* rewards-css:start', '/* rewards-css:end */', rd('rewards.css'), '</style>', True)
put('<!-- rewards-view:start -->', '<!-- rewards-view:end -->', '<!-- rewards-view:start -->\n' + rd('rewards.html') + '\n<!-- rewards-view:end -->', '<section class="band" id="terms" data-view="terms">')
put('/* rewards-js:start', '/* rewards-js:end */', rd('rewards.js'), '/* site search: watches, brands') if '/* rewards-js:start' in s else swap('clSync();\n/* club-ui:end */', 'clSync();\n/* club-ui:end */\n' + rd('rewards.js'))
swap('"cardstudio","delivery"];let view', '"cardstudio","delivery","rewards"];let view')
swap('delivery:"How Delivery Works"', 'delivery:"How Delivery Works",rewards:"Membership Rewards and Card Studio"')
swap('const DS={', 'const DS={rewards:"Every ChronoClub and Chrono Plus reward explained, with both carbon fiber member cards in 3D. Put your own name on one in the card studio.",') if 'const DS={rewards:' not in s else None
swap('<a href="#club">Club</a><a href="#journal">Learn</a>', '<a href="#club">Club</a><a href="#rewards">Rewards</a><a href="#journal">Learn</a>')
if '<a href="#rewards">Membership rewards</a>' not in s: s = s.replace('<a href="#club">ChronoClub membership</a>', '<a href="#club">ChronoClub membership</a><a href="#rewards">Membership rewards</a>')
if '["Membership rewards and card studio"' not in s: swap('["Terms of use","","terms",', '["Membership rewards and card studio","Every reward, both cards in 3D, and your name on one","rewards","rewards reward perks benefits compare credit back card studio design name 3d carbon tourbillon chronoclub chrono plus"],["Terms of use","","terms",')
for w in ('rewards', 'reward'): s = s.replace(w + ':"club"', w + ':"rewards"')
swap('<a class="btn ghost" href="#club">See the benefits</a>', '<a class="btn ghost" href="#rewards">See the rewards</a>')
s = re.sub(r'hero3d\.js\?v=\d+', 'hero3d.js?v=16', s)
open(P, 'w').write(s); print('rewards in', len(s))
