/* Cria — sacola, checkout, obrigado e conta do cliente.
   Sem configuração roda em MODO DEMONSTRAÇÃO (tudo salvo só neste navegador).
   Para ligar de verdade, preencha CRIA_CONFIG abaixo. */
(function(){
const CRIA_CONFIG={
  supabaseUrl:"https://tiinizmxqagupvdofkqh.supabase.co",
  supabaseAnonKey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRpaW5pem14cWFndXB2ZG9ma3FoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMzM1MTYsImV4cCI6MjExMTcwOTUxNn0.bsQHz_SXj3DnNnuETQXZH-trArmAKAC_9nQ4vpZG-No",
  testeSemPagamento:false, // enquanto a InfinitePay não estiver ligada: pedidos vão pro painel, nada é cobrado
  googleLogin:false      // true depois de ativar o Google no Supabase Auth
};
const DEMO=!(CRIA_CONFIG.supabaseUrl&&CRIA_CONFIG.supabaseAnonKey);
const AB=new URL("../",document.currentScript.src).href;
const CDN="https://dcdn-us.mitiendanube.com/stores/008/516/662/";
const img=u=>!u?"":u.startsWith("./")?AB+u.slice(2):u.startsWith("http")?u:CDN+"products/"+u+"-640-0.webp";
let P=[{"id": "0", "nome": "Camiseta Oversized Eu Sou Cris", "preco": 149.9, "fotos": ["./assets/fotos/u-cris.jpg", "./assets/fotos/b-cris.jpg"], "slug": "oversized-eu-sou-cris"}, {"id": "381620630", "nome": "Camiseta Oversized Cria Chinelo Preta", "preco": 149.9, "fotos": ["./assets/fotos/u-chineloPreta.jpg", "./assets/fotos/b-chineloPreta.jpg"], "slug": "oversized-cria-chinelo-preta"}, {"id": "381620859", "nome": "Camiseta Oversized Cria Azul Preta", "preco": 159.9, "fotos": ["./assets/fotos/u-azulPreta.jpg", "./assets/fotos/b-azulPreta.jpg"], "slug": "oversized-cria-azul-preta"}, {"id": "381621114", "nome": "Camiseta Oversized Verde Garrafa Estampada", "preco": 159.9, "fotos": ["./assets/fotos/u-verdeEstampada.jpg", "./assets/fotos/b-verdeEstampada.jpg"], "slug": "oversized-verde-garrafa-estampada"}, {"id": "381621563", "nome": "Camiseta Oversized Cria Preta", "preco": 139.9, "fotos": ["./assets/fotos/u-preta.jpg", "./assets/fotos/b-preta.jpg"], "slug": "oversized-cria-preta"}, {"id": "381618490", "nome": "Camiseta Oversized Cria Wave Off-white", "preco": 159.9, "fotos": ["./assets/fotos/u-wave.jpg", "./assets/fotos/b-wave.jpg"], "slug": "oversized-cria-wave-off-white"}, {"id": "381619278", "nome": "Camiseta Oversized Cria Estrela Verde Garrafa", "preco": 169.9, "fotos": ["./assets/fotos/u-estrela.jpg", "./assets/fotos/b-estrela.jpg"], "slug": "oversized-cria-estrela-verde-garrafa"}, {"id": "381619830", "nome": "Camiseta Oversized Cria Gótica Off-white", "preco": 149.9, "fotos": ["./assets/fotos/u-gotica.jpg", "./assets/fotos/b-gotica.jpg"], "slug": "oversized-cria-gotica-off-white"}, {"id": "381620179", "nome": "Camiseta Oversized Desacredita Não", "preco": 149.9, "fotos": ["./assets/fotos/u-desacredita.jpg", "./assets/fotos/b-desacredita.jpg"], "slug": "oversized-desacredita-nao"}, {"id": "381620395", "nome": "Camiseta Oversized Cria Chinelo Off-white", "preco": 149.9, "fotos": ["./assets/fotos/u-chineloOff.jpg", "./assets/fotos/b-chineloOff.jpg"], "slug": "oversized-cria-chinelo-off-white"}];
let catReal=false;
const usarCat=c=>{if(c&&c.length){P=c.map(p=>({id:p.id,nome:p.nome,preco:p.preco,fotos:p.fotos,slug:p.slug,cores:p.cores||[],categoria:p.categoria||""}));catReal=true}};
/* tira da sacola peças que saíram do catálogo (senão o contador mostra item que não aparece) */
const limparCart=()=>{if(!catReal||typeof cart==="undefined")return;const n=cart.length;cart=cart.filter(i=>{const p=byId(i.id);if(!p)return false;if(i.c&&p.cores&&p.cores.length&&!p.cores.some(x=>x.id===i.c))i.c=p.cores[0].id;return true});if(cart.length!==n)salvarCart()};
usarCat(window.__CATALOGO);window.addEventListener("cria:catalogo",e=>{usarCat(e.detail);try{limparCart();pintarBadge();render()}catch(_){}});
const byId=id=>P.find(p=>p.id===String(id));
const brl=c=>"R$ "+(c/100).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const st={get:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const WA="5517988334343";
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
/* Frete de exemplo até o Melhor Envio ser integrado */
const FRETES=[{id:"pac",nome:"Econômico",prazo:"6 a 10 dias úteis",centavos:2490},{id:"sedex",nome:"Expresso",prazo:"2 a 4 dias úteis",centavos:3990}];

/* ---------- estado ---------- */
let cart=st.get("cria_sacola",[]);
let user=null;          // {id,email,nome,whatsapp,cpf}
let sb=null;            // cliente supabase
let checkoutData=st.get("cria_checkout",{});
const qtdTotal=()=>cart.reduce((s,i)=>s+i.q,0);
const subtotal=()=>cart.reduce((s,i)=>{const p=byId(i.id);return s+(p?Math.round(p.preco*100)*i.q:0)},0);

const salvarCart=()=>{st.set("cria_sacola",cart);pintarBadge();if(user&&sb)sb.from("sacolas").upsert({user_id:user.id,itens:cart,atualizado_em:new Date().toISOString()}).then(()=>{})};
const corDe=(p,c)=>(p&&p.cores&&p.cores.length)?(p.cores.find(x=>x.id===c)||p.cores[0]):null;
const fotoItem=(p,i)=>{const c=corDe(p,i.c);return c&&c.fotos[0]?c.fotos[0]:(p.fotos[1]||p.fotos[0])};
const add=(id,t,q,c)=>{const p=byId(id);if(!p)return false;c=c||(p.cores&&p.cores.length?((window.__corSel||{})[p.id]||p.cores[0].id):"");const i=cart.find(x=>x.id===p.id&&x.t===t&&(x.c||"")===c);i?i.q=Math.min(10,i.q+q):cart.push(c?{id:p.id,t,q,c}:{id:p.id,t,q});salvarCart();return true};

/* ---------- Supabase (só quando configurado) ---------- */
const carregarSupabase=()=>new Promise((ok,erro)=>{if(window.supabase)return ok();const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";s.onload=ok;s.onerror=erro;document.head.appendChild(s)});
/* link de "redefinir senha": guarda já no carregamento (antes de o Supabase limpar o endereço) */
const VEIO_RECUPERAR=/type=recovery|nova-senha/.test(location.hash+location.search);
const iniciarAuth=async()=>{
  if(DEMO){user=st.get("cria_demo_user",null);return}
  try{await carregarSupabase();sb=window.supabase.createClient(CRIA_CONFIG.supabaseUrl,CRIA_CONFIG.supabaseAnonKey);
    carregarKit();
    const {data}=await sb.auth.getSession();if(data.session)await aoEntrar(data.session.user);
    if(VEIO_RECUPERAR&&data.session){history.replaceState(null,"",location.pathname);setTimeout(()=>abrir("nova-senha"),0)}
    /* nada de await do supabase aqui dentro: trava a sessão (deadlock do supabase-js) */
    sb.auth.onAuthStateChange((ev,ses)=>{setTimeout(()=>{if(ev==="SIGNED_IN"&&ses&&ses.user.id!==user?.id)aoEntrar(ses.user);if(ev==="SIGNED_OUT"){user=null;render()}if(ev==="PASSWORD_RECOVERY")abrir("nova-senha")},0)});
  }catch(e){console.warn("Supabase indisponível",e)}
};
const aoEntrar=async(u)=>{
  const {data:perfil}=await sb.from("perfis").select("*").eq("id",u.id).maybeSingle();
  user={id:u.id,email:u.email,nome:perfil?.nome||u.user_metadata?.nome||"",whatsapp:perfil?.whatsapp||"",cpf:perfil?.cpf||""};
  const {data:sac}=await sb.from("sacolas").select("itens").eq("user_id",u.id).maybeSingle();
  /* junta a sacola do navegador com a do perfil */
  (sac?.itens||[]).forEach(i=>{const j=cart.find(x=>x.id===i.id&&x.t===i.t&&(x.c||"")===(i.c||""));j?j.q=Math.min(10,Math.max(j.q,i.q)):cart.push(i)});
  limparCart();salvarCart();render();
};

/* ---------- CSS ---------- */
const CSS=`
.cs-badge{position:relative}
.cs-badge[data-n]:not([data-n="0"])::after{content:attr(data-n);position:absolute;top:2px;right:0;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#000;color:#fff;font:700 11px/18px Inter,sans-serif;text-align:center}
.cs-ov{position:fixed;inset:0;background:#0007;z-index:2000;opacity:0;pointer-events:none;transition:opacity .25s}
.cs-ov.on{opacity:1;pointer-events:auto}
.cs-dr{position:fixed;top:0;right:0;height:100%;width:min(440px,100%);background:#fff;z-index:2001;transform:translateX(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;font:15px/1.5 Inter,system-ui,sans-serif;color:#111}
.cs-dr.on{transform:none}
.cs-pg{position:fixed;inset:0;background:#fff;z-index:2002;overflow-y:auto;display:none;font:15px/1.5 Inter,system-ui,sans-serif;color:#111}
.cs-pg.on{display:block}
.cs-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;border-bottom:1px solid #e6e6e6;position:sticky;top:0;background:#fff;z-index:2}
.cs-top h2,.cs-h1{font:400 26px/1 Anton,Impact,sans-serif;text-transform:uppercase;margin:0;letter-spacing:.01em}
.cs-h1{font-size:clamp(30px,4vw,44px);margin:0 0 6px}
.cs-x{width:44px;height:44px;border-radius:50%;border:1px solid #ddd;background:#fff;font-size:20px;cursor:pointer;color:#111}
.cs-logo{font:800 22px Inter,sans-serif;letter-spacing:-.03em;color:#111;text-decoration:none}
.cs-body{flex:1;overflow-y:auto;padding:6px 18px}
.cs-it{display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:12px;padding:14px 0;border-bottom:1px solid #eee;align-items:start}
.cs-it img{width:72px;aspect-ratio:3/4;object-fit:cover;background:#f2f2f2;display:block}
.cs-it h4{margin:0;font-size:14px;font-weight:600;line-height:1.3}
.cs-it small{display:block;color:#666;font-size:12px;margin-top:2px}
.cs-qt{display:inline-flex;align-items:center;border:1px solid #bbb;margin-top:8px}
.cs-qt button{width:34px;height:34px;border:0;background:none;font-size:16px;cursor:pointer;color:#111}
.cs-qt span{min-width:22px;text-align:center;font-weight:700;font-size:14px}
.cs-rm{background:none;border:0;padding:4px 0;margin-left:10px;color:#666;text-decoration:underline;font-size:12px;cursor:pointer}
.cs-foot{border-top:1px solid #e6e6e6;padding:16px 18px;display:grid;gap:10px}
.cs-row{display:flex;justify-content:space-between;gap:10px;font-size:14px}
.cs-row.t{font-size:18px;font-weight:800}
.cs-note{font-size:12px;color:#666;margin:0}
.cs-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 20px;border:2px solid #000;background:#000;color:#fff;font:400 18px Anton,Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;text-decoration:none;width:100%}
.cs-btn:hover{background:#222}
.cs-btn.out{background:#fff;color:#000}
.cs-btn.out:hover{background:#f2f2f2}
.cs-btn[disabled]{opacity:.5;cursor:progress}
.cs-link{background:none;border:0;padding:0;color:#111;text-decoration:underline;font:inherit;cursor:pointer}
.cs-vazio{text-align:center;padding:50px 10px;color:#666}
.cs-wrap{max-width:1080px;margin:0 auto;padding:26px 18px 70px}
.cs-grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:36px;align-items:start}
@media(max-width:860px){.cs-grid{grid-template-columns:1fr}.cs-resumo{order:-1}}
.cs-sec{border:1px solid #e6e6e6;padding:20px;margin-bottom:14px}
.cs-sec h3{margin:0 0 14px;font:400 20px Anton,Impact,sans-serif;text-transform:uppercase;display:flex;gap:10px;align-items:center}
.cs-sec h3 i{font-style:normal;width:26px;height:26px;border-radius:50%;background:#000;color:#fff;display:grid;place-items:center;font:700 13px Inter,sans-serif}
.cs-f{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px 12px}
.cs-f label{display:grid;gap:4px;font-size:13px;font-weight:600;grid-column:span 6}
.cs-f label.s3{grid-column:span 3}.cs-f label.s2{grid-column:span 2}.cs-f label.s4{grid-column:span 4}
@media(max-width:560px){.cs-f label.s3,.cs-f label.s2,.cs-f label.s4{grid-column:span 6}}
.cs-f input,.cs-f select{height:46px;border:1px solid #bbb;padding:0 12px;font:16px Inter,sans-serif;color:#111;background:#fff;border-radius:0;width:100%}
.cs-f input:focus,.cs-f select:focus{outline:2px solid #000;outline-offset:-1px}
.cs-f input[aria-invalid=true]{border-color:#c0261a}
.cs-err{color:#c0261a;font-size:12px;font-weight:600;min-height:0}
.cs-opt{display:flex;gap:12px;align-items:center;border:1px solid #bbb;padding:14px;cursor:pointer;margin-top:8px}
.cs-opt input{width:20px;height:20px;accent-color:#000;flex:none}
.cs-opt.on{border:2px solid #000;padding:13px}
.cs-opt b{display:block}
.cs-opt small{color:#666}
.cs-opt .v{margin-left:auto;font-weight:800;white-space:nowrap}
.cs-tag{display:inline-block;background:#000;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;margin-left:6px;vertical-align:2px}
.cs-resumo{border:1px solid #e6e6e6;padding:18px;position:sticky;top:84px}
.cs-kit{margin:8px 0 0;font-size:13px;color:#555;background:#fff7e0;border:1px dashed #d9a400;padding:8px 10px;border-radius:4px}.cs-kit.ok{background:#f2faf5;border-color:#0a7a3d;color:#0a7a3d}
.cs-kit-pd{margin:0 0 10px;font:600 13px Inter,sans-serif;background:#0b0b0b;color:#fff;padding:9px 12px;letter-spacing:.02em}
.cs-cupom{margin-top:14px;padding-top:14px;border-top:1px solid #e6e6e6}
.cs-cupom.on{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;align-items:center;background:#f2faf5;border:1px dashed #0a7a3d;padding:10px 12px;border-radius:4px;font-size:14px}
.cs-cupom-l{display:flex;gap:8px}.cs-cupom-l input{flex:1;min-width:0;height:42px;border:1px solid #cfcfcf;padding:0 10px;font:600 14px Inter,sans-serif;text-transform:uppercase;letter-spacing:.04em}
.cs-btn-sm{width:auto;height:42px;padding:0 16px;margin:0;font-size:13px}
.cs-resumo .cs-it{grid-template-columns:56px minmax(0,1fr) auto;padding:10px 0}
.cs-resumo .cs-it img{width:56px}
.cs-demo{background:#fff6d6;border:1px solid #e8d38a;padding:10px 14px;font-size:13px;margin-bottom:16px}
.cs-ok{width:64px;height:64px;border-radius:50%;background:#000;color:#fff;display:grid;place-items:center;font-size:30px;margin-bottom:16px}
.cs-card{max-width:440px;margin:0 auto;padding:34px 18px 60px}
.cs-card p{color:#555}
.cs-sep{display:flex;align-items:center;gap:10px;color:#888;font-size:12px;margin:16px 0}
.cs-sep::before,.cs-sep::after{content:"";flex:1;height:1px;background:#e6e6e6}
.cs-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 20px}
.cs-tabs button{border:1px solid #bbb;background:#fff;padding:0 16px;min-height:40px;font:600 14px Inter,sans-serif;cursor:pointer;color:#111}
.cs-tabs button[aria-current=true]{background:#000;color:#fff;border-color:#000}
.cs-ped{border:1px solid #e6e6e6;padding:14px 16px;margin-bottom:10px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;cursor:pointer;background:#fff;text-align:left;width:100%;font:inherit;color:#111}
.cs-ped:hover{border-color:#000}
.cs-st{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border:1px solid #000}
.cs-st.pago{background:#000;color:#fff}
.cs-info h3{font:400 20px Anton,Impact,sans-serif;text-transform:uppercase;margin:26px 0 8px}.cs-info p,.cs-info li{color:#333;line-height:1.6}.cs-info ul,.cs-info ol{padding-left:20px}.cs-info ul{list-style:disc}.cs-info ol{list-style:decimal}.cs-info li{margin:4px 0}.cs-info a{color:#000}
.cs-tab{width:100%;border-collapse:collapse;margin:10px 0}.cs-tab th,.cs-tab td{border:1px solid #ddd;padding:10px;text-align:center}.cs-tab th{background:#f5f5f5;font-size:13px}
.cs-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,140%);background:#000;color:#fff;padding:12px 18px;font:600 14px Inter,sans-serif;z-index:2100;transition:transform .3s;visibility:hidden}
.cs-toast.on{transform:translate(-50%,0);visibility:visible}
@media (prefers-reduced-motion:reduce){.cs-dr,.cs-ov,.cs-toast{transition:none}}
`;

/* ---------- casca ---------- */
let ov,dr,pg,toastEl,ultimoFoco=null;
const montarCasca=()=>{
  if(document.getElementById("cs-css"))return;
  const s=document.createElement("style");s.id="cs-css";s.textContent=CSS;document.head.appendChild(s);
  ov=document.createElement("div");ov.className="cs-ov";
  dr=document.createElement("aside");dr.className="cs-dr";dr.setAttribute("role","dialog");dr.setAttribute("aria-modal","true");dr.setAttribute("aria-label","Sacola");dr.setAttribute("aria-hidden","true");
  pg=document.createElement("div");pg.className="cs-pg";pg.setAttribute("role","dialog");pg.setAttribute("aria-modal","true");
  toastEl=document.createElement("div");toastEl.className="cs-toast";toastEl.setAttribute("role","status");
  document.body.append(ov,dr,pg,toastEl);
  ov.addEventListener("click",()=>fechar());
};
let tt;const toast=m=>{toastEl.textContent=m;toastEl.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove("on"),2600)};

/* ---------- navegação por hash ---------- */
const VIEWS=["sacola","checkout","obrigado","entrar","criar-conta","esqueci","nova-senha","conta","pedidos","trocas","frete","tamanhos","faq","privacidade","termos"];
let view=null,param=null;
const abrir=(v,p)=>{location.hash=v+(p?"-"+p:"")};
const fechar=()=>{if(location.hash)history.pushState("",document.title,location.pathname+location.search);rota()};
const rota=()=>{
  const h=decodeURIComponent(location.hash.slice(1));
  const v=VIEWS.find(x=>h===x||h.startsWith(x+"-"));
  const antes=view;view=v||null;param=v&&h.length>v.length?h.slice(v.length+1):null;
  if(view&&!antes)ultimoFoco=document.activeElement;
  render();
  if(!view&&antes&&ultimoFoco)try{ultimoFoco.focus()}catch(e){}
};
window.addEventListener("hashchange",rota);

/* ---------- páginas institucionais ---------- */
const EMPRESA={
  nome:"cria.",
  razao:"Cria Vinte Comercial Ltda",
  cnpj:"70.911.417/0001-91",
  endereco:"Rua Rubião Júnior, 2336 · São José do Rio Preto/SP",
  email:"",            // e-mail de atendimento — PREENCHER
  whatsapp:"(17) 98833-4343",
  horario:"segunda a sexta, das 9h às 18h",
  prazoTroca:30,       // dias para troca de tamanho/modelo
  freteTroca:"a primeira troca tem frete por nossa conta; a partir da segunda, o frete é do cliente",
  postagem:"até 2 dias úteis após a confirmação do pagamento"
};
window.CRIA_EMPRESA=EMPRESA;
const falta=v=>v||'<mark style="background:#fff3c4;padding:0 4px">a definir</mark>';
const INFO={
 trocas:["Trocas e devoluções",()=>`
  <h3>Arrependimento (devolução)</h3>
  <p>Comprou e não curtiu? Você tem <b>7 dias corridos</b> a partir do recebimento para desistir da compra, como garante o Código de Defesa do Consumidor (art. 49). Devolvemos <b>100% do valor pago, incluindo o frete</b>, e o envio da devolução é por nossa conta.</p>
  <h3>Troca de tamanho ou modelo</h3>
  <p>Você pode trocar em até <b>${EMPRESA.prazoTroca} dias</b> após o recebimento. Sobre o frete: ${EMPRESA.freteTroca}.</p>
  <h3>Condições</h3>
  <ul><li>Peça sem uso, sem lavagem, sem cheiro (perfume, cigarro) e com a etiqueta.</li><li>Na mesma embalagem ou em uma que proteja bem a peça.</li><li>Peças com defeito de fabricação: troca ou reembolso a qualquer momento dentro de 90 dias, com frete por nossa conta.</li></ul>
  <h3>Como pedir</h3>
  <ol><li>Chame no WhatsApp ${EMPRESA.whatsapp} com o número do pedido.</li><li>Enviamos o código de postagem ou combinamos a retirada.</li><li>Quando a peça chegar e for conferida, enviamos a nova ou fazemos o reembolso em até 7 dias úteis, no mesmo meio de pagamento.</li></ol>`],
 frete:["Frete e prazos",()=>`
  <p>Enviamos para todo o Brasil pelos Correios e transportadoras parceiras. O valor e o prazo aparecem no checkout, calculados pelo seu CEP.</p>
  <h3>Prazo total</h3>
  <p>O prazo de entrega começa a contar depois da postagem. Postamos ${EMPRESA.postagem}. Pagamento por Pix é aprovado na hora; cartão, normalmente em poucos minutos.</p>
  <h3>Rastreio</h3>
  <p>Quando o pedido sai, você recebe o código de rastreio no WhatsApp e ele aparece em <a href="#pedidos">Meus pedidos</a>.</p>
  <h3>Problemas na entrega</h3>
  <p>Endereço incompleto ou ausência no local podem fazer o pacote voltar. Se isso acontecer, chama a gente que resolvemos o reenvio. Pacote extraviado ou danificado é por nossa conta.</p>`],
 tamanhos:["Guia de tamanhos",()=>`
  <p>Nossa modelagem é <b>oversized</b>: ombro caído, corpo amplo e comprimento maior. Se você gosta de um caimento mais justo, pegue <b>um tamanho abaixo</b> do que você usa.</p>
  <div style="overflow-x:auto"><table class="cs-tab"><thead><tr><th>Tamanho</th><th>Largura (cm)</th><th>Comprimento (cm)</th><th>Manga (cm)</th></tr></thead><tbody>
  ${["P","M","G","GG"].map(t=>`<tr><td><b>${t}</b></td><td>${falta("")}</td><td>${falta("")}</td><td>${falta("")}</td></tr>`).join("")}</tbody></table></div>
  <h3>Como medir</h3><p>Estenda uma camiseta sua que veste bem numa mesa. <b>Largura</b>: de uma axila à outra. <b>Comprimento</b>: do ponto mais alto do ombro até a barra. Compare com a tabela.</p>
  <p>Ficou na dúvida? Manda suas medidas no WhatsApp ${EMPRESA.whatsapp} que a gente indica.</p>`],
 faq:["Perguntas frequentes",()=>`
  <h3>Quais as formas de pagamento?</h3><p>Pix (aprovação na hora) e cartão de crédito em até 12x. O pagamento é feito no ambiente seguro da InfinitePay.</p>
  <h3>Preciso criar conta?</h3><p>Não. Dá para comprar sem cadastro. Com conta, sua sacola fica salva e você acompanha os pedidos de qualquer aparelho.</p>
  <h3>Quanto tempo demora para chegar?</h3><p>Veja <a href="#frete">Frete e prazos</a>. O prazo da sua região aparece no checkout.</p>
  <h3>Errei o tamanho, e agora?</h3><p>Sem stress: troca em até ${EMPRESA.prazoTroca} dias. Veja <a href="#trocas">Trocas e devoluções</a>.</p>
  <h3>Como cuidar da peça?</h3><p>Lave do avesso, em água fria, sem secadora e sem alvejante. Passe do avesso, sem ferro direto na estampa.</p>
  <h3>Vocês têm loja física?</h3><p>Sim! Nossa loja fica na ${EMPRESA.endereco}. Você pode retirar seu pedido do site lá; chame no WhatsApp ${EMPRESA.whatsapp} para combinar.</p>`],
 privacidade:["Política de privacidade",()=>`
  <p>Esta política explica como a ${EMPRESA.nome} trata seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
  <h3>Quem somos</h3><p>${falta(EMPRESA.razao)}, CNPJ ${falta(EMPRESA.cnpj)}, ${EMPRESA.endereco}. Contato do responsável pelos dados: ${falta(EMPRESA.email)} ou WhatsApp ${EMPRESA.whatsapp}.</p>
  <h3>Quais dados coletamos e por quê</h3><ul>
   <li><b>Nome, e-mail, WhatsApp e endereço</b>: para entregar o pedido e falar com você sobre ele.</li>
   <li><b>CPF</b>: exigido para emitir a nota fiscal e pelas transportadoras.</li>
   <li><b>Dados da conta</b> (e-mail e senha criptografada): para você acessar pedidos e sacola.</li>
   <li><b>Dados de pagamento</b>: não ficam com a gente. São processados pela InfinitePay; recebemos só a confirmação.</li></ul>
  <h3>Com quem compartilhamos</h3><p>Só com quem precisa para o pedido acontecer: processador de pagamento (InfinitePay), transportadoras e Correios, e o serviço que hospeda nosso banco de dados (Supabase). Não vendemos seus dados.</p>
  <h3>Armazenamento no navegador</h3><p>Guardamos no seu navegador a sacola e o login, para o site funcionar. Não usamos cookies de rastreamento de terceiros.</p>
  <h3>Por quanto tempo</h3><p>Dados de pedidos ficam guardados pelo prazo exigido pela legislação fiscal (5 anos). Dados de conta, até você pedir a exclusão.</p>
  <h3>Seus direitos</h3><p>Você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados a qualquer momento pelo e-mail ou WhatsApp acima.</p>`],
 termos:["Termos de uso",()=>`
  <p>Ao comprar na ${EMPRESA.nome} você concorda com estes termos.</p>
  <h3>Preços e estoque</h3><p>Os preços valem para compras pelo site e podem mudar sem aviso. O pedido só é confirmado depois da aprovação do pagamento; se a peça esgotar nesse meio-tempo, devolvemos 100% do valor.</p>
  <h3>Imagens</h3><p>As cores podem variar um pouco conforme a tela do seu aparelho.</p>
  <h3>Trocas, devoluções e entrega</h3><p>Seguem as regras de <a href="#trocas">Trocas e devoluções</a> e <a href="#frete">Frete e prazos</a>.</p>
  <h3>Propriedade da marca</h3><p>A marca, as estampas e as fotos são da ${EMPRESA.nome} e não podem ser usadas sem autorização.</p>
  <h3>Empresa</h3><p>${falta(EMPRESA.razao)} · CNPJ ${falta(EMPRESA.cnpj)} · ${EMPRESA.endereco}</p>`]
};
const renderInfo=k=>{const [t,f]=INFO[k];
  pg.innerHTML=topoPg(t)+`<div class="cs-wrap cs-info" style="max-width:760px"><h1 class="cs-h1">${t}</h1>${f()}
  <div class="cs-sec" style="margin-top:28px"><b>Ficou alguma dúvida?</b><p style="margin:6px 0 12px">Fala com a gente no WhatsApp, ${EMPRESA.horario}.</p><a class="cs-btn" style="max-width:320px" href="${esc(wa("Olá! Tenho uma dúvida sobre "+t.toLowerCase()+"."))}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div></div>`};

/* ---------- render ---------- */
const topoPg=(titulo)=>`<div class="cs-top"><a class="cs-logo" href="#" data-cs-fechar aria-label="Voltar para a loja">cria.</a><strong style="font-size:13px;color:#666">${esc(titulo)}</strong><button class="cs-x" type="button" data-cs-fechar aria-label="Fechar">×</button></div>`;
const demoAviso=()=>DEMO?`<div class="cs-demo"><b>Modo demonstração.</b> Nada é cobrado e os dados ficam só neste navegador. Vira compra de verdade quando o pagamento for ligado.</div>`:CRIA_CONFIG.testeSemPagamento?`<div class="cs-demo"><b>Loja em teste.</b> O pedido é registrado, mas nenhum pagamento é cobrado ainda.</div>`:"";
const itemHtml=(i,idx,edit)=>{const p=byId(i.id);if(!p)return"";return `<div class="cs-it"><img src="${esc(img(fotoItem(p,i)))}" alt=""><div><h4>${esc(p.nome)}</h4><small>${corDe(p,i.c)?esc(corDe(p,i.c).nome)+" · ":""}Tamanho ${esc(i.t)}${edit?"":` · ${i.q}x`}</small>${edit?`<div><span class="cs-qt"><button type="button" data-cs-q="-1" data-i="${idx}" aria-label="Diminuir">−</button><span>${i.q}</span><button type="button" data-cs-q="1" data-i="${idx}" aria-label="Aumentar">+</button></span><button class="cs-rm" type="button" data-cs-rm="${idx}">Remover</button></div>`:""}</div><strong style="white-space:nowrap;font-size:14px">${brl(Math.round(p.preco*100)*i.q)}</strong></div>`};

const renderSacola=()=>{
  const n=qtdTotal();
  dr.innerHTML=`<div class="cs-top"><h2>Sacola${n?` (${n})`:""}</h2><button class="cs-x" type="button" data-cs-fechar aria-label="Fechar sacola">×</button></div>
  <div class="cs-body">${cart.length?cart.map((i,k)=>itemHtml(i,k,true)).join(""):`<div class="cs-vazio"><p>Sua sacola está vazia.</p><button class="cs-btn out" type="button" data-cs-fechar>Ver produtos</button></div>`}</div>
  ${cart.length?`<div class="cs-foot">${kitInfo().desc?`<div class="cs-row"><span>Subtotal</span><span>${brl(subtotal())}</span></div><div class="cs-row" style="color:#0a7a3d"><span>Desconto kit</span><span>−${brl(kitInfo().desc)}</span></div>`:""}<div class="cs-row t"><span>${kitInfo().desc?"Total das peças":"Subtotal"}</span><span>${brl(subtotal()-kitInfo().desc)}</span></div>${kitNota()}<p class="cs-note">Frete calculado no próximo passo. Pix ou cartão em até 12x.</p>
  <button class="cs-btn" type="button" data-cs-ir="checkout">Finalizar compra</button><button class="cs-btn out" type="button" data-cs-fechar>Continuar comprando</button>
  ${user?`<p class="cs-note">Sacola salva na sua conta.</p>`:`<p class="cs-note"><button class="cs-link" type="button" data-cs-ir="entrar">Entre</button> para salvar a sacola no seu perfil.</p>`}</div>`:""}`;
};


/* ---------- frete (Melhor Envio via cotar-frete) ---------- */
let cot={key:"",opcoes:null,carregando:false,erro:""};
const opcoesFrete=()=>DEMO?FRETES:(cot.opcoes||[]);
const freteSel=d=>{const o=opcoesFrete();return o.find(f=>f.id===d.frete)||o[0]||null};
const fretesHtml=d=>{
  if(!DEMO&&cot.carregando)return `<p class="cs-note">Calculando o frete…</p>`;
  if(!DEMO&&cot.erro==="falha")return `<p class="cs-note">Não foi possível calcular o frete agora. <button class="cs-link" type="button" id="cs-recotar">Tentar de novo</button></p>`;
  const o=opcoesFrete();
  if(!o.length)return `<p class="cs-note">${cot.erro==="sem_opcoes"?"Não encontramos entrega para esse CEP. Chame a gente no WhatsApp.":"Digite o CEP para ver as opções de entrega."}</p>`;
  const sel=freteSel(d);
  return o.map(f=>`<label class="cs-opt${sel&&sel.id===f.id?" on":""}"><input type="radio" name="frete" value="${esc(f.id)}" ${sel&&sel.id===f.id?"checked":""}><span><b>${esc(f.nome)}</b><small>${esc(f.prazo)}</small></span><span class="v">${f.centavos?brl(f.centavos):"Grátis"}</span></label>`).join("");
};
const pintarFrete=()=>{
  const f=pg.querySelector("#cs-ck");if(!f)return;
  const d=Object.assign({},checkoutData,Object.fromEntries(new FormData(f)));
  const box=pg.querySelector("#cs-fretes");if(box)box.innerHTML=fretesHtml(d);
  const fr=freteSel(d);const a=pg.querySelector(".cs-resumo");if(a)a.outerHTML=resumoHtml(fr);
  const b=pg.querySelector("#cs-pagar");if(b&&!b.disabled)b.textContent="Pagar "+brl(totalCom(fr));
};
const cotarFrete=async cep=>{
  if(DEMO)return;cep=(cep||"").replace(/\D/g,"");if(cep.length!==8)return;
  if(!sb){setTimeout(()=>cotarFrete(cep),600);return}
  const key=cep+"|"+cart.map(i=>i.id+"x"+i.q).join(",");
  if(key===cot.key&&(cot.opcoes||cot.carregando))return;
  cot={key,opcoes:null,carregando:true,erro:""};pintarFrete();
  try{const {data,error}=await sb.functions.invoke("cotar-frete",{body:{cep,itens:cart.map(i=>({produto_id:i.id,quantidade:i.q}))}});
    if(cot.key!==key)return;if(error)throw error;cot={key,opcoes:data.opcoes||[],carregando:false,erro:data.erro||""};
  }catch(e){if(cot.key!==key)return;cot={key:"",opcoes:null,carregando:false,erro:"falha"}}
  pintarFrete();
};

/* ---------- cupom ---------- */
let cupom=st.get("cria_cupom",null),cupomMsg="",cupomCarregando=false;
// link de influenciador: ?cupom=CODIGO já deixa o cupom aplicado
try{const q=new URLSearchParams(location.search).get("cupom");if(q){cupom={codigo:q.trim().toUpperCase(),pendente:true};st.set("cria_cupom",cupom)}}catch(e){}
const descCupom=()=>{if(!cupom||cupom.pendente)return 0;const s=subtotal();if(s<(cupom.minimo||0))return 0;
  const d=cupom.tipo==="percentual"?Math.round(s*cupom.valor/100):Math.min(cupom.valor,s);return Math.max(0,Math.min(d,s-100))};
/* ---------- kits: regras do painel (% off ou preço fixo, por linha ou todas) ---------- */
let KIT=null;
const normKit=f=>{const tipo=f.tipo==="fixo"?"fixo":"pct";const valor=+(f.valor!=null?f.valor:f.pct);return {qtd:+f.qtd,categoria:f.categoria||null,tipo,valor}};
const carregarKit=async()=>{try{const {data}=await sb.from("kits_config").select("ativo,faixas").eq("id",1).maybeSingle();
  const fx=data&&data.ativo&&Array.isArray(data.faixas)?data.faixas.map(normKit).filter(f=>f.qtd>1&&f.valor>0):[];
  KIT=fx.length?{faixas:fx.sort((a,b)=>a.qtd-b.qtd)}:null;selosKit();if(view==="sacola")renderSacola()}catch(e){}};
// mesmo cálculo do servidor (criar-pagamento)
const calcKit=(units,regras)=>{let desc=0;const usados=new Set(),aplic=[];
  const fixas=regras.filter(r=>r.tipo==="fixo"),pcts=regras.filter(r=>r.tipo==="pct");
  const cats=[...new Set(fixas.map(r=>r.categoria))].sort((a,b)=>(a===null)-(b===null));
  cats.forEach(cat=>{const livres=units.map((u,k)=>k).filter(k=>!usados.has(k)&&(cat===null||units[k].cat===cat)).sort((a,b)=>units[b].preco-units[a].preco);
    const r=fixas.filter(x=>x.categoria===cat&&x.qtd<=livres.length).sort((a,b)=>b.qtd-a.qtd)[0];if(!r)return;
    const pega=livres.slice(0,r.qtd),soma=pega.reduce((t,k)=>t+units[k].preco,0),d=soma-Math.round(r.valor);
    if(d>0){desc+=d;pega.forEach(k=>usados.add(k));aplic.push(r)}});
  const g={};units.forEach((u,k)=>{if(usados.has(k))return;const temCat=pcts.some(r=>r.categoria&&r.categoria===u.cat);const ch=temCat?"c:"+u.cat:"p:"+u.preco;(g[ch]=g[ch]||{cat:temCat?u.cat:null,n:0,soma:0});g[ch].n++;g[ch].soma+=u.preco});
  Object.values(g).forEach(x=>{const r=pcts.filter(y=>y.categoria===x.cat&&y.qtd<=x.n).sort((a,b)=>b.qtd-a.qtd)[0];if(r){desc+=Math.round(x.soma*r.valor/100);aplic.push(r)}});
  return {desc,aplic}};
const kitUnits=()=>{const u=[];cart.forEach(i=>{const p=byId(i.id);if(!p)return;for(let n=0;n<i.q;n++)u.push({preco:Math.round(p.preco*100),cat:p.categoria||""})});return u};
const regraTxt=r=>`Leve ${r.qtd}${r.categoria?" "+r.categoria:""}${r.tipo==="fixo"?` por ${brl(r.valor)}`:`: ${r.valor}% off`}`;
const kitInfo=()=>{if(!KIT)return {desc:0};const units=kitUnits(),{desc,aplic}=calcKit(units,KIT.faixas);
  let prox=null;KIT.faixas.forEach(r=>{const n=units.filter(u=>r.categoria?u.cat===r.categoria:true).length;
    if(r.qtd>n&&n>0&&!aplic.includes(r)&&(!prox||r.qtd-n<prox.faltam))prox={faltam:r.qtd-n,r}});
  return {desc,aplic,prox,melhor:aplic[0]||null}};
const cupomVence=()=>descCupom()>0&&descCupom()>=kitInfo().desc;
const desconto=()=>{const s=subtotal();return Math.max(0,Math.min(Math.max(descCupom(),kitInfo().desc),s-100))};
const descRotulo=()=>cupomVence()?`Desconto (${esc(cupom.codigo)})`:"Desconto kit";
const kitNota=()=>{if(!KIT)return"";const k=kitInfo();
  if(k.desc)return `<p class="cs-kit ok">Kit aplicado: <b>${k.aplic.map(r=>esc(regraTxt(r))).join(" + ")}</b>.</p>`;
  if(k.prox)return `<p class="cs-kit">Adicione mais ${k.prox.faltam} peça${k.prox.faltam>1?"s":""} e ganhe: <b>${esc(regraTxt(k.prox.r))}</b>.</p>`;
  return ""};
/* selo na página do produto: só as regras que valem para a linha do produto */
const selosKit=()=>{document.querySelectorAll(".cs-kit-pd").forEach(x=>x.remove());if(!KIT)return;
  const m=location.pathname.match(/\/produto\/([^/?#]+)/)||[];const p=P.find(x=>x.slug===m[1]||x.id===m[1]);const cat=p?p.categoria:null;
  const rs=KIT.faixas.filter(r=>!r.categoria||r.categoria===cat);if(!rs.length)return;
  document.querySelectorAll(".lj-pd .lj-modal__comprar").forEach(b=>{const d=document.createElement("div");d.className="cs-kit-pd";d.textContent=rs.map(regraTxt).join(" · ")+(rs.some(r=>!r.categoria&&r.tipo==="pct")?" (peças do mesmo valor)":"");b.parentNode.insertBefore(d,b)})};
new MutationObserver(()=>{if(KIT&&document.querySelector(".lj-pd .lj-modal__comprar")&&!document.querySelector(".cs-kit-pd"))selosKit()}).observe(document.documentElement,{childList:true,subtree:true});
const totalCom=fr=>subtotal()-desconto()+(fr?fr.centavos:0);
const aplicarCupom=async cod=>{
  cod=(cod||"").trim().toUpperCase();if(!cod){cupomMsg="Digite o código do cupom.";pintarFrete();return}
  if(DEMO||!sb){cupomMsg="Cupom disponível quando a loja estiver no ar.";pintarFrete();return}
  cupomCarregando=true;cupomMsg="";pintarFrete();
  try{const {data,error}=await sb.rpc("validar_cupom",{p_codigo:cod,p_subtotal:subtotal()});
    if(error)throw error;
    if(data&&data.ok){cupom={codigo:data.codigo,tipo:data.tipo,valor:data.valor,minimo:data.minimo};st.set("cria_cupom",cupom);cupomMsg="";toast("Cupom "+data.codigo+" aplicado")}
    else{cupomMsg=(data&&data.erro)||"Cupom inválido.";if(cupom&&cupom.codigo===cod){cupom=null;st.set("cria_cupom",null)}}
  }catch(e){cupomMsg="Não foi possível validar o cupom agora."}
  cupomCarregando=false;pintarFrete();
};
const tirarCupom=()=>{cupom=null;cupomMsg="";st.set("cria_cupom",null);pintarFrete()};
const cupomHtml=()=>{
  const s=subtotal(),falta=cupom&&!cupom.pendente&&s<(cupom.minimo||0);
  if(cupom&&!cupom.pendente)return `<div class="cs-cupom on"><span>Cupom <b>${esc(cupom.codigo)}</b>${cupom.tipo==="percentual"?` · ${cupom.valor}% off`:` · ${brl(cupom.valor)} off`}</span><button class="cs-link" type="button" data-cs-cupom-tirar>remover</button>
    ${falta?`<small class="cs-err" style="display:block">Vale para compras a partir de ${brl(cupom.minimo)}.</small>`:""}</div>`;
  if(cupom&&cupom.pendente&&!cupomCarregando&&!cupom.tentou&&sb&&!DEMO){cupom.tentou=true;setTimeout(()=>aplicarCupom(cupom.codigo),0)}
  return `<div class="cs-cupom"><label for="cs-cupom-in" class="cs-note" style="display:block;margin-bottom:6px">Cupom de desconto</label>
    <div class="cs-cupom-l"><input id="cs-cupom-in" type="text" autocomplete="off" autocapitalize="characters" placeholder="Digite o código" value="${esc(cupom&&cupom.pendente?cupom.codigo:"")}" maxlength="30">
    <button class="cs-btn cs-btn-sm" type="button" data-cs-cupom-aplicar ${cupomCarregando?"disabled":""}>${cupomCarregando?"…":"Aplicar"}</button></div>
    ${cupomMsg?`<small class="cs-err" role="alert" style="display:block;margin-top:6px">${esc(cupomMsg)}</small>`:""}</div>`};
document.addEventListener("click",e=>{
  if(e.target.closest("[data-cs-cupom-aplicar]")){e.preventDefault();const i=document.getElementById("cs-cupom-in");aplicarCupom(i?i.value:"")}
  else if(e.target.closest("[data-cs-cupom-tirar]")){e.preventDefault();tirarCupom()}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="cs-cupom-in"){e.preventDefault();aplicarCupom(e.target.value)}});

const resumoHtml=(frete)=>`<aside class="cs-resumo" aria-label="Resumo do pedido"><h3 style="margin:0 0 6px;font:400 20px Anton,Impact,sans-serif;text-transform:uppercase">Resumo</h3>
  ${cart.map((i,k)=>itemHtml(i,k,false)).join("")}
  <div style="display:grid;gap:6px;margin-top:12px"><div class="cs-row"><span>Subtotal</span><span>${brl(subtotal())}</span></div>
  ${desconto()?`<div class="cs-row" style="color:#0a7a3d"><span>${descRotulo()}</span><span>−${brl(desconto())}</span></div>`:""}
  ${kitNota()}
  <div class="cs-row"><span>Frete</span><span>${frete?(frete.centavos?brl(frete.centavos):"Grátis"):"—"}</span></div>
  <div class="cs-row t" style="border-top:1px solid #e6e6e6;padding-top:10px;margin-top:4px"><span>Total</span><span>${brl(totalCom(frete))}</span></div></div>
  ${cupomHtml()}
  <p class="cs-note" style="margin-top:10px"><button class="cs-link" type="button" data-cs-ir="sacola">Editar sacola</button></p></aside>`;

const renderCheckout=()=>{
  if(!cart.length){pg.innerHTML=topoPg("Checkout")+`<div class="cs-card"><h1 class="cs-h1">Sacola vazia</h1><p>Adicione uma peça para finalizar a compra.</p><button class="cs-btn" type="button" data-cs-fechar>Ver produtos</button></div>`;return}
  const d=Object.assign({email:user?.email||"",nome:user?.nome||"",whatsapp:user?.whatsapp||"",cpf:user?.cpf||"",frete:"",pag:"pix"},checkoutData);
  const end=user?st.get("cria_end_"+user.id,null):null;
  if(end&&!d.cep)Object.assign(d,end);
  const frete=freteSel(d);
  pg.innerHTML=topoPg("Checkout seguro")+`<div class="cs-wrap">${demoAviso()}<h1 class="cs-h1">Finalizar compra</h1>
  <p class="cs-note" style="margin-bottom:18px">${user?`Comprando como <b>${esc(user.email)}</b>.`:`Já tem conta? <button class="cs-link" type="button" data-cs-ir="entrar">Entrar</button> · ou continue sem cadastro.`}</p>
  <div class="cs-grid"><form id="cs-ck" novalidate>
   <section class="cs-sec"><h3><i>1</i>Seus dados</h3><div class="cs-f">
    <label class="s3">E-mail<input name="email" type="email" autocomplete="email" required value="${esc(d.email)}"><span class="cs-err"></span></label>
    <label class="s3">Nome completo<input name="nome" autocomplete="name" required value="${esc(d.nome)}"><span class="cs-err"></span></label>
    <label class="s3">WhatsApp<input name="whatsapp" type="tel" inputmode="numeric" autocomplete="tel" placeholder="(17) 99999-9999" required value="${esc(d.whatsapp)}" data-mask="tel"><span class="cs-err"></span></label>
    <label class="s3">CPF (para a nota fiscal)<input name="cpf" inputmode="numeric" placeholder="000.000.000-00" required value="${esc(d.cpf)}" data-mask="cpf"><span class="cs-err"></span></label>
   </div></section>
   <section class="cs-sec"><h3><i>2</i>Entrega</h3><div class="cs-f">
    <label class="s2">CEP<input name="cep" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" required value="${esc(d.cep||"")}" data-mask="cep"><span class="cs-err"></span></label>
    <label class="s4">Rua<input name="rua" autocomplete="address-line1" required value="${esc(d.rua||"")}"><span class="cs-err"></span></label>
    <label class="s2">Número<input name="numero" inputmode="numeric" required value="${esc(d.numero||"")}"><span class="cs-err"></span></label>
    <label class="s4">Complemento (opcional)<input name="complemento" value="${esc(d.complemento||"")}"></label>
    <label class="s2">Bairro<input name="bairro" required value="${esc(d.bairro||"")}"><span class="cs-err"></span></label>
    <label class="s3">Cidade<input name="cidade" autocomplete="address-level2" required value="${esc(d.cidade||"")}"><span class="cs-err"></span></label>
    <label class="s1" style="grid-column:span 1">UF<input name="uf" maxlength="2" required value="${esc(d.uf||"")}" style="text-transform:uppercase"><span class="cs-err"></span></label>
   </div>
   <p style="margin:18px 0 4px;font-weight:700;font-size:14px">Frete</p>
   <div id="cs-fretes">${fretesHtml(d)}</div>
   <p class="cs-note" style="margin-top:8px">O prazo conta a partir da confirmação do pagamento.</p>
   </section>
   <section class="cs-sec"><h3><i>3</i>Pagamento</h3>
    <label class="cs-opt${d.pag==="pix"?" on":""}"><input type="radio" name="pag" value="pix" ${d.pag==="pix"?"checked":""}><span><b>Pix <span class="cs-tag">aprovação na hora</span></b><small>QR Code na próxima tela</small></span></label>
    <label class="cs-opt${d.pag==="cartao"?" on":""}"><input type="radio" name="pag" value="cartao" ${d.pag==="cartao"?"checked":""}><span><b>Cartão de crédito</b><small>em até 12x</small></span></label>
    <p class="cs-note" style="margin-top:10px">O pagamento é feito no ambiente seguro da InfinitePay. Você volta para a loja ao terminar.</p>
   </section>
   <button class="cs-btn" type="submit" id="cs-pagar">Pagar ${brl(totalCom(frete))}</button>
   <p class="cs-err" id="cs-ck-err" role="alert" style="margin-top:8px"></p>
   <p class="cs-note" style="margin-top:8px">Ao finalizar você concorda com a política de trocas e de privacidade da loja.</p>
  </form>${resumoHtml(frete)}</div></div>`;
  const f=pg.querySelector("#cs-ck");
  f.addEventListener("input",e=>{mascarar(e.target);const fd=new FormData(f);checkoutData=Object.fromEntries(fd);st.set("cria_checkout",checkoutData);
    if(e.target.name==="cep"&&e.target.value.replace(/\D/g,"").length===8){buscarCep(e.target.value,f);cotarFrete(e.target.value)}
    if(e.target.dataset)e.target.removeAttribute("aria-invalid")});
  f.addEventListener("change",e=>{if(e.target.name==="frete"||e.target.name==="pag"){checkoutData=Object.fromEntries(new FormData(f));st.set("cria_checkout",checkoutData);const y=pg.scrollTop;renderCheckout();pg.scrollTop=y}});
  f.addEventListener("submit",e=>{e.preventDefault();pagar(f)});
  f.addEventListener("click",e=>{if(e.target.id==="cs-recotar"){cot.key="";cotarFrete(f.cep.value)}});
  cotarFrete(d.cep);
};

/* máscaras */
const mascarar=el=>{const m=el.dataset&&el.dataset.mask;if(!m)return;const d=el.value.replace(/\D/g,"");
  if(m==="cep")el.value=d.slice(0,8).replace(/^(\d{5})(\d)/,"$1-$2");
  if(m==="cpf")el.value=d.slice(0,11).replace(/^(\d{3})(\d)/,"$1.$2").replace(/^(\d{3})\.(\d{3})(\d)/,"$1.$2.$3").replace(/\.(\d{3})(\d)/,".$1-$2");
  if(m==="tel")el.value=d.slice(0,11).replace(/^(\d{2})(\d)/,"($1) $2").replace(/(\d{5})(\d{1,4})$/,"$1-$2")};
const buscarCep=async(cep,f)=>{try{const r=await fetch("https://viacep.com.br/ws/"+cep.replace(/\D/g,"")+"/json/");const j=await r.json();if(j.erro)return;
  const set=(n,v)=>{const i=f.querySelector(`[name=${n}]`);if(i&&!i.value)i.value=v||""};set("rua",j.logradouro);set("bairro",j.bairro);set("cidade",j.localidade);set("uf",j.uf);
  checkoutData=Object.fromEntries(new FormData(f));st.set("cria_checkout",checkoutData);f.querySelector("[name=numero]").focus()}catch(e){}};
const cpfValido=c=>{c=c.replace(/\D/g,"");if(c.length!==11||/^(\d)\1+$/.test(c))return false;for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=+c[i]*(t+1-i);if(((s*10)%11)%10!==+c[t])return false}return true};

const validar=f=>{let ok=true,primeiro=null;
  f.querySelectorAll("input[required]").forEach(i=>{let msg="";const v=i.value.trim();
    if(!v)msg="Preencha este campo.";
    else if(i.name==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))msg="E-mail inválido.";
    else if(i.name==="whatsapp"&&v.replace(/\D/g,"").length<10)msg="Número incompleto.";
    else if(i.name==="cpf"&&!cpfValido(v))msg="CPF inválido.";
    else if(i.name==="cep"&&v.replace(/\D/g,"").length!==8)msg="CEP incompleto.";
    else if(i.name==="uf"&&v.length!==2)msg="Use a sigla, ex.: SP.";
    const e=i.parentElement.querySelector(".cs-err");if(e)e.textContent=msg;
    i.setAttribute("aria-invalid",msg?"true":"false");if(msg){ok=false;primeiro=primeiro||i}});
  if(primeiro)primeiro.focus();return ok};

const pagar=async f=>{
  const err=pg.querySelector("#cs-ck-err");err.textContent="";
  if(!validar(f)){err.textContent="Confira os campos marcados.";return}
  const d=Object.fromEntries(new FormData(f));const frete=freteSel(d);
  if(!frete){err.textContent=cot.carregando?"Aguarde o cálculo do frete.":"Digite o CEP e escolha o frete.";return}
  d.frete=frete.id;
  const btn=pg.querySelector("#cs-pagar");btn.disabled=true;btn.textContent="Gerando pagamento…";
  st.set("cria_ultimo_cliente",{email:d.email,nome:d.nome,whatsapp:d.whatsapp});
  if(user)st.set("cria_end_"+user.id,{cep:d.cep,rua:d.rua,numero:d.numero,complemento:d.complemento,bairro:d.bairro,cidade:d.cidade,uf:d.uf.toUpperCase()});
  const corpo={itens:cart.map(i=>({produto_id:i.id,tamanho:i.t,quantidade:i.q,cor:i.c||""})),cliente:{email:d.email,nome:d.nome,whatsapp:d.whatsapp,cpf:d.cpf},
    endereco:{cep:d.cep,rua:d.rua,numero:d.numero,complemento:d.complemento,bairro:d.bairro,cidade:d.cidade,uf:d.uf.toUpperCase()},frete:d.frete,pagamento:d.pag,cupom:cupom&&!cupom.pendente&&cupomVence()?cupom.codigo:null,
    retorno:location.origin+location.pathname};
  if(DEMO){
    await new Promise(r=>setTimeout(r,700));
    const peds=st.get("cria_demo_pedidos",[]);const num=1000+peds.length+1;
    peds.unshift({numero:num,criado:new Date().toISOString(),status:"pago",email:d.email,nome:d.nome,endereco:corpo.endereco,frete:frete,itens:cart.map(i=>{const p=byId(i.id);return{nome:p.nome+(corDe(p,i.c)?" · "+corDe(p,i.c).nome:""),foto:fotoItem(p,i),t:i.t,q:i.q,centavos:Math.round(p.preco*100)}}),subtotal:subtotal(),total:subtotal()+frete.centavos,pagamento:d.pag,user:user?.id||null});
    st.set("cria_demo_pedidos",peds);cart=[];salvarCart();checkoutData={};st.set("cria_checkout",{});
    abrir("obrigado",String(num));return}
  try{
    const limite=new Promise((_,r)=>setTimeout(()=>r(new Error("A conexão demorou demais.")),25000));
    const {data,error}=await Promise.race([sb.functions.invoke("criar-pagamento",{body:corpo}),limite]);
    if(!error&&data?.teste){cupom=null;st.set("cria_cupom",null);cart=[];salvarCart();checkoutData={};st.set("cria_checkout",{});st.set("cria_ultimo_pedido",data.pedido);abrir("obrigado",data.pedido);return}
    if(error){let m="",cp=false;try{const j=await error.context.json();m=j.erro;cp=!!j.cupom}catch(_){}
      if(cp){cupom=null;st.set("cria_cupom",null);cupomMsg=m;pintarFrete()}
      throw new Error(m||"Não foi possível gerar o pagamento.")}
    if(!data?.url)throw new Error(data?.erro||"Não foi possível gerar o pagamento.");
    st.set("cria_ultimo_pedido",data.pedido);cupom=null;st.set("cria_cupom",null);location.href=data.url;
  }catch(e){err.textContent=e.message+" Tente de novo ou chame no WhatsApp.";btn.disabled=false;btn.textContent="Tentar novamente"}
};

/* obrigado */
const renderObrigado=async()=>{
  let ped=null;
  if(DEMO)ped=st.get("cria_demo_pedidos",[]).find(p=>String(p.numero)===String(param));
  else if(sb&&param){const {data}=await sb.rpc("status_pedido",{p_id:param});ped=data&&data[0]?{numero:data[0].numero,status:data[0].status,total:data[0].total_centavos,email:data[0].email}:null;
    if(view==="obrigado"&&!ped&&!pg._tentativas){pg._tentativas=1;setTimeout(()=>{pg._tentativas=0;if(view==="obrigado")renderObrigado()},3000)}}
  const pago=ped&&ped.status==="pago";
  pg.innerHTML=topoPg("Pedido")+`<div class="cs-card" style="text-align:center">${demoAviso()}
   <div class="cs-ok" style="margin:0 auto 16px" aria-hidden="true">${pago?"✓":"…"}</div>
   <h1 class="cs-h1">${pago?"Pedido confirmado":"Pedido recebido"}</h1>
   ${ped?`<p>Pedido <b>nº ${esc(ped.numero)}</b>${ped.total?` · ${brl(ped.total)}`:""}</p>`:""}
   <p>${pago?"Pagamento aprovado. Você recebe a confirmação no e-mail e avisamos no WhatsApp quando a peça for enviada.":CRIA_CONFIG.testeSemPagamento?"Pedido registrado. A loja está em teste, então nenhum pagamento foi cobrado.":"Estamos aguardando a confirmação do pagamento. Esta página atualiza sozinha."}</p>
   ${!user?`<div class="cs-sec" style="text-align:left;margin-top:20px"><h3 style="font-size:18px">Acompanhe seu pedido</h3><p style="margin:0 0 12px">Crie uma senha e veja seus pedidos e sua sacola em qualquer aparelho.</p><button class="cs-btn" type="button" data-cs-ir="criar-conta">Criar minha conta</button></div>`:`<button class="cs-btn" type="button" data-cs-ir="pedidos" style="margin-top:16px">Ver meus pedidos</button>`}
   <p style="margin-top:16px"><a class="cs-link" href="${esc(wa("Olá! Fiz o pedido"+(ped?" nº "+ped.numero:"")+" no site da Cria."))}" target="_blank" rel="noopener">Falar no WhatsApp</a> · <button class="cs-link" type="button" data-cs-fechar>Voltar para a loja</button></p></div>`;
};

/* ---------- conta ---------- */
const formConta=(tipo)=>{
  const titulos={"entrar":["Entrar","Acesse seus pedidos e sua sacola salva."],"criar-conta":["Criar conta","Sacola salva no perfil e pedidos num lugar só."],"esqueci":["Esqueci a senha","Enviamos um link para criar uma nova senha."],"nova-senha":["Nova senha","Digite a nova senha da sua conta."]};
  const [t,s]=titulos[tipo];
  const dados={};
  pg.innerHTML=topoPg("Minha conta")+`<div class="cs-card">${demoAviso()}<h1 class="cs-h1">${t}</h1><p>${s}</p>
  ${(tipo==="entrar"||tipo==="criar-conta")&&CRIA_CONFIG.googleLogin&&!DEMO?`<button class="cs-btn out" type="button" data-cs-google>Continuar com Google</button><div class="cs-sep">ou</div>`:""}
  <form id="cs-auth" class="cs-f" novalidate style="margin-top:14px">
   ${tipo==="criar-conta"?`<label>Nome completo<input name="nome" autocomplete="name" required value="${esc(dados.nome||"")}"><span class="cs-err"></span></label>
   <label>WhatsApp<input name="whatsapp" type="tel" inputmode="numeric" data-mask="tel" placeholder="(17) 99999-9999" required value="${esc(dados.whatsapp||"")}"><span class="cs-err"></span></label>`:""}
   ${tipo!=="nova-senha"?`<label>E-mail<input name="email" type="email" autocomplete="off" required value=""><span class="cs-err"></span></label>`:""}
   ${tipo!=="esqueci"?`<label>Senha<input name="senha" type="password" minlength="6" autocomplete="${tipo==="entrar"?"current-password":"new-password"}" required value=""><span class="cs-err"></span></label>`:""}
   ${tipo==="criar-conta"?`<label style="display:flex;gap:10px;align-items:flex-start;font-weight:500"><input name="lgpd" type="checkbox" required style="width:20px;height:20px;flex:none;margin-top:2px;accent-color:#000"><span>Li e aceito a política de privacidade. Meus dados serão usados para entregas e atendimento.</span></label><span class="cs-err" id="cs-lgpd-err"></span>`:""}
   <div style="grid-column:span 6"><button class="cs-btn" type="submit">${tipo==="entrar"?"Entrar":tipo==="criar-conta"?"Criar conta":tipo==="esqueci"?"Enviar link":"Salvar nova senha"}</button></div>
   <p class="cs-err" id="cs-auth-err" role="alert" style="grid-column:span 6"></p>
  </form>
  <p class="cs-note" style="margin-top:6px;font-size:14px">${tipo==="entrar"?`<button class="cs-link" type="button" data-cs-ir="esqueci">Esqueci a senha</button> · Novo por aqui? <button class="cs-link" type="button" data-cs-ir="criar-conta">Criar conta</button>`:tipo==="criar-conta"?`Já tem conta? <button class="cs-link" type="button" data-cs-ir="entrar">Entrar</button>`:`<button class="cs-link" type="button" data-cs-ir="entrar">Voltar para entrar</button>`}</p></div>`;
  const f=pg.querySelector("#cs-auth");
  f.addEventListener("input",e=>mascarar(e.target));
  f.addEventListener("submit",async e=>{e.preventDefault();const er=pg.querySelector("#cs-auth-err");er.textContent="";
    let ok=true;f.querySelectorAll("input[required]").forEach(i=>{let m="";if(i.type==="checkbox"){if(!i.checked)m="Aceite a política para continuar.";const x=pg.querySelector("#cs-lgpd-err");if(x)x.textContent=m}else{const v=i.value.trim();if(!v)m="Preencha este campo.";else if(i.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m="E-mail inválido.";else if(i.type==="password"&&v.length<6)m="Mínimo de 6 caracteres.";else if(i.name==="whatsapp"&&v.replace(/\D/g,"").length<10)m="Número incompleto.";const x=i.parentElement.querySelector(".cs-err");if(x)x.textContent=m;i.setAttribute("aria-invalid",m?"true":"false")}if(m)ok=false});
    if(!ok)return;const d=Object.fromEntries(new FormData(f));const btn=f.querySelector("button[type=submit]");btn.disabled=true;
    try{await acaoConta(tipo,d)}catch(x){er.textContent=x.message||"Algo deu errado. Tente de novo."}finally{btn.disabled=false}});
};
const traduz=m=>/invalid login/i.test(m)?"E-mail ou senha incorretos.":/already registered|already exists/i.test(m)?"Este e-mail já tem conta. Use Entrar.":/email not confirmed/i.test(m)?"Confirme seu e-mail pelo link que enviamos.":m;
const acaoConta=async(tipo,d)=>{
  if(DEMO){
    if(tipo==="esqueci"){toast("Link enviado (demonstração).");abrir("entrar");return}
    if(tipo==="nova-senha"){toast("Senha atualizada (demonstração).");abrir("conta");return}
    const contas=st.get("cria_demo_contas",{});const em=d.email.toLowerCase();
    if(tipo==="criar-conta"){if(contas[em])throw new Error("Este e-mail já tem conta. Use Entrar.");contas[em]={id:"demo-"+Date.now(),email:em,nome:d.nome,whatsapp:d.whatsapp,cpf:""};st.set("cria_demo_contas",contas)}
    else if(!contas[em])throw new Error("E-mail ou senha incorretos.");
    user=contas[em];st.set("cria_demo_user",user);
    const sac=st.get("cria_demo_sacola_"+user.id,[]);sac.forEach(i=>{const j=cart.find(x=>x.id===i.id&&x.t===i.t&&(x.c||"")===(i.c||""));j?j.q=Math.max(j.q,i.q):cart.push(i)});salvarCart();
    toast(tipo==="entrar"?"Bem-vindo de volta!":"Conta criada!");irInicio();return}
  if(tipo==="entrar"){const {error}=await sb.auth.signInWithPassword({email:d.email,password:d.senha});if(error)throw new Error(traduz(error.message));toast("Bem-vindo de volta!");irInicio()}
  if(tipo==="criar-conta"){const {data,error}=await sb.auth.signUp({email:d.email,password:d.senha,options:{data:{nome:d.nome,whatsapp:d.whatsapp},emailRedirectTo:location.origin+location.pathname}});if(error)throw new Error(traduz(error.message));
    if(data.session){toast("Conta criada!");irInicio()}else{pg.querySelector("#cs-auth-err").style.color="#111";pg.querySelector("#cs-auth-err").textContent="Quase lá: confirme seu e-mail pelo link que enviamos."}}
  if(tipo==="esqueci"){const {error}=await sb.auth.resetPasswordForEmail(d.email,{redirectTo:location.origin+location.pathname+"#nova-senha"});if(error)throw new Error(traduz(error.message));pg.querySelector("#cs-auth-err").style.color="#111";pg.querySelector("#cs-auth-err").textContent="Se o e-mail tiver conta, o link chega em instantes."}
  if(tipo==="nova-senha"){const {error}=await sb.auth.updateUser({password:d.senha});if(error)throw new Error(traduz(error.message));toast("Senha atualizada.");abrir("conta")}
};
const irInicio=()=>{fechar();const l=document.querySelector(".lj-logo");if(l&&location.pathname.replace(/\/$/,"")!==new URL(AB).pathname.replace(/\/$/,""))l.click();window.scrollTo(0,0)};
const sair=async()=>{if(DEMO){if(user)st.set("cria_demo_sacola_"+user.id,cart);st.set("cria_demo_user",null)}else await sb.auth.signOut();user=null;cart=[];salvarCart();toast("Você saiu da conta.");fechar()};

const buscarPedidos=async()=>{
  if(DEMO)return st.get("cria_demo_pedidos",[]).filter(p=>p.user===user.id||p.email===user.email);
  const {data}=await sb.from("pedidos").select("id,numero,status,total_centavos,frete_centavos,subtotal_centavos,criado_em,endereco,codigo_rastreio,itens_pedido(nome,tamanho,quantidade,preco_centavos,produto_id,cor)").order("criado_em",{ascending:false});
  return (data||[]).map(p=>({numero:p.numero,criado:p.criado_em,status:p.status,total:p.total_centavos,subtotal:p.subtotal_centavos,frete:{centavos:p.frete_centavos},endereco:p.endereco,rastreio:p.codigo_rastreio,itens:p.itens_pedido.map(i=>({nome:i.nome+(i.cor&&corDe(byId(i.produto_id),i.cor)?" · "+corDe(byId(i.produto_id),i.cor).nome:""),foto:byId(i.produto_id)?fotoItem(byId(i.produto_id),{c:i.cor}):"",t:i.tamanho,q:i.quantidade,centavos:i.preco_centavos}))}));
};
const ST={aguardando:"Aguardando pagamento",pago:"Pago",separando:"Em separação",enviado:"Enviado",entregue:"Entregue",cancelado:"Cancelado"};
const dataBR=s=>new Date(s).toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"});

const renderConta=async(aba)=>{
  if(!user){abrir("entrar");return}
  const end=st.get("cria_end_"+user.id,null);
  pg.innerHTML=topoPg("Minha conta")+`<div class="cs-wrap" style="max-width:760px">${demoAviso()}<h1 class="cs-h1">Olá, ${esc((user.nome||"").split(" ")[0]||"cria")}</h1>
  <div class="cs-tabs" role="tablist"><button type="button" data-cs-ir="pedidos" aria-current="${aba==="pedidos"}">Meus pedidos</button><button type="button" data-cs-ir="conta" aria-current="${aba==="conta"}">Meus dados</button><button type="button" data-cs-sair>Sair</button></div><div id="cs-aba"><p class="cs-note">Carregando…</p></div></div>`;
  const alvo=pg.querySelector("#cs-aba");
  if(aba==="pedidos"){const ps=await buscarPedidos();
    if(param){const p=ps.find(x=>String(x.numero)===String(param));if(p){alvo.innerHTML=`<p><button class="cs-link" type="button" data-cs-ir="pedidos">← Todos os pedidos</button></p>
      <div class="cs-sec"><h3>Pedido nº ${esc(p.numero)} <span class="cs-st ${p.status==="pago"?"pago":""}" style="margin-left:auto">${ST[p.status]||esc(p.status)}</span></h3>
      <p class="cs-note">Feito em ${dataBR(p.criado)}${p.rastreio?` · Rastreio: <b>${esc(p.rastreio)}</b>`:""}</p>
      ${p.itens.map(i=>`<div class="cs-it"><img src="${esc(img(i.foto))}" alt=""><div><h4>${esc(i.nome)}</h4><small>Tamanho ${esc(i.t)} · ${i.q}x</small></div><strong>${brl(i.centavos*i.q)}</strong></div>`).join("")}
      <div style="display:grid;gap:6px;margin-top:12px"><div class="cs-row"><span>Frete</span><span>${brl(p.frete?.centavos||0)}</span></div><div class="cs-row t"><span>Total</span><span>${brl(p.total)}</span></div></div>
      ${p.endereco?`<p class="cs-note" style="margin-top:12px">Entrega: ${esc(p.endereco.rua)}, ${esc(p.endereco.numero)} ${esc(p.endereco.complemento||"")} · ${esc(p.endereco.bairro)} · ${esc(p.endereco.cidade)}/${esc(p.endereco.uf)} · ${esc(p.endereco.cep)}</p>`:""}
      <p style="margin-top:14px"><a class="cs-link" href="${esc(wa("Olá! Tenho uma dúvida sobre o pedido nº "+p.numero+"."))}" target="_blank" rel="noopener">Ajuda com este pedido</a></p></div>`;return}}
    alvo.innerHTML=ps.length?ps.map(p=>`<button class="cs-ped" type="button" data-cs-ir="pedidos-${esc(p.numero)}"><b>Pedido nº ${esc(p.numero)}</b><strong>${brl(p.total)}</strong><small style="color:#666">${dataBR(p.criado)} · ${p.itens.reduce((s,i)=>s+i.q,0)} peça(s)</small><span class="cs-st ${p.status==="pago"?"pago":""}" style="justify-self:end">${ST[p.status]||esc(p.status)}</span></button>`).join(""):`<div class="cs-vazio"><p>Você ainda não tem pedidos.</p><button class="cs-btn out" type="button" data-cs-fechar>Ver produtos</button></div>`;return}
  alvo.innerHTML=`<form id="cs-dados" class="cs-f" novalidate>
    <label class="s3">Nome<input name="nome" value="${esc(user.nome)}" required></label>
    <label class="s3">WhatsApp<input name="whatsapp" data-mask="tel" inputmode="numeric" value="${esc(user.whatsapp)}"></label>
    <label class="s3">E-mail<input value="${esc(user.email)}" disabled></label>
    <label class="s3">CPF<input name="cpf" data-mask="cpf" inputmode="numeric" value="${esc(user.cpf)}"></label>
    <div style="grid-column:span 6"><button class="cs-btn" type="submit">Salvar dados</button></div></form>
    <div class="cs-sec" style="margin-top:20px"><h3>Endereço salvo</h3>${end?`<p style="margin:0">${esc(end.rua)}, ${esc(end.numero)} ${esc(end.complemento||"")}<br>${esc(end.bairro)} · ${esc(end.cidade)}/${esc(end.uf)} · ${esc(end.cep)}</p><p class="cs-note" style="margin-top:8px">Atualizado automaticamente na sua última compra.</p>`:`<p class="cs-note">Seu endereço fica salvo na primeira compra.</p>`}</div>
    ${!DEMO?`<p><button class="cs-link" type="button" data-cs-ir="nova-senha">Trocar senha</button></p>`:""}`;
  const f=alvo.querySelector("#cs-dados");f.addEventListener("input",e=>mascarar(e.target));
  f.addEventListener("submit",async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));Object.assign(user,d);
    if(DEMO){const c=st.get("cria_demo_contas",{});c[user.email]=user;st.set("cria_demo_contas",c);st.set("cria_demo_user",user)}
    else await sb.from("perfis").upsert({id:user.id,nome:d.nome,whatsapp:d.whatsapp,cpf:d.cpf});
    toast("Dados salvos.")});
};

const render=()=>{
  montarCasca();pintarBadge();
  const sacola=view==="sacola";
  dr.classList.toggle("on",sacola);dr.setAttribute("aria-hidden",sacola?"false":"true");
  ov.classList.toggle("on",sacola);
  const pagina=view&&!sacola;pg.classList.toggle("on",!!pagina);
  document.documentElement.style.overflow=view?"hidden":"";
  if(sacola){renderSacola();setTimeout(()=>{const b=dr.querySelector(".cs-x");b&&b.focus()},50)}
  if(view==="checkout")renderCheckout();
  if(view==="obrigado")renderObrigado();
  if(["entrar","criar-conta","esqueci","nova-senha"].includes(view)){if(user&&view!=="nova-senha"){abrir("conta");return}formConta(view)}
  if(view==="conta")renderConta("conta");
  if(view==="pedidos")renderConta("pedidos");
  if(INFO[view])renderInfo(view);
  if(pagina){pg.scrollTop=0;pg.setAttribute("aria-label",view)}
};

/* ---------- ganchos no site ---------- */
const pintarBadge=()=>{document.querySelectorAll('a[aria-label="Sacola"]').forEach(a=>{a.classList.add("cs-badge");a.setAttribute("data-n",qtdTotal())});
  document.querySelectorAll('a[aria-label="Minha conta"]').forEach(a=>a.setAttribute("title",user?"Minha conta":"Entrar"))};
try{limparCart()}catch(_){}
new MutationObserver(()=>{const a=document.querySelector('a[aria-label="Sacola"]');if(a&&a.getAttribute("data-n")!==String(qtdTotal()))pintarBadge()}).observe(document.documentElement,{childList:true,subtree:true});

document.addEventListener("click",e=>{
  const t=e.target;
  const sac=t.closest('a[aria-label="Sacola"]');if(sac){e.preventDefault();e.stopPropagation();abrir("sacola");return}
  const ct=t.closest('a[aria-label="Minha conta"]');if(ct){e.preventDefault();e.stopPropagation();abrir(user?"pedidos":"entrar");return}
  if(!view)return;
  if(t.closest("[data-cs-fechar]")){e.preventDefault();fechar();return}
  const ir=t.closest("[data-cs-ir]");if(ir){abrir(ir.dataset.csIr);return}
  const q=t.closest("[data-cs-q]");if(q){const i=cart[+q.dataset.i];i.q=Math.max(1,Math.min(10,i.q+ +q.dataset.csQ));salvarCart();renderSacola();return}
  const rm=t.closest("[data-cs-rm]");if(rm){cart.splice(+rm.dataset.csRm,1);salvarCart();renderSacola();return}
  if(t.closest("[data-cs-sair]")){sair();return}
  if(t.closest("[data-cs-google]")&&sb){sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname+"#conta"}});return}
},true);

/* o botão "Comprar" do site agora coloca na sacola */
document.addEventListener("submit",e=>{
  const f=e.target;if(!f.action||!/\/comprar\/?$/.test(f.action))return;
  const v=f.querySelector('[name="variation[0]"]');if(!v||!v.value)return;
  e.preventDefault();e.stopPropagation();
  const id=f.querySelector('[name="add_to_cart"]').value,q=Math.max(1,+(f.querySelector('[name="quantity"]')?.value||1));
  if(add(id,v.value,q)){const pl=document.querySelector(".ns-pl.on");if(pl){const x=pl.querySelector("[data-ns-x]");x&&x.click()}
    const md=document.querySelector(".lj-modal .lj-modal__fechar");md&&md.click();
    abrir("sacola")}
},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&view){e.stopPropagation();fechar()}},true);

/* retorno da InfinitePay: ?pedido=ID */
const qs=new URLSearchParams(location.search);
if(qs.get("pedido")){const id=qs.get("pedido");cart=[];salvarCart();history.replaceState("",document.title,location.pathname+"#obrigado-"+id)}

iniciarAuth().then(()=>{rota();pintarBadge()});
if(document.readyState!=="loading")rota();else document.addEventListener("DOMContentLoaded",rota);
})();
