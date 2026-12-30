/* cria. — filtro "Tipo de camiseta" (Oversized / Básica) na lateral da página de produtos */
(()=>{
const TIPOS={over:"Oversized",basica:"Básica"};
const tipoDe=id=>{const p=(window.__CATALOGO||[]).find(x=>x.id===id);if(!p)return "";return /b[áa]sic/i.test(p.categoria||"")?"basica":"over"};
const idDe=c=>{const a=c.querySelector("a[href*='/produto/']");if(!a)return "";const s=decodeURIComponent(a.getAttribute("href").split("/produto/")[1].split(/[?#]/)[0]);
  const p=(window.__CATALOGO||[]).find(x=>x.slug===s||x.id===s);return p?p.id:s};
const lerUrl=()=>(new URLSearchParams(location.search).get("tipo")||"").split(",").filter(k=>TIPOS[k]);
let sel=lerUrl();
const css=document.createElement("style");
css.textContent=`.lj-card.cria-tipo-off{display:none!important}`;document.head.appendChild(css);
const urlSet=()=>{const u=new URL(location.href);sel.length?u.searchParams.set("tipo",sel.join(",")):u.searchParams.delete("tipo");history.replaceState(history.state,"",u)};
let ocupado=false,ultima=null;
function aplicar(){
  const grade=document.querySelector(".lj-pp__grade"),aside=document.querySelector(".lj-pp__filtros");if(!grade||!aside)return;
  if(grade!==ultima){ultima=grade;sel=lerUrl()}
  ocupado=true;
  const cards=[...grade.querySelectorAll(".lj-card")];
  const n={};Object.keys(TIPOS).forEach(k=>n[k]=cards.filter(c=>tipoDe(idDe(c))===k).length);
  let fs=aside.querySelector(".cria-tipo");
  if(!fs){fs=document.createElement("fieldset");fs.className="lj-pp__grupo cria-tipo";
    fs.addEventListener("change",e=>{const i=e.target.closest("input");if(!i)return;sel=[...fs.querySelectorAll("input:checked")].map(x=>x.value);urlSet();aplicar()});
    const g=aside.querySelectorAll(".lj-pp__grupo");(g[0]||aside.querySelector(".lj-pp__ftitulo")).after(fs)}
  const html="<legend>Tipo de camiseta</legend>"+Object.keys(TIPOS).map(k=>`<label class="lj-pp__check"><input type="checkbox" value="${k}" ${sel.includes(k)?"checked":""}><span>${TIPOS[k]} (${n[k]})</span></label>`).join("");
  if(fs.dataset.sig!==html){fs.dataset.sig=html;fs.innerHTML=html}
  cards.forEach(c=>c.classList.toggle("cria-tipo-off",!!sel.length&&!sel.includes(tipoDe(idDe(c)))));
  setTimeout(()=>ocupado=false,0);
}
let t;new MutationObserver(()=>{if(ocupado)return;clearTimeout(t);t=setTimeout(aplicar,40)}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener("popstate",()=>{sel=lerUrl();aplicar()});
})();
