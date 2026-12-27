"""Stills of the five in-hand cards from the same 3D engine. Needs devh.html, hero3d.js and logo.txt served on :8812."""
import asyncio,base64,io,os
from playwright.async_api import async_playwright
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../photos/')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=await b.new_page(viewport={'width':920,'height':700}); await pg.goto('http://127.0.0.1:8812/devh.html'); await pg.wait_for_function('window.A',timeout=120000); await pg.evaluate("A.set({person:{}})")
        for k in ['meridian','guilloche','movement','enamel','carbon']:
            u=await pg.evaluate("k=>A.shot({k,w:1800,h:1200}).toDataURL('image/png')",k); Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((900,600),Image.LANCZOS).save(O+f'hand-{k}.webp',quality=88,method=6)
        await b.close()
asyncio.run(main())
