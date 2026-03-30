// ═══════════════════════════════════════════════════════
//  dados.js — Banco de dados compartilhado MercadoApp
//  Inclua este arquivo em todos os 3 apps (admin/cliente/motoboy)
//  Os dados são sincronizados via localStorage
// ═══════════════════════════════════════════════════════

const DB = {
  // ── Chave de leitura/escrita ─────────────────────────
  get: (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  on: (k, cb) => {
    window.addEventListener('storage', e => { if (e.key === k) cb(DB.get(k, null)); });
    window.addEventListener('mercado_update', e => { if (e.detail === k) cb(DB.get(k, null)); });
  },
  emit: (k) => { window.dispatchEvent(new CustomEvent('mercado_update', { detail: k })); },
  save: (k, v) => { DB.set(k, v); DB.emit(k); },
};

// ── Utilitários ──────────────────────────────────────
const currency = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const nowStr = () => new Date().toLocaleString('pt-BR');
const todayStr = () => new Date().toLocaleDateString('pt-BR');
const genId = () => '#' + Math.floor(10000 + Math.random() * 90000);

// ── 150 Produtos Iniciais ────────────────────────────
const PRODUTOS_INICIAIS = [
  // MERCEARIA (30)
  { id:1,  nome:'Arroz Branco 5kg',         venda:28.90, custo:18.50, estoque:50, categoria:'Mercearia',  img:'🌾' },
  { id:2,  nome:'Feijão Carioca 1kg',       venda:8.50,  custo:5.20,  estoque:60, categoria:'Mercearia',  img:'🫘' },
  { id:3,  nome:'Feijão Preto 1kg',         venda:9.00,  custo:5.80,  estoque:40, categoria:'Mercearia',  img:'🫘' },
  { id:4,  nome:'Óleo de Soja 900ml',       venda:7.90,  custo:5.00,  estoque:45, categoria:'Mercearia',  img:'🫙' },
  { id:5,  nome:'Açúcar Cristal 1kg',       venda:4.80,  custo:3.10,  estoque:70, categoria:'Mercearia',  img:'🍬' },
  { id:6,  nome:'Açúcar Refinado 1kg',      venda:5.20,  custo:3.40,  estoque:55, categoria:'Mercearia',  img:'🍬' },
  { id:7,  nome:'Sal Refinado 1kg',         venda:2.50,  custo:1.40,  estoque:80, categoria:'Mercearia',  img:'🧂' },
  { id:8,  nome:'Farinha de Trigo 1kg',     venda:5.90,  custo:3.70,  estoque:52, categoria:'Mercearia',  img:'🌾' },
  { id:9,  nome:'Macarrão Espaguete 500g',  venda:4.50,  custo:2.80,  estoque:60, categoria:'Mercearia',  img:'🍝' },
  { id:10, nome:'Macarrão Parafuso 500g',   venda:4.50,  custo:2.80,  estoque:55, categoria:'Mercearia',  img:'🍝' },
  { id:11, nome:'Macarrão Penne 500g',      venda:4.80,  custo:3.00,  estoque:45, categoria:'Mercearia',  img:'🍝' },
  { id:12, nome:'Molho de Tomate 340g',     venda:4.20,  custo:2.50,  estoque:60, categoria:'Mercearia',  img:'🍅' },
  { id:13, nome:'Extrato de Tomate 340g',   venda:3.80,  custo:2.20,  estoque:50, categoria:'Mercearia',  img:'🍅' },
  { id:14, nome:'Azeite Extra Virgem 500ml',venda:32.90, custo:22.00, estoque:20, categoria:'Mercearia',  img:'🫒' },
  { id:15, nome:'Vinagre de Maçã 750ml',    venda:6.90,  custo:4.00,  estoque:30, categoria:'Mercearia',  img:'🍶' },
  { id:16, nome:'Farinha de Mandioca 1kg',  venda:5.50,  custo:3.30,  estoque:35, categoria:'Mercearia',  img:'🌾' },
  { id:17, nome:'Amido de Milho 500g',      venda:4.20,  custo:2.60,  estoque:40, categoria:'Mercearia',  img:'🌽' },
  { id:18, nome:'Fermento Biológico 10g',   venda:3.50,  custo:2.00,  estoque:60, categoria:'Mercearia',  img:'🍞' },
  { id:19, nome:'Fermento em Pó 100g',      venda:4.90,  custo:2.90,  estoque:45, categoria:'Mercearia',  img:'🍞' },
  { id:20, nome:'Achocolatado em Pó 400g',  venda:12.90, custo:8.00,  estoque:35, categoria:'Mercearia',  img:'🍫' },
  { id:21, nome:'Leite em Pó 400g',         venda:16.90, custo:11.00, estoque:28, categoria:'Mercearia',  img:'🥛' },
  { id:22, nome:'Leite Condensado 395g',    venda:5.50,  custo:3.50,  estoque:50, categoria:'Mercearia',  img:'🥛' },
  { id:23, nome:'Creme de Leite 200g',      venda:4.80,  custo:3.00,  estoque:55, categoria:'Mercearia',  img:'🥛' },
  { id:24, nome:'Milho em Lata 200g',       venda:4.50,  custo:2.70,  estoque:40, categoria:'Mercearia',  img:'🌽' },
  { id:25, nome:'Ervilha em Lata 200g',     venda:4.20,  custo:2.60,  estoque:40, categoria:'Mercearia',  img:'🫛' },
  { id:26, nome:'Atum em Lata 170g',        venda:8.90,  custo:5.50,  estoque:50, categoria:'Mercearia',  img:'🐟' },
  { id:27, nome:'Sardinha em Lata 130g',    venda:5.90,  custo:3.50,  estoque:45, categoria:'Mercearia',  img:'🐟' },
  { id:28, nome:'Caldo de Galinha 57g',     venda:3.50,  custo:2.00,  estoque:70, categoria:'Mercearia',  img:'🍗' },
  { id:29, nome:'Tempero Completo 300g',    venda:7.90,  custo:4.80,  estoque:35, categoria:'Mercearia',  img:'🌿' },
  { id:30, nome:'Canela em Pó 30g',         venda:5.50,  custo:3.20,  estoque:30, categoria:'Mercearia',  img:'🌿' },

  // LATICÍNIOS (15)
  { id:31, nome:'Leite Integral 1L',        venda:5.20,  custo:3.40,  estoque:80, categoria:'Laticínios', img:'🥛' },
  { id:32, nome:'Leite Desnatado 1L',       venda:5.50,  custo:3.60,  estoque:60, categoria:'Laticínios', img:'🥛' },
  { id:33, nome:'Manteiga Tradicional 200g',venda:11.90, custo:7.50,  estoque:30, categoria:'Laticínios', img:'🧈' },
  { id:34, nome:'Margarina 500g',           venda:7.90,  custo:5.00,  estoque:40, categoria:'Laticínios', img:'🧈' },
  { id:35, nome:'Queijo Mussarela 300g',    venda:16.90, custo:11.00, estoque:25, categoria:'Laticínios', img:'🧀' },
  { id:36, nome:'Queijo Prato 300g',        venda:15.90, custo:10.50, estoque:22, categoria:'Laticínios', img:'🧀' },
  { id:37, nome:'Requeijão Cremoso 200g',   venda:8.90,  custo:5.50,  estoque:35, categoria:'Laticínios', img:'🧀' },
  { id:38, nome:'Iogurte Natural 170g',     venda:3.50,  custo:2.10,  estoque:50, categoria:'Laticínios', img:'🥣' },
  { id:39, nome:'Iogurte de Morango 170g',  venda:3.80,  custo:2.30,  estoque:45, categoria:'Laticínios', img:'🍓' },
  { id:40, nome:'Iogurte Grego 100g',       venda:5.90,  custo:3.50,  estoque:30, categoria:'Laticínios', img:'🥣' },
  { id:41, nome:'Creme de Queijo 150g',     venda:9.90,  custo:6.00,  estoque:25, categoria:'Laticínios', img:'🧀' },
  { id:42, nome:'Ovos Caipira Dz',          venda:12.00, custo:8.00,  estoque:50, categoria:'Laticínios', img:'🥚' },
  { id:43, nome:'Ovos Brancos Dz',          venda:10.00, custo:6.50,  estoque:60, categoria:'Laticínios', img:'🥚' },
  { id:44, nome:'Nata 200g',                venda:7.50,  custo:4.50,  estoque:20, categoria:'Laticínios', img:'🥛' },
  { id:45, nome:'Bebida Láctea 1L',         venda:4.90,  custo:3.00,  estoque:35, categoria:'Laticínios', img:'🥛' },

  // PADARIA (10)
  { id:46, nome:'Pão de Forma 500g',        venda:7.50,  custo:4.80,  estoque:30, categoria:'Padaria',    img:'🍞' },
  { id:47, nome:'Pão de Forma Integral 500g',venda:8.50, custo:5.50,  estoque:25, categoria:'Padaria',    img:'🍞' },
  { id:48, nome:'Pão de Hot Dog 8un',       venda:5.90,  custo:3.50,  estoque:20, categoria:'Padaria',    img:'🌭' },
  { id:49, nome:'Pão de Hambúrguer 8un',    venda:6.50,  custo:4.00,  estoque:20, categoria:'Padaria',    img:'🍔' },
  { id:50, nome:'Torrada Tradicional 200g', venda:6.90,  custo:4.20,  estoque:25, categoria:'Padaria',    img:'🍞' },
  { id:51, nome:'Bolo de Chocolate 300g',   venda:12.90, custo:7.50,  estoque:15, categoria:'Padaria',    img:'🎂' },
  { id:52, nome:'Croissant 4un',            venda:9.90,  custo:5.80,  estoque:12, categoria:'Padaria',    img:'🥐' },
  { id:53, nome:'Wafer Chocolate 3un',      venda:5.50,  custo:3.20,  estoque:30, categoria:'Padaria',    img:'🧇' },
  { id:54, nome:'Pão Sírio 8un',            venda:7.90,  custo:4.80,  estoque:18, categoria:'Padaria',    img:'🫓' },
  { id:55, nome:'Pão de Queijo Cong. 400g', venda:14.90, custo:9.00,  estoque:20, categoria:'Padaria',    img:'🧀' },

  // CARNES (15)
  { id:56, nome:'Frango Inteiro Cong. 1kg', venda:22.00, custo:14.00, estoque:30, categoria:'Carnes',     img:'🍗' },
  { id:57, nome:'Peito de Frango 1kg',      venda:26.00, custo:17.00, estoque:25, categoria:'Carnes',     img:'🍗' },
  { id:58, nome:'Coxa de Frango 1kg',       venda:19.90, custo:13.00, estoque:28, categoria:'Carnes',     img:'🍗' },
  { id:59, nome:'Filé de Frango 500g',      venda:16.90, custo:11.00, estoque:22, categoria:'Carnes',     img:'🍗' },
  { id:60, nome:'Carne Moída 500g',         venda:19.90, custo:13.00, estoque:20, categoria:'Carnes',     img:'🥩' },
  { id:61, nome:'Patinho Bovino 500g',      venda:24.90, custo:16.00, estoque:18, categoria:'Carnes',     img:'🥩' },
  { id:62, nome:'Músculo Bovino 500g',      venda:18.90, custo:12.00, estoque:15, categoria:'Carnes',     img:'🥩' },
  { id:63, nome:'Linguiça Toscana 500g',    venda:16.90, custo:10.50, estoque:25, categoria:'Carnes',     img:'🌭' },
  { id:64, nome:'Salsicha Hot Dog 500g',    venda:10.90, custo:6.50,  estoque:30, categoria:'Carnes',     img:'🌭' },
  { id:65, nome:'Presunto Fatiado 200g',    venda:9.90,  custo:6.00,  estoque:25, categoria:'Carnes',     img:'🥓' },
  { id:66, nome:'Peito de Peru Fatiado 200g',venda:12.90,custo:8.00,  estoque:20, categoria:'Carnes',     img:'🦃' },
  { id:67, nome:'Bacon Defumado 200g',      venda:11.90, custo:7.50,  estoque:22, categoria:'Carnes',     img:'🥓' },
  { id:68, nome:'Calabresa Defumada 300g',  venda:13.90, custo:8.50,  estoque:18, categoria:'Carnes',     img:'🌭' },
  { id:69, nome:'Mortadela Fatiada 200g',   venda:7.90,  custo:4.80,  estoque:28, categoria:'Carnes',     img:'🥓' },
  { id:70, nome:'Costela Suína 500g',       venda:17.90, custo:11.50, estoque:15, categoria:'Carnes',     img:'🥩' },

  // BEBIDAS (20)
  { id:71, nome:'Água Mineral 1,5L',        venda:3.00,  custo:1.50,  estoque:100,categoria:'Bebidas',    img:'💧' },
  { id:72, nome:'Água Mineral 500ml',       venda:2.00,  custo:0.90,  estoque:120,categoria:'Bebidas',    img:'💧' },
  { id:73, nome:'Coca-Cola 2L',             venda:9.90,  custo:6.50,  estoque:40, categoria:'Bebidas',    img:'🥤' },
  { id:74, nome:'Coca-Cola Lata 350ml',     venda:4.50,  custo:2.80,  estoque:60, categoria:'Bebidas',    img:'🥤' },
  { id:75, nome:'Pepsi 2L',                 venda:8.90,  custo:5.80,  estoque:30, categoria:'Bebidas',    img:'🥤' },
  { id:76, nome:'Guaraná Antarctica 2L',    venda:8.50,  custo:5.50,  estoque:35, categoria:'Bebidas',    img:'🥤' },
  { id:77, nome:'Suco de Laranja 1L',       venda:7.90,  custo:4.80,  estoque:25, categoria:'Bebidas',    img:'🍊' },
  { id:78, nome:'Suco de Uva 1L',           venda:9.90,  custo:6.00,  estoque:20, categoria:'Bebidas',    img:'🍇' },
  { id:79, nome:'Néctar de Pêssego 1L',     venda:6.90,  custo:4.20,  estoque:22, categoria:'Bebidas',    img:'🍑' },
  { id:80, nome:'Café Torrado 500g',        venda:18.90, custo:12.00, estoque:45, categoria:'Bebidas',    img:'☕' },
  { id:81, nome:'Café Solúvel 100g',        venda:14.90, custo:9.00,  estoque:30, categoria:'Bebidas',    img:'☕' },
  { id:82, nome:'Chá Preto 25 sachês',      venda:7.90,  custo:4.50,  estoque:25, categoria:'Bebidas',    img:'🍵' },
  { id:83, nome:'Chá Verde 25 sachês',      venda:8.50,  custo:5.00,  estoque:22, categoria:'Bebidas',    img:'🍵' },
  { id:84, nome:'Cerveja Lager 350ml',      venda:4.90,  custo:3.00,  estoque:80, categoria:'Bebidas',    img:'🍺' },
  { id:85, nome:'Cerveja Long Neck 355ml',  venda:6.90,  custo:4.20,  estoque:60, categoria:'Bebidas',    img:'🍺' },
  { id:86, nome:'Vinho Tinto Suave 750ml',  venda:29.90, custo:19.00, estoque:15, categoria:'Bebidas',    img:'🍷' },
  { id:87, nome:'Isotônico Limão 500ml',    venda:6.90,  custo:4.00,  estoque:35, categoria:'Bebidas',    img:'🥤' },
  { id:88, nome:'Energético 473ml',         venda:9.90,  custo:6.00,  estoque:30, categoria:'Bebidas',    img:'⚡' },
  { id:89, nome:'Caldo de Cana 1L',         venda:5.90,  custo:3.50,  estoque:20, categoria:'Bebidas',    img:'🌿' },
  { id:90, nome:'Leite de Coco 200ml',      venda:4.90,  custo:2.90,  estoque:25, categoria:'Bebidas',    img:'🥥' },

  // SNACKS & BISCOITOS (15)
  { id:91, nome:'Biscoito Cream Cracker 200g',venda:5.50,custo:3.20,  estoque:65, categoria:'Snacks',     img:'🍪' },
  { id:92, nome:'Biscoito Maisena 200g',    venda:5.20,  custo:3.00,  estoque:60, categoria:'Snacks',     img:'🍪' },
  { id:93, nome:'Biscoito Recheado 130g',   venda:4.50,  custo:2.60,  estoque:70, categoria:'Snacks',     img:'🍪' },
  { id:94, nome:'Biscoito de Polvilho 80g',