const products=window.MAY_PRODUCTS||[],product=products.find(p=>p.id===new URLSearchParams(location.search).get("id"))||products[0],$=s=>document.querySelector(s);let qty=1;
if(product){document.title=product.name+" | May Moda Íntima";
const set=(s,v)=>{const el=$(s);if(el)el.textContent=v||""};
set("#crumb",product.name);set("#detail-category",product.categoryLabel);set("#detail-name",product.name);set("#detail-description",product.description);set("#composition",product.composition);set("#detail-color",product.colors.join(", "));
set("#detail-price",product.price==null?"Preço a consultar":"R$ "+product.price.toFixed(2).replace(".",","));
if(product.image){const img=document.createElement("img");img.src=product.image;img.alt=product.name;$("#detail-image").replaceChildren(img)}
product.sizes.forEach(v=>$("#size").add(new Option(v,v)));
const add=$("#add-product");
const color=document.createElement("select");color.setAttribute("aria-label","Cor");color.style.marginTop=".7rem";product.colors.forEach(v=>color.add(new Option("Cor: "+v,v)));if(product.colors.length)$("#size").after(color);
const item=()=>{if(!$("#size").value){$("#size").focus();return null}return{id:product.id,name:product.name,price:product.price,size:$("#size").value,color:color.value}};
$("#plus").onclick=()=>$("#quantity").textContent=++qty;$("#minus").onclick=()=>$("#quantity").textContent=qty=Math.max(1,qty-1);
const buy=document.createElement("button");buy.type="button";buy.className="primary-button";buy.textContent="Pedir pelo WhatsApp";add.before(buy);add.textContent="Guardar na sacola";add.classList.add("outline");
buy.onclick=()=>{const p=item();if(p)mayWhats("Olá, May! Tenho interesse nesta peça:\n\n"+mayLine(p)+"\nQuantidade: "+qty+(location.protocol.startsWith("http")?"\n"+location.href:""))};
add.onclick=()=>{const p=item();if(!p)return;const all=JSON.parse(localStorage.getItem("may-cart")||"[]");for(let n=0;n<qty;n++)all.push(p);localStorage.setItem("may-cart",JSON.stringify(all));mayCart()}}
if(product&&!product.colors.length){const c=document.querySelector("#detail-color");if(c)c.parentElement.style.display="none"}
