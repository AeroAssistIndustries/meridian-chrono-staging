import asyncio, sys
from playwright.async_api import async_playwright
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8811/index.html'; F=[]
def ck(n,ok,i=''):
    print('ok  ' if ok else 'FAIL',n,'' if ok else i)
    if not ok: F.append(n)
async def run(b,w,h,t):
    c=await b.new_context(viewport={'width':w,'height':h},has_touch=w<900,is_mobile=w<900,accept_downloads=True,permissions=['clipboard-read','clipboard-write']); pg=await c.new_page(); er=[]; bad=[]
    pg.on('pageerror',lambda e:er.append((e.stack or str(e))[:300])); pg.on('response',lambda r:bad.append(r.url) if r.status>=400 and '127.0.0.1' in r.url else None); ev=pg.evaluate; click=lambda q: ev("q=>{const x=document.querySelector(q);if(!x)throw Error('missing '+q);x.click()}",q); G='mcgBuilder.build'; ov="document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"
    await pg.goto(B+'#builder'); await pg.wait_for_function("/\\b(on|nogl)\\b/.test(document.querySelector('#blS').className)",timeout=150000); ck(t+' 3D starts',await ev("document.querySelector('#blS').classList.contains('on')")); await ev("document.querySelector('#blS').bl.stop()")
    n=0
    for s in ['one','chrono','tourb']:
        await click('#blT [data-s="0"]'); await click(f'#blO [data-w="{s}"]') if s!='one' else None; ck(f'{t} {s} chosen',await ev(f"{G}.sig=='{s}'&&document.querySelector('#blS').bl.build.sig=='{s}'&&document.querySelectorAll('#blC3 img').length==3")); await click('#blT [data-s="1"]')
        L=await ev("[...document.querySelectorAll('#blO [data-k]')].map(x=>[x.dataset.k,x.dataset.o])"); ck(f'{t} {s} has 8 choices',len(L)==8,L)
        for k,o in L:
            await click(f'#blO [data-k="{k}"][data-o="{o}"]'); r=await ev("([k,o])=>[mcgBuilder.build[k],document.querySelector('#blS').bl.build[k],document.querySelector(`#blO [data-k=\"${k}\"][data-o=\"${o}\"]`).getAttribute('aria-pressed')]",[k,o]); n+=1
            if r!=[o,o,'true']: ck(f'{t} {s} {k}={o}',False,r)
        im=await ev("Promise.all([...document.querySelectorAll('#blO img,#blC3 img')].map(i=>{i.loading='eager';return i.decode().then(()=>1,()=>i.src)}))"); ck(f'{t} {s} pictures',all(x==1 for x in im),im); ck(f'{t} {s} fits',await ev(ov))
    print(t,'choices clicked',n); await click('#blUndo'); await click('#blRedo'); ck(t+' undo redo',await ev(G+".sig=='tourb'")); await pg.wait_for_function("!document.querySelector('#blS').classList.contains('busy')",timeout=90000); await click('#blStop'); ck(t+' chronograph runs',await ev("document.querySelector('#blS').bl.state.run&&document.querySelector('#blStop').textContent.trim()=='Stop'")); await click('#blT [data-s="0"]'); await click('[data-w="one"]')
    await click('#blT [data-s="2"]'); await pg.fill('#blEn','For Dad <b>2026'); await pg.wait_for_timeout(400); await pg.fill('#blNm','Deep End'); await pg.wait_for_timeout(200); ck(t+' engraving',await ev(G+".engrave=='For Dad b2026'"))
    L=await ev("mcgBuilder.link()"); p2=await c.new_page(); await ev("localStorage.clear()"); await p2.goto(L); await p2.wait_for_function("window.mcgBuilder"); ck(t+' shared link',await p2.evaluate("mcgBuilder.build.sig=='one'&&mcgBuilder.build.engrave=='For Dad b2026'&&document.querySelector('#blName').textContent=='Deep End'"),L); await p2.close()
    await click('[data-a=save]'); ck(t+' saved',await ev("!document.querySelector('#blV').hidden&&document.querySelector('#blVL img').src.startsWith('data:image/jpeg')"))
    async with pg.expect_download(timeout=90000) as d: await click('[data-a=pic]')
    d=await d.value; await d.save_as(f'/tmp/{t}-pic.png'); ck(t+' picture',d.suggested_filename=='Deep End.png',d.suggested_filename)
    await ev("document.querySelector('#blF').requestSubmit()"); ck(t+' empty form blocked',await ev("document.activeElement.id=='blN'&&!document.querySelector('#blF .done')")); await pg.fill('#blN','A B'); await pg.fill('#blC','a@example.com'); await ev("document.querySelector('#blF').requestSubmit()"); m=await ev("document.querySelector('#blF .done pre').textContent"); ck(t+' message','Watch build: Deep End' in m and L in m,m)
    await click('#blM .card'); await pg.wait_for_timeout(500); ck(t+' match opens',await ev("document.querySelector('#pd').open")); await ev("document.querySelector('#pd').close()")
    for v,s,k in [('delivery','styShip',5),('authentication','styQa',4),('home','styQa',4),('home','styShip',5)]:
        await ev(f"location.hash='#{v}'"); await pg.wait_for_timeout(700); ck(f'{t} {s} on {v}',await ev(f"!document.querySelector('#{s}').closest('[data-view]').hidden&&document.querySelector('#{s}').closest('[data-view]').dataset.view=='{v}'")); await ev(f"document.querySelector('#{s} .sty-s').scrollIntoView({{block:'center'}})")
        await pg.wait_for_function(f"document.querySelector('#{s}').classList.contains('on')",timeout=150000)
        for i in range(k): await click(f'#{s} li:nth-child({i+1}) button'); await pg.wait_for_timeout(60); ok=await ev(f"document.querySelector('#{s}').st.state.i=={i}&&document.querySelectorAll('#{s} [aria-current=step]').length==1&&!document.querySelector('#{s}').st.state.auto"); ok or ck(f'{t} {s} step {i+1}',False)
        await ev(f"document.querySelector('#{s} .sty-p').click()"); await pg.wait_for_timeout(500); ck(f'{t} {s} plays again',await ev(f"document.querySelector('#{s}').st.state.auto")); ck(f'{t} {v} fits',await ev(ov))
    ck(t+' one h1 per page',await ev("[...document.querySelectorAll('#authentication h1')].length==1")); await ev("location.hash='#authentication'"); await pg.wait_for_timeout(500); ck(t+' take-apart moved',await ev("!!document.querySelector('#mv3').offsetWidth"))
    await ev("location.hash='#home'"); await pg.wait_for_timeout(400); await ev("document.querySelector('#h3 [data-case=black]').click();document.querySelector('#h3 [data-dial=blue]').click()"); await click('#h3src'); await pg.wait_for_timeout(600); ck(t+' hero carries over',await ev(G+".sig=='tourb'&&mcgBuilder.build.metal=='black'&&mcgBuilder.build.dial=='blue'"),await ev(G)); ck(t+' no errors',not er,er); ck(t+' no missing files',not bad,bad); await c.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL)
        await run(b,1440,900,'d'); await run(b,390,844,'m'); await b.close(); print('FAILED',F)
asyncio.run(main())
