"""Rushik, 29 Dec 2026: the 3D watches are there to look at, not to configure.
Takes the case and dial colours, the watch picker, lights-off and "Hear the beat" off the page, and hides the watch builder.
Run last, after patch_club.py and patch_builder.py. Works on the staging page and on a live page. Safe to re-run.
usage: simple_watch.py [index.html]                 edit in place
       simple_watch.py --pairs index.html out.json  write the edits as [old, new] pairs, each found exactly once"""
import json, os, re, sys


def edits(s):
    E = []

    def cut(a, b, new=''):  # from a up to b (b is kept)
        if a not in s: return
        i = s.index(a); j = s.index(b, i); E.append((s[i:j], new))

    def swap(a, b):
        if a in s: E.append((a, b))
    # hero
    cut('<div class="h3-fin">', '<p class="h3-n">')
    cut('<button type="button" data-lume aria-pressed="false" aria-label="Lights off" title="Lights off">', '</div>\n</div>\n<div class="h3-body">')
    swap('<a class="btn ghost" href="#builder">Build your watch</a></div>', '<a class="btn ghost" href="#source">Source a watch</a></div>')
    # the watch that is taken apart
    cut('<div class="beat">', '<div class="ctas">')
    cut('<div class="mvtg"', '<div class="h3-stage mv3"')
    cut('<div class="mvf">', '<p class="mvh">')
    # their code
    cut('/* hear the beat */', '/* birth-year watch */')
    swap(',A=$("#h3src"),', ',')
    cut('h3ctl($("#h3"),pick,', 'R.addEventListener("input",()=>{if(api)api.explode')
    swap('h3ctl(MS.parentNode,pick,()=>mva,boot,k=>{if(k=="model"&&mva)mva.unturn()});', '')
    # the builder page and every way to it (staging only: it never went live)
    for n in ('builder-view', 'builder-home'):
        a, z = f'<!-- {n}:start -->', f'<!-- {n}:end -->\n'
        if a in s: E.append((s[s.index(a):s.index(z) + len(z)], ''))
    swap('<a href="#builder">Build</a>', ''); swap('<a href="#builder">Build your watch</a>', ''); swap('<a href="#builder">Watch builder</a>', '')
    swap('"cardstudio","builder","delivery"', '"cardstudio","delivery"')
    if '["Watch builder","Three' in s: cut('["Watch builder","Three', '["Terms of use"')
    return E


if __name__ == '__main__':
    pairs = sys.argv[1:2] == ['--pairs']; p = sys.argv[2] if pairs else sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../index.html')
    s = open(p).read(); E = edits(s)
    for a, b in E: assert s.count(a) == 1, (s.count(a), a[:80])
    if pairs: json.dump(E, open(sys.argv[3], 'w'), ensure_ascii=False)
    else:
        for a, b in E: s = s.replace(a, b)
        open(p, 'w').write(s)
    print(len(E), 'edits', sum(len(a) for a, _ in E), 'characters out')
