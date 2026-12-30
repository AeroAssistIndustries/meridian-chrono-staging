"""Whole-site sweep: every view, six widths, two themes. Overflow, script errors, ids, alt text, names, links, contrast, tap size, clipped text."""
import asyncio, json, collections
from playwright.async_api import async_playwright
V="home shop sell source authentication about journal faq contact tools terms privacy club cardstudio delivery".split()
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
JS=r'''()=>{const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!='hidden'&&+c.opacity>.05&&!e.closest('[hidden],[aria-hidden=true],[inert]')};const o={};const nm=e=>(e.tagName+'#'+e.id+'.'+(e.className.baseVal??e.className)+' "'+(e.textContent||'').trim().slice(0,40)+'"').replace(/\s+/g,' ');
o.over=document.documentElement.scrollWidth-document.documentElement.clientWidth;
const W=document.documentElement.clientWidth;
o.off=[...document.querySelectorAll('main *,footer *,header *')].filter(e=>vis(e)&&e.children.length==0&&e.textContent.trim()&&(e.getBoundingClientRect().right>W+2||e.getBoundingClientRect().left<-2)).filter(e=>{let p=e.parentElement;while(p&&p!=document.body){const x=getComputedStyle(p).overflowX;if(x!='visible')return false;p=p.parentElement}return true}).map(nm).slice(0,5);
const ids={};document.querySelectorAll('[id]').forEach(e=>ids[e.id]=(ids[e.id]||0)+1);o.dup=Object.keys(ids).filter(k=>ids[k]>1);
o.noalt=[...document.images].filter(i=>vis(i)&&!i.hasAttribute('alt')).map(i=>i.src.slice(-50));
o.noname=[...document.querySelectorAll('button,a[href],input,select,textarea')].filter(e=>vis(e)&&e.type!='hidden'&&!((e.textContent||'').trim()||e.getAttribute('aria-label')||e.title||e.labels?.length||e.querySelector('img[alt]:not([alt=""])'))).map(nm);
o.dead=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h=='#'||(!document.getElementById(h.slice(1).split('?')[0])&&!/^#(home|w-|shop|j-|journal|watch|p-)/.test(h)));o.dead=[...new Set(o.dead)];
o.h1=[...document.querySelectorAll('h1')].filter(vis).length;
o.tap=[...document.querySelectorAll('main button,main input:not([type=range]):not([type=checkbox]),main select,header button,header a')].filter(e=>vis(e)&&W<500&&(e.getBoundingClientRect().height<32||e.getBoundingClientRect().width<28)).map(e=>nm(e)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).slice(0,8);
o.clip=[...document.querySelectorAll('main button,main .btn,main td,main th,main b,main h2,main h3')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!='inline').map(nm).slice(0,6);
o.small=[...document.querySelectorAll('main *')].filter(e=>vis(e)&&e.children.length==0&&e.textContent.trim()&&!e.closest('svg')&&parseFloat(getComputedStyle(e).fontSize)<10.4).map(e=>nm(e)+getComputedStyle(e).fontSize).slice(0,5);
const L=c=>{const a=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]},P=s=>(s.match(/[\d.]+/g)||[]).map(Number);
const bad={};document.querySelectorAll('main *,footer *').forEach(e=>{if(!vis(e)||e.closest('svg,canvas')||![...e.childNodes].some(n=>n.nodeType==3&&n.data.trim()))return;const c=getComputedStyle(e);if(c.webkitTextFillColor=='rgba(0, 0, 0, 0)'||c.color=='rgba(0, 0, 0, 0)'||e.disabled)return;let p=e,b=null;while(p){const q=getComputedStyle(p);if(q.backgroundImage!='none')return;const k=P(q.backgroundColor);if(k.length==3||k[3]>.98){b=k;break}if(k[3]>0)return;if(q.position=='absolute'||q.position=='fixed')return;p=p.parentElement}if(!b)return;const f=P(c.color),al=f[3]??1,ff=f.slice(0,3).map((v,i)=>v*al+b[i]*(1-al)),x=L(ff),y=L(b),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05),big=parseFloat(c.fontSize)>=24||(parseFloat(c.fontSize)>=18.6&&+c.fontWeight>=700);if(r<(big?3:4.5))bad[nm(e)+' '+r.toFixed(2)]=1});o.con=Object.keys(bad).slice(0,6);
return o}'''
async def main():
    R=collections.OrderedDict()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=GL)
        for th in ('dark','light'):
            for w,h in ((320,640),(390,844),(768,1024),(1024,768),(1366,768),(1920,1080)):
                if th=='light' and w not in(390,1366): continue
                c=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<800,has_touch=w<800,reduced_motion='reduce'); pg=await c.new_page()
                await pg.add_init_script("HTMLCanvasElement.prototype.getContext=(o=>function(t,...a){return /webgl/.test(t)?null:o.call(this,t,...a)})(HTMLCanvasElement.prototype.getContext)")
                cur=['']; pg.on('pageerror',lambda e:R.setdefault(f'ERR {str(e)[:120]}',[]).append(cur[0]))
                await pg.goto('http://127.0.0.1:8811/index.html'); await pg.wait_for_timeout(700)
                if th=='light': await pg.evaluate("document.documentElement.dataset.theme='light'")
                for v in V:
                    cur[0]=f'{th}{w}/{v}'; await pg.evaluate("v=>location.hash='#'+v",v); await pg.wait_for_timeout(350)
                    o=await pg.evaluate(JS)
                    if o['h1']!=1: R.setdefault(f"h1 count {o['h1']}",[]).append(cur[0])
                    if o['over']>0: R.setdefault('OVERFLOW',[]).append(cur[0]+f" {o['over']}")
                    for k in('off','dup','noalt','noname','dead','tap','clip','small','con'):
                        for x in o[k]: R.setdefault(k+' '+x,[]).append(cur[0])
                await c.close()
        await b.close()
    for k,v in R.items(): print(k,'<-',len(v),' '.join(v[:3]))
asyncio.run(main())
