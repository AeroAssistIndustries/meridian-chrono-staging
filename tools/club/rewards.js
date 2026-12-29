/* rewards-js:start  membership rewards and card studio */
{const B=document.getElementById("rewards"),L=()=>{const l=document.getElementById("mlogo");return l?l.innerHTML:""};let hero=0;
h3see($("#rwS"),()=>{if(hero)return;hero=1;clBoot($("#rwS"),{card:"plus",pad:.98}).catch(()=>{})});
document.addEventListener("click",e=>{const g=e.target.closest("[data-rwgo]");if(g)$("#"+g.dataset.rwgo).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"})});
/* what comes back: the slider runs from US$ 2,000 to 250,000, finer at the low end */
{const R=$("#rwR"),f=()=>{let v=2e3*Math.pow(125,R.value/100);const s=v<1e4?250:v<5e4?1e3:5e3;v=Math.round(v/s)*s;const b=v*CLUB.back/100,q=n=>usd(Math.round(n));$("#rwP").textContent=q(v);R.setAttribute("aria-valuetext",q(v));$("#rwA").textContent=q(CLUB.credit);$("#rwB").textContent=q(b);$("#rwT").textContent=q(CLUB.credit+b)};R.addEventListener("input",f);f();document.addEventListener("change",e=>{if(e.target.matches("select"))setTimeout(f,60)})}
/* studio: one form, two 3D stages (the digital card and the real one) */
{const D=$("#rwD"),H=$("#rwH"),N=$("#rwName"),T=[...document.querySelectorAll("[data-rt]")],C=[...document.querySelectorAll("[data-rc]")];let tier="club",card="live",d=null,h=null,db=0,hb=0,HC=null;
if(isMem())N.value=mem.n;const no=()=>tier=="club"&&isMem()&&N.value.trim()==mem.n?mem.no:(tier=="plus"?"CP ":"CC ")+String(new Date().getFullYear()).slice(2)+" 000 000",P=()=>({name:N.value.trim(),no:no(),nos:{[tier]:no()},since:""});
const say=()=>{const plus=tier=="plus",live=card=="live";$("#rwZ").textContent=live?(plus?"Black carbon with gold. The owner's card, with a tourbillon running in real time.":"Midnight blue carbon with steel. Made for you on screen the moment you join, with a tourbillon running in real time."):HC?HC[card].feel+" "+HC[card].fin[tier]+", "+HC[card].high+" at its thickest point.":"";const J=$("#rwJ");J.dataset.clgo=plus?"clPlus":"clJoin";J.textContent=plus?"Activate Chrono Plus":isMem()?"View my card":"Join free"};
const paint=()=>{T.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rt==tier));C.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rc==card));D.hidden=card!="live";H.hidden=card=="live";if(card!="live")H.querySelector(".clps img").src=`${PB}hand-${card}-${tier}.webp`;say()};
const bootD=()=>{if(db)return;db=1;clBoot(D,{card:tier,pair:false,person:P(),pad:1}).then(a=>{d=a;d.select(tier);d.person(P())}).catch(()=>{})};
const bootH=()=>{if(hb)return;hb=1;h3load().then(m=>{HC=m.HANDCARDS;say();return m.mountHand(H,{card,tier,logo:L(),person:P()})}).then(async a=>{await a.set({tier,person:P()});if(card!="live")await a.select(card);h=H.hc=a;H.querySelector("canvas").addEventListener("pointerdown",()=>H.classList.add("used"));requestAnimationFrame(()=>H.classList.add("on"))},e=>{H.classList.add("nogl");console.warn(e)})};
const go=()=>{paint();if(card=="live"){if(d){d.select(tier);d.person(P())}else bootD()}else if(h)h.set({tier,person:P()}).then(()=>h.select(card));else bootH()};
T.forEach(b=>b.addEventListener("click",()=>{tier=b.dataset.rt;go()}));C.forEach(b=>b.addEventListener("click",()=>{card=b.dataset.rc;go()}));
let t=0;N.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{if(d)d.person(P());if(h)h.set({person:P()})},120)});
$("#rwF").addEventListener("click",()=>{const a=card=="live"?d:h;a?a.flip():go()});
$("#rwG").addEventListener("click",()=>{const a=card=="live"?d:h;if(!a){go();toast("The card is still loading");return}const n=["Meridian",tier=="plus"?"ChronoPlus":"ChronoClub",card=="live"?"card":card,a.face].join("-")+".png";clDl(card=="live"?a.shot({w:2400,h:1600,single:true,bg:"#0c0c0e"}):a.shot({w:2400,h:1600,back:a.face=="back",bg:"#0c0c0e"}).toDataURL("image/png"),n);toast("Picture saved")});
paint();h3see(D,()=>card=="live"&&bootD())}}
/* rewards-js:end */
