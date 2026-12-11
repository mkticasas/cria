/* Cria — seletor de cor nos produtos (modal e página do produto) + bolinhas de cor nos cards.
   A cor escolhida fica em window.__corSel[idDoProduto] e o cria-shop.js usa ao colocar na sacola. */
(function(){
  var sel=window.__corSel=window.__corSel||{};
  var cat=function(){return window.__CATALOGO||[]};
  var byId=function(id){return cat().find(function(p){return String(p.id)===String(id)})};
  var bySlug=function(sl){return cat().find(function(p){return p.slug===sl})};
  var abs=function(u){try{return new URL(u,location.href).href}catch(e){return u}};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};

  var css=document.createElement("style");
  css.textContent=
    ".cria-cores{margin:0 0 14px}.cria-cores .lj-modal__rot b{font-weight:600;text-transform:none}"+
    ".cria-cores__lista{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}"+
    ".cria-cores__lista button{width:34px;height:34px;border-radius:50%;border:1px solid #cfcfcf;padding:3px;background:#fff;cursor:pointer;display:grid;place-items:center}"+
    ".cria-cores__lista button span{display:block;width:100%;height:100%;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}"+
    ".cria-cores__lista button[aria-pressed=true]{border:2px solid #111;padding:2px}"+
    ".cria-cores__lista button:focus-visible{outline:2px solid #111;outline-offset:2px}"+
    ".cria-card-cores{display:flex;gap:4px;align-items:center;margin-top:6px}"+
    ".cria-card-cores i{width:11px;height:11px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}"+
    ".cria-card-cores small{font-size:11px;color:#666;margin-left:2px}"+
    /* mockups quadrados: mostra a peça inteira no quadro 3:4, com o fundo do estúdio completando em cima e embaixo */
    ".lj-foto:has(img[src*='assets/produtos/']){background:linear-gradient(#b6b6b6 0 50%,#e5e8ef 50% 100%)!important}"+
    ".lj-foto img[src*='assets/produtos/']{object-fit:contain!important}"+
    ".lj-card .lj-card__hover[src*='assets/produtos/']{background:linear-gradient(#b6b6b6 0 50%,#e5e8ef 50% 100%)!important}"+
    /* zoom na página do produto */
    "@media (hover:hover){.lj-pd__foto{cursor:zoom-in}.lj-pd__foto img{transition:transform .25s ease}.lj-pd__foto.cria-zoom img{transform:scale(2.2);transition:transform .08s linear}}";
  document.head.appendChild(css);

  function corAtual(p){var c=p.cores.find(function(x){return x.id===sel[p.id]});if(!c){c=p.cores[0];sel[p.id]=c.id}return c}

  // troca as fotos do produto pela da cor escolhida (mesma posição: frente, costas...)
  function trocarFotos(raiz,p,cor){
    var mapa={};p.cores.forEach(function(c){c.fotos.forEach(function(f,k){mapa[abs(f)]=k})});
    (p.fotos||[]).forEach(function(f,k){if(!(abs(f) in mapa))mapa[abs(f)]=k});
    raiz.querySelectorAll("img").forEach(function(img){
      var k=img.dataset.criaK!==undefined?+img.dataset.criaK:mapa[abs(img.getAttribute("src"))];if(k===undefined)return;
      img.dataset.criaK=k;
      var novo=cor.fotos[k]||cor.fotos[0];if(novo&&abs(img.getAttribute("src"))!==abs(novo))img.setAttribute("src",novo);
      // cor com menos fotos: esconde as posições que sobram (miniatura e foto grande)
      var caixa=img.closest(".lj-pd__miniaturas button")||img.closest(".lj-pd__foto");
      if(caixa){var sobra=k>=cor.fotos.length;caixa.style.display=sobra?"none":"";
        if(sobra&&caixa.classList.contains("is-on")){var m=raiz.querySelector(".lj-pd__miniaturas button");if(m)m.click()}}
    });
    var mini=raiz.querySelector(".lj-pd__miniaturas");if(mini)mini.style.display=cor.fotos.length>1?"":"none";
  }

  function aplicar(raiz){
    var inp=raiz.querySelector('[name="add_to_cart"]');if(!inp)return;
    var p=byId(inp.value);if(!p||!p.cores||!p.cores.length)return;
    var tams=raiz.querySelector(".lj-modal__tams");if(!tams)return;
    var cor=corAtual(p);
    var box=raiz.querySelector(".cria-cores");
    if(!box){box=document.createElement("div");box.className="cria-cores";
      var ancora=tams.previousElementSibling||tams;ancora.parentNode.insertBefore(box,ancora)}
    var chave=p.id+"|"+cor.id;
    if(box.dataset.k!==chave){box.dataset.k=chave;box.dataset.id=p.id;
      box.innerHTML='<p class="lj-modal__rot">Cor: <b>'+esc(cor.nome)+'</b></p><div class="cria-cores__lista" role="radiogroup" aria-label="Cor">'+
        p.cores.map(function(c){return '<button type="button" role="radio" data-cor="'+esc(c.id)+'" aria-pressed="'+(c.id===cor.id)+'" aria-checked="'+(c.id===cor.id)+'" title="'+esc(c.nome)+'" aria-label="'+esc(c.nome)+'" style="--c:'+esc(c.hex)+'"><span></span></button>'}).join("")+'</div>'}
    trocarFotos(raiz,p,cor);
    if(p.esgotadosCor){var esg=p.esgotadosCor[cor.id]||[];
      tams.querySelectorAll("button").forEach(function(b){var t=b.textContent.trim(),off=esg.indexOf(t)>=0;
        if(b.disabled!==off){b.disabled=off;off?b.setAttribute("title","Esgotado nesta cor"):b.removeAttribute("title")}
        if(off&&b.getAttribute("aria-pressed")==="true")b.click()})}
  }

  // bolinhas de cor nos cards da vitrine
  function cards(){
    document.querySelectorAll(".lj-card").forEach(function(card){
      if(card.querySelector(".cria-card-cores"))return;
      var a=card.querySelector('a[href*="/produto/"]');if(!a)return;
      var sl=decodeURIComponent(a.getAttribute("href").split("/produto/")[1]||"").replace(/[\/?#].*$/,"");
      var p=bySlug(sl);if(!p||!p.cores||!p.cores.length)return;
      var alvo=card.querySelector(".lj-card__preco");if(!alvo)return;
      var d=document.createElement("div");d.className="cria-card-cores";d.setAttribute("aria-label",p.cores.length+" cores");
      d.innerHTML=p.cores.slice(0,7).map(function(c){return '<i style="--c:'+esc(c.hex)+'" title="'+esc(c.nome)+'"></i>'}).join("")+'<small>'+(p.cores.length>1?p.cores.length+' cores':esc(p.cores[0].nome))+'</small>';
      alvo.parentNode.insertBefore(d,alvo.nextSibling);
    });
  }

  // zoom seguindo o mouse na foto da página do produto
  if(window.matchMedia&&matchMedia("(hover:hover)").matches){
    document.addEventListener("mousemove",function(e){
      var f=e.target.closest&&e.target.closest(".lj-pd__foto");if(!f)return;var img=f.querySelector("img");if(!img)return;
      var r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
      img.style.transformOrigin=Math.max(0,Math.min(100,x))+"% "+Math.max(0,Math.min(100,y))+"%";f.classList.add("cria-zoom");
    },{passive:true});
    document.addEventListener("mouseout",function(e){var f=e.target.closest&&e.target.closest(".lj-pd__foto");
      if(f&&!f.contains(e.relatedTarget)){f.classList.remove("cria-zoom")}},{passive:true});
  }

  // aba em segundo plano: o título fica alternando para chamar a pessoa de volta
  (function(){
    var orig=null,timer=null,espera=null,k=0;
    var INICIO=8000,TROCA=4000; // espera 8s fora da aba para começar; troca a frase a cada 4s
    function msgs(){var n=0;try{(JSON.parse(localStorage.getItem("cria_sacola")||"[]")||[]).forEach(function(i){n+=i.q||1})}catch(e){}
      return n?["Volte! 🖤","Sua sacola te espera 🛍️","Não perca! 🔥"]:["Volte! 🖤","Não perca! 🔥"]}
    document.addEventListener("visibilitychange",function(){
      clearTimeout(espera);clearInterval(timer);timer=null;
      if(document.hidden){orig=document.title;k=0;
        espera=setTimeout(function(){var m=msgs();document.title=m[k++];
          timer=setInterval(function(){document.title=m[k++%m.length]},TROCA)},INICIO)}
      else{if(orig!==null)document.title=orig;orig=null}
    });
  })();

  var agendado=false;
  function varrer(){agendado=false;
    document.querySelectorAll(".lj-modal,.lj-pd").forEach(aplicar);cards()}
  function agendar(){if(!agendado){agendado=true;requestAnimationFrame(varrer)}}
  new MutationObserver(agendar).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener("cria:catalogo",agendar);

  document.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest(".cria-cores [data-cor]");if(!b)return;
    e.preventDefault();var box=b.closest(".cria-cores");sel[box.dataset.id]=b.dataset.cor;box.dataset.k="";
    var raiz=box.closest(".lj-modal,.lj-pd");if(raiz)aplicar(raiz);
  },true);
})();

// Clicar e arrastar com o mouse para deslizar a galeria "Das ruas" e os carrosséis de produtos
(function(){
  var SEL=".cria-pv__fila,.lj-carrossel";
  var st=document.createElement("style");
  st.textContent=
    "@media (hover:hover) and (pointer:fine){.cria-pv__fila,.lj-carrossel{cursor:grab}"+
    ".cria-arrastando,.cria-arrastando *{cursor:grabbing!important;user-select:none}"+
    ".cria-arrastando{scroll-snap-type:none!important;scroll-behavior:auto!important}"+
    ".cria-arrastando img{pointer-events:none}}"+
    ".cria-pv__fila{scrollbar-width:auto}"+
    ".cria-pv__fila::-webkit-scrollbar{height:10px}"+
    ".cria-pv__fila::-webkit-scrollbar-track{background:#e6e6e6;border-radius:10px}"+
    ".cria-pv__fila::-webkit-scrollbar-thumb{background:#000;border-radius:10px;cursor:grab}";
  document.head.appendChild(st);
  var el=null,x0=0,s0=0,mexeu=false,ultX=0,ultT=0,vel=0;
  document.addEventListener("pointerdown",function(e){
    if(e.pointerType!=="mouse"||e.button!==0)return;
    var alvo=e.target.closest&&e.target.closest(SEL);if(!alvo)return;
    if(e.target.closest("button,input,select,textarea"))return;
    // clique na própria barra de rolagem: deixa o navegador cuidar
    var r=alvo.getBoundingClientRect();if(e.clientY>r.top+alvo.clientHeight)return;
    el=alvo;x0=ultX=e.clientX;s0=el.scrollLeft;mexeu=false;vel=0;ultT=performance.now();
  });
  document.addEventListener("pointermove",function(e){
    if(!el)return;var dx=e.clientX-x0;
    if(!mexeu&&Math.abs(dx)<5)return;
    if(!mexeu){mexeu=true;el.classList.add("cria-arrastando");el.dispatchEvent(new Event("pointerenter"))}
    el.scrollLeft=s0-dx;var t=performance.now();vel=(e.clientX-ultX)/Math.max(1,t-ultT);ultX=e.clientX;ultT=t;
    e.preventDefault();
  });
  function soltar(){
    if(!el)return;var a=el;el=null;if(!mexeu)return;
    var ini=a.scrollLeft,alvo=ini-vel*250;a.classList.remove("cria-arrastando");a.scrollLeft=ini;
    a.scrollTo({left:alvo,behavior:"smooth"});
    // evita abrir o produto ao terminar um arraste
    var bloq=function(ev){ev.preventDefault();ev.stopPropagation()};
    a.addEventListener("click",bloq,{capture:true,once:true});setTimeout(function(){a.removeEventListener("click",bloq,true)},50);
  }
  document.addEventListener("pointerup",soltar);document.addEventListener("pointercancel",soltar);
  document.addEventListener("dragstart",function(e){if(e.target.closest&&e.target.closest(SEL))e.preventDefault()});
})();
