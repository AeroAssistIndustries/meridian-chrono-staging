"""Wire ChronoClub / Chrono Plus into index.html. Safe to re-run: marked blocks are replaced, one-off edits are skipped once made."""
import re, sys
P = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/meridian-chrono-staging/index.html'
D = __import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/'
s = open(P).read()
rd = lambda n: open(D + n).read().rstrip('\n')


DONE = '/* club-css:start */' in s


def once(a, b, n=1, must=True):
    """replace a with b unless b is already there"""
    global s
    if b in s and a not in s.replace(b, ''):
        return
    c = s.count(a)
    if c != n:
        if must and not DONE:  # on a page patched before, the builder patch may have extended this line since
            raise SystemExit('expected %d of %r, found %d' % (n, a[:90], c))
        return
    s = s.replace(a, b)


def block(tag, body, before=None, after=None, html=False):
    """insert or replace a marked block"""
    global s
    o, c = ('<!-- %s:start -->' % tag, '<!-- %s:end -->' % tag) if html else ('/* %s:start */' % tag, '/* %s:end */' % tag)
    full = o + '\n' + body + '\n' + c if html else body  # js/css files carry their own start marker text
    if html:
        if o in s:
            i, j = s.index(o), s.index(c) + len(c); s = s[:i] + full + s[j:]; return
    else:
        st = '/* %s:start' % tag
        if st in s:
            i, j = s.index(st), s.index(c) + len(c); s = s[:i] + body + s[j:]; return
    if before:
        assert s.count(before) == 1, (tag, s.count(before)); s = s.replace(before, full + '\n' + before)
    else:
        assert s.count(after) == 1, (tag, s.count(after)); s = s.replace(after, after + '\n' + full)


# ---- css
css = rd('club.css')
css = '/* club-css:start */\n' + css + '\n/* club-css:end */'
if '/* club-css:start */' in s:
    i, j = s.index('/* club-css:start */'), s.index('/* club-css:end */') + len('/* club-css:end */'); s = s[:i] + css + s[j:]
else:
    i = s.rindex('</style>'); s = s[:i] + css + '\n' + s[i:]

# ---- markup
block('club-view', rd('club-view.html'), before='<section class="band" id="terms" data-view="terms">', html=True)
block('club-home', rd('home.html'), before='<div class="mvpin" data-view="home">', html=True)
block('club-gate', rd('gate.html'), before='<dialog id="pd" aria-label="Watch details"></dialog>', html=True)
once('<a href="#source">Source</a><a href="#journal">Learn</a>', '<a href="#source">Source</a><a href="#club">Club</a><a href="#journal">Learn</a>')
once('<a href="#source">Source a watch</a><a href="#authentication">Authentication</a><a href="#journal">Learn</a>', '<a href="#source">Source a watch</a><a href="#club">ChronoClub membership</a><a href="#authentication">Authentication</a><a href="#journal">Learn</a>')
once('<button class="ic" id="openWish" aria-label="Saved watches">', '<a class="ic" id="openClub" href="#club" aria-label="ChronoClub membership"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="16" cy="12" r="3"/><path d="M6.5 10.5h5M6.5 14h3.5"/></svg><i id="clubN" hidden></i></a><button class="ic" id="openWish" aria-label="Saved watches">')
s = s.replace('    <div class="clsb" id="clSB" hidden></div>\n', '')
once('    <div id="bintro" hidden></div>', '    <div class="clsb" id="clSB" hidden></div>\n    <div id="bintro" hidden></div>')
once('<a href="#contact">Book an appointment</a><a href="#tools">Virtual try-on</a></div>', '<a href="#contact">Book an appointment</a><a href="#club">ChronoClub membership</a><a href="#tools">Virtual try-on</a></div>')
# footer "First look" becomes the club
m = re.search(r'<div class="f3"><h4>First look</h4><p>Hear about new arrivals before they are listed\.</p><a class="fl1" href="mailto:[^"]*"([^>]*)>([^<]*)</a>', s)
if m:
    s = s.replace(m.group(0), '<div class="f3"><h4>ChronoClub</h4><p>Free membership. See new arrivals before they are listed.</p><a class="fl1" href="#club"%s>Join free</a>' % re.sub(r'\s(target|rel)="[^"]*"', '', m.group(1)))
else:
    assert '<div class="f3"><h4>ChronoClub</h4>' in s, 'footer block not found'
# terms and privacy
once('    <h2>Liability</h2><p>To the extent the law allows,', '    <h2>ChronoClub and Chrono Plus</h2><p>ChronoClub membership is free and personal to you. Chrono Plus is issued to clients who have completed a purchase from Meridian. Benefits, credits and their amounts are set out on the <a href="#club">membership page</a>, may change or end, and are confirmed on your invoice. Credits have no cash value, cannot be transferred or combined with one another, and one first-purchase credit applies per client. First look is offered as pieces arrive and does not guarantee that any watch will be available.</p>\n    <h2>Liability</h2><p>To the extent the law allows,')
once('    <h2>Other services</h2><p>This site loads its typefaces', '    <h2>ChronoClub membership</h2><p>If you join ChronoClub, the name, contact details and member number you enter are saved in your browser on your device so the site can show your card and open first-look pieces. They reach us only when you choose to send them by email, text or message. You can remove the card from your device on the <a href="#club">membership page</a> at any time.</p>\n    <h2>Other services</h2><p>This site loads its typefaces')

# ---- script: core right after the storage helper, cards before the card template, ui before the first route
block('club-core', rd('core.js'), after='const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};')
block('club-card', rd('card.js'), before='const card=w=>`<article class="card" data-id="${w.id}"')
block('club-ui', rd('ui.js'), before='if(/^#watch-/.test(location.hash))setView("shop");route();')
once('const card=w=>`<article class="card" data-id="${w.id}"', 'const card=w=>clLock(w.id)?lockCard(w):`<article class="card" data-id="${w.id}"')
once('<div class="cb">${bdg(w)}<span class="br">${esc(w.b)}</span>', '<div class="cb">${clFirst(w.id)?\'<span class="bdg clfl">First look</span>\':bdg(w)}<span class="br">${esc(w.b)}</span>')
once('function openPD(id){const w=W.find(x=>x.id==id),inBag=bag.includes(id);if(!w)return;', 'function openPD(id){const w=W.find(x=>x.id==id),inBag=bag.includes(id);if(!w)return;if(clLock(id)){clGate();return}')
once('style="font-size:24px">${usd(w.p)}${alt(w.p)}</div>${XS[id]?', 'style="font-size:24px">${usd(w.p)}${alt(w.p)}</div>${clPd()}${XS[id]?')
once('f.insertAdjacentHTML("beforeend",done(build(),title))', 'f.insertAdjacentHTML("beforeend",done(build()+memLine(),title))')
once('\\nPayment: ${pay}`;', '\\nPayment: ${pay}`+memLine();')
once('const VIEWS=["home","shop","sell","source","authentication","about","journal","faq","contact","tools","terms","privacy"];', 'const VIEWS=["home","shop","sell","source","authentication","about","journal","faq","contact","tools","terms","privacy","club","cardstudio"];')
once('terms:"Terms of use",privacy:"Privacy policy"};', 'terms:"Terms of use",privacy:"Privacy policy",club:"ChronoClub Membership and Chrono Plus Rewards",cardstudio:"Card studio"};')
once('const DS={home:"', 'const DS={club:"Join ChronoClub free for first look at new arrivals and a credit toward your first watch. Owners move up to Chrono Plus, with first call on rare pieces and credit on every purchase.",home:"')
'"ChronoClub membership","Free to join' in s or once('["Terms of use","","terms","terms legal conditions"]', '["ChronoClub membership","Free to join: first look and a first-purchase credit. Chrono Plus for owners","club","club chronoclub chrono plus membership member join free rewards reward loyalty card studio design name 3d compare perks benefits credit back carbon tourbillon discount credit first look early access deals owners program"],["Terms of use","","terms","terms legal conditions"]')
once('document.querySelectorAll("#faq details").forEach(d=>{', 'document.querySelectorAll("#faq details,#clFaq details").forEach(d=>{const CQ=!!d.closest("#clFaq");')
once('go:()=>{location.hash="#faq";setTimeout(()=>{const f=$("#fq");if(f&&f.value){f.value="";f.dispatchEvent(new Event("input",{bubbles:true}))}d.hidden=false;d.open=true;d.scrollIntoView({block:"center"})},160)}})});', 'go:()=>{location.hash=CQ?"#club":"#faq";setTimeout(()=>{const f=$("#fq");if(!CQ&&f&&f.value){f.value="";f.dispatchEvent(new Event("input",{bubbles:true}))}d.hidden=false;d.open=true;d.scrollIntoView({block:"center"})},160)}})});')
once('const GSY={refund:"return",', 'const GSY={membership:"club",member:"club",members:"club",rewards:"club",reward:"club",loyalty:"club",discount:"club",discounts:"club",deals:"club",deal:"club",refund:"return",')
once('const run=T=>I.map(x=>{let sc=0;', 'const run=T=>I.map(x=>{if(x.w&&clLock(x.w.id))return null;let sc=0;')
s = re.sub(r'hero3d\.js\?v=\d+', 'hero3d.js?v=17', s)
open(P, 'w').write(s)
print('patched', len(s))
