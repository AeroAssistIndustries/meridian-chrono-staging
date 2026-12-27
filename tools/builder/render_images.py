import asyncio,base64,io,os
from playwright.async_api import async_playwright
from PIL import Image
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
O='/home/claude/meridian-chrono-staging/photos/builder/'; os.makedirs(O,exist_ok=True)
base=dict(p='meridian')
V={'arch':dict(yaw=-.2,pitch=.16,z=.68,x=0,y=0),'bezel':dict(yaw=-.25,pitch=.42,z=.40,x=.12,y=.72),'finish':dict(yaw=.12,pitch=.22,z=.27,x=-.38,y=-.42),'marker':dict(yaw=.12,pitch=.13,z=.36,x=.18,y=.58),'hand':dict(yaw=-.1,pitch=.12,z=.42,x=.06,y=.18),'strap':dict(yaw=-.4,pitch=-.32,z=.52,x=0,y=-1.12)}
J=[]
for a in ['date','moon','chrono','tourb']: J.append(('arch-'+a,'meridian',{'arch':a,'bezel':'polished','bmetal':'match','trim':'match','color':'blue' if a!='tourb' else 'black','strap':'alligator','marker':'baton'},V['arch'],(300,300)))
for a in ['polished','fluted','diver','tachy','brilliant','baguette']: J.append(('bezel-'+a,'meridian',{'bezel':a,'bmetal':'match','trim':'match','color':'black','strap':'alligator'},V['bezel'],(300,300)))
for a in ['sunray','lacquer','fume','hobnail','wave','meteor','pearl']: J.append(('finish-'+a,'meridian',{'finish':a,'trim':'match','color':'silver' if a in('meteor','pearl') else 'blue'},V['finish'],(300,300)))
for a in ['baton','wedge','roman','arabic','dots','gem']: J.append(('marker-'+a,'meridian',{'marker':a,'bezel':'polished','bmetal':'match','color':'black','finish':'lacquer','hand':'leaf','trim':'yellow'},V['marker'],(300,300)))
for a in ['dauphine','sword','leaf','open']: J.append(('hand-'+a,'meridian',{'hand':a,'bmetal':'match','color':'black','finish':'lacquer','trim':'yellow'},V['hand'],(300,300)))
for a in ['alligator','calf','rubber','link3','link5','mesh']: J.append(('strap-'+a,'meridian',{'strap':a,'hide':'brown' if a!='rubber' else 'navy','link':'match','bezel':'polished','bmetal':'match'},V['strap'],(300,300)))
A=dict(yaw=-.42,pitch=.26,z=1.1,x=0,y=0)
for p in ['meridian','circuit','abyss','nocturne','atelier','spectrum','meteor','lagoon']: J.append(('p-'+p,p,{},dict(A,z=1.02),(800,1000)))
J.append(('stage','meridian',{},A,(1300,1300)))
import sys
only=sys.argv[1:] 
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL); pg=await b.new_page(viewport={'width':920,'height':920}); pg.on('pageerror',lambda e:print('E',e))
        await pg.goto('http://127.0.0.1:8812/dev.html'); await pg.wait_for_function('window.A||window.ERR',timeout=120000)
        for n,pr,kv,v,(w,h) in J:
            if only and not any(n.startswith(o) for o in only): continue
            u=await pg.evaluate('''async([p,kv,v,w,h])=>{const D=await import('./data.js');A.set(Object.assign({},D.PRESET[p],kv),{now:true});return A.shot(Object.assign({w,h},v)).toDataURL('image/png')}''',[pr,kv,v,w*2,h*2])
            im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((w,h),Image.LANCZOS); im.save(O+n+'.webp',quality=86,method=6)
            if n.startswith('p-') : im.resize((400,500),Image.LANCZOS).save(O+n+'-s.webp',quality=84,method=6)
        await b.close()
asyncio.run(main())
