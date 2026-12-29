import asyncio, json, re, sys, io
from playwright.async_api import async_playwright
from PIL import Image
B='http://127.0.0.1:8811/index.html'
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
F=[]
def ck(name, ok, info=''):
    print(('ok  ' if ok else 'FAIL'), name, info if not ok else '')
    if not ok: F.append(name)
async def run(b, w, h, tag):
    c = await b.new_context(viewport={'width':w,'height':h}, has_touch=w<800, is_mobile=w<800, accept_downloads=True)
    pg = await c.new_page(); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.goto(B+'#club'); await pg.wait_for_timeout(1200)
    ck(tag+' view club', await pg.evaluate("!document.querySelector('#club').hidden && document.title.startsWith('ChronoClub')"))
    try: await pg.wait_for_function("document.querySelector('#clS').classList.contains('on')", timeout=40000); on=True
    except Exception: on=False
    ck(tag+' hero 3D starts', on)
    await pg.click('.clseg [data-card=plus]'); await pg.wait_for_timeout(500)
    ck(tag+' select plus', await pg.evaluate("document.querySelector('.clseg [data-card=plus]').getAttribute('aria-pressed')=='true' && document.querySelector('#clCap').textContent.includes('Chrono Plus') && document.querySelector('#clS').cl.card=='plus'"))
    await pg.click('#clFlip'); await pg.wait_for_timeout(400)
    ck(tag+' flip', await pg.evaluate("document.querySelector('#clCap').textContent.includes('Back') && document.querySelector('#clS').cl.face=='back'"))
    await pg.click('#clFlip'); await pg.click('.clseg [data-card=club]')
    # config-driven copy
    ck(tag+' figures', await pg.evaluate("[...document.querySelectorAll('[data-clv=credit]')].every(x=>x.textContent=='US$\\u00a0250') && document.querySelector('[data-clv=early]').textContent=='48 hours' && document.querySelector('[data-clv=back]').textContent=='1%'"))
    # non-member state
    ck(tag+' not member', await pg.evaluate("document.querySelector('#clubN').hidden && document.querySelector('#clCta').textContent=='Join free' && !document.querySelector('#clForm').hidden"))
    await pg.click('#clCta'); await pg.wait_for_timeout(3200)
    ck(tag+' cta scrolls to join', await pg.evaluate("(()=>{const r=document.querySelector('#clJoin').getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>100})()"))
    await pg.evaluate("document.querySelector('#clForm').requestSubmit()"); await pg.wait_for_timeout(200)
    ck(tag+' empty name blocked', await pg.evaluate("document.activeElement.id=='clName' && document.querySelector('#clName').getAttribute('aria-invalid')=='true' && !localStorage.getItem('mcg-club')"))
    await pg.fill('#clName','Daniela  Reyes'); await pg.fill('#clEmail','not-an-email'); await pg.evaluate("document.querySelector('#clForm').requestSubmit()"); await pg.wait_for_timeout(200)
    ck(tag+' bad email blocked', await pg.evaluate("document.activeElement.id=='clEmail' && !localStorage.getItem('mcg-club')"))
    try: await pg.wait_for_function("document.querySelector('#clJS').classList.contains('on')", timeout=40000); on=True
    except Exception: on=False
    ck(tag+' join 3D starts', on)
    ck(tag+' card follows typing', await pg.evaluate("document.querySelector('#clJS').cl.state && document.querySelector('#clName').value=='Daniela  Reyes'"))
    await pg.fill('#clEmail','daniela@example.com'); await pg.select_option('#clInt','Rolex'); await pg.check('#clOk')
    await pg.evaluate("document.querySelector('#clForm').requestSubmit()"); await pg.wait_for_timeout(900)
    m = await pg.evaluate("JSON.parse(localStorage.getItem('mcg-club')||'null')")
    ck(tag+' joined', bool(m) and m['n']=='Daniela Reyes' and re.fullmatch(r'CC \d\d \d{3} \d{3}', m['no']) is not None and m['ok'] is True and m['i']=='Rolex', str(m))
    ck(tag+' welcome panel', await pg.evaluate("(()=>{const w=document.querySelector('.clw');return !!w && w.textContent.includes('Welcome to ChronoClub, Daniela.') && w.textContent.includes(JSON.parse(localStorage.getItem('mcg-club')).no) && document.querySelector('#clForm').hidden && getComputedStyle(document.querySelector('#clForm')).display=='none' && !document.querySelector('#clubN').hidden && document.querySelector('#clCta').textContent=='View my card'})()"))
    ck(tag+' concierge message', await pg.evaluate("(()=>{const d=document.querySelector('.clw .done');const a=[...d.querySelectorAll('a')].map(x=>x.href);return d.querySelector('pre').textContent.includes('Member no.: CC') && a.some(h=>h.startsWith('mailto:info@meridianchrono.com?subject=ChronoClub%20membership')) && a.some(h=>h.startsWith('sms:'))})()"))
    ck(tag+' no overflow after join', await pg.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"))
    # save card image
    try:
        async with pg.expect_download(timeout=30000) as dl: await pg.click('#clSave')
        d = await dl.value; path = await d.path(); im = Image.open(path)
        px = im.convert('RGBA').resize((90,60)).getdata(); filled = sum(1 for p in px if p[3]>200)
        ck(tag+' save card png', d.suggested_filename.startswith('ChronoClub-CC') and im.size==(1800,1200) and filled>1400, f'{d.suggested_filename} {im.size} {filled}')
        im.save(f'/tmp/t40_{tag}_card.png')
    except Exception as e: ck(tag+' save card png', False, str(e)[:160])
    # shop as a member
    await pg.evaluate("location.hash='#shop'"); await pg.wait_for_timeout(900)
    ck(tag+' shop open for member', await pg.evaluate("document.querySelectorAll('#grid .cllk').length==0 && document.querySelectorAll('#grid .clfl').length==2 && document.querySelector('#clSB').textContent.includes('ChronoClub member') && document.querySelectorAll('#clSB [data-fl]').length==2"))
    await pg.click('#clSB [data-fl]'); await pg.wait_for_timeout(700)
    ck(tag+' watch page member line', await pg.evaluate("document.querySelector('#pd').open && document.querySelector('#pd .clpd').textContent.includes(JSON.parse(localStorage.getItem('mcg-club')).no) && document.querySelector('#pd .clpd').tagName=='P'"))
    await pg.evaluate("document.querySelector('#pd').close(); location.hash='#source'"); await pg.wait_for_timeout(700)
    await pg.select_option('#sBrand', index=1); await pg.fill('#sRef','126500LN'); await pg.fill('#sName','D R'); await pg.fill('#sContact','d@example.com'); await pg.evaluate("document.querySelector('#srcForm').requestSubmit()"); await pg.wait_for_timeout(300)
    ck(tag+' member line on enquiries', await pg.evaluate("document.querySelector('#srcForm .done pre').textContent.includes('ChronoClub member: CC')"))
    # reload keeps membership
    await pg.goto(B+'#club'); await pg.wait_for_timeout(1500)
    ck(tag+' membership kept on reload', await pg.evaluate("!!document.querySelector('.clw') && document.querySelector('#clForm').hidden && !document.querySelector('#clubN').hidden"))
    # remove
    await pg.click('#clOut'); await pg.wait_for_timeout(500)
    ck(tag+' removed', await pg.evaluate("!localStorage.getItem('mcg-club') && !document.querySelector('.clw') && !document.querySelector('#clForm').hidden && document.querySelector('#clubN').hidden && document.querySelector('#clName').value==''"))
    await pg.evaluate("location.hash='#shop'"); await pg.wait_for_timeout(900)
    ck(tag+' shop locked for visitor', await pg.evaluate("document.querySelectorAll('#grid .cllk').length==2 && document.querySelector('#clSB').textContent.includes('first look') && !!document.querySelector('#clSB a.btn')"))
    ck(tag+' locked card hides the model', await pg.evaluate("(()=>{const c=document.querySelector('#grid .cllk');return !/Perpetual|Daytona/.test(c.innerText) && c.querySelector('.art').getAttribute('aria-hidden')=='true'})()"))
    await pg.evaluate("document.querySelector('#grid .cllk').scrollIntoView({block:'center'})"); await pg.click('#grid .cllk'); await pg.wait_for_timeout(500)
    ck(tag+' gate opens', await pg.evaluate("document.querySelector('#clG').open && !document.querySelector('#pd').open"))
    await pg.click('#clG a.btn'); await pg.wait_for_timeout(900)
    ck(tag+' gate join goes to club', await pg.evaluate("!document.querySelector('#clG').open && !document.querySelector('#club').hidden"))
    await pg.goto(B+'#watch-6'); await pg.wait_for_timeout(1500)
    ck(tag+' deep link to locked watch is gated', await pg.evaluate("document.querySelector('#clG').open && !document.querySelector('#pd').open"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    await pg.goto(B+'#watch-23'); await pg.wait_for_timeout(1500)
    ck(tag+' open watch shows join nudge', await pg.evaluate("document.querySelector('#pd').open && document.querySelector('#pd a.clpd').textContent.includes('join free')"))
    await pg.click('#pd a.clpd'); await pg.wait_for_timeout(900)
    ck(tag+' nudge goes to club', await pg.evaluate("!document.querySelector('#pd').open && !document.querySelector('#club').hidden"))
    # plus activation
    await pg.evaluate("document.querySelector('#clPForm').requestSubmit()"); await pg.wait_for_timeout(200)
    ck(tag+' plus form needs details', await pg.evaluate("document.activeElement.id=='cpName' && !document.querySelector('#clPForm .done')"))
    await pg.fill('#cpName','Sarvesh Joshi'); await pg.fill('#cpContact','s@example.com'); await pg.fill('#cpWatch','Rolex Datejust 41'); await pg.evaluate("document.querySelector('#clPForm').requestSubmit()"); await pg.wait_for_timeout(300)
    ck(tag+' plus request built', await pg.evaluate("document.querySelector('#clPForm .done pre').textContent.includes('Chrono Plus activation') && document.querySelector('#clPForm .done pre').textContent.includes('Rolex Datejust 41')"))
    # search
    r = await pg.evaluate("['membership','rewards','discount','chrono plus','first look','is chronoclub free'].map(q=>{const x=gsFind(q)[0];const y=x&&(x.x||x);return y?y.g+':'+y.t:''})")
    ck(tag+' search finds membership', r[0].startswith('Pages:ChronoClub') and r[1].startswith('Pages:Membership rewards') and r[2].startswith('Pages:ChronoClub') and 'Chrono' in r[3] and r[5].startswith('Questions:Is ChronoClub'), str(r))
    # nav
    ck(tag+' nav current', await pg.evaluate("[...document.querySelectorAll('nav a[aria-current=page]')].some(a=>a.getAttribute('href')=='#club')"))
    # studio
    await pg.goto(B+'#cardstudio'); await pg.wait_for_timeout(1200)
    try: await pg.wait_for_function("document.querySelector('#czS').classList.contains('on')", timeout=40000); on=True
    except Exception: on=False
    ck(tag+' studio 3D starts', on)
    await pg.select_option('#czCard','plus'); await pg.fill('#czName','Sarvesh Joshi'); await pg.fill('#czNo','CP 26 000 118'); await pg.wait_for_timeout(300)
    ck(tag+' studio message', await pg.evaluate("document.querySelector('#czMsg').textContent.includes('Welcome to Chrono Plus, Sarvesh.') && document.querySelector('#czMsg').textContent.includes('CP 26 000 118')"))
    for side in ('front','back'):
        try:
            async with pg.expect_download(timeout=40000) as dl: await pg.click(f'[data-cz={side}]')
            d = await dl.value; im = Image.open(await d.path()); im.save(f'/tmp/t40_{tag}_plus_{side}.png')
            ck(tag+f' studio download {side}', d.suggested_filename==f'ChronoPlus-CP26000118-{side}.png' and im.size==(2400,1600), f'{d.suggested_filename} {im.size}')
        except Exception as e: ck(tag+f' studio download {side}', False, str(e)[:160])
    ck(tag+' no script errors', not errs, str(errs[:3]))
    await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
        await run(b,1440,900,'desk')
        if len(sys.argv)<2: await run(b,390,844,'phone')
        await b.close()
        # no 3D available
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--disable-gpu','--disable-3d-apis'])
        pg = await b.new_page(viewport={'width':1280,'height':800}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto(B+'#club'); await pg.wait_for_timeout(5000)
        ck('no3d poster stays', await pg.evaluate("document.querySelector('#clS').classList.contains('nogl') && !document.querySelector('#clS').classList.contains('on') && getComputedStyle(document.querySelector('#clS .clps')).opacity=='1' && document.querySelector('#clS img').naturalWidth>0"))
        await pg.fill('#clName','No Gl'); await pg.fill('#clEmail','n@example.com'); await pg.evaluate("document.querySelector('#clForm').requestSubmit()"); await pg.wait_for_timeout(600)
        ck('no3d join still works', await pg.evaluate("!!localStorage.getItem('mcg-club') && !!document.querySelector('.clw')"))
        await pg.click('#clSave'); await pg.wait_for_timeout(300)
        ck('no3d save explains', await pg.evaluate("(document.querySelector('#toast')||{}).textContent.includes('3D')"))
        ck('no3d no script errors', not errs, str(errs[:3])); await b.close()
    print('CLUB FAILS', len(F), F)
asyncio.run(main())
