/* Cria — carrega o catálogo do banco antes de abrir a loja.
   Se o banco não responder (ou na prévia), a loja abre com os produtos embutidos. */
(function(){
  var SB_URL='https://tiinizmxqagupvdofkqh.supabase.co';
  var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRpaW5pem14cWFndXB2ZG9ma3FoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMzM1MTYsImV4cCI6MjExMTcwOTUxNn0.bsQHz_SXj3DnNnuETQXZH-trArmAKAC_9nQ4vpZG-No';
  var AB=new URL('../',document.currentScript.src).href;
  var H={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY};
  var foto=function(f){return /^https?:/.test(f)?f:AB+f.replace(/^\.?\//,'')};
  function comTempo(p,ms){return Promise.race([p,new Promise(function(_,r){setTimeout(function(){r(new Error('tempo'))},ms)})])}
  // volta do 404.html do GitHub Pages: ?p=produto/x vira /produto/x antes da loja abrir
  function rotaSpa(){var q=new URLSearchParams(location.search),p=q.get('p');if(p===null)return;q.delete('p');var r=q.toString();
    history.replaceState(null,'',new URL(AB).pathname+p.replace(/^\//,'')+(r?'?'+r:'')+location.hash)}
  var aberto=false;function abrir(){if(aberto)return;aberto=true;rotaSpa();import(AB+'assets/cria-logo.js')}
  var pr=Promise.all([
    fetch(SB_URL+'/rest/v1/produtos?ativo=eq.true&select=id,nome,slug,preco_centavos,preco_de_centavos,descricao,categoria,cor,fotos,tamanhos,destaques,ordem&order=ordem.asc,nome.asc',{headers:H}).then(function(r){if(!r.ok)throw r.status;return r.json()}),
    fetch(SB_URL+'/rest/v1/estoque?select=produto_id,tamanho,quantidade',{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return []})
  ]);
  comTempo(pr,4000).then(function(res){
    var prods=res[0]||[],est=res[1]||[];
    if(!prods.length)return abrir();
    // "esgotado" só passa a valer depois que o estoque for preenchido no painel
    var controla=est.some(function(e){return e.quantidade>0});
    var cat=prods.map(function(p){
      var fs=(p.fotos||[]).map(foto);
      var esg=controla?(p.tamanhos||[]).filter(function(t){var e=est.find(function(x){return x.produto_id===p.id&&x.tamanho===t});return !e||e.quantidade<=0}):[];
      return {id:p.id,slug:p.slug,nome:p.nome,preco:p.preco_centavos/100,precoDe:p.preco_de_centavos?p.preco_de_centavos/100:null,
        descricao:p.descricao||'',categoria:p.categoria||'Camisetas',tamanhos:p.tamanhos&&p.tamanhos.length?p.tamanhos:['P','M','G','GG'],
        esgotados:esg,url:'',fotos:fs,cor:p.cor||'off',destaques:p.destaques||[]};
    });
    window.__CATALOGO=cat;
    try{window.dispatchEvent(new CustomEvent('cria:catalogo',{detail:cat}))}catch(e){}
    abrir();
  }).catch(function(e){console.warn('catálogo do banco indisponível, usando o embutido',e);abrir()});
})();
