/* Seção estilo NStyle da Cria: faixa da coleção com cards + vídeos verticais de influenciadores */
(function(){const AB=new URL("../",document.currentScript.src).href;const fx=u=>u&&u.startsWith("./")?AB+u.slice(2):u;
const CDN="https://dcdn-us.mitiendanube.com/stores/008/516/662/";
const LOJA="https://cria37.lojavirtualnuvem.com.br";
const foto=id=>CDN+"products/"+id+"-640-0.webp";
const look=id=>CDN+"media/"+id+"/webp/1024.webp";
const brl=n=>"R$"+n.toFixed(2).replace(".",",");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let P=[{"id": "0", "nome": "Camiseta Oversized Eu Sou Cris", "preco": 149.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-eu-sou-cris-00000/", "desc": "Edição especial: o cria. corrigido à mão pra cris. Oversized off-white, ombro caído, estampa preta com o risco e o s em vermelho.", "fotos": ["./assets/fotos/u-cris.jpg", "./assets/fotos/b-cris.jpg"], "cor": "off", "slug": "oversized-eu-sou-cris"}, {"id": "381620630", "nome": "Camiseta Oversized Cria Chinelo Preta", "preco": 149.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-chinelo-preta-1k8ne/", "desc": "Oversized preta com o Cria e o desenho do chinelo no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-chineloPreta.jpg", "./assets/fotos/b-chineloPreta.jpg"], "cor": "preta", "slug": "oversized-cria-chinelo-preta"}, {"id": "381620859", "nome": "Camiseta Oversized Cria Azul Preta", "preco": 159.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-azul-preta-wqkqs/", "desc": "Oversized preta com o logo cria em azul no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-azulPreta.jpg", "./assets/fotos/b-azulPreta.jpg"], "cor": "preta", "slug": "oversized-cria-azul-preta"}, {"id": "381621114", "nome": "Camiseta Oversized Verde Garrafa Estampada", "preco": 159.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-verde-garrafa-estampada-gfodg/", "desc": "Oversized verde garrafa com estampa própria da CRIA. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-verdeEstampada.jpg", "./assets/fotos/b-verdeEstampada.jpg"], "cor": "verde", "slug": "oversized-verde-garrafa-estampada"}, {"id": "381621563", "nome": "Camiseta Oversized Cria Preta", "preco": 139.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-preta-1ykdg/", "desc": "Oversized preta com o Cria no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-preta.jpg", "./assets/fotos/b-preta.jpg"], "cor": "preta", "slug": "oversized-cria-preta"}, {"id": "381618490", "nome": "Camiseta Oversized Cria Wave Off-white", "preco": 159.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-wave-off-white-kxrra/", "desc": "Oversized off-white com a estampa CRIA ondulada em vermelho e azul, no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-wave.jpg", "./assets/fotos/b-wave.jpg"], "cor": "off", "slug": "oversized-cria-wave-off-white"}, {"id": "381619278", "nome": "Camiseta Oversized Cria Estrela Verde Garrafa", "preco": 169.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-estrela-verde-garrafa-1pthe/", "desc": "Oversized verde garrafa com a assinatura cria® pequena e uma estrela cadente. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-estrela.jpg", "./assets/fotos/b-estrela.jpg"], "cor": "verde", "slug": "oversized-cria-estrela-verde-garrafa"}, {"id": "381619830", "nome": "Camiseta Oversized Cria Gótica Off-white", "preco": 149.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-gotica-off-white-4yf7n/", "desc": "Oversized off-white com o Cria em letra gótica no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-gotica.jpg", "./assets/fotos/b-gotica.jpg"], "cor": "off", "slug": "oversized-cria-gotica-off-white"}, {"id": "381620179", "nome": "Camiseta Oversized Desacredita Não", "preco": 149.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-desacredita-nao-17mpb/", "desc": "Oversized branca com DESACREDITA NÃO em letras verdes no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-desacredita.jpg", "./assets/fotos/b-desacredita.jpg"], "cor": "off", "slug": "oversized-desacredita-nao"}, {"id": "381620395", "nome": "Camiseta Oversized Cria Chinelo Off-white", "preco": 149.9, "url": "https://cria37.lojavirtualnuvem.com.br/produtos/camiseta-oversized-cria-chinelo-off-white-1ltos/", "desc": "Oversized off-white com o Cria e o desenho do chinelo no peito. Modelagem ampla, ombro caído, feita pra rua.", "fotos": ["./assets/fotos/u-chineloOff.jpg", "./assets/fotos/b-chineloOff.jpg"], "cor": "off", "slug": "oversized-cria-chinelo-off-white"}];
const LOOK=[{"id": "41e37b29-criaagosto-77", "alt": "Três amigos rindo numa quadra de bairro, um deles com camiseta cria."}, {"id": "ca2d808b-criaagosto-84", "alt": "Rapaz de bicicleta na esquina com camiseta preta cria. em contorno."}, {"id": "5b5b37e5-criaagosto-72", "alt": "Moça no ponto de ônibus com camiseta verde garrafa cria."}, {"id": "86b2dafc-criaagosto-89", "alt": "Mãos segurando um copo de açaí, camiseta off-white cria. ao fundo."}, {"id": "1c4b69f6-criaagosto-66", "alt": "Rapaz de costas numa passarela com cria. grande nas costas."}, {"id": "88aba26b-criaagosto-85", "alt": "Dois amigos sentados na escada de um prédio com camisetas cria."}];
const LOGO="M83.9 266.9C83.5 266.8 81.5 266.6 79.5 266.4C75.9 266.0 72.5 265.4 69.2 264.6C68.4 264.4 67.0 264.1 66.2 263.9C65.5 263.7 64.1 263.3 63.1 263.0C62.2 262.7 60.9 262.3 60.2 262.1C59.6 261.9 58.7 261.6 58.3 261.4C57.9 261.2 57.4 261.0 57.2 261.0C57.0 261.0 56.4 260.8 55.9 260.5C55.4 260.2 54.9 260.0 54.7 260.0C54.6 260.0 53.6 259.6 52.4 259.0C51.3 258.5 50.2 258.0 50.0 257.9C49.8 257.8 48.7 257.2 47.6 256.6C46.5 256.0 45.3 255.4 45.0 255.2C44.4 254.9 43.9 254.6 41.5 253.0C40.7 252.5 39.9 252.0 39.7 251.9C37.5 250.5 30.9 245.1 28.0 242.2C26.5 240.8 24.4 238.6 23.3 237.3C21.3 234.9 17.0 229.1 17.0 228.8C17.0 228.7 16.8 228.5 16.6 228.2C16.4 228.0 16.0 227.5 15.9 227.3C15.7 227.0 15.4 226.4 15.1 225.8C12.5 221.4 10.0 216.5 8.5 212.8C7.0 209.0 6.7 208.1 6.0 205.8C4.7 201.6 3.8 198.2 3.2 195.2C3.1 194.5 2.8 193.1 2.6 192.1C2.4 191.1 2.1 189.3 2.0 188.0C1.9 186.7 1.6 184.7 1.4 183.6C1.2 182.3 1.1 178.3 1.1 171.0C1.1 159.3 1.3 157.1 2.7 148.8C3.7 143.5 5.2 137.6 7.2 132.1C7.4 131.6 7.6 130.9 7.8 130.4C7.9 130.0 8.3 129.2 8.5 128.7C8.8 128.2 9.0 127.7 9.0 127.5C9.0 127.3 10.5 123.9 11.3 122.4C11.4 122.2 11.6 121.7 11.8 121.4C11.9 121.1 12.2 120.7 12.3 120.5C12.4 120.3 12.7 119.7 13.0 119.1C13.3 118.6 13.8 117.7 14.1 117.1C14.5 116.6 14.9 115.9 15.0 115.6C15.8 114.1 18.9 109.7 21.5 106.4C23.6 103.7 30.0 97.0 32.3 95.1C33.8 93.8 35.6 92.4 36.2 91.9C36.6 91.7 37.5 91.0 38.4 90.4C39.2 89.8 40.0 89.2 40.2 89.1C40.5 89.0 40.8 88.8 41.1 88.5C41.3 88.3 41.7 88.0 42.0 87.9C42.7 87.4 44.3 86.5 45.4 85.9C46.8 85.0 52.1 82.4 54.0 81.6C54.9 81.3 56.1 80.7 56.7 80.5C57.2 80.2 57.8 80.0 58.0 80.0C58.2 80.0 58.8 79.8 59.4 79.5C59.9 79.2 60.5 79.0 60.8 79.0C61.0 79.0 61.8 78.8 62.6 78.5C67.0 77.1 70.8 76.2 76.9 75.3C89.1 73.4 103.1 73.8 115.0 76.3C117.3 76.7 121.6 77.9 122.9 78.3C123.3 78.4 124.2 78.7 124.9 78.9C125.6 79.1 126.5 79.4 126.9 79.6C127.3 79.8 127.8 80.0 128.0 80.0C128.2 80.0 128.8 80.2 129.3 80.5C129.9 80.7 131.0 81.2 131.8 81.5C135.7 83.1 139.2 84.9 144.2 87.9C144.7 88.2 147.8 90.3 149.3 91.3C152.8 93.8 158.8 99.5 162.0 103.2C163.6 105.2 166.5 109.2 167.1 110.1C167.3 110.5 168.0 111.7 168.6 112.6C170.2 115.2 172.8 120.4 174.0 123.6C176.4 129.6 178.7 139.4 178.8 143.5L178.9 144.9L171.5 145.2C167.4 145.3 163.4 145.5 162.5 145.6C161.6 145.7 156.7 145.9 151.6 146.0C146.5 146.2 139.7 146.4 136.5 146.6C133.3 146.8 130.5 146.9 130.3 146.8C130.0 146.7 129.4 144.9 129.0 142.7C128.9 141.9 128.6 140.9 128.4 140.4C128.2 139.9 128.0 139.3 128.0 139.1C128.0 138.9 127.8 138.2 127.5 137.5C127.2 136.9 126.7 135.9 126.4 135.2C126.2 134.6 125.8 133.9 125.7 133.6C125.5 133.3 125.2 132.8 125.0 132.4C124.6 131.6 123.5 129.9 122.0 127.9C117.4 121.7 108.9 117.0 100.4 115.9C95.4 115.2 93.7 115.2 89.6 115.6C84.5 116.2 81.0 117.1 77.0 119.0C75.8 119.5 75.8 119.5 72.8 121.5C69.2 123.8 63.9 129.4 61.9 132.9C61.7 133.3 61.2 134.1 60.9 134.6C60.3 135.6 59.0 138.1 58.4 139.6C58.2 140.0 57.9 140.8 57.7 141.2C57.1 142.4 56.3 144.9 56.0 146.0C55.9 146.5 55.6 147.4 55.4 148.1C54.9 149.8 54.1 153.5 53.6 156.8C52.5 163.6 52.5 178.4 53.6 184.5C53.8 185.7 54.1 187.3 54.2 188.1C54.8 191.2 56.0 195.9 56.6 197.2C56.8 197.6 57.0 198.2 57.0 198.4C57.0 198.7 57.2 199.1 57.3 199.4C57.5 199.7 57.8 200.2 57.9 200.5C58.1 201.2 60.3 205.8 60.8 206.6C65.4 214.1 70.4 219.1 76.5 222.0C79.7 223.6 80.7 224.0 81.0 224.0C81.2 224.0 82.0 224.2 82.9 224.5C85.9 225.5 89.1 225.9 94.0 225.9C98.8 225.9 101.7 225.5 104.9 224.5C105.7 224.2 106.5 224.0 106.7 224.0C107.2 224.0 110.8 222.3 112.6 221.3C117.1 218.7 121.3 214.5 124.3 209.4C125.0 208.1 127.0 204.0 127.0 203.7C127.0 203.6 127.2 203.1 127.4 202.7C127.8 201.9 128.1 200.8 129.2 196.8L129.9 194.1L136.1 194.2C139.6 194.2 144.2 194.3 146.4 194.5C148.6 194.6 154.0 194.9 158.4 195.0C165.6 195.2 170.9 195.5 176.9 195.9L179.0 196.0L179.0 197.6C179.0 200.7 177.0 210.1 175.2 215.0C174.3 217.7 172.0 223.0 171.1 224.5C170.8 225.1 170.3 226.1 170.0 226.6C169.7 227.2 169.3 228.0 169.0 228.4C168.7 228.8 168.3 229.5 168.0 230.0C167.2 231.4 164.8 234.8 162.7 237.3C158.7 242.3 152.2 248.1 146.1 252.2C144.6 253.2 144.8 253.1 141.4 255.1C140.5 255.6 137.2 257.3 132.6 259.5C132.1 259.8 131.5 260.0 131.4 260.0C131.2 260.0 130.7 260.2 130.1 260.5C129.6 260.8 129.0 261.0 128.8 261.0C128.6 261.0 128.1 261.2 127.7 261.4C127.3 261.6 126.4 261.9 125.8 262.1C125.1 262.3 124.3 262.6 123.9 262.7C119.7 264.1 113.1 265.6 106.9 266.4C104.3 266.8 101.6 266.9 94.1 266.9C88.9 266.9 84.3 266.9 83.9 266.9ZM208.1 262.7C208.1 262.5 208.0 220.9 208.1 170.2L208.1 78.1L232.5 78.1C245.9 78.0 256.9 78.1 257.1 78.2C257.2 78.3 257.3 85.3 257.3 93.8C257.2 102.3 257.3 109.3 257.5 109.4C257.9 109.6 258.7 108.4 259.0 107.1C259.2 106.4 259.5 105.6 259.7 105.3C259.8 104.9 260.0 104.5 260.0 104.3C260.0 104.1 260.2 103.6 260.5 103.0C260.7 102.5 261.5 101.1 262.1 99.8C263.5 96.9 263.8 96.3 265.1 94.4C268.1 89.8 272.5 85.6 276.8 82.9C278.2 82.1 282.3 80.0 282.6 80.0C282.7 80.0 283.3 79.8 283.9 79.5C284.4 79.2 285.0 79.0 285.2 79.0C285.5 79.0 286.3 78.8 287.1 78.5C287.9 78.2 289.7 77.8 291.0 77.5C293.1 77.1 294.9 76.9 301.5 76.4C303.2 76.2 305.9 76.4 315.3 77.0C316.8 77.0 318.1 77.2 318.2 77.4C318.5 77.7 318.6 120.3 318.3 120.8C318.1 121.1 313.2 120.9 309.8 120.5C308.6 120.3 304.1 120.2 299.8 120.2C291.4 120.1 289.2 120.3 285.6 121.5C284.8 121.8 284.0 122.0 283.7 122.0C283.5 122.0 282.9 122.2 282.4 122.5C281.9 122.8 281.4 123.0 281.3 123.0C281.1 123.0 280.4 123.3 279.6 123.7C273.7 126.6 269.5 130.3 265.9 135.6C264.7 137.4 262.0 142.7 262.0 143.4C262.0 143.6 261.8 144.1 261.7 144.4C261.2 145.3 260.2 149.6 259.6 153.0C259.2 155.5 259.1 158.8 259.0 209.2L258.9 262.9L233.6 262.9C213.4 263.0 208.2 262.9 208.1 262.7ZM344.1 262.7C344.1 262.5 344.0 220.9 344.1 170.2L344.1 78.1L369.5 78.1L394.9 78.1L394.9 170.5L394.9 262.9L369.6 262.9C349.4 263.0 344.2 262.9 344.1 262.7ZM364.8 54.3C362.9 54.0 361.0 53.6 360.4 53.4C359.9 53.2 359.3 53.0 359.1 53.0C358.9 53.0 358.2 52.8 357.7 52.5C357.1 52.3 356.3 51.9 356.0 51.8C355.7 51.6 354.9 51.2 354.4 50.9C353.8 50.5 353.2 50.2 353.0 50.1C351.3 49.3 346.4 44.5 344.9 42.2C343.8 40.4 342.0 36.9 342.0 36.3C342.0 36.2 341.8 35.3 341.5 34.5C341.0 33.0 340.9 32.3 340.9 27.5C340.9 22.6 341.0 22.0 341.5 20.5C341.8 19.7 342.0 18.8 342.0 18.7C342.0 18.4 342.9 16.4 343.5 15.1C345.9 10.6 351.0 5.7 355.5 3.6C356.1 3.3 357.0 2.9 357.5 2.7C358.6 2.1 360.7 1.5 362.5 1.2C365.4 0.8 369.7 0.3 370.1 0.4C370.4 0.4 372.1 0.7 374.0 0.9C379.2 1.4 382.4 2.6 386.5 5.2C389.9 7.4 392.8 10.4 395.2 14.1C396.7 16.5 397.9 20.2 398.4 24.2C398.8 27.4 398.8 27.6 398.4 30.8C397.7 36.0 396.6 39.0 393.9 42.8C392.0 45.5 389.0 48.3 386.2 50.1C384.5 51.1 380.6 53.0 380.1 53.0C379.9 53.0 379.3 53.2 378.8 53.4C378.3 53.6 376.7 53.9 375.3 54.1C370.9 54.7 368.4 54.8 364.8 54.3ZM481.1 266.0C479.3 265.9 477.1 265.6 476.0 265.4C475.0 265.2 473.9 265.0 473.5 265.0C472.6 265.0 465.9 263.4 463.9 262.7C463.5 262.6 462.6 262.3 462.0 262.1C461.4 261.9 460.5 261.6 460.0 261.4C459.5 261.2 458.5 260.8 457.8 260.5C456.4 259.9 452.4 258.0 451.1 257.2C450.4 256.9 448.4 255.6 445.5 253.6C443.8 252.4 437.7 246.3 436.6 244.7C436.2 244.1 435.5 243.1 435.0 242.5C434.1 241.2 433.6 240.5 432.4 238.1C430.5 234.6 430.4 234.4 429.3 231.1C427.3 225.4 426.2 218.3 426.2 210.9C426.2 204.4 427.2 197.0 428.5 193.3C428.8 192.6 429.0 191.8 429.0 191.5C429.0 191.3 429.2 190.8 429.3 190.5C429.5 190.1 429.8 189.4 430.0 189.0C430.3 188.0 431.9 184.8 432.6 183.6C434.7 180.4 436.0 178.6 437.6 176.7C439.5 174.5 443.1 171.2 444.7 170.1C445.2 169.8 446.1 169.2 446.7 168.8C447.3 168.3 447.9 168.0 448.0 168.0C448.1 168.0 448.3 167.9 448.5 167.7C449.9 166.2 460.7 161.3 465.1 160.1C465.8 159.9 466.6 159.6 466.9 159.5C467.4 159.3 469.5 158.7 472.5 158.0C473.5 157.8 474.9 157.4 475.5 157.3C477.7 156.8 480.4 156.2 481.6 156.0C482.3 155.9 483.8 155.6 485.0 155.4C487.7 154.9 493.6 154.1 496.9 153.8C498.2 153.6 500.4 153.4 501.8 153.3C505.1 152.9 508.9 152.5 512.0 152.2C513.4 152.1 516.0 151.7 517.7 151.5C519.4 151.2 521.0 151.0 521.4 151.0C521.8 151.0 523.4 150.8 525.0 150.5C536.0 148.5 540.3 146.3 542.5 141.4C543.1 140.2 543.1 139.8 543.1 135.8C543.1 131.7 543.0 131.2 542.4 129.4C541.3 126.2 540.6 124.7 538.6 122.2C536.9 120.1 533.5 117.4 531.0 116.2C526.3 114.0 522.6 113.1 517.2 112.8C510.1 112.4 503.5 113.1 498.8 114.8C496.0 115.7 494.8 116.3 492.7 117.4C487.8 120.2 484.5 123.7 482.2 128.6C481.2 130.6 480.7 132.0 480.2 134.5C480.0 135.2 479.7 135.9 479.6 135.9C479.4 136.0 476.9 135.9 473.9 135.8C471.0 135.6 465.3 135.4 461.2 135.3C451.5 134.9 439.4 134.5 435.5 134.3C433.0 134.2 432.4 134.0 432.2 133.7C431.6 132.8 434.0 122.0 435.5 118.6C435.8 118.0 436.0 117.3 436.0 117.1C436.0 116.9 436.2 116.3 436.5 115.8C436.7 115.3 437.6 113.6 438.4 112.0C443.2 102.0 451.7 93.1 462.2 86.8C463.2 86.3 469.2 83.3 470.9 82.5C473.8 81.2 474.3 81.0 474.6 81.0C474.7 81.0 475.3 80.8 475.9 80.5C476.4 80.2 477.0 80.0 477.2 80.0C477.4 80.0 478.2 79.8 478.9 79.5C480.7 78.8 483.6 78.0 484.1 78.0C484.4 78.0 485.3 77.8 486.1 77.5C487.8 77.0 489.0 76.8 496.5 75.6C499.7 75.1 509.4 74.5 514.4 74.5C519.7 74.5 529.9 75.1 532.3 75.6C533.4 75.8 534.7 76.0 535.2 76.0C536.0 76.0 537.5 76.3 542.9 77.5C546.7 78.4 551.4 79.8 554.5 81.0C555.3 81.3 556.3 81.7 556.9 81.9C558.3 82.5 564.8 85.7 565.9 86.4C566.4 86.7 566.8 87.0 566.9 87.0C567.2 87.0 571.9 90.3 573.6 91.7C578.6 95.8 582.9 100.8 586.2 106.2C587.3 108.1 590.0 113.8 590.0 114.3C590.0 114.4 590.2 114.9 590.4 115.3C590.7 116.1 591.2 117.5 591.8 119.8C591.9 120.4 592.2 121.4 592.4 122.1C592.7 123.3 593.3 126.9 593.8 131.1C593.9 132.4 594.0 158.2 593.9 198.0L593.9 262.9L569.1 262.9L544.4 262.9L544.2 250.1C544.1 238.3 544.1 237.4 543.7 237.3C543.4 237.2 543.2 237.4 543.0 237.9C542.7 238.7 541.3 240.9 539.2 243.9C537.8 245.8 532.1 251.9 529.7 253.9C529.2 254.4 527.8 255.4 526.5 256.3C523.4 258.3 523.3 258.4 522.2 258.9C521.8 259.2 521.1 259.5 520.9 259.7C520.6 259.8 519.7 260.2 518.9 260.6C518.0 261.0 517.1 261.5 516.7 261.6C516.3 261.8 515.9 262.0 515.6 262.0C515.4 262.0 514.8 262.2 514.3 262.5C513.8 262.8 513.2 263.0 513.0 263.0C512.7 263.0 511.9 263.2 511.2 263.5C509.7 264.0 506.3 264.8 502.8 265.4C498.3 266.2 488.7 266.4 481.1 266.0ZM510.6 230.1C512.6 229.9 514.6 229.6 515.2 229.4C515.8 229.2 516.6 229.0 516.8 229.0C517.3 229.0 519.0 228.4 522.5 227.1C524.8 226.2 529.1 223.8 531.4 221.9C534.1 219.7 537.6 215.6 539.2 212.9C540.1 211.1 541.0 209.4 541.0 209.1C541.0 209.0 541.2 208.4 541.5 207.9C541.8 207.3 542.0 206.7 542.0 206.4C542.0 206.2 542.2 205.6 542.4 205.1C543.3 202.8 543.6 198.6 543.6 187.8C543.6 175.8 543.9 177.0 540.9 178.1C538.8 178.9 537.1 179.4 535.2 179.9C534.5 180.0 533.2 180.4 532.4 180.6C529.5 181.3 526.3 182.0 525.9 182.0C525.6 182.0 524.3 182.2 523.0 182.5C520.1 183.1 513.1 184.3 509.2 184.8C507.6 185.0 505.3 185.4 501.6 186.2C498.9 186.8 497.2 187.2 496.2 187.6C495.7 187.8 495.0 188.0 494.7 188.0C494.5 188.0 493.8 188.2 493.3 188.5C492.8 188.8 492.2 189.0 491.9 189.0C491.7 189.0 491.1 189.2 490.5 189.5C490.0 189.7 488.9 190.3 488.0 190.8C479.2 195.0 474.9 201.6 475.3 210.3C475.4 211.8 475.6 213.8 475.8 214.6C476.3 216.6 477.7 219.5 479.1 221.2C480.2 222.7 483.1 225.3 484.5 226.0C485.0 226.3 485.5 226.6 485.8 226.7C489.6 228.9 493.8 229.9 501.9 230.6C503.2 230.7 506.4 230.5 510.6 230.1ZM654.4 265.7C653.8 265.6 653.1 265.4 652.7 265.3C652.3 265.1 651.7 265.0 651.4 265.0C651.1 265.0 650.4 264.8 649.9 264.5C649.3 264.2 648.7 264.0 648.6 264.0C648.2 264.0 644.7 262.2 643.7 261.4C640.2 259.0 637.2 256.0 635.1 253.0C633.9 251.1 632.0 247.5 632.0 246.9C632.0 246.7 631.8 246.2 631.6 245.8C631.5 245.4 631.1 243.7 630.8 241.9C629.1 232.2 631.8 223.2 638.5 216.2C639.4 215.3 643.0 212.3 643.9 211.8C645.8 210.7 647.0 210.0 647.3 210.0C647.4 210.0 647.9 209.8 648.5 209.5C650.8 208.3 656.2 207.2 659.9 207.2C663.4 207.3 668.7 208.3 671.4 209.5C671.9 209.8 672.5 210.0 672.8 210.1C673.0 210.2 673.6 210.5 674.1 210.9C674.7 211.2 675.5 211.7 676.0 212.0C677.5 212.8 681.3 216.4 683.0 218.5C685.0 221.0 686.0 222.6 687.4 225.9C689.6 231.1 689.7 241.9 687.4 247.4C684.3 255.2 677.8 261.6 670.4 264.3C669.2 264.7 667.7 265.2 665.1 265.7C663.9 266.0 655.8 266.0 654.4 265.7Z";
const CORES={preta:"#151515",off:"#ece7db",verde:"#1f4436"};
P.forEach(p=>p.curto=p.nome.replace("Camiseta Oversized ",""));
const byId=id=>P.find(p=>p.id===id);

/* VÍDEOS DOS INFLUENCIADORES
   src: arquivo do vídeo vertical (9:16, .mp4) · quem: @ do influenciador · produto: código do produto do vídeo */
const VIDEOS=[
 {src:"./assets/videos/ddd.mp4",poster:"./assets/videos/ddd.jpg",quem:"Ensaio de agosto",produto:"d3-03"},
 {src:"./assets/videos/dasruas.mp4",poster:"./assets/videos/dasruas.jpg",quem:"Ensaio de agosto",produto:"d3-04"},
 {src:"./assets/videos/p2.mp4?v=2",poster:"./assets/videos/p2.jpg",quem:"Ensaio de agosto",produto:"d2-03",cor:"off"}
];
const CARDS=[
 {t:"Cria de Rua",cat:"Cria de Rua",img:{src:"./assets/fotos/c1.jpg?v=3",alt:"Rapaz de camiseta preta Don't Do Drugs."}},
 {t:"Cria do Corre",cat:"Cria do Corre",img:{src:"./assets/fotos/c2.jpg?v=3",alt:"Rapaz de camiseta off-white Cria do Corre."}},
 {t:"Cria de Fé",cat:"Cria de Fé",img:{src:"./assets/fotos/c3.jpg?v=3",alt:"Moça de camiseta bege Faith Over Fear."}},
 {t:"Brasil com S",cat:"Brasil com S",img:{src:"./assets/fotos/c4.jpg?v=3",alt:"Moça de camiseta preta Se Custa Sua Paz."}}
];
const minP=c=>{const ps=P.filter(p=>c==="todas"||p.categoria===c||p.cor===c||(p.cores||[]).some(x=>x.id===c));return Math.min(...(ps.length?ps:P).map(p=>p.preco))};
const tee=hex=>`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M70 22l-48 22 12 38 22-8v108h88V74l22 8 12-38-48-22c-4 14-16 22-30 22S74 36 70 22z" fill="${hex}" stroke="#0003" stroke-width="2"/></svg>`;
const pimg=(p0,cid)=>{const c=(p0.cores||[]).find(x=>x.id===cid)||(p0.cores||[])[0];const fs=c?c.fotos:p0.fotos;const f=(fs||[]).find(x=>/assets\/produtos\//.test(x))||(fs||[])[0]||p0.fotos[1]||p0.fotos[0];
 const u=!f?"":/^https?:/.test(f)?f:f.startsWith(".")?fx(f):/^assets\//.test(f)?AB+f:foto(f);
 return `<span class="ns-pp"><span class="ns-fb">${tee(c&&c.hex||CORES[p0.cor]||"#151515")}</span>${u?`<img src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()">`:""}</span>`};

const CSS=`
.ns{--g:#262626;padding:clamp(40px,6vw,80px) 0 clamp(20px,3vw,40px);background:#fff;overflow-x:clip}
.ns-cp{position:relative;padding-top:clamp(28px,4vw,48px)}
.ns-bg{position:absolute;left:clamp(0px,2vw,40px);right:clamp(0px,2vw,40px);top:0;height:calc(100% - clamp(48px,5vw,72px));background:#000;overflow:hidden}
.ns-bg svg{position:absolute;width:150%;left:-25%;top:-30%;height:auto;transform:rotate(-14deg)}
.ns-bg use{fill:var(--g)}
.ns-in{position:relative;max-width:1040px;margin:0 auto;padding:0 16px}
.ns-h{color:#fff;margin-bottom:clamp(20px,3vw,36px)}
.ns-h h2{margin:0;font:400 clamp(34px,4.2vw,56px)/1 Anton,sans-serif;text-transform:uppercase}
.ns-h p{margin:8px 0 0;color:#cfcfcf;font-size:15px}
.ns-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,2vw,24px)}
.ns-cc{position:relative;aspect-ratio:9/10;overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:end;align-items:center;text-align:center;padding:22px 14px;text-decoration:none;background:linear-gradient(160deg,#3a3a3a,#111)}
.ns-cc .ns-art{position:absolute;inset:0}
.ns-cc .ns-art svg{position:absolute;width:70%;left:15%;top:6%;filter:drop-shadow(0 18px 22px #0007);transition:transform .5s}
.ns-cc:hover .ns-art svg{transform:translateY(-6px) rotate(-3deg)}
.ns-cc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s}
.ns-cc:hover img{transform:scale(1.04)}
.ns-cc::after{content:"";position:absolute;inset:38% 0 0;background:linear-gradient(transparent,#000d)}
.ns-cc,.ns-cc:hover,.ns-cc:visited{color:#fff!important;text-decoration:none!important}
.ns-cc>span:not(.ns-art){position:relative;z-index:2;color:#fff}
.ns-t{font:400 clamp(22px,2.1vw,32px)/1 Anton,sans-serif;text-transform:uppercase}
.ns-s{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-top:8px;opacity:.85}
.ns-p{font:400 clamp(30px,3.1vw,46px)/1 Anton,sans-serif;margin:2px 0 14px}
.ns-shop{border:1.5px solid #fff;padding:0 16px;min-height:36px;display:inline-flex;align-items:center;font-weight:700;font-size:13px;letter-spacing:.14em;transition:background .2s,color .2s}
.ns-cc:hover .ns-shop{background:#fff;color:#000}
.ns-w{max-width:1300px;margin:0 auto;padding:0 16px}
.ns-vh{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:clamp(36px,5vw,64px) 0 16px}
.ns-vh h2{margin:0;font:400 clamp(30px,3.6vw,48px)/1 Anton,sans-serif;text-transform:uppercase}
.ns-ar{display:flex;gap:8px}
.ns-ar button{width:44px;height:44px;border-radius:50%;border:0;background:#000;color:#fff;font:700 18px/1 Inter,sans-serif;cursor:pointer}
.ns-ar button:hover{background:var(--verde,#1f4a40)}
.ns-row{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.ns-row::-webkit-scrollbar{display:none}
.ns-vd{flex:0 0 clamp(190px,calc((100% - 56px)/4.2),310px);scroll-snap-align:start;position:relative;aspect-ratio:9/16;overflow:hidden;background:#1a1a1a;color:#fff;border:0;padding:0;text-align:left;cursor:pointer;font-family:Inter,sans-serif}
.ns-vd video,.ns-vd .ns-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ns-ph{display:grid;place-items:center;background:linear-gradient(170deg,#2a2a2a,#0d0d0d)}
.ns-ph svg{width:62%}
.ns-vd::after{content:"";position:absolute;inset:0;background:#ffffff14;transition:background .3s;z-index:1}
.ns-vd:hover::after{background:transparent}
.ns-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;border:2px solid #ffffffd9;display:grid;place-items:center;z-index:2;background:transparent;transition:transform .2s}
.ns-play svg{width:16px;height:16px;margin-left:2px}
.ns-chip{position:absolute;left:14px;right:14px;bottom:14px;z-index:2;display:grid;grid-template-columns:52px minmax(0,1fr);gap:12px;align-items:center;padding:7px;background:#3a3a3acc;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.ns-chip .ns-pp{background:#fff}
.ns-chip-t{display:grid;gap:2px;color:#fff;font-size:13px;line-height:1.25}
.ns-chip-t span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.ns-chip-t b{font-size:13px;font-weight:700}
@media(max-width:767px){.ns-chip{left:8px;right:8px;bottom:8px;grid-template-columns:40px minmax(0,1fr);gap:8px;padding:5px}.ns-chip-t,.ns-chip-t b{font-size:11px}}
.ns-vd:hover .ns-play{transform:translate(-50%,-50%) scale(1.1)}
.ns-vi{position:absolute;left:12px;right:12px;bottom:12px;z-index:2}
.ns-vi b{display:block;font-size:14px}
.ns-vi small{display:block;font-size:12px;opacity:.85;margin-top:3px}
.ns-exm{position:absolute;top:10px;left:10px;z-index:2;font-size:11px;font-weight:700;background:#fff2;border:1px solid #fff4;padding:2px 8px;border-radius:99px}
@media(max-width:767px){
 .ns-cards{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:72%;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px;scrollbar-width:none}
 .ns-cc{scroll-snap-align:start}
 .ns-vd{flex-basis:44%}
 .ns-ar{display:none}
}
/* player */
.ns-pl{position:fixed;inset:0;z-index:1000;background:#000e;display:none;align-items:center;justify-content:center;font-family:Inter,sans-serif}
.ns-pl.on{display:flex}
.ns-box{position:relative;height:min(92vh,820px);aspect-ratio:9/16;max-width:100vw;background:#111;overflow:hidden}
@media(max-width:600px){.ns-box{height:100%;width:100%;aspect-ratio:auto}}
.ns-box video,.ns-box .ns-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ns-box .ns-ph{color:#fff;text-align:center;padding:30px}
.ns-box .ns-ph svg{width:200px;display:block;margin:0 auto}
.ns-bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}
.ns-bars i{flex:1;height:3px;background:#fff4;border-radius:2px;overflow:hidden}
.ns-bars i b{display:block;height:100%;width:0;background:#fff}
.ns-top{position:absolute;top:22px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;z-index:3;color:#fff;font-weight:700}
.ns-top button{width:44px;height:44px;border-radius:50%;border:0;background:#0006;color:#fff;font-size:20px;cursor:pointer}
.ns-nav{position:absolute;top:0;bottom:170px;width:35%;z-index:2;background:none;border:0;cursor:pointer}
.ns-nav.l{left:0}.ns-nav.r{right:0}
.ns-prod{position:absolute;left:12px;right:12px;bottom:12px;z-index:3;background:#fff;color:#000;padding:10px;display:grid;gap:8px}
.ns-prod-top{display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:center}
.ns-pp{position:relative;display:block;aspect-ratio:1;background:#eee;overflow:hidden}
.ns-pp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ns-fb{position:absolute;inset:0;display:grid;place-items:center}.ns-fb svg{width:76%}
.ns-prod-top span{font-size:13px;line-height:1.3}
.ns-prod form{display:flex;gap:6px;align-items:stretch}
.ns-tm{flex:1;display:flex;gap:4px}
.ns-tm button{flex:1;min-height:40px;border:1px solid #999;background:#fff;font-weight:700;cursor:pointer}
.ns-tm button[aria-pressed=true]{background:#000;color:#fff;border-color:#000}
.ns-buy{border:0;background:#000;color:#fff;font-weight:700;padding:0 16px;min-height:40px;cursor:pointer;border-radius:20px}
.ns-buy:hover{background:var(--verde,#1f4a40)}
.ns-ver{display:inline-block;margin-top:4px;font-size:13px;font-weight:700;color:#000;text-decoration:underline;text-underline-offset:3px}
.ns-ver:hover{color:var(--verde,#1f4a40)}
.ns-err{font-size:12px;color:#b3261e;font-weight:600;min-height:0}
`;

function mount(host){
if(window.__CATALOGO&&window.__CATALOGO.length)P=window.__CATALOGO.map(p=>({...p,desc:p.descricao,curto:p.nome}));
 if(!host||host.dataset.ok)return;host.dataset.ok="1";
 if(!document.getElementById("ns-css")){const st=document.createElement("style");st.id="ns-css";st.textContent=CSS;document.head.appendChild(st)}
 const uses=[[-60,10],[740,-40],[140,330],[940,300],[-160,640],[640,620]].map(([x,y])=>`<use href="#ns-lg" transform="translate(${x} ${y}) scale(1.15)"/>`).join("");
 host.innerHTML=`<section class="ns" aria-labelledby="ns-t">
  <div class="ns-cp">
   <div class="ns-bg" aria-hidden="true"><svg viewBox="0 0 1400 900"><defs><path id="ns-lg" fill-rule="evenodd" d="${LOGO}"/></defs>${uses}</svg></div>
   <div class="ns-in">
    <div class="ns-h"><h2 id="ns-t">Coleção Cria</h2><p>O melhor do streetwear de Rio Preto, direto pra você.</p></div>
    <div class="ns-cards">${CARDS.filter(c=>!c.cat||P.some(p=>p.categoria===c.cat)).map(c=>`<a class="ns-cc" href="${esc(AB+"produtos?categoria="+encodeURIComponent(c.cat||""))}" data-ns-shop="${esc(c.cat||"")}">
      <span class="ns-art">${tee("#151515")}${c.img?`<img src="${esc(c.img.src?fx(c.img.src):look(c.img.id))}" alt="${esc(c.img.alt)}" onerror="this.remove()">`:""}</span>
      <span class="ns-t">${esc(c.t)}</span><span class="ns-s">A partir de</span><span class="ns-p">${brl(minP(c.cat||"todas"))}</span><span class="ns-shop">SHOP ›</span></a>`).join("")}</div>
   </div>
  </div>
  <div class="ns-w">
   <div class="ns-vh"><h2>Inspirações Cria</h2><div class="ns-ar"><button type="button" data-ns-row="-1" aria-label="Vídeos anteriores">←</button><button type="button" data-ns-row="1" aria-label="Próximos vídeos">→</button></div></div>
   <div class="ns-row" id="ns-row">${VIDEOS.map((v,i)=>{const p=byId(v.produto);return `<button class="ns-vd" type="button" data-ns-v="${i}" aria-label="Ver vídeo de ${esc(v.quem)}">
     ${v.src?`<video src="${esc(fx(v.src))}"${v.poster?` poster="${esc(fx(v.poster))}"`:""} muted autoplay playsinline loop preload="metadata" disablepictureinpicture></video>`:`<span class="ns-ph">${p?tee(CORES[p.cor]):""}</span><span class="ns-exm">exemplo</span>`}
     <span class="ns-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span>
     ${p?`<span class="ns-chip">${pimg(p,v.cor)}<span class="ns-chip-t"><span title="${esc(p.nome)}">${esc(p.curto)}${(()=>{const c=(p.cores||[]).find(x=>x.id===v.cor);return c&&p.cores.length>1?" · "+esc(c.nome):""})()}</span><b>${brl(p.preco).replace("R$","R$ ")}</b></span></span>`:""}</button>`}).join("")}</div>
  </div></section>`;
 const row=host.querySelector("#ns-row");
 /* vídeos tocam sempre, sem som, enquanto estão na tela */
 const vids=[...row.querySelectorAll("video")];
 vids.forEach(v=>{v.muted=true;v.defaultMuted=true});
 if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.25});
  vids.forEach(v=>io.observe(v));
 }else vids.forEach(v=>v.play().catch(()=>{}));
 host.addEventListener("click",e=>{
  const s=e.target.closest("[data-ns-shop]");
  if(s){e.preventDefault();const url=s.getAttribute("href");try{history.pushState({},"",url);window.dispatchEvent(new PopStateEvent("popstate",{state:history.state}));window.scrollTo(0,0)}catch(_){location.href=url}return}
  const r=e.target.closest("[data-ns-row]");if(r){row.scrollBy({left:+r.dataset.nsRow*row.clientWidth*.9,behavior:"smooth"});return}
  const v=e.target.closest("[data-ns-v]");if(v)abrir(+v.dataset.nsV);
 });
}

/* player em tela cheia */
let pl,vi=0,timer=null,last=null,tam=null;
const DUR=8000;
function abrir(i){
 if(!pl){pl=document.createElement("div");pl.className="ns-pl";pl.setAttribute("role","dialog");pl.setAttribute("aria-modal","true");pl.setAttribute("aria-label","Vídeo");document.body.appendChild(pl);
  pl.addEventListener("click",clique);document.addEventListener("keydown",tecla)}
 vi=(i+VIDEOS.length)%VIDEOS.length;tam=null;clearInterval(timer);
 const v=VIDEOS[vi],p=byId(v.produto);if(p&&v.cor){window.__corSel=window.__corSel||{};window.__corSel[p.id]=v.cor}
 pl.innerHTML=`<div class="ns-box">
  <div class="ns-bars">${VIDEOS.map((_,k)=>`<i><b style="width:${k<vi?100:0}%"></b></i>`).join("")}</div>
  <div class="ns-top"><span>${esc(v.quem)}</span><span style="display:flex;gap:6px">${v.src?'<button type="button" data-ns-snd aria-label="Ativar som">🔇</button>':""}<button type="button" data-ns-x aria-label="Fechar vídeo">×</button></span></div>
  ${v.src?`<video id="ns-v" src="${esc(fx(v.src))}" autoplay muted playsinline></video>`:`<div class="ns-ph"><div>${p?tee(CORES[p.cor]):""}<p style="margin:10px 0 0;font-weight:700">Aqui entra o vídeo vertical do influenciador</p><p style="margin:4px 0 0;opacity:.7;font-size:13px">Exemplo — envie o vídeo e eu coloco</p></div></div>`}
  <button class="ns-nav l" type="button" data-ns-pv="-1" aria-label="Vídeo anterior"></button><button class="ns-nav r" type="button" data-ns-pv="1" aria-label="Próximo vídeo"></button>
  ${p?`<div class="ns-prod"><div class="ns-prod-top">${pimg(p,v.cor)}<span>${esc(p.nome)}${(()=>{const c=(p.cores||[]).find(x=>x.id===v.cor);return c&&p.cores.length>1?" · "+esc(c.nome):""})()}<br><b>${brl(p.preco)}</b><br><a class="ns-ver" href="${esc(AB+"produto/"+(p.slug||""))}" data-ns-ir>Ir para o produto ›</a></span></div>
   <form action="${LOJA}/comprar/" method="post" target="_blank" id="ns-f">
    <input type="hidden" name="add_to_cart" value="${esc(p.id)}"><input type="hidden" name="variation[0]" id="ns-tv" value=""><input type="hidden" name="quantity" value="1">
    <div class="ns-tm" role="group" aria-label="Tamanho">${["P","M","G","GG"].map(t=>`<button type="button" data-ns-t="${t}" aria-pressed="false">${t}</button>`).join("")}</div>
    <button class="ns-buy" type="submit">Comprar</button>
   </form><div class="ns-err" id="ns-e" aria-live="polite"></div></div>`:""}
 </div>`;
 const bar=pl.querySelectorAll(".ns-bars b")[vi],vid=pl.querySelector("#ns-v");
 if(vid){vid.addEventListener("timeupdate",()=>{if(vid.duration)bar.style.width=vid.currentTime/vid.duration*100+"%"});vid.addEventListener("ended",()=>abrir(vi+1));vid.play().catch(()=>{})}
 else{const t0=Date.now();timer=setInterval(()=>{const f=(Date.now()-t0)/DUR;bar.style.width=Math.min(100,f*100)+"%";if(f>=1)abrir(vi+1)},80)}
 const f=pl.querySelector("#ns-f");
 if(f)f.addEventListener("submit",e=>{if(!tam){e.preventDefault();pl.querySelector("#ns-e").textContent="Escolha um tamanho."}});
 if(!pl.classList.contains("on")){last=document.activeElement;pl.classList.add("on");document.body.style.overflow="hidden"}
 pl.querySelector("[data-ns-x]").focus();
}
function pausar(){clearInterval(timer);const v=pl.querySelector("#ns-v");if(v)v.pause()}
function fechar(){clearInterval(timer);pl.innerHTML="";pl.classList.remove("on");document.body.style.overflow="";if(last)last.focus()}
function clique(e){
 const t=e.target;
 if(t.closest("[data-ns-x]")||t===pl){fechar();return}
 const ir=t.closest("[data-ns-ir]");if(ir){e.preventDefault();const url=ir.getAttribute("href");fechar();try{history.pushState({},"",url);window.dispatchEvent(new PopStateEvent("popstate",{state:history.state}));window.scrollTo(0,0);setTimeout(()=>{if(!document.querySelector(".lj-pd"))location.href=url},900)}catch(_){location.href=url}return}
 const pv=t.closest("[data-ns-pv]");if(pv){abrir(vi+ +pv.dataset.nsPv);return}
 const s=t.closest("[data-ns-snd]");if(s){const v=pl.querySelector("#ns-v");v.muted=!v.muted;s.textContent=v.muted?"🔇":"🔊";return}
 const tb=t.closest("[data-ns-t]");if(tb){tam=tb.dataset.nsT;pl.querySelectorAll("[data-ns-t]").forEach(b=>b.setAttribute("aria-pressed",b===tb));pl.querySelector("#ns-tv").value=tam;pl.querySelector("#ns-e").textContent="";pausar();return}
}
function tecla(e){if(!pl.classList.contains("on"))return;if(e.key==="Escape")fechar();if(e.key==="ArrowRight")abrir(vi+1);if(e.key==="ArrowLeft")abrir(vi-1)}

window.CriaNS=mount;
})();
