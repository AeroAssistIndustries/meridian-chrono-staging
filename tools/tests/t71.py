"""Edge cases on the ChronoClub page: names, currency, fast switching, no 3D, member state, view changes, articles, keyboard."""
import asyncio
from playwright.async_api import async_playwright
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']; U='http://127.0.0.1:8811/index.html'; O='/home/claude/w/out/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL)
        c=await b.new_context(viewport={'width':1366,'height':768},accept_downloads=True); pg=await c.new_page(); pg.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:300]))
        E=pg.evaluate
        await pg.goto(U+'#club'); await pg.wait_for_selector('#clS.on',timeout=120000)
        # currency
        print('cur opts',await E("[...document.querySelector('header select,.top select,select').options].map(o=>o.value).join()"))
        fig="()=>[...document.querySelectorAll('.rwf dt,.rwt [data-clv=credit],#rwP,#rwA,#rwB,#rwT,.clh [data-clv=credit]')].map(x=>x.textContent).join(' / ')"
        print('USD',await E(fig))
        for k in ('EUR','INR','AED','JPY'):
            r=await E("k=>{const s=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value==k));if(!s)return 'none';s.value=k;s.dispatchEvent(new Event('change',{bubbles:true}));return 1}",k); await pg.wait_for_timeout(300); print(k,r,await E(fig), 'over',await E('document.documentElement.scrollWidth-innerWidth'))
        await E("()=>{const s=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value=='USD'));s.value='USD';s.dispatchEvent(new Event('change',{bubbles:true}))}")
        # names
        await E("document.querySelector('#clS').cl.stop();document.querySelector('#rwStudio').scrollIntoView()"); await pg.wait_for_selector('#rwD.on',timeout=120000)
        names=['Maximiliana Alexandrovna-Fitzwilli','राजेश पटेल','محمد العلي','O’Brien "J" <b>x</b> 😀','王小明','i']
        for i,n in enumerate(names):
            await pg.fill('#rwName',n); await pg.wait_for_timeout(700); d=await E("document.querySelector('#rwD').cl.shot({w:900,h:600,single:true,bg:'#0c0c0e'})")
            import base64; open(O+f'n{i}.png','wb').write(base64.b64decode(d.split(',')[1]))
        await pg.click('[data-rc=crown]'); await pg.wait_for_selector('#rwH.on',timeout=120000); await pg.wait_for_timeout(1500)
        for i in (0,1):
            await pg.fill('#rwName',names[i]); await pg.wait_for_timeout(2500); d=await E("document.querySelector('#rwH').hc.shot({w:900,h:600,back:false,bg:'#0c0c0e'}).toDataURL()"); open(O+f'n{6+i}.png','wb').write(base64.b64decode(d.split(',')[1]))
        # fast switching
        await E("async()=>{const q=s=>document.querySelector(s);for(let i=0;i<6;i++)for(const s of ['[data-rc=globe]','[data-rt=plus]','[data-rc=live]','[data-rt=club]','[data-rc=crown]','[data-rt=plus]'])q(s).click()}"); await pg.wait_for_timeout(9000)
        print('fast end',await E("[document.querySelector('#rwH').hc.shown,document.querySelector('[data-rc][aria-pressed=true]').dataset.rc,document.querySelector('[data-rt][aria-pressed=true]').dataset.rt,document.querySelector('#rwH').hidden,document.querySelector('#rwD').hidden].join()"))
        # leave and return
        await E("location.hash='#shop'"); await pg.wait_for_timeout(800); await E("location.hash='#club'"); await pg.wait_for_timeout(1500); print('back',await E("document.querySelector('#clS').className+' y'+scrollY"))
        # join from studio then member state
        await E("document.querySelector('[data-rt=club]').click();document.querySelector('#rwJ').click()"); await pg.wait_for_timeout(900); await pg.fill('#clName','Sarvesh Joshi'); await pg.fill('#clEmail','s@example.com'); await E("document.querySelector('#clForm').requestSubmit()"); await pg.wait_for_timeout(800)
        await pg.reload(); await pg.wait_for_selector('#clS.on',timeout=120000); print('member: name',await pg.input_value('#rwName'),'| btn',await pg.inner_text('#rwJ'),'| cta',await pg.inner_text('#clCta'),'| table btns',await E("[...document.querySelectorAll('.rwt tfoot .btn')].map(b=>b.textContent).join()"),'| form hidden',await E("document.querySelector('#clForm')?.hidden+' '+!!document.querySelector('#clJB .done')"))
        await E("document.querySelector('#clS').cl.stop();document.querySelector('#rwJ').click()"); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'member.png')
        # articles
        bad=[]
        for i in range(1,17):
            await E("i=>location.hash='#article-'+i",i); await pg.wait_for_timeout(150)
            t=await E("(()=>{const h=[...document.querySelectorAll('h1')].filter(e=>e.offsetWidth);return h.length+'|'+(h[0]||{}).textContent})()")
            if not t.startswith('1|') : bad.append((i,t))
        print('articles bad',bad)
        # unknown hash
        await E("location.hash='#rewards'"); await pg.wait_for_timeout(500); print('old hash',await E("[...new Set([...document.querySelectorAll('main [data-view]')].filter(x=>!x.hidden).map(x=>x.dataset.view))].join()+' '+location.hash"))
        # keyboard: every control in the studio is reachable, visible focus
        await E("location.hash='#club'"); await pg.wait_for_timeout(500); await pg.focus('#rwName'); seq=[]
        for _ in range(9): await pg.keyboard.press('Tab'); seq.append(await E("(()=>{const a=document.activeElement,c=getComputedStyle(a);return (a.textContent||a.id).trim().slice(0,14)+(c.outlineStyle!='none'?'':' NOFOCUS')})()"))
        print('tab',seq); await c.close()
        # no webgl
        c=await b.new_context(viewport={'width':390,'height':844}); pg=await c.new_page(); pg.on('pageerror',lambda e:print('ERR nogl',str(e)[:200]))
        await pg.add_init_script("HTMLCanvasElement.prototype.getContext=(o=>function(t,...a){return /webgl/.test(t)?null:o.call(this,t,...a)})(HTMLCanvasElement.prototype.getContext)")
        await pg.goto(U+'#club'); await pg.wait_for_timeout(1500); await pg.evaluate("document.querySelector('#rwStudio').scrollIntoView()"); await pg.wait_for_timeout(3000)
        for s in ('[data-rt=plus]','#rwF','#rwG'): await pg.click(s); await pg.wait_for_timeout(500)
        print('nogl toast',await pg.evaluate("[...document.querySelectorAll('[class*=toast],#toast')].map(x=>x.textContent).join()"),await pg.evaluate("document.querySelector('#rwD').className+' '+document.querySelector('#rwD img').currentSrc.split('/').pop()")); await pg.screenshot(path=O+'nogl.png'); await b.close()
asyncio.run(main())
