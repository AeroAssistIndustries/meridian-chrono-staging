import asyncio, sys, base64, io
from playwright.async_api import async_playwright
from PIL import Image
A=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
JOBS=[('club-cards.webp','card=club',1600,1000,{}),('club-cards-m.webp','card=club',900,920,{}),('club-card.webp','card=club&only=club',1200,800,{})]
OUT=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=A)
        for name,q,w,h,o in JOBS:
            pg = await b.new_page(viewport={'width':900,'height':600})
            await pg.goto('http://127.0.0.1:8812/devc.html?'+q); await pg.wait_for_function('window.A||window.ERR', timeout=90000)
            url = await pg.evaluate("([w,h])=>{A.person({name:'',nos:{}});return A.shot({w,h})}",[w,h])
            im = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGBA')
            im.save(OUT+'/'+name, 'WEBP', quality=90, method=6); print(name, im.size, im.getextrema()[3])
            await pg.close()
        await b.close()
asyncio.run(main())
