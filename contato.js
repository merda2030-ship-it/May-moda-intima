// Preencha seus contatos aqui. Em branco, o bloco aparece sem link.
// whatsapp: só números, com 55 e DDD. instagram: link completo do perfil.
(()=>{
const c={whatsapp:"5547990750200",instagram:"https://www.instagram.com/may.moda.intima.oficial/",email:"",horario:""};
window.mayLine=p=>"• "+p.name+" (ref. "+p.id+") | Tamanho: "+p.size+(p.color?" | Cor: "+p.color:"")+" | "+(p.price==null?"Preço a consultar":"R$ "+Number(p.price).toFixed(2).replace(".",","));
window.mayWhats=t=>window.open("https://wa.me/"+c.whatsapp+"?text="+encodeURIComponent(t),"_blank","noopener");
const url={whatsapp:v=>"https://wa.me/"+v,instagram:v=>v,email:v=>"mailto:"+v};
document.querySelectorAll("[data-contact]").forEach(el=>{const k=el.dataset.contact,v=c[k];if(!v)return;el.hidden=false;if(url[k])el.href=url[k](v);const t=el.querySelector(".value");if(t)t.textContent={whatsapp:"(47) 99907-5020",instagram:"@may.moda.intima.oficial"}[k]||v});
})();
