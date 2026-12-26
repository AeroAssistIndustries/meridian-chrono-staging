import asyncio, json
from playwright.async_api import async_playwright
AXE=open('/home/claude/tools/node_modules/axe-core/axe.min.js').read()
MEM="try{localStorage.setItem('mcg-club',JSON.stringify({n:'Daniela Reyes',e:'d@example.com',p:'',i:'Rolex',ok:true,no:'CC 26 048 173',since:2026,d:'2026-12-26'}))}catch(e){}"
RUN="axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']},resultTypes:['violations']}).then(r=>r.violations.map(x=>x.id+': '+x.nodes.map(n=>n.target.join(' ').slice(-70)).slice(0,3).join(' | ')))"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); tot=0
        for w,h,m in ((1440,900,False),(390,844,True)):
            for theme in ('dark','light'):
                c = await b.new_context(viewport={'width':w,'height':h}, has_touch=m, is_mobile=m); pg = await c.new_page()
                # visitor: search hides locked, gate dialog, shop
                await pg.goto('http://127.0.0.1:8811/index.html#shop'); await pg.wait_for_timeout(700); await pg.evaluate(f"document.documentElement.dataset.theme='{theme}'")
                s = await pg.evaluate("[gsFind('perpetual calendar').some(r=>(r.x||r).g=='Watches'&&/Perpetual/.test((r.x||r).t)), gsFind('daytona').filter(r=>(r.x||r).g=='Watches').length]")
                await pg.evaluate(AXE); r1 = await pg.evaluate(RUN)
                await pg.evaluate("clGate()"); await pg.wait_for_timeout(300); r2 = await pg.evaluate(RUN); await pg.keyboard.press('Escape')
                await c.close()
                c = await b.new_context(viewport={'width':w,'height':h}, has_touch=m, is_mobile=m); pg = await c.new_page(); await pg.add_init_script(MEM)
                await pg.goto('http://127.0.0.1:8811/index.html#club'); await pg.wait_for_timeout(900); await pg.evaluate(f"document.documentElement.dataset.theme='{theme}'"); await pg.evaluate(AXE); r3 = await pg.evaluate(RUN)
                await pg.evaluate("location.hash='#shop'"); await pg.wait_for_timeout(700); r4 = await pg.evaluate(RUN)
                s2 = await pg.evaluate("gsFind('perpetual calendar').some(r=>(r.x||r).g=='Watches'&&/Perpetual/.test((r.x||r).t))")
                await pg.evaluate("openPD(6)"); await pg.wait_for_timeout(500); r5 = await pg.evaluate(RUN)
                await pg.screenshot(path=f'/tmp/a_{theme}_{w}.jpg', type='jpeg', quality=76)
                n=len(r1)+len(r2)+len(r3)+len(r4)+len(r5); tot+=n
                print(w, theme, 'visitor search hides locked:', s, '| member search shows:', s2, '| violations', n, (r1+r2+r3+r4+r5)[:4]); await c.close()
        print('A11Y MEMBER TOTAL', tot); await b.close()
asyncio.run(main())
