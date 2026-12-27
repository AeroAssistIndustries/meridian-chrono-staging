"""Render the builder pictures from the same 3D engine. Needs dev.html, hero3d.js and data.js served on :8812 (see README)."""
import asyncio,base64,io,os,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageChops
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../photos/builder/')
A=dict(yaw=-.42,pitch=.26,z=1.02,x=0,y=0); V=lambda y,p,z,x,Y:dict(yaw=y,pitch=p,z=z,x=x,y=Y)
S={'one':('steel',['blue','green','silver'],['bracelet','rubber'],'blue','bracelet'),'chrono':('rose',['storm','ivory','black'],['alligator','link'],'ivory','alligator'),'tourb':('rose',['black','rhodium','blue'],['alligator','rubber'],'black','alligator')}
J=[]
for s,(m,ds,ss,d0,t0) in S.items():
    J.append((f'card-{s}',f'{s}-{m}-{d0}-{t0}',dict(A,z=.92),480,480)); J.append((f'big-{s}',f'{s}-{m}-{d0}-{t0}',A,1000,1250))
    for d in ds: J.append((f'{s}-dial-{d}',f'{s}-{m}-{d}-{t0}',V(.14,.25,.62,0,0),360,360))
    for t in ss: J.append((f'{s}-strap-{t}',f'{s}-{m}-{d0}-{t}',V(-.42,-.26,.60,0,-1.12),360,360))
J+=[('close-one-1','one-steel-blue-bracelet',V(.28,.30,.34,-.10,-.10),900,1125),('close-one-2','one-steel-blue-bracelet',V(-.62,.30,.46,.42,-1.05),900,1125),('close-one-3','one-steel-blue-bracelet',V(2.86,.10,.52,0,-.05),900,1125),
('close-chrono-1','chrono-steel-storm-alligator',V(.22,.28,.30,-.22,-.26),900,1125),('close-chrono-2','chrono-rose-ivory-alligator',V(-.40,.34,.38,.12,.40),900,1125),('close-chrono-3','chrono-steel-storm-alligator',V(-.85,.22,.40,.72,.12),900,1125),
('close-tourb-1','tourb-rose-black-alligator',V(.20,.26,.27,0,-.42),900,1125),('close-tourb-2','tourb-titanium-rhodium-rubber',V(-.24,.30,.34,.06,.14),900,1125),('close-tourb-3','tourb-rose-rhodium-alligator',V(2.90,.12,.46,0,-.14),900,1125),('stage','one-steel-blue-bracelet',dict(A,z=1.1),1300,1300)]
def fade(im,a=.14,b=.16):
    w,h=im.size; m=Image.new('L',(1,h))
    for y in range(h): t=min(1,y/(h*a),(h-1-y)/(h*b)); m.putpixel((0,y),int(255*(t*t*(3-2*t))))
    im.putalpha(ImageChops.multiply(im.getchannel('A'),m.resize((w,h)))); return im
async def main():
    only=sys.argv[1:]; big={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL); pg=await b.new_page(viewport={'width':920,'height':920}); await pg.goto('http://127.0.0.1:8812/dev.html'); await pg.wait_for_function('window.A||window.ERR',timeout=120000)
        for n,c,v,w,h in J:
            if only and not any(n.startswith(o) for o in only): continue
            u=await pg.evaluate("async([c,v,w,h])=>{const D=await import('./data.js');A.set({...D.decode(c),engrave:'SAPPHIRE  ·  AUTOMATIC'},{now:true});return A.shot({w,h,...v}).toDataURL('image/png')}",[c,v,w*2,h*2]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((w,h),Image.LANCZOS)
            if n.startswith('big-'): big[n[4:]]=im
            else: im.save(O+n+'.webp',quality=88,method=6)
        await b.close()
    if len(big)==3:
        C=Image.new('RGBA',(1800,1125),(0,0,0,0))
        for n,x,y,k in [('chrono',10,140,.66),('tourb',1130,140,.66),('one',450,20,.86)]: im=big[n]; q=(int(1000*k),int(1250*k)); C.alpha_composite(fade(im.resize(q,Image.LANCZOS)),(x,y))
        C.save(O+'trio.webp',quality=87,method=6); C.resize((900,562),Image.LANCZOS).save(O+'trio-m.webp',quality=85,method=6)
asyncio.run(main())
