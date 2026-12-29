import asyncio
from playwright.async_api import async_playwright
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL)
        for n,w,h in [('d',1366,768),('m',390,844)]:
            c=await b.new_context(viewport={'width':w,'height':h},accept_downloads=True,has_touch=w<800,is_mobile=w<800); pg=await c.new_page(); pg.on('pageerror',lambda e:print('ERR',n,(e.stack or str(e))[:300]))
            await pg.goto('http://127.0.0.1:8811/index.html#club'); print(n,await pg.title()); await pg.wait_for_selector('#clS.on',timeout=120000)
            await pg.evaluate("document.querySelector('#clS').cl.stop()"); await pg.fill('#rwName','Alexander Hale'); await pg.evaluate("document.querySelector('#rwStudio').scrollIntoView()"); await pg.wait_for_selector('#rwD.on',timeout=120000)
            await pg.click('[data-rt=plus]'); await pg.wait_for_timeout(600); print(await pg.evaluate("document.querySelector('#rwD').cl.card"),'|',await pg.inner_text('#rwZ'),'|',await pg.inner_text('#rwJ'))
            async with pg.expect_download() as d: await pg.click('#rwG')
            print((await d.value).suggested_filename)
            await pg.click('[data-rc=globe]'); await pg.wait_for_selector('#rwH.on',timeout=120000); await pg.wait_for_function("document.querySelector('#rwH').hc.shown=='globeplus'",timeout=90000); print(await pg.inner_text('#rwZ')); await pg.click('[data-rt=club]'); await pg.wait_for_function("document.querySelector('#rwH').hc.shown=='globeclub'",timeout=90000); await pg.click('[data-rc=crown]'); await pg.wait_for_function("document.querySelector('#rwH').hc.shown=='crownclub'",timeout=90000)
            async with pg.expect_download() as d: await pg.click('#rwG')
            print((await d.value).suggested_filename); await pg.click('#rwF'); print('face',await pg.evaluate("document.querySelector('#rwH').hc.face")); await pg.click('#rwF')
            for v in (0,48,100): print(await pg.evaluate("v=>{const r=document.querySelector('#rwR');r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));return ['P','A','B','T'].map(k=>document.querySelector('#rw'+k).textContent).join(' / ')}",v))
            await pg.evaluate("()=>{const r=document.querySelector('#rwR');r.value=48;r.dispatchEvent(new Event('input',{bubbles:true}))}"); await pg.wait_for_timeout(4000)
            await pg.evaluate("document.querySelector('#rwH').hc.stop();document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')"); await pg.wait_for_timeout(1500)
            print('overflow',await pg.evaluate('document.documentElement.scrollWidth-innerWidth'),'views',await pg.evaluate("[...new Set([...document.querySelectorAll('main [data-view]')].filter(x=>!x.hidden).map(x=>x.dataset.view))].join()"))
            await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(500); await pg.screenshot(path=f'/home/claude/w/out/rw_{n}.png',full_page=True,timeout=120000)
            await pg.click('[data-clgo=clJoin] >> nth=0',force=True) if False else None; await pg.evaluate("document.querySelector('#rwJ').click()"); await pg.wait_for_timeout(1500); print('join name',await pg.evaluate("document.querySelector('#clName').value+' | '+Math.round(document.querySelector('#clJoin').getBoundingClientRect().top)")); await c.close()
        await b.close()
asyncio.run(main())
