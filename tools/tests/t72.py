"""Shop, watch page, bag, saved list, forms, search, menu and theme on desktop and phone."""
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for w,h in((1366,768),(390,844)):
            c=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<800,has_touch=w<800,reduced_motion='reduce'); pg=await c.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:250])); E=pg.evaluate; T=lambda n,v:print('ok  ' if v else 'FAIL',w,n,'' if v else v)
            await pg.goto('http://127.0.0.1:8811/index.html#shop'); await pg.wait_for_timeout(900)
            n=await E("document.querySelectorAll('#grid .card').length"); T('shop lists',n>0)
            await E("()=>{const q=document.querySelector('#q');q.value='zzzz';q.dispatchEvent(new Event('input',{bubbles:true}))}"); await pg.wait_for_timeout(400); T('empty result has clear button',await E("!!document.querySelector('#clr')")); await E("document.querySelector('#clr').click()"); await pg.wait_for_timeout(300); T('clear restores',await E("document.querySelectorAll('#grid .card').length")==n)
            for s in('low','high','plow','phigh'):
                pass
            opts=await E("[...document.querySelector('#fSort').options].map(o=>o.value)")
            for o in opts: await E("o=>{const s=document.querySelector('#fSort');s.value=o;s.dispatchEvent(new Event('change',{bubbles:true}))}",o); await pg.wait_for_timeout(120)
            T('every sort keeps list',await E("document.querySelectorAll('#grid .card').length")==n)
            ids=await E("[...document.querySelectorAll('#grid .card')].map(c=>+c.dataset.id)")
            bad=[]
            for i in ids:
                r=await E("i=>{document.querySelector(`#grid .card[data-id='${i}']`).click();const d=document.querySelector('dialog[open]');if(!d)return 'nodialog';const t=d.innerText;const x=/undefined|NaN|null|\\[object/.test(t)?t.match(/.{20}(undefined|NaN|null|\\[object).{10}/s)?.[0]||'bad':'';const ov=d.scrollWidth-d.clientWidth;d.close();return x+(ov>1?' over'+ov:'')}",i)
                if r: bad.append((i,r))
            T(f'{len(ids)} watch pages clean {bad[:4]}',not bad)
            await E("[...document.querySelectorAll('#grid .card')].find(c=>/US\\$/.test(c.textContent)&&!/first look/i.test(c.textContent)).click()"); await pg.wait_for_timeout(300); await E("document.querySelector('dialog[open] [data-a=bag]')?.click()"); await pg.wait_for_timeout(400); T('added to bag',await E("(localStorage.getItem('mcg-bag')||'').length>2 && /US\\$/.test(document.querySelector('dialog[open]')?.innerText||'')"))
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200); T('escape closes',await E("!document.querySelector('dialog[open]')"))
            await E("document.querySelector('#grid .heart').click()"); await pg.wait_for_timeout(200); await E("document.querySelector('#openWish').click()"); await pg.wait_for_timeout(300); T('saved list shows one',await E("document.querySelectorAll('#grid .card').length")==1)
            for f,v in(('sellForm','sell'),('srcForm','source'),('apptForm','contact')):
                await E("v=>location.hash='#'+v",v); await pg.wait_for_timeout(350)
                r=await E("""async f=>{const F=document.getElementById(f);if(!F)return 'missing';F.requestSubmit();await new Promise(r=>setTimeout(r,200));const early=!!F.querySelector('.done');F.querySelectorAll('input,textarea').forEach(i=>{if(i.type=='checkbox')return;i.value=i.type=='email'?'a@b.co':i.type=='date'?'2027-01-12':i.type=='number'?'2020':i.type=='tel'?'5205550100':'Test text';i.dispatchEvent(new Event('input',{bubbles:true}))});F.querySelectorAll('select').forEach(s=>{if(!s.value&&s.options[1])s.value=s.options[1].value});F.requestSubmit();await new Promise(r=>setTimeout(r,300));const d=F.querySelector('.done')||F.parentElement.querySelector('.done');return [early,!!d,d?/undefined|NaN/.test(d.textContent):'',d?[...d.querySelectorAll('a')].map(a=>a.href.split(':')[0]+':'+a.textContent.trim()).join(';'):''].join('|')}""",f)
                T(f'{f} {r}',r.startswith('false|true|false'))
            await E("document.querySelector('#openMenu,#tbMenu').click()"); await pg.wait_for_timeout(300); T('menu opens',await E("!!document.querySelector('dialog[open]')")); await pg.keyboard.press('Escape')
            await E("document.querySelector('#toast').textContent='Turning and saving the card needs 3D graphics, which are off in this browser'"); await pg.wait_for_timeout(500); T('toast fits',await E("(()=>{const r=document.querySelector('#toast').getBoundingClientRect();return r.left>=8&&r.right<=innerWidth-8})()"))
            await c.close()
        await b.close()
asyncio.run(main())
