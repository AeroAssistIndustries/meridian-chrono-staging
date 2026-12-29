"""Close-up stills of the member cards for the rewards page. Needs devc.html, hero3d.js and logo.txt served on :8812."""
import asyncio,base64,io,os,sys
from playwright.async_api import async_playwright
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../photos/rewards/'); os.makedirs(O,exist_ok=True)
# name, card, turn, tilt, centre x, centre y, width (all as parts of the frame), environment
J=[('tourbillon','plus',.55,.18,.64,.545,.30,.9,1.72),('bezel','plus',.75,.20,.72,.37,.24,.9,1.22),('carbon','club',.60,-.30,.305,.64,.36,-.3,1.22),('lettering','plus',.0,.22,.335,.55,.44,-.6,1.72)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for n,k,uy,up,cx,cy,w,env,ar in J:
            if len(sys.argv)>1 and n not in sys.argv[1:]: continue
            pg=await b.new_page(viewport={'width':920,'height':700}); await pg.goto(f'http://127.0.0.1:8812/devc.html?only={k}'); await pg.wait_for_function('window.A',timeout=180000)
            u=await pg.evaluate("([uy,up,env])=>{A.person({name:'Alexander Hale',nos:{club:'CC 26 000 007',plus:'CP 26 000 007'}});return A.shot({w:5400,h:3600,bg:'#0c0c0e',uy,up,env})}",[uy,up,env]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'); W,H=im.size; cw=w*W; ch=cw/ar; x=cx*W-cw/2; y=cy*H-ch/2; im.crop((int(x),int(y),int(x+cw),int(y+ch))).resize((1500 if ar>1.5 else 1200,round((1500 if ar>1.5 else 1200)/ar)),Image.LANCZOS).save(O+n+'.webp',quality=88,method=6); im.resize((900,600)).save(f'/tmp/full_{n}.jpg'); await pg.close()
        await b.close()
asyncio.run(main())
