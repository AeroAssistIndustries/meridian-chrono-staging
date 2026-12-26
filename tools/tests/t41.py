import asyncio, json
from playwright.async_api import async_playwright
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
        pg = await b.new_page(viewport={'width':1366,'height':800}); errs=[]; bad=[]
        pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.on('response', lambda r: bad.append((r.status, r.url[-50:])) if r.status>=400 and 'localhost' in r.url else None)
        await pg.goto('http://localhost:8822/club/'); await pg.wait_for_timeout(1500)
        try: await pg.wait_for_function("document.querySelector('#clS').classList.contains('on')", timeout=40000); on=True
        except Exception: on=False
        r1 = await pg.evaluate("({view:!document.querySelector('#club').hidden,title:document.title,canon:document.querySelector('link[rel=canonical]').href,desc:document.querySelector('meta[name=description]').content.slice(0,40),poster:document.querySelector('#clS img').currentSrc.slice(-28),nav:[...document.querySelectorAll('nav.main a')].map(a=>a.getAttribute('href')).join(' ')})")
        print('live club', on, json.dumps(r1))
        await pg.click('nav.main a[href="/shop/"]'); await pg.wait_for_timeout(900); r2=await pg.evaluate("[location.pathname+location.hash, document.querySelectorAll('#grid .cllk').length, document.querySelector('#clSB a.btn').getAttribute('href')]"); print('live shop', r2)
        await pg.click('#clSB a.btn'); await pg.wait_for_timeout(900); print('live banner->', await pg.evaluate("[location.pathname+location.hash, !document.querySelector('#club').hidden]"))
        await pg.goto('http://localhost:8822/'); await pg.wait_for_timeout(1500); await pg.click('#clHB a.btn'); await pg.wait_for_timeout(900); print('live home band->', await pg.evaluate("[location.pathname+location.hash, !document.querySelector('#club').hidden, document.querySelector('#clHB img').getAttribute('src')]"))
        await pg.goto('http://localhost:8822/cardstudio/'); await pg.wait_for_timeout(1500); print('live studio', await pg.evaluate("[!document.querySelector('#cardstudio').hidden, document.title]"))
        print('errs', errs[:3], 'bad', bad[:5]); await b.close()
asyncio.run(main())
