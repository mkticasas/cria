/* Cria — seletor de cor nos produtos (modal e página do produto) + bolinhas de cor nos cards.
   A cor escolhida fica em window.__corSel[idDoProduto] e o cria-shop.js usa ao colocar na sacola. */
(function(){
  var sel=window.__corSel=window.__corSel||{};
  // depois que o cliente escolhe uma cor, a galeria mostra só a peça daquela cor (a capa do ensaio não volta até sair e entrar de novo)
  var escolheu={};
  var pecas=function(c){var f=c.fotos.filter(function(x){return /assets\/produtos\//.test(x)});return f.length?f:c.fotos};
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
    var lista=escolheu[p.id]?pecas(cor):cor.fotos;
    var mapa={};p.cores.forEach(function(c){c.fotos.forEach(function(f,k){mapa[abs(f)]=k})});
    (p.fotos||[]).forEach(function(f,k){if(!(abs(f) in mapa))mapa[abs(f)]=k});
    raiz.querySelectorAll("img").forEach(function(img){
      var k=img.dataset.criaK!==undefined?+img.dataset.criaK:mapa[abs(img.getAttribute("src"))];if(k===undefined)return;
      img.dataset.criaK=k;
      var novo=lista[k]||lista[0];if(novo&&abs(img.getAttribute("src"))!==abs(novo))img.setAttribute("src",novo);
      // cor com menos fotos: esconde as posições que sobram (miniatura e foto grande)
      var caixa=img.closest(".lj-pd__miniaturas button")||img.closest(".lj-pd__foto");
      if(caixa){var sobra=k>=lista.length;caixa.style.display=sobra?"none":"";
        if(sobra&&caixa.classList.contains("is-on")){var m=raiz.querySelector(".lj-pd__miniaturas button");if(m)m.click()}}
    });
    var mini=raiz.querySelector(".lj-pd__miniaturas");if(mini)mini.style.display=lista.length>1?"":"none";
  }

  // ao escolher uma cor, mostra a foto da peça (não a do ensaio)
  function mostrarPeca(raiz){
    setTimeout(function(){var bt=raiz.querySelector(".lj-pd__miniaturas button");if(bt&&bt.getAttribute("aria-selected")!=="true")bt.click()},60);
  }


  function aplicar(raiz){
    var inp=raiz.querySelector('[name="add_to_cart"]');if(!inp)return;
    var p=byId(inp.value);if(!p||!p.cores||!p.cores.length)return;
    var tams=raiz.querySelector(".lj-modal__tams");if(!tams)return;
    var cor=corAtual(p);
    var box=raiz.querySelector(".cria-cores");
    if(!box||box.dataset.id!==p.id){escolheu[p.id]=false;sel[p.id]=p.cores[0].id;cor=p.cores[0]}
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
    var raiz=box.closest(".lj-modal,.lj-pd");if(raiz){escolheu[box.dataset.id]=true;aplicar(raiz);mostrarPeca(raiz,box.dataset.id,b.dataset.cor)}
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

// Página do produto: uma foto por vez, com setas, miniaturas e deslizar no celular (a página não fica enorme)
(function(){
  var st=document.createElement("style");
  st.textContent=
    ".lj-pd__fotos{display:block!important;position:relative}"+
    ".lj-pd__foto{display:none!important}.lj-pd__foto.is-on{display:block!important}"+
    ".lj-pd__miniaturas{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}"+
    ".lj-pd__miniaturas button{width:64px;padding:0;border:2px solid transparent;background:none;cursor:pointer;opacity:.7;transition:opacity .15s}"+
    ".lj-pd__miniaturas button:hover{opacity:1}"+
    ".lj-pd__miniaturas button[aria-selected=true]{border-color:#000;opacity:1}"+
    "@media (min-width:768px){.lj-pd__miniaturas button{width:76px}}"+
    ".cria-gs{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.85);color:#fff;font-size:22px;line-height:44px;text-align:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.25);transition:background .15s,opacity .15s}"+
    ".cria-gs:hover{background:#000}.cria-gs--esq{left:12px}.cria-gs--dir{right:12px}"+
    ".cria-gs[hidden],.cria-gcont[hidden]{display:none}"+
    ".cria-gcont{position:absolute;left:12px;bottom:12px;z-index:3;background:rgba(0,0,0,.75);color:#fff;font:600 12px/1 Inter,system-ui,sans-serif;padding:6px 10px;border-radius:999px;pointer-events:none}";
  document.head.appendChild(st);
  var visiveis=function(g){var mini=g.querySelector(".lj-pd__miniaturas");if(!mini||mini.style.display==="none")return [];
    return [].slice.call(mini.querySelectorAll("button")).filter(function(b){return b.style.display!=="none"})};
  var atual=function(bs){for(var i=0;i<bs.length;i++)if(bs[i].getAttribute("aria-selected")==="true")return i;return 0};
  var ir=function(g,passo){var bs=visiveis(g);if(bs.length<2)return;var i=(atual(bs)+passo+bs.length)%bs.length;bs[i].click();setTimeout(function(){pintar(g)},30)};
  var pintar=function(g){var f=g.querySelector(".lj-pd__fotos");if(!f)return;var bs=visiveis(g),n=bs.length;
    f.querySelectorAll(".cria-gs").forEach(function(b){b.hidden=n<2});
    var c=f.querySelector(".cria-gcont");if(c){c.hidden=n<2;c.textContent=(atual(bs)+1)+" / "+n}};
  var montar=function(){
    document.querySelectorAll(".lj-pd__galeria").forEach(function(g){
      var f=g.querySelector(".lj-pd__fotos");if(!f)return;
      if(!f.querySelector(".cria-gs")){
        var e=document.createElement("button");e.type="button";e.className="cria-gs cria-gs--esq";e.setAttribute("aria-label","Foto anterior");e.textContent="‹";
        var d=document.createElement("button");d.type="button";d.className="cria-gs cria-gs--dir";d.setAttribute("aria-label","Próxima foto");d.textContent="›";
        var c=document.createElement("span");c.className="cria-gcont";c.setAttribute("aria-hidden","true");
        e.addEventListener("click",function(ev){ev.preventDefault();ir(g,-1)});d.addEventListener("click",function(ev){ev.preventDefault();ir(g,1)});
        f.appendChild(e);f.appendChild(d);f.appendChild(c);
        var x0=null,y0=0;
        f.addEventListener("touchstart",function(ev){var t=ev.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
        f.addEventListener("touchend",function(ev){if(x0===null)return;var t=ev.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
          if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)ir(g,dx<0?1:-1)},{passive:true});
        g.addEventListener("click",function(ev){if(ev.target.closest(".lj-pd__miniaturas button"))setTimeout(function(){pintar(g)},30)});
      }
      pintar(g);
    });
  };
  document.addEventListener("keydown",function(e){
    if(/input|textarea|select/i.test(e.target.tagName||"")||document.querySelector(".cria-bs.aberta"))return;
    var g=document.querySelector(".lj-pd__galeria");if(!g)return;
    if(e.key==="ArrowRight")ir(g,1);else if(e.key==="ArrowLeft")ir(g,-1);
  });
  var agendado=false;
  new MutationObserver(function(){if(agendado)return;agendado=true;requestAnimationFrame(function(){agendado=false;montar()})})
    .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-selected","style"]});
  montar();
})();

// Faixa em vídeo: as duas camadas (preto e branco + círculo colorido) tocam juntas, sem som, só quando estão na tela
(function(){
  var ligar=function(){
    var pal=document.querySelector(".cria-mv__palco");if(!pal||pal.dataset.vid)return;
    var vs=[].slice.call(pal.querySelectorAll("video"));if(vs.length<1)return;pal.dataset.vid="1";
    vs.forEach(function(v){v.muted=true;v.defaultMuted=true;v.setAttribute("muted","")});
    var mestre=vs[0];
    setInterval(function(){for(var i=1;i<vs.length;i++)if(Math.abs(vs[i].currentTime-mestre.currentTime)>.12)vs[i].currentTime=mestre.currentTime},1000);
    var tocar=function(on){vs.forEach(function(v){on?v.play().catch(function(){}):v.pause()})};
    if("IntersectionObserver" in window)new IntersectionObserver(function(es){tocar(es[0].isIntersecting)},{threshold:.15}).observe(pal);else tocar(true);
  };
  new MutationObserver(ligar).observe(document.documentElement,{childList:true,subtree:true});ligar();
})();
