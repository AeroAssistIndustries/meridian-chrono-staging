"""Middle section: live 3D engine with two watches (classic / concept); hero: lights-off button; shared loader."""
import re
P = '/home/claude/meridian-chrono-staging/index.html'
s = open(P).read()
assert 'id="mv3"' not in s, 'already patched'
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)

SW = lambda kind, items: ''.join('<button type="button" data-%s="%s" aria-pressed="%s" aria-label="%s" title="%s" style="--c:%s"></button>' % (kind, k, 'true' if i == 0 else 'false', n, n, c) for i, (k, n, c) in enumerate(items))
CASES = [('steel', 'Steel', '#c9ccd2'), ('gold', 'Yellow gold', '#d9b25a'), ('rose', 'Rose gold', '#d49a82'), ('black', 'Black', '#26262a')]
DIALS = [('black', 'Black', '#0f0f11'), ('blue', 'Blue', '#16305f'), ('green', 'Green', '#12402b'), ('burgundy', 'Burgundy', '#551423')]
MOON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'

# ---- markup: middle section ----
rep('<canvas id="mvC" width="800" height="800" role="img" aria-label="A watch turned over and taken apart, layer by layer"></canvas>',
    '<div class="mvtg" role="group" aria-label="Choose a watch"><button type="button" data-model="classic" aria-pressed="true">Classic automatic</button><button type="button" data-model="concept" aria-pressed="false">Concept 01 tourbillon</button></div>'
    '<div class="h3-stage mv3" id="mv3"><img class="h3-poster" src="photos/classic3d.webp" width="900" height="900" loading="lazy" alt="Meridian classic automatic watch in steel with a black sunburst dial"><canvas role="img" aria-label="Interactive 3D watch, taken apart layer by layer. Drag to turn it."></canvas><div class="h3-labels"></div><div class="h3-cap" aria-live="polite"></div></div>')
rep('<p class="mvh">Drag the bar, or the watch itself, to take it apart at your own pace.</p>',
    '<div class="mvf"><div><span id="mvlc">Case</span><span class="sw" role="group" aria-labelledby="mvlc">%s</span></div><div><span id="mvld">Dial</span><span class="sw" role="group" aria-labelledby="mvld">%s</span></div><button type="button" data-lume aria-pressed="false">%sLights off</button></div>'
    '<p class="mvh">Drag the bar to take it apart, drag the watch to turn it, and tap any part to see what it does.</p>' % (SW('case', CASES), SW('dial', DIALS), MOON))
# ---- markup: hero lights-off button ----
rep('<span>Taken apart</span></div>', '<span>Taken apart</span><button type="button" data-lume aria-pressed="false" aria-label="Lights off" title="Lights off">%s</button></div>' % MOON)

# ---- styles ----
s, k = re.subn(r'\.h3 \.sw', ':is(.h3,.mvx) .sw', s); assert k == 4, k
CSS = '''/* v35: live 3D in the inspection section, two watches, lights off */
.mvtg{display:inline-flex;border:1px solid rgba(243,224,176,.42);border-radius:99px;padding:3px;margin:0 0 6px}
.mvtg button{border:0;background:none;color:#cfccc5;font:600 11px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.12em;text-transform:uppercase;padding:10px 16px;border-radius:99px;cursor:pointer;white-space:nowrap}
.mvtg button[aria-pressed=true]{background:var(--goldg);color:#0b0b0b}
.mvtg button:focus-visible,.mvf button:focus-visible{outline:2px solid var(--g2);outline-offset:3px}
.h3-stage.mv3{grid-area:auto;width:100%;height:auto;max-width:min(600px,70vh);aspect-ratio:1}
.h3-stage.mv3 canvas,.mv3 .h3-poster,.mv3 .h3-labels{height:100%}
.mv3 .h3-cap{left:50%;bottom:10px;width:min(94%,520px)}
.mvf{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px 22px;margin:16px 0 0;font:600 11px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.14em;text-transform:uppercase;color:#b5b3ae}
.mvf>div{display:flex;align-items:center;gap:10px}
.mvf button[data-lume]{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 13px;border-radius:99px;border:1px solid rgba(243,224,176,.45);background:none;color:var(--g2);font:inherit;letter-spacing:.12em;cursor:pointer}
.mvf button[data-lume][aria-pressed=true],.h3-bar button[data-lume][aria-pressed=true]{border-color:#8fffc8;color:#b9ffd9;background:rgba(120,255,190,.1)}
@media(max-width:420px){.mvtg button{padding:9px 11px;font-size:10px;letter-spacing:.08em}.h3-bar button[data-lume]{width:36px;height:36px}}
'''
rep('/* v34 hero: interactive 3D concept watch */', CSS + '/* v34 hero: interactive 3D concept watch */')

# ---- script: shared loader + hero ----
i = s.index('{const S=$("#h3s");if(S){const R=$("#h3r")'); j = s.index('\n', s.index('else setTimeout(boot,300)}}', i)) + 1
HERO = r'''/* 3D watches: one module, loaded when a stage comes on screen */
const h3load=()=>h3load.p||(h3load.p=import(new URL(PB.replace("photos/","h3d/")+"hero3d.js?v=3",document.baseURI).href));
const h3boot=(S,o)=>{const C=S.querySelector(".h3-cap");return h3load().then(m=>m.mount(S,Object.assign({},o,{onFocus:p=>{C.innerHTML=p?`<button type="button" aria-label="Close">×</button><b>${p.name}</b>${p.desc}`:"";C.classList.toggle("on",!!p);S.classList.toggle("foc",!!p);if(o.onFocus)o.onFocus(p)}}))).then(a=>{S.h3=a;C.addEventListener("click",e=>{if(e.target.closest("button"))a.focus(null)});S.querySelector("canvas").addEventListener("pointerdown",()=>S.classList.add("used"));requestAnimationFrame(()=>S.classList.add("on"));return a},e=>{S.classList.add("nogl");throw e})};
const h3ctl=(root,pick,api,boot,chg)=>root.addEventListener("click",e=>{const b=e.target.closest("[data-case],[data-dial],[data-model],[data-lume]");if(!b)return;const a=api();
 if(b.hasAttribute("data-lume")){if(a){const on=a.lights();root.querySelectorAll("[data-lume]").forEach(x=>{x.setAttribute("aria-pressed",String(!on))})}else boot();return}
 const k=b.dataset.case?"case":b.dataset.dial?"dial":"model";pick[k]=b.dataset[k];b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(chg)chg(k);
 if(a)a[k=="case"?"setCase":k=="dial"?"setDial":"setModel"](pick[k]);else boot()});
const h3see=(S,boot)=>{if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();("requestIdleCallback" in window?requestIdleCallback:setTimeout)(boot,{timeout:1200})}},{rootMargin:"300px 0px"});io.observe(S)}else setTimeout(boot,300)};
{const S=$("#h3s");if(S){const R=$("#h3r"),P=$("#h3p"),A=$("#h3src"),pick={case:"steel",dial:"black"},nm={steel:"steel",gold:"yellow gold",rose:"rose gold",black:"black",blue:"blue",green:"green",burgundy:"burgundy"};let api=null,busy=false;
const boot=()=>{if(busy||api)return;busy=true;h3boot(S,{model:"concept",onState:s=>{const v=String(Math.round((s.auto?s.e:s.eT)*100));if(R.value!==v)R.value=v;const a=String(!!s.auto);if(P.getAttribute("aria-pressed")!==a){P.setAttribute("aria-pressed",a);P.setAttribute("aria-label",s.auto?"Pause":"Play")}S.classList.toggle("open",s.e>.5)}}).then(a=>{api=a;$("#h3n").textContent=a.count;a.setCase(pick.case);a.setDial(pick.dial)}).catch(()=>{})};
h3ctl($("#h3"),pick,()=>api,boot,()=>{A.textContent=`Source this style: ${nm[pick.case]} case, ${nm[pick.dial]} dial`});
A.addEventListener("click",()=>{const n=$("#sNotes");if(n&&!n.value)n.value=`Style I built on the home page: ${nm[pick.case]} case, ${nm[pick.dial]} dial.`});
R.addEventListener("input",()=>{if(api)api.explode(R.value/100)});P.addEventListener("click",()=>{if(api)api.play()});R.addEventListener("pointerdown",()=>S.classList.add("used"));
h3see(S,boot)}}
'''
s = s[:i] + HERO + s[j:]

# ---- script: middle section driven by the engine ----
rep('{const c=$("#mvC"),bar=$("#mvB");if(c&&bar){const g=c.getContext("2d"),N=72,F=[],',
    '{const MS=$("#mv3"),c=MS&&MS.querySelector("canvas"),bar=$("#mvB");if(c&&bar){let mva=null,mvb=false;const pick={case:"steel",dial:"black",model:"classic"},EK=[[0,0,.42],[.27,.46,.98],[.5,.62,.98],[.74,.86,2.16],[.86,.93,2.16],[1,1,.98]],N=72,F=[],')
i = s.index(' const img=i=>F[i]&&F[i].complete'); j = s.index(' const ui=()=>', i)
s = s[:i] + ' const draw=()=>{if(!mva)return;let i=0;while(i<EK.length-2&&t>EK[i+1][0])i++;const a=EK[i],b=EK[i+1],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))),k=f*f*(3-2*f);mva.scrub(a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*k)};\n' + s[j:]
i = s.index(' const get=i=>{if(F[i])return;'); j = s.index('\n', i) + 1
s = s[:i] + s[j:]
rep('else if(play&&vis&&ready>=N&&!document.hidden)', 'else if(play&&vis&&mva&&!document.hidden)')
i = s.index(' let cd=null;\n c.addEventListener("pointerdown"'); j = s.index(' pl.addEventListener("click"', i)
s = s[:i] + ' c.addEventListener("pointerdown",()=>{tw=null;setPlay(false)});\n' + s[j:]
i = s.index(' get(0);\n new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)&&!ld)'); j = s.index('\n', s.index('.observe(c);', i)) + 1
BOOT = ''' const boot=()=>{if(mvb||mva)return;mvb=true;h3boot(MS,{model:pick.model,auto:false,onFocus:p=>{if(p){tw=null;setPlay(false);if(t<.99)go(3)}}}).then(a=>{mva=a;a.setCase(pick.case);a.setDial(pick.dial);last="";draw()}).catch(()=>{})};
 h3ctl(MS.parentNode,pick,()=>mva,boot,k=>{if(k=="model"&&mva)mva.unturn()});h3see(MS,boot);
'''
s = s[:i] + BOOT + s[j:]
rep('pl.addEventListener("click",()=>{tw=null;hold=0;', 'pl.addEventListener("click",()=>{tw=null;hold=0;if(mva)mva.unturn();')
open(P, 'w').write(s); print('patched', len(s))
