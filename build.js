// Gera catalog.js a partir de produtos.json (o Cloudflare roda isso a cada publicação)
const fs=require("fs");
const nomes={sutia:"Sutiã",conjunto:"Conjunto",body:"Body",camisola:"Camisola"};
const list=JSON.parse(fs.readFileSync("produtos.json","utf8")).produtos.filter(p=>p.visible!==false).map(p=>({...p,categoryLabel:nomes[p.category],price:typeof p.price==="number"?p.price:null,sizes:p.sizes||[],colors:p.colors||[],image:(p.image||"").replace(/^\//,"")}));
fs.writeFileSync("catalog.js","window.MAY_PRODUCTS="+JSON.stringify(list,null,1)+";\n");

// copia só os arquivos do site para dist/ (é o que vai ao ar)
fs.rmSync("dist",{recursive:true,force:true});fs.mkdirSync("dist");
const fora=["build.js","worker.js"];
for(const f of fs.readdirSync("."))if((/\.(html|css|js|svg|png|jpe?g|webp|ico)$/i.test(f)&&!fora.includes(f))||["imagens","admin"].includes(f))fs.cpSync(f,"dist/"+f,{recursive:true});
