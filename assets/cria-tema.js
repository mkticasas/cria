/* Cria — tema claro/escuro (site e painel). Escolha salva no navegador. */
(function(){
  var K='cria_tema',d=document.documentElement;
  var ler=function(){try{return localStorage.getItem(K)}catch(e){return null}};
  var gravar=function(v){try{localStorage.setItem(K,v)}catch(e){}};
  var aplicar=function(t){d.setAttribute('data-tema',t==='escuro'?'escuro':'claro')};
  aplicar(ler());

  // escuro = inverte as cores da página e "desinverte" fotos, vídeos e bolinhas de cor
  var css='html[data-tema=escuro]{filter:invert(1) hue-rotate(180deg);background:#fff}'+
    'html[data-tema=escuro] img,html[data-tema=escuro] video,html[data-tema=escuro] picture img,html[data-tema=escuro] canvas,html[data-tema=escuro] iframe,'+
    'html[data-tema=escuro] svg image,html[data-tema=escuro] [style*="background-image"],html[data-tema=escuro] [style*="background:#"],html[data-tema=escuro] [style*="background: #"],'+
    'html[data-tema=escuro] [style*="background-color"],html[data-tema=escuro] [data-tema-manter],html[data-tema=escuro] .lj-hero__html,html[data-tema=escuro] .lj-foot{filter:invert(1) hue-rotate(180deg)}'+
    'html[data-tema=escuro] img img,html[data-tema=escuro] [style*="background-image"] img,'+
    'html[data-tema=escuro] .lj-hero__html img,html[data-tema=escuro] .lj-hero__html video,html[data-tema=escuro] .lj-hero__html canvas,html[data-tema=escuro] .lj-hero__html [style*="background-image"],'+
    'html[data-tema=escuro] .lj-foot img,html[data-tema=escuro] [data-tema-manter] img{filter:none}'+
    '.cria-tema-btn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;padding:0;font:inherit}'+
    '.cria-tema-btn svg{width:18px;height:18px}'+
    '.cria-tema-hd{border:0;width:36px;height:36px;color:inherit}.cria-tema-hd svg{width:20px;height:20px}.cria-tema-flut{position:fixed;left:16px;bottom:16px;z-index:9998;background:#fff;color:#000;border-color:#000;box-shadow:0 2px 10px rgba(0,0,0,.15)}';
  var st=document.createElement('style');st.textContent=css;(document.head||d).appendChild(st);

  var lua='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var sol='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var btns=[];
  var pintar=function(){var e=d.getAttribute('data-tema')==='escuro';btns.forEach(function(b){b.innerHTML=e?sol:lua;b.title=e?'Tema claro':'Tema escuro';b.setAttribute('aria-label',b.title)})};
  var trocar=function(){var t=d.getAttribute('data-tema')==='escuro'?'claro':'escuro';aplicar(t);gravar(t);pintar()};
  var criar=function(cls){var b=document.createElement('button');b.type='button';b.className='cria-tema-btn '+(cls||'');b.onclick=trocar;btns.push(b);pintar();return b};
  window.criaTemaBotao=criar;
  var iniciar=function(){
    var alvo=document.querySelector('[data-tema-lugar]');
    if(alvo){alvo.appendChild(criar());return}
    // site: botão no topo, junto da busca/conta/sacola (o React redesenha o topo, então recoloca se sumir)
    var hb=null;
    var por=function(){var ac=document.querySelector('.lj-acoes');if(!ac)return;if(!hb)hb=criar('cria-tema-hd');if(hb.parentNode!==ac)ac.insertBefore(hb,ac.firstChild)};
    por();new MutationObserver(por).observe(document.body,{childList:true,subtree:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
