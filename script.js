(()=>{
const products=window.MAY_PRODUCTS||[],grid=document.querySelector("#products"),empty=document.querySelector("#empty");
const money=n=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(n||0);let filter="todos";
function render(){if(!grid)return;const list=products.filter(p=>filter==="todos"||p.category===filter);grid.replaceChildren();list.forEach((p,i)=>{const a=document.createElement("a");a.className="card";a.href="produto.html?id="+encodeURIComponent(p.id);a.style.setProperty("--delay",(i%4)*80+"ms");a.innerHTML='<div class="card-image product-placeholder"><span>IMAGEM</span><i>↗</i></div><div class="card-meta"><strong class="name"></strong><span class="price"></span></div><p class="category"></p>';if(p.image){const img=document.createElement("img");img.src=p.image;img.alt=p.name;img.loading="lazy";a.querySelector(".card-image").replaceChildren(img)}a.querySelector(".name").textContent=p.name;a.querySelector(".price").textContent=p.price==null?"[Preço]":money(p.price);a.querySelector(".category").textContent=p.categoryLabel;grid.append(a)});empty.hidden=list.length>0}
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll(".filters button").forEach(x=>x.classList.toggle("active",x===b));render()});
const title=document.querySelector("#title"),header=document.querySelector(".site-header"),nav=document.querySelector("#nav");
if(title){
const hero=title.closest(".hero"),brand=header.querySelector(".brand"),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
title.setAttribute("aria-label","May Moda Íntima. Arraste, toque ou pressione Enter para explorar");
let start=null,x=0,y=0,vx=0,vy=0,tx=0,ty=0,raf=0,done=false,moved=0;
const paint=()=>title.style.transform=`translate3d(${x}px,${y}px,0) rotate(${x/45}deg)`;
function tick(){vx=(vx+(tx-x)*.18)*.7;vy=(vy+(ty-y)*.18)*.7;x+=vx;y+=vy;paint();raf=Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.3?requestAnimationFrame(tick):0}
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const band=d=>Math.sign(d)*180*(1-1/(Math.abs(d)/180+1));
const release=()=>{start=null;tx=ty=0;hero.style.setProperty("--p",0);title.classList.remove("grabbing");run()};
function reveal(instant){if(done)return;done=true;start=null;cancelAnimationFrame(raf);
const a=title.getBoundingClientRect(),b=brand.getBoundingClientRect();
const dx=x+b.left+b.width/2-a.left-a.width/2,dy=y+b.top+b.height/2-a.top-a.height/2,k=Math.min(b.width/a.width,1);
header.classList.add("visible");hero.classList.add("open");hero.style.setProperty("--p",0);nav.inert=false;
title.animate([{transform:title.style.transform||"none",opacity:1},{opacity:1,offset:.6},{transform:`translate3d(${dx}px,${dy}px,0) scale(${k})`,opacity:0}],{duration:instant===true||calm?1:800,easing:"cubic-bezier(.65,0,.2,1)",fill:"forwards"});
title.style.pointerEvents="none";title.tabIndex=-1}
title.onpointerdown=e=>{if(done||e.button)return;e.preventDefault();start=[e.clientX-x,e.clientY-y];moved=0;title.setPointerCapture(e.pointerId);title.classList.add("grabbing")};
title.onpointermove=e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];moved=Math.hypot(dx,dy);tx=band(dx);ty=band(dy);hero.style.setProperty("--p",Math.min(moved/90,1));run()};
title.onpointerup=()=>{if(!start)return;if(moved<6||moved>90)reveal();else release()};
title.onpointercancel=release;
title.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();reveal()}};
document.querySelector(".hint").onclick=()=>reveal();
const fade=()=>{const p=Math.min(scrollY/(innerHeight*.6),1);[...hero.children].forEach(el=>{if(el===title||el.matches(".hint"))return;el.style.opacity=p?1-p:"";el.style.translate=p?"0 "+-p*60+"px":""})};
addEventListener("scroll",fade,{passive:true});fade();
addEventListener("scroll",()=>{if(scrollY>60)reveal()},{passive:true});
if(location.hash||scrollY>60)reveal(true);
}
const drawer=document.querySelector(".drawer"),back=document.querySelector(".backdrop"),bag=document.querySelector(".bag");
function paintCart(){const items=JSON.parse(localStorage.getItem("may-cart")||"[]");document.querySelector("#count").textContent=items.length;document.querySelector("#drawer-count").textContent="("+items.length+")";document.querySelector("#cart-empty").hidden=items.length>0;document.querySelector(".total").hidden=!items.length;document.querySelector(".checkout").disabled=!items.length;const list=document.querySelector("#cart-items");list.replaceChildren();items.forEach((p,i)=>{const row=document.createElement("div");row.className="cart-row";const label=document.createElement("span");label.textContent=[p.name,p.size,p.color].filter(Boolean).join(" · ");const price=document.createElement("span");price.textContent=p.price==null?"a consultar":money(p.price);const remove=document.createElement("button");remove.className="remove";remove.textContent="Remover";remove.onclick=()=>{items.splice(i,1);localStorage.setItem("may-cart",JSON.stringify(items));paintCart()};row.append(label,price,remove);list.append(row)});document.querySelector("#total").textContent=money(items.reduce((n,p)=>n+(Number(p.price)||0),0))}
function openCart(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");back.hidden=false;requestAnimationFrame(()=>back.classList.add("open"));document.body.classList.add("lock");paintCart()}function closeCart(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");back.classList.remove("open");document.body.classList.remove("lock");setTimeout(()=>back.hidden=true,320);bag.focus()}
bag.onclick=openCart;document.querySelector(".close").onclick=closeCart;back.onclick=closeCart;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&drawer.classList.contains("open"))closeCart()});
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();render();paintCart();window.mayCart=openCart;
const send=document.querySelector(".checkout");if(send){send.textContent="Finalizar pelo WhatsApp";send.onclick=()=>window.mayWhats("Olá, May! Quero fazer este pedido:\n\n"+JSON.parse(localStorage.getItem("may-cart")||"[]").map(window.mayLine).join("\n"))}
const pick=()=>{if(location.hash==="#conjuntos"&&grid){document.querySelector('[data-filter="conjunto"]').click();document.querySelector("#colecao").scrollIntoView()}};addEventListener("hashchange",pick);pick();
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".heading,.contact-block,.editorial,.quote-band,.newsletter,.about,.measure").forEach(el=>{el.classList.add("reveal-on-scroll");observer.observe(el)})}
})();
