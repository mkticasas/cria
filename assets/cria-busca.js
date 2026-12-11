// Busca da loja: abre ao clicar na lupa do topo e procura nos produtos do catálogo (nome, coleção, cor, descrição)
(function(){
  var AB=new URL('../',document.currentScript.src).href;
  var norm=function(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
  var brl=function(v){return 'R$'+Number(v).toFixed(2).replace('.',',')};
  var css=document.createElement('style');
  css.textContent=
    '.cria-bs{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:none}'+
    '.cria-bs.aberta{display:block}'+
    '.cria-bs__caixa{background:#fff;max-width:760px;margin:0 auto;max-height:100%;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.3)}'+
    '@media (min-width:760px){.cria-bs__caixa{margin-top:72px;max-height:calc(100% - 144px)}}'+
    '.cria-bs__topo{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid #e5e5e5}'+
    '.cria-bs__topo svg{flex:none}'+
    '.cria-bs__campo{flex:1;border:0;outline:0;font:500 20px/1.3 Inter,system-ui,sans-serif;padding:6px 0;background:transparent;min-width:0}'+
    '.cria-bs__campo::-webkit-search-cancel-button{display:none}'+
    '.cria-bs__fechar{border:0;background:none;font-size:28px;line-height:1;cursor:pointer;padding:4px 8px;color:#000}'+
    '.cria-bs__lista{overflow:auto;padding:8px 0}'+
    '.cria-bs__item{display:flex;gap:14px;align-items:center;padding:10px 20px;color:#000;text-decoration:none}'+
    '.cria-bs__item:hover,.cria-bs__item.ativo{background:#f2f2f2}'+
    '.cria-bs__item img{width:56px;height:72px;object-fit:cover;background:linear-gradient(#b6b6b6 0 50%,#e5e8ef 50% 100%);flex:none}'+
    '.cria-bs__item img[src*="assets/produtos/"]{object-fit:contain}'+
    '.cria-bs__nome{font-weight:600;font-size:15px}'+
    '.cria-bs__meta{font-size:13px;color:#666;margin-top:2px}'+
    '.cria-bs__preco{margin-left:auto;font-weight:600;white-space:nowrap}'+
    '.cria-bs__vazio{padding:24px 20px;color:#666;font-size:15px}'+
    '.cria-bs__sug{display:flex;flex-wrap:wrap;gap:8px;padding:4px 20px 16px}'+
    '.cria-bs__sug button{border:1px solid #000;background:#fff;border-radius:999px;padding:6px 14px;font:500 13px Inter,system-ui,sans-serif;cursor:pointer}'+
    '.cria-bs__sug button:hover{background:#000;color:#fff}'+
    '.cria-bs__rotulo{padding:12px 20px 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#666}';
  document.head.appendChild(css);

  var raiz=document.createElement('div');raiz.className='cria-bs';raiz.setAttribute('role','dialog');raiz.setAttribute('aria-modal','true');raiz.setAttribute('aria-label','Buscar produtos');
  raiz.innerHTML='<div class="cria-bs__caixa"><div class="cria-bs__topo">'+
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'+
    '<input class="cria-bs__campo" type="search" placeholder="Buscar camiseta, coleção, cor…" autocomplete="off" aria-label="Buscar produtos">'+
    '<button class="cria-bs__fechar" type="button" aria-label="Fechar busca">×</button></div>'+
    '<div class="cria-bs__lista" role="listbox"></div></div>';
  var campo=raiz.querySelector('.cria-bs__campo'),lista=raiz.querySelector('.cria-bs__lista'),sel=-1,achados=[];
  var pronto=function(){if(!raiz.isConnected)document.body.appendChild(raiz)};

  var produtos=function(){return window.__CATALOGO||[]};
  var linkDe=function(p){return AB+'produto/'+p.slug};
  var irPara=function(p){
    fechar();var url=linkDe(p);
    try{history.pushState({},'',url);window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}));
      setTimeout(function(){if(!document.querySelector('.lj-pd'))location.href=url},900);}
    catch(e){location.href=url}
  };
  var itemHtml=function(p,i){
    var cores=(p.cores||[]).map(function(c){return c.nome}).join(', ');
    return '<a class="cria-bs__item" role="option" data-i="'+i+'" href="'+linkDe(p)+'">'+
      '<img src="'+(p.fotos&&p.fotos[0]||'')+'" alt="" loading="lazy">'+
      '<span><div class="cria-bs__nome">'+esc(p.nome)+'</div><div class="cria-bs__meta">'+esc(p.categoria)+(cores?' · '+esc(cores):'')+'</div></span>'+
      '<span class="cria-bs__preco">'+brl(p.preco)+'</span></a>';
  };
  var esc=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var buscar=function(){
    var q=norm(campo.value).trim(),ps=produtos();sel=-1;
    if(!q){
      var cats=[];ps.forEach(function(p){if(p.categoria&&cats.indexOf(p.categoria)<0)cats.push(p.categoria)});
      achados=ps.slice(0,6);
      lista.innerHTML=(cats.length?'<div class="cria-bs__rotulo">Coleções</div><div class="cria-bs__sug">'+cats.map(function(c){return '<button type="button" data-q="'+esc(c)+'">'+esc(c)+'</button>'}).join('')+'</div>':'')+
        (achados.length?'<div class="cria-bs__rotulo">Sugestões</div>'+achados.map(itemHtml).join(''):'<div class="cria-bs__vazio">Carregando produtos…</div>');
      return;
    }
    var termos=q.split(/\s+/);
    achados=ps.map(function(p){
      var nome=norm(p.nome),cat=norm(p.categoria),cor=norm((p.cores||[]).map(function(c){return c.nome}).join(' ')+' '+(p.cor||'')),desc=norm(p.descricao);
      var pts=0;
      for(var i=0;i<termos.length;i++){var t=termos[i],ok=false;
        if(nome.indexOf(t)>=0){pts+=nome.indexOf(t)===0?6:4;ok=true}
        if(cat.indexOf(t)>=0){pts+=3;ok=true}
        if(cor.indexOf(t)>=0){pts+=2;ok=true}
        if(desc.indexOf(t)>=0){pts+=1;ok=true}
        if(!ok)return null}
      return {p:p,pts:pts};
    }).filter(Boolean).sort(function(a,b){return b.pts-a.pts}).map(function(x){return x.p});
    lista.innerHTML=achados.length?'<div class="cria-bs__rotulo">'+achados.length+(achados.length>1?' produtos':' produto')+'</div>'+achados.map(itemHtml).join(''):
      '<div class="cria-bs__vazio">Nada encontrado para “'+esc(campo.value)+'”. Tente o nome da estampa, a coleção ou a cor.</div>';
  };
  var marcar=function(){lista.querySelectorAll('.cria-bs__item').forEach(function(a,i){a.classList.toggle('ativo',i===sel);if(i===sel)a.scrollIntoView({block:'nearest'})})};
  var abrir=function(){pronto();raiz.classList.add('aberta');document.documentElement.style.overflow='hidden';buscar();setTimeout(function(){campo.focus();campo.select()},30)};
  var fechar=function(){raiz.classList.remove('aberta');document.documentElement.style.overflow=''};

  campo.addEventListener('input',buscar);
  campo.addEventListener('keydown',function(e){
    var n=lista.querySelectorAll('.cria-bs__item').length;
    if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(n-1,sel+1);marcar()}
    else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);marcar()}
    else if(e.key==='Enter'){e.preventDefault();var p=achados[sel>=0?sel:0];if(p&&n)irPara(p)}
  });
  lista.addEventListener('click',function(e){
    var b=e.target.closest('[data-q]');if(b){campo.value=b.dataset.q;buscar();campo.focus();return}
    var a=e.target.closest('.cria-bs__item');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();irPara(achados[+a.dataset.i]);
  });
  raiz.addEventListener('click',function(e){if(e.target===raiz)fechar()});
  raiz.querySelector('.cria-bs__fechar').addEventListener('click',fechar);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&raiz.classList.contains('aberta'))fechar();
    if(e.key==='/'&&!raiz.classList.contains('aberta')&&!/input|textarea|select/i.test((e.target.tagName||''))&&!e.target.isContentEditable){e.preventDefault();abrir()}
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button[aria-label="Buscar"]');if(!b)return;
    e.preventDefault();e.stopPropagation();abrir();
  },true);
  window.addEventListener('cria:catalogo',function(){if(raiz.classList.contains('aberta'))buscar()});
})();
