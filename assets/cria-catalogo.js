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
  var aberto=false;function abrir(){if(aberto)return;aberto=true;rotaSpa();import(AB+'assets/cria-logo.js?v=20261211e')}
  var pr=Promise.all([
    fetch(SB_URL+'/rest/v1/produtos?ativo=eq.true&select=id,nome,slug,preco_centavos,preco_de_centavos,descricao,categoria,cor,cores,fotos,tamanhos,destaques,ordem&order=ordem.asc,nome.asc',{headers:H}).then(function(r){if(!r.ok)throw r.status;return r.json()}),
    fetch(SB_URL+'/rest/v1/estoque?select=produto_id,cor,tamanho,quantidade',{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return []})
  ]);
  comTempo(pr,4000).then(function(res){
    var prods=res[0]||[],est=res[1]||[];
    if(!prods.length)return abrir();
    // "esgotado" só passa a valer depois que o estoque for preenchido no painel
    var controla=est.some(function(e){return e.quantidade>0});
    // capa com foto do ensaio -> ao passar o mouse mostra a peça (mockup), de preferência da mesma cor
    var MOCK={"bcs-01":"bege,bege-costas,cinza,cinza-costas,marinho,marinho-costas,marrom,marrom-costas,off,off-costas,preta,preta-costas,verde,verde-costas","bcs-02":"bege,bege-costas,cinza,cinza-costas,marinho,marinho-costas,marrom,marrom-costas,off,off-costas,preta,preta-costas,verde,verde-costas","bcs-03":"bege,bege-costas,cinza,cinza-costas,marinho,marinho-costas,marrom,marrom-costas,off,off-costas,preta,preta-costas,verde,verde-costas","bcs-04":"bege,bege-costas,cinza,cinza-costas,marinho,marinho-costas,marrom,marrom-costas,off,off-costas,preta,preta-costas,verde,verde-costas","bcs-05":"bege,bege-costas,cinza,cinza-costas,marinho,marinho-costas,marrom,marrom-costas,off,off-costas,preta,preta-costas,verde,verde-costas","d1-01":"bege,cinza,marinho,marrom,off,preta,verde","d1-02":"bege,cinza,marinho,marrom,off,preta,verde","d1-03":"bege,cinza,marinho,marrom,off,preta,verde","d1-04":"bege,cinza,marinho,marrom,off,preta,verde","d1-05":"bege,cinza,marinho,marrom,off,preta,verde","d2-01":"bege,cinza,marinho,marrom,off,preta,verde","d2-02":"bege,cinza,marinho,marrom,off,preta,verde","d2-03":"bege,cinza,marinho,marrom,off,preta,verde","d2-04":"bege,cinza,marinho,marrom,off,preta,verde","d2-05":"bege,cinza,marinho,marrom,off,preta,verde","d2-06":"bege,cinza,marinho,marrom,off,preta,verde","d2-07":"bege,cinza,marinho,marrom,off,preta,verde","d2-08":"bege,cinza,marinho,marrom,off,preta,verde","d3-01":"off","d3-02":"off","d3-03":"preta","d3-04":"preta","d3-05":"preta"};
    var hoverDe=function(p,cores){var c0=cores[0];if(!c0||!/assets\/ensaio\//.test(c0.fotos[0]||'')||!MOCK[p.id])return null;
      var fs=MOCK[p.id].split(',');var pega=function(n){return fs.indexOf(n)>=0?foto('assets/produtos/'+p.id+'/'+n+'.webp'):null};
      return pega(c0.id+'-costas')||pega(c0.id)||pega(fs[0])};
    var cat=prods.map(function(p){
      var fs=(p.fotos||[]).map(foto);
      var tams=p.tamanhos&&p.tamanhos.length?p.tamanhos:['P','M','G','GG'];
      var cores=(p.cores||[]).map(function(c){return {id:c.id,nome:c.nome,hex:c.hex,fotos:(c.fotos||[]).map(foto)}});
      var semEst=function(cor,t){var e=est.find(function(x){return x.produto_id===p.id&&(x.cor||'')===cor&&x.tamanho===t});return !e||e.quantidade<=0};
      var esgCor=null,esg=[];
      if(cores.length){esgCor={};cores.forEach(function(c){esgCor[c.id]=controla?tams.filter(function(t){return semEst(c.id,t)}):[]});
        esg=tams.filter(function(t){return cores.every(function(c){return esgCor[c.id].indexOf(t)>=0})});}
      else esg=controla?tams.filter(function(t){return semEst('',t)}):[];
      return {id:p.id,slug:p.slug,nome:p.nome,preco:p.preco_centavos/100,precoDe:p.preco_de_centavos?p.preco_de_centavos/100:null,
        descricao:p.descricao||'',categoria:p.categoria||'Camisetas',tamanhos:p.tamanhos&&p.tamanhos.length?p.tamanhos:['P','M','G','GG'],
        esgotados:esg,esgotadosCor:esgCor,cores:cores,url:'',fotos:fs,hover:hoverDe(p,cores),cor:p.cor||'off',destaques:p.destaques||[]};
    });
    window.__CATALOGO=cat;
    // categorias = drops, na ordem dos produtos
    var cats=[];cat.forEach(function(p){if(p.categoria&&cats.indexOf(p.categoria)<0&&p.categoria!=='Teste')cats.push(p.categoria)});
    if(cats.length){var fotoCat=function(c){var p=cat.find(function(x){return x.categoria===c});return p&&p.fotos[0]||''};
      window.__CATS=cats;window.__CATS_FOTO=cats.map(function(c){return {nome:c,foto:fotoCat(c)}});
      window.__CATS_TILES=[['Tudo',cat[0].fotos[0]]].concat(cats.map(function(c){return [c,fotoCat(c)]}));}
    try{window.dispatchEvent(new CustomEvent('cria:catalogo',{detail:cat}))}catch(e){}
    abrir();
  }).catch(function(e){console.warn('catálogo do banco indisponível, usando o embutido',e);abrir()});
})();
