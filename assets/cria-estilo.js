/* cria. — filtro "Estilo da estampa" na página de produtos (camada sobre o bundle React) */
(()=>{
const EST={
  min:{nome:"Minimalista",ids:["d1-01","d1-02","d1-03","d2-02","d2-05","d2-07","d2-08","d3-01","d3-02","d3-03","d3-04","d3-05","bas-01"]},
  med:{nome:"Em destaque",ids:["d1-04","d1-05","d2-01","d2-03","d2-04","d2-06"]},
  costas:{nome:"Arte nas costas",ids:["bcs-01","bcs-02","bcs-03","bcs-04","bcs-05"]}
};
window.__ESTILOS=EST;
const estDe=id=>Object.keys(EST).find(k=>EST[k].ids.includes(id))||"";
let atual=new URLSearchParams(location.search).get("estilo")||"";
if(!EST[atual])atual="";
const css=document.createElement("style");
css.textContent=`.cria-est{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 18px}
.cria-est>span{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#6b6b6b;margin-right:4px}
.cria-est button{border:1px solid #111;background:#fff;color:#111;padding:8px 14px;border-radius:40px;font-family:inherit;font-size:13px;font-weight:600;line-height:1;cursor:pointer}
.cria-est button[aria-pressed=true]{background:#111;color:#fff}
.cria-est button b{font-weight:400;opacity:.6;margin-left:5px}
.lj-card.cria-est-off{display:none!important}
.cria-est-vazio{grid-column:1/-1;padding:50px 0;text-align:center;color:#6b6b6b}`;
document.head.appendChild(css);
// o link do card usa o slug (ex.: cria-de-fe-faith-over-fear); converte para o id do produto
const idDe=c=>{const a=c.querySelector("a[href*='/produto/']");if(!a)return "";const s=decodeURIComponent(a.getAttribute("href").split("/produto/")[1].split(/[?#]/)[0]);
  const p=(window.__CATALOGO||[]).find(x=>x.slug===s||x.id===s);return p?p.id:s};
function urlSet(){const u=new URL(location.href);atual?u.searchParams.set("estilo",atual):u.searchParams.delete("estilo");history.replaceState(history.state,"",u)}
let ocupado=false,ultimaGrade=null;
function aplicar(){
  const grade=document.querySelector(".lj-pp__grade");if(!grade)return;
  if(grade!==ultimaGrade){ultimaGrade=grade;atual=new URLSearchParams(location.search).get("estilo")||"";if(!EST[atual])atual=""}
  ocupado=true;
  const cards=[...grade.querySelectorAll(".lj-card")];
  // conta por estilo considerando os outros filtros (cards que o React mostrou)
  const n={"":cards.length};Object.keys(EST).forEach(k=>n[k]=cards.filter(c=>estDe(idDe(c))===k).length);
  let bar=document.querySelector(".cria-est");
  if(!bar){bar=document.createElement("div");bar.className="cria-est";bar.setAttribute("role","group");bar.setAttribute("aria-label","Estilo da estampa");
    bar.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;atual=b.dataset.est;urlSet();aplicar()});
    grade.parentNode.insertBefore(bar,grade)}
  bar.innerHTML="<span>Estilo</span>"+[["","Todos"],...Object.keys(EST).map(k=>[k,EST[k].nome])]
    .map(([k,t])=>`<button type="button" data-est="${k}" aria-pressed="${k===atual}">${t}<b>${n[k]}</b></button>`).join("");
  let vis=0;cards.forEach(c=>{const ok=!atual||estDe(idDe(c))===atual;c.classList.toggle("cria-est-off",!ok);if(ok)vis++});
  let v=grade.querySelector(".cria-est-vazio");
  if(!vis&&cards.length){if(!v){v=document.createElement("div");v.className="cria-est-vazio";grade.appendChild(v)}v.textContent="Nenhuma peça desse estilo com os filtros escolhidos."}
  else if(v)v.remove();
  setTimeout(()=>ocupado=false,0);
}
let t;new MutationObserver(()=>{if(ocupado)return;clearTimeout(t);t=setTimeout(aplicar,30)}).observe(document.documentElement,{childList:true,subtree:true});
// sair da página de produtos limpa o filtro; entrar de novo lê a URL
addEventListener("popstate",()=>{atual=new URLSearchParams(location.search).get("estilo")||"";if(!EST[atual])atual="";aplicar()});
})();
