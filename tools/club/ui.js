/* club-ui:start */
function clGate(){const d=$("#clG");if(/^#watch-/.test(location.hash))history.replaceState(null,"",location.pathname+location.search+(LIVE||view=="home"?"":"#"+view));d.open||d.showModal()}
function clNewNo(){const a=new Uint32Array(1);crypto.getRandomValues(a);const n=String(a[0]%1e6).padStart(6,"0");return"CC "+String(new Date().getFullYear()).slice(2)+" "+n.slice(0,3)+" "+n.slice(3)}
let clA=null,clJ=null;
const clPerson=()=>isMem()?{name:mem.n,nos:{club:mem.no},since:mem.since}:{name:($("#clName")||{}).value||"",nos:{},since:""};
function clBoot(S,o){const L=document.getElementById("mlogo");return h3load().then(m=>m.mountCards(S,Object.assign({logo:L?L.innerHTML:"",person:clPerson()},o))).then(a=>{S.cl=a;S.querySelector("canvas").addEventListener("pointerdown",()=>S.classList.add("used"));requestAnimationFrame(()=>S.classList.add("on"));return a},e=>{S.classList.add("nogl");throw e})}
function clCards(){const p=clPerson();[clA,clJ].forEach(a=>a&&a.person(p))}
const clDl=(url,name)=>{const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()};
function clJoinPaint(){const B=$("#clJB");if(!B)return;const F=$("#clForm"),H=B.querySelector("h2"),L=B.querySelector(".lede");B.querySelector(".clw")?.remove();
 if(!isMem()){F.hidden=false;L.hidden=false;H.textContent="Join ChronoClub";$("#clJN").textContent="Your card updates as you type. The watch on it keeps real time.";return}
 F.hidden=true;L.hidden=true;H.textContent="Your membership";$("#clJN").textContent="Drag to turn. Tap to flip.";
 const txt=`ChronoClub membership\nName: ${mem.n}\nMember no.: ${mem.no}\nEmail: ${mem.e}\nMobile: ${mem.p||"-"}\nInterested in: ${mem.i}\nFirst-look alerts: ${mem.ok?"Yes, by email or text":"No"}\nJoined: ${mem.d}`;
 B.insertAdjacentHTML("beforeend",`<div class="clw"><h3>Welcome to ChronoClub, ${esc(mem.n.split(" ")[0])}.</h3><p class="no">MEMBER NO. ${esc(mem.no)}</p><p>Your card is saved on this device. First-look pieces are now open in the shop${CLUB.credit?`, and your ${usd(CLUB.credit)} first-purchase credit is attached to your number`:""}.</p><div class="ctas"><button type="button" class="btn" id="clSave">Save my card</button><a class="btn ghost" href="#shop">See first look</a></div><div class="last"><b>One last step</b><p>Send your membership to our concierge so we can add you to first-look alerts.</p>${done(txt,"Your ChronoClub membership is ready")}</div><button type="button" class="lk" id="clOut">Remove this card from this device</button></div>`)}
function clSync(){const m=isMem(),P=CLUB.first.map(i=>W.find(w=>w.id==i)).filter(Boolean),n=P.length;
 $("#clubN").hidden=!m;$("#openClub").setAttribute("aria-label",m?"Your ChronoClub membership":"ChronoClub membership");
 const c=$("#clCta");[c,document.querySelector(".rwt [data-clgo=clJoin]")].forEach(x=>{if(x)x.textContent=m?"View my card":"Join free"});
 const sb=$("#clSB");if(sb){sb.hidden=!n;sb.innerHTML=m?`<p><b>ChronoClub member.</b> You have first look at ${n} ${n==1?"piece":"pieces"} before ${n==1?"it is":"they are"} listed.</p><div class="pcs">${P.map(w=>`<button type="button" data-fl="${w.id}">${esc(w.b)} ${esc(w.m)}</button>`).join("")}</div>`:`<p><b>ChronoClub first look.</b> ${n} ${n==1?"piece is":"pieces are"} being shown to members before ${n==1?"it is":"they are"} listed.</p><a class="btn" href="#club">Join free</a>`}
 clJoinPaint()}
document.querySelectorAll("[data-clv]").forEach(x=>{const k=x.dataset.clv;x.textContent=k=="credit"?usd(CLUB.credit).replace(" ","\u00a0"):k=="back"?CLUB.back+"%":CLUB[k]+" hours"});
document.addEventListener("click",e=>{const g=e.target.closest("[data-clgo]"),fl=e.target.closest("[data-fl]");if(fl){openPD(+fl.dataset.fl);return}if(!g)return;
 const go=()=>{const t=$("#"+g.dataset.clgo);if(!t)return;t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});const f=t.querySelector("form:not([hidden]) input");if(f)setTimeout(()=>f.focus({preventScroll:true}),650)};
 if(view!="club"){location.hash="club";setTimeout(go,120)}else go()});
{const G=$("#clG");G.addEventListener("click",e=>{if(e.target==G||e.target.closest(".x,[data-x]"))G.close()})}
{const I=$("#clInt");BR.forEach(b=>I.add(new Option(b)))}
$("#clForm").addEventListener("submit",e=>{e.preventDefault();const n=$("#clName"),em=$("#clEmail"),nv=n.value.trim().replace(/\s+/g," "),ev=em.value.trim();
 if(nv.length<2){n.focus();n.setAttribute("aria-invalid","true");return}n.removeAttribute("aria-invalid");
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ev)){em.focus();em.setAttribute("aria-invalid","true");return}em.removeAttribute("aria-invalid");
 mem={n:nv,e:ev,p:$("#clPhone").value.trim(),i:$("#clInt").value,ok:$("#clOk").checked,no:clNewNo(),since:new Date().getFullYear(),d:new Date().toISOString().slice(0,10)};ls.set("mcg-club",mem);
 clSync();rows();list();clCards();toast("Welcome to ChronoClub");$("#clJoin").scrollIntoView({block:"start"})});
{let t=0;$("#clName").addEventListener("input",()=>{if(isMem())return;clearTimeout(t);t=setTimeout(clCards,110)})}
$("#clJB").addEventListener("click",e=>{
 if(e.target.id=="clOut"){mem=null;try{localStorage.removeItem("mcg-club")}catch(_){}$("#clForm").reset();clSync();rows();list();clCards();toast("Card removed from this device");return}
 if(e.target.id=="clSave"){const a=clJ||clA;if(!a){toast("Your card image needs 3D graphics, which are off in this browser");return}if(a===clA)a.select("club");a.flip("front");clDl(a.shot({w:1800,h:1200,single:true}),"ChronoClub-"+mem.no.replace(/\s+/g,"")+".png")}});
hook("#clPForm",["#cpName","#cpContact","#cpWatch"],()=>`Chrono Plus activation\nName: ${$("#cpName").value}\nContact: ${$("#cpContact").value}\nWatch bought: ${$("#cpWatch").value}\nWhen: ${$("#cpWhen").value||"-"}\nInvoice: ${$("#cpInv").value||"-"}`,"Your Chrono Plus request is ready");
{const S=$("#clS"),cap=$("#clCap"),CAP={club:"<b>ChronoClub</b> &middot; Midnight blue carbon, running tourbillon &middot; Free for everyone",plus:"<b>Chrono Plus</b> &middot; Black carbon and gold, running tourbillon &middot; For owners"},seg=k=>document.querySelectorAll(".clseg button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.card==k)));let busy=0,want="club";
 const boot=()=>{if(busy||clA)return;busy=1;clBoot(S,{card:want,onChange:s=>{cap.innerHTML=CAP[s.card]+(s.face=="back"?" &middot; Back":"");seg(s.card)}}).then(a=>{clA=a}).catch(()=>{})};
 $(".clseg").addEventListener("click",e=>{const b=e.target.closest("[data-card]");if(!b)return;want=b.dataset.card;seg(want);cap.innerHTML=CAP[want];if(clA)clA.select(want);else boot()});
 $("#clFlip").addEventListener("click",()=>{if(clA)clA.flip();else boot()});h3see(S,boot)}
{const S=$("#clJS");let busy=0;h3see(S,()=>{if(busy||clJ)return;busy=1;clBoot(S,{only:"club",res:1024,pad:1.12}).then(a=>{clJ=a}).catch(()=>{})})}
{const S=$("#czS"),F=$("#czForm"),M=$("#czMsg");let a=null,busy=0;$("#czSince").value=new Date().getFullYear();
 const k=()=>$("#czCard").value,g=()=>({name:$("#czName").value,nos:{[k()]:$("#czNo").value.trim()},since:$("#czSince").value.trim()});
 const msg=()=>{const f=($("#czName").value.trim().split(/\s+/)[0])||"there",no=$("#czNo").value.trim()||"(number)";M.textContent=k()=="plus"?`Welcome to Chrono Plus, ${f}.\n\nThank you for your purchase. Your owner's number is ${no}.\n\nAs an owner you now have:\n- First call on rare pieces, ${CLUB.plusEarly} hours before members\n- ${CLUB.back}% of every purchase back as Chrono Credit toward your next watch\n- Priority sourcing\n- A yearly care check and a valuation letter for watches bought from us\n\nYour card is attached. Quote your number whenever you get in touch.\n\nMeridian Chrono Group\n+1 (520) 728-4553`:`Welcome to ChronoClub, ${f}.\n\nYour member number is ${no}.\n\nMembership gives you:\n- First look at new arrivals, ${CLUB.early} hours before they are listed\n- ${usd(CLUB.credit)} off your first watch\n- Alerts on the watches you save\n\nYour card is attached. Quote your number whenever you get in touch.\n\nMeridian Chrono Group\n+1 (520) 728-4553`};
 const boot=()=>{if(busy||a)return;busy=1;clBoot(S,{card:k(),pair:false,person:g()}).then(x=>{a=x}).catch(()=>{})};
 let it=0;F.addEventListener("input",()=>{msg();if(!a)return;a.select(k());clearTimeout(it);it=setTimeout(()=>a.person(g()),110)});F.addEventListener("submit",e=>e.preventDefault());
 F.addEventListener("click",e=>{const b=e.target.closest("[data-cz]");if(!b)return;const w=b.dataset.cz;
  if(w=="msg"){(navigator.clipboard?navigator.clipboard.writeText(M.textContent):Promise.reject()).then(()=>toast("Message copied"),()=>toast("Copy is not available here"));return}
  if(!a){boot();toast("The card is still loading");return}a.select(k());a.person(g());a.flip(w);
  clDl(a.shot({w:2400,h:1600,single:true}),[k()=="plus"?"ChronoPlus":"ChronoClub",($("#czNo").value.trim()||"card").replace(/\s+/g,""),w].join("-")+".png")});
 msg();h3see(S,boot)}
/* the real card: two designs, two programs */
{const S=$("#mhcS"),F=$("#czForm"),T=[...document.querySelectorAll("[data-ch]")],P=[...document.querySelectorAll("[data-ht]")];let a=null,H=null,busy=0,want="crown",tier="plus";
 const g=()=>({name:$("#czName").value.trim(),no:$("#czCard").value==tier?$("#czNo").value.trim():""}),paint=()=>{T.forEach(b=>{b.setAttribute("aria-pressed",b.dataset.ch==want);b.querySelector("img").src=`${PB}hand-${b.dataset.ch}-${tier}.webp`});P.forEach(b=>b.setAttribute("aria-pressed",b.dataset.ht==tier));S.querySelector(".clps img").src=`${PB}hand-${want}-${tier}.webp`;if(!H)return;const d=H[want];$("#mhcN").textContent=d.n;$("#mhcF").textContent=d.feel;$("#mhcM").textContent=d.fin[tier]+".";$("#mhcW").textContent=d.make;$("#mhcZ").textContent=`85.6 × 54 mm, the size of a bank card. ${d.body} thick, and ${d.high} at the medallion.`};
 const boot=()=>{if(busy)return;busy=1;h3load().then(m=>{H=m.HANDCARDS;paint();const L=document.getElementById("mlogo");return m.mountHand(S,{card:want,tier,logo:L?L.innerHTML:"",person:g()})}).then(async x=>{await x.set({tier,person:g()});await x.select(want);a=S.hc=x;S.querySelector("canvas").addEventListener("pointerdown",()=>S.classList.add("used"));requestAnimationFrame(()=>S.classList.add("on"))},e=>{S.classList.add("nogl");console.warn(e)})};
 T.forEach(b=>b.addEventListener("click",()=>{want=b.dataset.ch;paint();if(a)a.select(want);else boot()}));
 const prog=t=>{if(t==tier)return;tier=t;paint();if(a)a.set({tier,person:g()});else boot()};P.forEach(b=>b.addEventListener("click",()=>prog(b.dataset.ht)));$("#czCard").addEventListener("change",e=>prog(e.target.value));
 let it=0;F.addEventListener("input",()=>{clearTimeout(it);it=setTimeout(()=>{if(a)a.set({person:g()})},260)});
 $("#inhand").addEventListener("click",e=>{const b=e.target.closest("[data-hc]");if(!b)return;if(!a){boot();toast("The card is still loading");return}const w=b.dataset.hc,n=["Meridian-card",want,tier,(g().no||"sample").replace(/[^A-Za-z0-9]+/g,"")].join("-"),blob=(d,t,x)=>{const l=URL.createObjectURL(new Blob([d],{type:t}));clDl(l,n+x);setTimeout(()=>URL.revokeObjectURL(l),6000)};
  if(w=="flip")a.flip();else if(w=="pic")clDl(a.shot({w:2400,h:1600,back:a.face=="back",bg:"#101012"}).toDataURL("image/png"),`${n}-${a.face}.png`);else if(w=="print"||w=="solid"||w=="stl"||w=="model"){if(!a.raised)toast("This name cannot be cut from our lettering. Send the card maker the name as artwork");if(w=="print")blob(a.print(),"image/svg+xml","-drawing.svg");else blob(a.solid(),"model/stl","-model.stl")}});
 paint();h3see(S,boot)}
clSync();
/* rewards calculator and card studio */
{const L=()=>{const l=document.getElementById("mlogo");return l?l.innerHTML:""};
/* what comes back: the slider runs from US$ 2,000 to 250,000, finer at the low end */
{const R=$("#rwR"),f=()=>{let v=2e3*Math.pow(125,R.value/100);const s=v<1e4?250:v<5e4?1e3:5e3;v=Math.round(v/s)*s;const b=v*CLUB.back/100,q=n=>usd(Math.round(n));$("#rwP").textContent=q(v);R.setAttribute("aria-valuetext",q(v));$("#rwA").textContent=q(CLUB.credit);$("#rwB").textContent=q(b);$("#rwT").textContent=q(CLUB.credit+b)};R.addEventListener("input",f);f();document.addEventListener("change",e=>{if(e.target.matches("select"))setTimeout(f,60)})}
/* studio: one form, two 3D stages (the digital card and the real one) */
{const D=$("#rwD"),H=$("#rwH"),N=$("#rwName"),T=[...document.querySelectorAll("[data-rt]")],C=[...document.querySelectorAll("[data-rc]")];let tier="club",card="live",d=null,h=null,db=0,hb=0,HC=null;
if(isMem())N.value=mem.n;const no=()=>tier=="club"&&isMem()&&N.value.trim()==mem.n?mem.no:(tier=="plus"?"CP ":"CC ")+String(new Date().getFullYear()).slice(2)+" 000 000",P=()=>({name:N.value.trim(),no:no(),nos:{[tier]:no()},since:""});
const say=()=>{const plus=tier=="plus",live=card=="live";$("#rwZ").textContent=live?(plus?"Black carbon with gold. The owner's card, with a tourbillon running in real time.":"Midnight blue carbon with steel. Made for you on screen the moment you join, with a tourbillon running in real time."):HC?HC[card].feel+" "+HC[card].fin[tier]+", "+HC[card].high+" at its thickest point.":"";const J=$("#rwJ");J.dataset.clgo=plus?"clPlus":"clJoin";J.textContent=plus?"Activate Chrono Plus":isMem()?"View my card":"Join free"};
const paint=()=>{T.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rt==tier));C.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rc==card));D.hidden=card!="live";H.hidden=card=="live";if(card!="live")H.querySelector(".clps img").src=`${PB}hand-${card}-${tier}.webp`;else D.querySelector(".clps img").src=PB+(tier=="plus"?"club-cards.webp":"club-card.webp");say()};
const bootD=()=>{if(db)return;db=1;clBoot(D,{card:tier,pair:false,person:P(),pad:1}).then(a=>{d=a;d.select(tier);d.person(P())}).catch(()=>{D.classList.add("nogl")})};
const bootH=()=>{if(hb)return;hb=1;h3load().then(m=>{HC=m.HANDCARDS;say();return m.mountHand(H,{card,tier,logo:L(),person:P()})}).then(async a=>{await a.set({tier,person:P()});if(card!="live")await a.select(card);h=H.hc=a;H.querySelector("canvas").addEventListener("pointerdown",()=>H.classList.add("used"));requestAnimationFrame(()=>H.classList.add("on"))},e=>{H.classList.add("nogl");console.warn(e)})};
const go=()=>{paint();if(card=="live"){if(d){d.select(tier);d.person(P())}else bootD()}else if(h)h.set({tier,person:P()}).then(()=>h.select(card));else bootH()};
T.forEach(b=>b.addEventListener("click",()=>{tier=b.dataset.rt;go()}));C.forEach(b=>b.addEventListener("click",()=>{card=b.dataset.rc;go()}));
let t=0;N.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{if(d)d.person(P());if(h)h.set({person:P()})},120)});
$("#rwJ").addEventListener("click",()=>{const n=$("#"+(tier=="plus"?"cpName":"clName"));if(n&&!n.value&&N.value.trim()){n.value=N.value.trim();n.dispatchEvent(new Event("input",{bubbles:true}))}});
$("#rwF").addEventListener("click",()=>{const a=card=="live"?d:h;if(a)a.flip();else if((card=="live"?D:H).classList.contains("nogl"))toast("Turning and saving the card needs 3D graphics, which are off in this browser");else go()});
$("#rwG").addEventListener("click",()=>{const a=card=="live"?d:h;if(!a){if((card=="live"?D:H).classList.contains("nogl")){toast("Turning and saving the card needs 3D graphics, which are off in this browser");return}go();toast("The card is still loading");return}const n=["Meridian",tier=="plus"?"ChronoPlus":"ChronoClub",card=="live"?"card":card,a.face].join("-")+".png";clDl(card=="live"?a.shot({w:2400,h:1600,single:true,bg:"#0c0c0e"}):a.shot({w:2400,h:1600,back:a.face=="back",bg:"#0c0c0e"}).toDataURL("image/png"),n);toast("Picture saved")});
paint();h3see(D,()=>card=="live"&&bootD())}}
/* club-ui:end */
