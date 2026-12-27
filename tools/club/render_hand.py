"""Stills of the four in-hand cards from the same 3D engine. Needs devh.html, hero3d.js and logo.txt served on :8812."""
import asyncio,base64,io,os
from playwright.async_api import async_playwright
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../photos/')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=await b.new_page(viewport={'width':920,'height':700}); await pg.goto('http://127.0.0.1:8812/devh.html'); await pg.wait_for_function('window.A',timeout=120000); await pg.evaluate("A.set({person:{}})")
        for k in ['dial','crown','movement','globe']:
          for t in ['plus','club']:
            await pg.evaluate("async([k,t])=>{await A.select(k);await A.set({tier:t})}",[k,t])
            u=await pg.evaluate("()=>A.shot({w:2400,h:1600}).toDataURL('image/png')"); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((1200,800),Image.LANCZOS).save(O+f'hand-{k}-{t}.webp',quality=88,method=6)
        await b.close()
asyncio.run(main())
