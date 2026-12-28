// Link "Cria Custom" no menu (computador e celular) e no rodapé da loja. A página fica em custom/.
(function(){var URLC=new URL("../custom/",document.currentScript.src).href,t;
var por=function(){document.querySelectorAll(".lj-links,.lj-menu-mobile,.lj-foot__col").forEach(function(c){
  if(c.querySelector("[data-cria-custom]"))return;
  var ref=[].slice.call(c.querySelectorAll("a")).filter(function(a){return /\/produtos\/?$/.test(a.getAttribute("href")||"")})[0];
  if(!ref)return;
  var a=document.createElement("a");a.href=URLC;a.textContent="Cria Custom";a.setAttribute("data-cria-custom","");ref.after(a)})};
new MutationObserver(function(){if(t)return;t=requestAnimationFrame(function(){t=0;por()})}).observe(document.documentElement,{childList:true,subtree:true});por()})();
