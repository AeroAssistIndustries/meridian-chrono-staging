"""Home page hero: interactive 3D concept watch (replaces the photo slider on the home view)."""
import re, sys
P = '/home/claude/meridian-chrono-staging/index.html'
s = open(P).read()
assert 'id="h3"' not in s, 'already patched'

def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:70])
    s = s.replace(a, b)

# 1. preloads: poster instead of the first slide photograph
s, k = re.subn(r'<link rel="preload" as="image" href="https://images\.unsplash\.com/photo-1766595898967[^>]*>\n', '', s)
assert k == 2, k
rep('<link rel="preconnect" href="https://fonts.googleapis.com">', '<link rel="preload" as="image" href="photos/hero3d.webp" media="(min-width:901px)">\n<link rel="preload" as="image" href="photos/hero3d-m.webp" media="(max-width:900px)">\n<link rel="preconnect" href="https://fonts.googleapis.com">')

# 2. markup
SW = lambda kind, items: ''.join('<button type="button" data-%s="%s" aria-pressed="%s" aria-label="%s" title="%s" style="--c:%s"></button>' % (kind, k, 'true' if i == 0 else 'false', n, n, c) for i, (k, n, c) in enumerate(items))
HTML = '''<section class="hero h3" id="h3" data-view="home">
<div class="h3-head"><p class="eyebrow">Concept 01 · Flying tourbillon chronograph</p><h1>Access you can't buy at retail.</h1></div>
<div class="h3-stage" id="h3s">
<img class="h3-poster" src="photos/hero3d.webp" srcset="photos/hero3d-m.webp 720w, photos/hero3d.webp 1400w" sizes="(max-width:900px) 100vw, 60vw" width="1400" height="1400" alt="Meridian concept watch: an open-worked flying tourbillon chronograph in steel" fetchpriority="high">
<canvas role="img" aria-label="Interactive 3D watch. Drag to turn it, use the slider to take it apart."></canvas>
<div class="h3-labels"></div>
<p class="h3-hint" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>Drag to turn · tap a part</p>
<div class="h3-cap" id="h3c" aria-live="polite"></div>
<div class="h3-bar"><button type="button" id="h3p" aria-pressed="true" aria-label="Pause"><svg class="pa" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/></svg><svg class="pl" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg></button><span>Assembled</span><input type="range" id="h3r" min="0" max="100" value="0" aria-label="Take the watch apart"><span>Taken apart</span></div>
</div>
<div class="h3-body">
<p class="h3-sub">We know these watches inside out. Turn this one, take it apart, and tap any part to see what it does.</p>
<div class="h3-cta"><a class="btn" href="#shop">Shop now</a><a class="btn ghost" href="#source">Source a watch</a></div>
<div class="h3-fin"><div><span id="h3lc">Case</span><span class="sw" role="group" aria-labelledby="h3lc">%s</span></div><div><span id="h3ld">Dial</span><span class="sw" role="group" aria-labelledby="h3ld">%s</span></div><a class="h3-src" href="#source" id="h3src">Source this style: steel case, black dial</a></div>
<p class="h3-n"><b id="h3n">165</b> components, rendered live in your browser</p>
</div>
</section>
<div hidden><div class="hs" id="hero"></div></div>''' % (
    SW('case', [('steel', 'Steel', '#c9ccd2'), ('gold', 'Yellow gold', '#d9b25a'), ('rose', 'Rose gold', '#d49a82'), ('black', 'Black', '#26262a')]),
    SW('dial', [('black', 'Black', '#0f0f11'), ('blue', 'Blue', '#16305f'), ('green', 'Green', '#12402b'), ('burgundy', 'Burgundy', '#551423')]))
rep('<section class="hero" data-view="home"><div class="hs" id="hero"></div></section>', HTML)

# 3. styles
CSS = '''/* v34 hero: interactive 3D concept watch */
.hero.h3{position:relative;display:grid;grid-template-columns:minmax(0,40fr) minmax(0,60fr);grid-template-rows:minmax(min-content,.42fr) minmax(min-content,.58fr);grid-template-areas:"head stage" "body stage";min-height:clamp(620px,52vw,94vh);padding:var(--hh,67px) 0 0;box-sizing:border-box;background:var(--hbg)!important;color:#fff;overflow:hidden}
.h3::before{content:"";position:absolute;inset:0;background:radial-gradient(36vw 36vw at 70% 54%,#202024 0,rgba(32,32,36,0) 72%);pointer-events:none}
.h3-head{grid-area:head;align-self:end;position:relative;padding:32px 2vw 0 max(5vw,16px)}
.h3-head h1{font:500 clamp(28px,3.5vw,46px)/1.15 Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:0;margin:12px 0 18px;color:#fff}
.h3 .eyebrow{color:var(--g2);opacity:1;margin:0}
.h3 .eyebrow::before{content:"";display:inline-block;width:28px;height:1px;background:var(--g2);vertical-align:middle;margin-right:12px}
.h3-body{grid-area:body;align-self:start;position:relative;padding:0 2vw 44px max(5vw,16px)}
.h3-sub{font-size:16px;line-height:1.55;color:#c9c7c2;max-width:33em;margin:0 0 24px}
.h3-cta{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 28px}
.h3 .btn{background:var(--goldg);border-color:transparent;color:#0b0b0b}
.h3 .btn.ghost{background:transparent;color:#f1f1ef;border-color:rgba(255,255,255,.45)}
.h3 .btn:hover{filter:brightness(1.08)}
.h3-fin{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;max-width:33em;padding-top:20px;border-top:1px solid rgba(255,255,255,.13)}
.h3-fin>div{display:flex;align-items:center;gap:12px;font:600 11px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.14em;text-transform:uppercase;color:#b5b3ae}
.h3 .sw{display:flex;gap:9px}
.h3 .sw button{width:26px;height:26px;border-radius:50%;padding:0;cursor:pointer;background:var(--c);border:1px solid rgba(255,255,255,.34);position:relative}
.h3 .sw button::after{content:"";position:absolute;inset:-7px}
.h3 .sw button[aria-pressed=true]{box-shadow:0 0 0 2px var(--hbg),0 0 0 3.5px var(--g2)}
.h3-src{flex-basis:100%;color:var(--g2);font-size:14px;text-decoration:underline;text-underline-offset:4px}
.h3-n{margin:16px 0 0;font-size:12.5px;color:#8f8d88}
.h3-n b{color:#f1f1ef;font-weight:600}
.h3-stage{grid-area:stage;position:relative;min-width:0;min-height:0}
.h3-stage canvas,.h3-poster{position:absolute;left:0;top:0;width:100%;height:calc(100% - 60px);display:block;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 7%,#000 91%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 7%,#000 91%,transparent 100%)}
.h3-poster{object-fit:contain;transition:opacity .7s ease}
.h3-stage canvas{opacity:0;transition:opacity .7s ease;touch-action:pan-y;cursor:grab}
.h3-stage canvas:active{cursor:grabbing}
.h3-stage.on canvas{opacity:1}
.h3-stage.on .h3-poster{opacity:0}
.h3-stage canvas.h3-glow{pointer-events:none;cursor:default;mix-blend-mode:screen;filter:blur(5px) contrast(3.4) brightness(.5) saturate(1.3)}
.h3-stage.on canvas.h3-glow{opacity:.42}
.h3-labels{position:absolute;left:0;top:0;width:100%;height:calc(100% - 60px);pointer-events:none}
.h3-l{position:absolute;left:0;top:0;padding:0;border:0;background:none;color:var(--g2);font:600 10px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;pointer-events:auto}
.h3-l span{position:absolute;white-space:nowrap;transform:translate(-50%,-100%);padding:6px 6px 5px}
.h3-l.dn span{transform:translate(-50%,0);padding:5px 6px 6px}
.h3-l::before{content:"";position:absolute;left:0;top:0;width:1px;height:var(--len,10px);background:linear-gradient(var(--g2),rgba(243,224,176,.12));pointer-events:none}
.h3-l.dn::before{top:auto;bottom:0;background:linear-gradient(rgba(243,224,176,.12),var(--g2))}
.h3-l:hover span,.h3-l.on span{color:#fff}
.h3-l.on span{text-decoration:underline;text-underline-offset:4px}
.h3-l:focus-visible span{outline:2px solid var(--g2);outline-offset:1px}
.h3-hint{position:absolute;top:16px;right:20px;margin:0;display:flex;align-items:center;gap:8px;font:600 10.5px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.16em;text-transform:uppercase;color:#b5b3ae;opacity:0;transition:opacity .5s;pointer-events:none}
.h3-stage.on:not(.used):not(.open) .h3-hint{opacity:1}
.h3-cap{position:absolute;left:50%;bottom:66px;transform:translate(-50%,6px);width:min(92%,540px);box-sizing:border-box;padding:11px 16px 12px;border:1px solid rgba(243,224,176,.24);border-radius:10px;background:rgba(10,10,11,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:13.5px;line-height:1.45;color:#d8d6d1;text-align:center;opacity:0;visibility:hidden;transition:opacity .3s,transform .3s,visibility .3s}
.h3-cap.on{opacity:1;visibility:visible;transform:translate(-50%,0)}
.h3-cap button{position:absolute;top:2px;right:4px;width:32px;height:32px;border:0;background:none;color:#b5b3ae;font-size:20px;line-height:1;cursor:pointer}
.h3-cap b{display:block;margin-bottom:3px;font:600 11px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.14em;text-transform:uppercase;color:var(--g2)}
.h3-bar{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:min(92%,560px);display:flex;align-items:center;gap:14px;font:600 10.5px Archivo,system-ui,sans-serif;font-stretch:125%;letter-spacing:.14em;text-transform:uppercase;color:#b5b3ae;white-space:nowrap;opacity:.35;pointer-events:none;transition:opacity .4s}
.h3-stage.on .h3-bar{opacity:1;pointer-events:auto}
.h3-stage.nogl .h3-bar,.h3-stage.nogl canvas{display:none}
@media(min-width:901px){.h3-bar{left:calc(50% - 40px);width:min(calc(100% - 200px),520px)}.h3-cap{left:calc(50% - 40px);width:min(calc(100% - 110px),540px)}}
.h3-bar button{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(243,224,176,.5);background:rgba(10,10,11,.6);color:var(--g2);display:grid;place-items:center;padding:0;cursor:pointer}
.h3-bar button:hover{border-color:var(--g2);color:#fff}
.h3-bar button .pl,.h3-bar button[aria-pressed=false] .pa{display:none}
.h3-bar button[aria-pressed=false] .pl{display:block}
.h3-bar input{flex:1;min-width:0;height:28px;margin:0;background:none;cursor:pointer;-webkit-appearance:none;appearance:none}
.h3-bar input::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,var(--g1),var(--g2));border-radius:2px}
.h3-bar input::-moz-range-track{height:2px;background:linear-gradient(90deg,var(--g1),var(--g2));border-radius:2px}
.h3-bar input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-8px;border-radius:50%;background:var(--g2);border:3px solid var(--hbg);box-shadow:0 0 0 1px var(--g2)}
.h3-bar input::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:var(--g2);border:3px solid var(--hbg);box-shadow:0 0 0 1px var(--g2)}
.h3 :focus-visible{outline:2px solid var(--g2);outline-offset:3px}
@media(max-width:900px){
.hero.h3{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;grid-template-areas:"head" "stage" "body";min-height:0}
.h3::before{background:radial-gradient(78vw 78vw at 50% 44%,#202024 0,rgba(32,32,36,0) 72%)}
.h3-head{padding:22px max(5vw,16px) 0}
.h3-head h1{margin:10px 0 4px}
.h3-stage{height:clamp(340px,96vw,58vh)}
.h3-body{padding:16px max(5vw,16px) 34px}
.h3-sub{font-size:15px;margin-bottom:20px}
.h3-l{font-size:8.5px;letter-spacing:.09em}
.h3-hint{top:8px;right:50%;transform:translateX(50%);white-space:nowrap}
.h3-cap{font-size:12.5px;bottom:8px;width:calc(100% - 24px)}
.h3-stage.foc .h3-bar{opacity:0;pointer-events:none}
.h3-stage.on canvas.h3-glow{opacity:.3}
}
@media(max-width:420px){.h3-bar{gap:10px}.h3-bar span{font-size:9px;letter-spacing:.08em}}
@media(prefers-reduced-motion:reduce){.h3-poster,.h3-stage canvas,.h3-cap{transition:none}}
'''
rep('/* v33 hero: photographs only, slide counter and arrows */', CSS + '/* v33 hero: photographs only, slide counter and arrows */')

# 4. script: slider off on pages that have the 3D hero; loader for the 3D module
rep('let ht=calm?0:setInterval(()=>{if(view=="home"&&', 'const H3=!!document.getElementById("h3");let ht=calm||H3?0:setInterval(()=>{if(view=="home"&&')
rep('\nhero();\n', '\nif(!H3)hero();\n')
JS = '''{const S=$("#h3s");if(S){const R=$("#h3r"),P=$("#h3p"),C=$("#h3c"),A=$("#h3src"),pick={case:"steel",dial:"black"},nm={steel:"steel",gold:"yellow gold",rose:"rose gold",black:"black",blue:"blue",green:"green",burgundy:"burgundy"};let api=null,busy=false;
const label=()=>{A.textContent=`Source this style: ${nm[pick.case]} case, ${nm[pick.dial]} dial`};
const boot=()=>{if(busy||api)return;busy=true;import(new URL(PB.replace("photos/","h3d/")+"hero3d.js?v=2",document.baseURI).href).then(m=>m.mount(S,{onState:s=>{const v=String(Math.round((s.auto?s.e:s.eT)*100));if(R.value!==v)R.value=v;const a=String(!!s.auto);if(P.getAttribute("aria-pressed")!==a){P.setAttribute("aria-pressed",a);P.setAttribute("aria-label",s.auto?"Pause":"Play")}S.classList.toggle("open",s.e>.5)},onFocus:p=>{C.innerHTML=p?`<button type="button" aria-label="Close">×</button><b>${p.name}</b>${p.desc}`:"";C.classList.toggle("on",!!p);S.classList.toggle("foc",!!p)}})).then(a=>{api=S.h3=a;$("#h3n").textContent=a.count;a.setCase(pick.case);a.setDial(pick.dial);requestAnimationFrame(()=>S.classList.add("on"))}).catch(()=>{S.classList.add("nogl")})};
$("#h3").addEventListener("click",e=>{const b=e.target.closest("[data-case],[data-dial]");if(!b)return;const k=b.dataset.case?"case":"dial";pick[k]=b.dataset[k];b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));label();if(api)api[k=="case"?"setCase":"setDial"](pick[k]);else boot()});
A.addEventListener("click",()=>{const n=$("#sNotes");if(n&&!n.value)n.value=`Style I built on the home page: ${nm[pick.case]} case, ${nm[pick.dial]} dial.`});
C.addEventListener("click",e=>{if(api&&e.target.closest("button"))api.focus(null)});R.addEventListener("input",()=>{if(api)api.explode(R.value/100)});P.addEventListener("click",()=>{if(api)api.play()});
S.querySelector("canvas").addEventListener("pointerdown",()=>S.classList.add("used"));R.addEventListener("pointerdown",()=>S.classList.add("used"));
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();("requestIdleCallback" in window?requestIdleCallback:setTimeout)(boot,{timeout:1200})}});io.observe(S)}else setTimeout(boot,300)}}
'''
rep('\nif(!H3)hero();\n', '\nif(!H3)hero();\n' + JS)
open(P, 'w').write(s)
print('patched', len(s))
