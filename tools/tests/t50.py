import asyncio, sys
from playwright.async_api import async_playwright
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8811/index.html'; F=[]
def ck(n,ok,i=''):
    print('ok  ' if ok else 'FAIL',n,'' if ok else i)
    if not ok: F.append(n)
async def run(b,w,h,t):
    c=await b.new_context(viewport={'width':w,'height':h},has_touch=w<900,is_mobile=w<900,accept_downloads=True,permissions=['clipboard-read','clipboard-write']); pg=await c.new_page(); er=[]
    pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300])); ev=pg.evaluate
    click=lambda q: ev("q=>{const x=document.querySelector(q);if(!x)throw Error('missing '+q);x.click()}",q)
    await pg.goto(B+'#builder'); await pg.wait_for_function("/\\b(on|nogl)\\b/.test(document.querySelector('#blS').className)",timeout=120000)
    ck(t+' 3D starts',await ev("document.querySelector('#blS').classList.contains('on')")); await ev("document.querySelector('#blS').bl.stop()")
    ov="document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"
    ck(t+' no overflow',await ev(ov)); G="mcgBuilder.build"
    # every option in every step
    n=0
    for s in range(6):
        await click(f'#blT [data-s="{s}"]'); ks=await ev("[...new Set([...document.querySelectorAll('#blO [data-k]')].map(x=>x.dataset.k))]")
        for k in ks:
            os=await ev("k=>[...document.querySelectorAll(`#blO [data-k=\"${k}\"]`)].map(x=>x.dataset.o)",k)
            for o in os:
                if not await ev("q=>!!document.querySelector(q)",f'#blO [data-k="{k}"][data-o="{o}"]'): continue
                await click(f'#blO [data-k="{k}"][data-o="{o}"]'); n+=1
                r=await ev("([k,o])=>[mcgBuilder.build[k],document.querySelector('#blS').bl.build[k],document.querySelector(`#blO [data-k=\"${k}\"][data-o=\"${o}\"]`)?.getAttribute('aria-pressed')]",[k,o])
                if r[0]!=o or r[1]!=o or r[2]!='true': ck(f'{t} option {k}={o}',False,r)
        ck(f'{t} step {s} fits',await ev(ov))
        imgs=await ev("Promise.all([...document.querySelectorAll('#blO img')].map(i=>{i.loading='eager';return i.decode().then(()=>1,()=>i.src)}))"); ck(f'{t} step {s} images',all(x==1 for x in imgs),imgs)
        if w<900: await pg.screenshot(path=f'/home/claude/w/out/{t}-s{s}.jpg',type='jpeg',quality=75,timeout=120000)
    print(t,'options clicked',n)
    await click('#blT [data-s="0"]'); await click('#blP [data-p="abyss"]'); ck(t+' preset',await ev(G+".bezel=='diver'&&document.querySelector('#blName').textContent=='Abyss'"))
    await click('#blUndo'); ck(t+' undo',await ev(G+".bezel!='diver'")); await click('#blRedo'); ck(t+' redo',await ev(G+".bezel=='diver'"))
    for _ in range(12): await click('#blDice')
    ck(t+' surprise',not er,er); await click('#blP [data-p="abyss"]')
    await click('#blT [data-s="5"]'); await pg.fill('#blEn','For Dad <b>2026'); await pg.wait_for_timeout(400); await pg.fill('#blNm','Deep End'); await pg.wait_for_timeout(200)
    ck(t+' engraving',await ev(G+".engrave=='For Dad b2026'&&document.querySelector('#blSpec').textContent.includes('For Dad b2026')"),await ev(G))
    L=await ev("mcgBuilder.link()"); p2=await c.new_page(); await ev("localStorage.clear()"); await p2.goto(L); await p2.wait_for_function("window.mcgBuilder"); ck(t+' shared link',await p2.evaluate("mcgBuilder.build.bezel=='diver'&&mcgBuilder.build.engrave=='For Dad b2026'&&document.querySelector('#blName').textContent=='Deep End'"),L); await p2.close()
    await click('[data-a=save]'); ck(t+' saved',await ev("!document.querySelector('#blV').hidden&&document.querySelectorAll('#blVL li').length==1&&document.querySelector('#blVL img').src.startsWith('data:image/jpeg')"))
    await click('[data-a=share]'); await pg.wait_for_timeout(300); ck(t+' copied',w<900 or await ev("navigator.clipboard.readText()")==L)
    async with pg.expect_download(timeout=90000) as d: await click('[data-a=pic]')
    d=await d.value; await d.save_as(f'/home/claude/w/out/{t}-pic.png'); ck(t+' picture',d.suggested_filename=='Meridian Deep End.png',d.suggested_filename)
    await ev("document.querySelector('#blF').requestSubmit()"); ck(t+' empty form blocked',await ev("document.activeElement.id=='blN'&&!document.querySelector('#blF .done')"))
    await pg.fill('#blN','A B'); await pg.fill('#blC','a@example.com'); await ev("document.querySelector('#blF').requestSubmit()"); m=await ev("document.querySelector('#blF .done pre').textContent"); ck(t+' message','Watch build: Deep End' in m and L in m and 'Diver, 60 minutes, blue' in m,m)
    ck(t+' matches',await ev("document.querySelectorAll('#blM .card').length==4")); await click('#blM .card'); await pg.wait_for_timeout(500); ck(t+' match opens',await ev("document.querySelector('#pd').open")); await ev("document.querySelector('#pd').close()")
    await ev("location.hash='#home'"); await pg.wait_for_timeout(600); ck(t+' home fits',await ev(ov))
    await ev("document.querySelector('#h3 [data-case=rose]').click();document.querySelector('#h3 [data-dial=green]').click()"); await click('#h3src'); await pg.wait_for_timeout(600)
    ck(t+' hero carries over',await ev(G+".metal=='rose'&&mcgBuilder.build.color=='green'&&mcgBuilder.build.arch=='tourb'"),await ev(G)); ck(t+' no errors',not er,er); await c.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL)
        await run(b,1440,900,'d'); await run(b,390,844,'m'); await b.close(); print('FAILED',F)
asyncio.run(main())
