/* ═══════════════════════════════════════════════════════════
   CYANSHOP — Banco de Dados de Produtos e Categorias
   Edite este arquivo para adicionar/modificar produtos
   ═══════════════════════════════════════════════════════════ */

/* ──── CATEGORIAS ──── */
window.CATEGORIES = [
  { id:'feminino',  name:'Feminino',  emoji:'👗', img:'assets/img/product-1.svg', count:2480, gradient:['#FCE4EC','#F48FB1'], color:'#E91E63' },
  { id:'masculino', name:'Masculino', emoji:'👔', count:1920, gradient:['#E3F2FD','#90CAF9'], color:'#2196F3' },
  { id:'kids',      name:'Kids',      emoji:'🧸', count:890,  gradient:['#FFF3E0','#FFCC80'], color:'#FF9800' },
  { id:'beleza',    name:'Beleza',    emoji:'💄', img:'assets/img/product-10.svg', count:3100, gradient:['#F3E5F5','#CE93D8'], color:'#9C27B0' },
  { id:'tech',      name:'Tech',      emoji:'📱', img:'assets/img/product-2.svg', count:5670, gradient:['#E0F7FA','#80DEEA'], color:'#00BCD4' },
  { id:'casa',      name:'Casa',      emoji:'🏡', count:4230, gradient:['#E8F5E9','#A5D6A7'], color:'#4CAF50' },
  { id:'esportes',  name:'Esportes',  emoji:'⚽', count:1560, gradient:['#FBE9E7','#FFAB91'], color:'#FF5722' },
  { id:'pets',      name:'Pets',      emoji:'🐾', count:780,  gradient:['#EFEBE9','#BCAAA4'], color:'#795548' },
];

/* ──── PRODUTOS ──── */
window.PRODUCTS = [
  {
    id:1, name:'Vestido Floral Verão Premium', brand:'ZaraBR',
    price:129.90, original:259.90, discount:50,
    emoji:'👗', cat:'feminino', tag:'oferta',
    rating:4.8, reviews:1420, sold:'2.1k',
    colors:['#FF6B9D','#FFFFFF','#222222'],
    sizes:['PP','P','M','G','GG'],
    description:'Vestido floral leve e elegante, perfeito para o verão. Tecido de viscose premium, modelagem evasê.'
  },
  {
    id:2, name:'Smartphone Galaxy A55 5G', brand:'Samsung',
    price:1799.90, original:2399.90, discount:25,
    emoji:'📱', cat:'tech', tag:'popular',
    rating:4.9, reviews:8340, sold:'15k',
    colors:['#222222','#C0C0C0','#1B3A7A'],
    sizes:[],
    description:'Smartphone com câmera tripla 50MP, tela Super AMOLED 6.6" e bateria de 5000mAh. Processador Exynos 1480.'
  },
  {
    id:3, name:'Tênis Casual Urban Runner', brand:'NikeOff',
    price:299.90, original:499.90, discount:40,
    emoji:'👟', img:'assets/img/product-3.svg', cat:'masculino', tag:'popular',
    rating:4.7, reviews:3210, sold:'8.4k',
    colors:['#FFFFFF','#222222','#FF0000'],
    sizes:['38','39','40','41','42','43','44'],
    description:'Tênis casual com solado de borracha ultra-confortável. Palmilha ortopédica removível. Cabedal em malha respirável.'
  },
  {
    id:4, name:'Notebook UltraSlim Pro 14"', brand:'LenovoBR',
    price:3499.90, original:4599.90, discount:24,
    emoji:'💻', img:'assets/img/product-4.svg', cat:'tech', tag:'novo',
    rating:4.6, reviews:921, sold:'1.2k',
    colors:['#C0C0C0','#222222'],
    sizes:[],
    description:'Notebook ultrafino com processador Intel Core i7 de 12ª geração, 16GB RAM, SSD 512GB. Bateria de 15 horas.'
  },
  {
    id:5, name:'Perfume Bloom Rosê 100ml', brand:'LancômeBR',
    price:189.90, original:379.90, discount:50,
    emoji:'🌹', img:'assets/img/product-5.svg', cat:'beleza', tag:'oferta',
    rating:4.8, reviews:567, sold:'3.3k',
    colors:['#FFD700','#FFC0CB'],
    sizes:['30ml','50ml','100ml'],
    description:'Fragrância floral com notas de rosa, peônia e almíscar. Longa duração. Frasco de vidro com acabamento dourado.'
  },
  {
    id:6, name:'Sofá Nórdico 3 Lugares', brand:'ArteDecor',
    price:1899.90, original:2499.90, discount:24,
    emoji:'🛋️', img:'assets/img/product-6.svg', cat:'casa', tag:'popular',
    rating:4.5, reviews:234, sold:'890',
    colors:['#6B4E3D','#E8E8E8','#2C3E50'],
    sizes:[],
    description:'Sofá moderno estilo nórdico com pés em madeira maciça. Tecido suede de alta durabilidade. Almofadas inclusas.'
  },
  {
    id:7, name:'Calça Jeans Slim Premium', brand:"Levi'sBR",
    price:189.90, original:319.90, discount:41,
    emoji:'👖', img:'assets/img/product-7.svg', cat:'masculino', tag:'popular',
    rating:4.7, reviews:4520, sold:'12k',
    colors:['#1E3A5F','#222222','#808080'],
    sizes:['36','38','40','42','44','46'],
    description:'Calça jeans de alta qualidade com tecido stretch. Corte slim moderno. Lona orgânica certificada.'
  },
  {
    id:8, name:'Headphone Bluetooth Pro X', brand:'Sony',
    price:599.90, original:999.90, discount:40,
    emoji:'🎧', img:'assets/img/product-8.svg', cat:'tech', tag:'novo',
    rating:4.9, reviews:6780, sold:'20k',
    colors:['#222222','#FFFFFF','#E74C3C'],
    sizes:[],
    description:'Headphone com cancelamento de ruído ativo, bateria 30h, conexão multipoint. Qualidade de som Hi-Res Audio.'
  },
  {
    id:9, name:'Bolsa Couro Legítimo Tote', brand:'CoachBR',
    price:399.90, original:799.90, discount:50,
    emoji:'👜', img:'assets/img/product-9.svg', cat:'feminino', tag:'novo',
    rating:4.8, reviews:890, sold:'2.4k',
    colors:['#6B4E3D','#222222','#C0C0C0','#8B0000'],
    sizes:[],
    description:'Bolsa tote em couro legítimo curtido vegetalmente. Interior com divisórias e bolso com zíper. Alça de ombro.'
  },
  {
    id:10, name:'Kit Maquiagem Completo 24 Itens', brand:'MAC',
    price:349.90, original:699.90, discount:50,
    emoji:'💄', cat:'beleza', tag:'oferta',
    rating:4.6, reviews:2340, sold:'5.6k',
    colors:[],
    sizes:[],
    description:'Kit completo com base, corretivo, paleta de sombras 18 cores, blush, iluminador, batom e estojos.'
  },
  {
    id:11, name:'Smartwatch Ultra Series 9', brand:'Apple',
    price:2999.90, original:3799.90, discount:21,
    emoji:'⌚', img:'assets/img/product-11.svg', cat:'tech', tag:'popular',
    rating:4.8, reviews:9120, sold:'25k',
    colors:['#222222','#C0C0C0','#FFD700'],
    sizes:['41mm','45mm'],
    description:'Smartwatch com monitor cardíaco, GPS, rastreamento de sono e mais de 100 modos esportivos. Resistente à água 50m.'
  },
  {
    id:12, name:'Camiseta Básica Premium 100% Algodão', brand:'H&M',
    price:59.90, original:89.90, discount:33,
    emoji:'👕', img:'assets/img/product-12.svg', cat:'masculino', tag:'novo',
    rating:4.4, reviews:1560, sold:'4.2k',
    colors:['#FFFFFF','#222222','#1E3A5F','#2ECC71','#E91E63'],
    sizes:['P','M','G','GG','XG'],
    description:'Camiseta de algodão pima premium, toque suave e durável. Caimento regular. Costura reforçada nas extremidades.'
  },
  {
    id:13, name:'Cafeteira Nespresso Vertuo Plus', brand:'Nespresso',
    price:599.90, original:799.90, discount:25,
    emoji:'☕', img:'assets/img/product-13.svg', cat:'casa', tag:'popular',
    rating:4.7, reviews:3450, sold:'7.8k',
    colors:['#222222','#C0C0C0','#C0392B'],
    sizes:[],
    description:'Cafeteira de cápsulas com tecnologia Centrifusion. Prepara café, lungo, espresso e mais. Volume 1,1L.'
  },
  {
    id:14, name:'Tênis Running Performance X3', brand:'Adidas',
    price:389.90, original:619.90, discount:37,
    emoji:'👟', img:'assets/img/product-14.svg', cat:'esportes', tag:'novo',
    rating:4.8, reviews:2120, sold:'6.1k',
    colors:['#222222','#FFFFFF','#FF0000'],
    sizes:['36','37','38','39','40','41','42','43','44'],
    description:'Tênis de corrida com amortecimento Boost 360°. Solado em Continental rubber. Palmilha OrthoLite+.'
  },
  {
    id:15, name:'Blusa Elegante Cetim', brand:'ZaraBR',
    price:99.90, original:179.90, discount:44,
    emoji:'👚', img:'assets/img/product-15.svg', cat:'feminino', tag:'oferta',
    rating:4.6, reviews:780, sold:'1.8k',
    colors:['#FFFFFF','#FFB6C1','#000000'],
    sizes:['PP','P','M','G'],
    description:'Blusa de cetim com manga longa e detalhe de laço no decote. Tecido fluido. Ideal para ocasiões especiais.'
  },
  {
    id:16, name:'Tablet iPad Air M2', brand:'Apple',
    price:4299.90, original:5499.90, discount:22,
    emoji:'🖥️', img:'assets/img/product-16.svg', cat:'tech', tag:'popular',
    rating:4.9, reviews:4560, sold:'9.2k',
    colors:['#C0C0C0','#1B3A7A','#2ECC71'],
    sizes:['64GB','256GB'],
    description:'iPad Air com chip M2, tela Liquid Retina 10.9", câmera 12MP, compatível com Apple Pencil e Magic Keyboard.'
  },
  {
    id:17, name:'Ração Premium Golden para Cães', brand:'Golden',
    price:189.90, original:249.90, discount:24,
    emoji:'🐕', img:'assets/img/product-17.svg', cat:'pets', tag:'popular',
    rating:4.7, reviews:2890, sold:'11k',
    colors:[],
    sizes:['3kg','10kg','20kg'],
    description:'Ração super premium para cães adultos. Ingredientes naturais, sem conservantes artificiais. Sabor frango e arroz.'
  },
  {
    id:18, name:'Vestido Midi Tricô Chique', brand:'Renner',
    price:149.90, original:249.90, discount:40,
    emoji:'👘', img:'assets/img/product-18.svg', cat:'feminino', tag:'novo',
    rating:4.5, reviews:432, sold:'920',
    colors:['#BEIGE','#222222','#E91E63'],
    sizes:['PP','P','M','G','GG'],
    description:'Vestido midi em tricô de malha fina. Fenda lateral. Ideal para transição de estações.'
  },
  {
    id:19, name:'Fone de Ouvido TWS AirPods Pro', brand:'Apple',
    price:1499.90, original:1999.90, discount:25,
    emoji:'🎵', img:'assets/img/product-19.svg', cat:'tech', tag:'popular',
    rating:4.8, reviews:7230, sold:'18k',
    colors:['#FFFFFF'],
    sizes:[],
    description:'Fone TWS com cancelamento ativo de ruído, modo transparência, resistência ao suor IPX4. Case com carregamento wireless.'
  },
  {
    id:20, name:'Kit Skincare Vitamina C Completo', brand:'Neutrogena',
    price:249.90, original:399.90, discount:37,
    emoji:'🧴', img:'assets/img/product-20.svg', cat:'beleza', tag:'oferta',
    rating:4.7, reviews:1650, sold:'4.4k',
    colors:[],
    sizes:[],
    description:'Kit com soro vitamina C 30ml, hidratante FPS30 50ml, sérum anti-idade 20ml e protetor solar facial.'
  },
];

/* ──── FLASH SALE (produtos com > 35% desconto) ──── */
window.FLASH_PRODUCTS = window.PRODUCTS.filter(p => p.discount >= 35);

/* ──── PRODUTOS POR CATEGORIA ──── */
window.getByCategory = (cat) => window.PRODUCTS.filter(p => p.cat === cat || cat === 'all');

/* ──── BUSCA ──── */
window.searchProducts = (q) => {
  const query = q.toLowerCase().trim();
  if (!query) return [];
  return window.PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.brand.toLowerCase().includes(query) ||
    p.cat.toLowerCase().includes(query) ||
    p.description?.toLowerCase().includes(query)
  );
};

/* ──── ORDENAÇÃO ──── */
window.sortProducts = (products, by) => {
  const arr = [...products];
  switch (by) {
    case 'price-asc':  return arr.sort((a,b) => a.price - b.price);
    case 'price-desc': return arr.sort((a,b) => b.price - a.price);
    case 'rating':     return arr.sort((a,b) => b.rating - a.rating);
    case 'discount':   return arr.sort((a,b) => b.discount - a.discount);
    case 'newest':     return arr.sort((a,b) => b.id - a.id);
    default:           return arr;
  }
};

/* ──── RECOMENDADOS ──── */
window.getRelated = (productId, limit = 4) => {
  const p = window.PRODUCTS.find(x => x.id === productId);
  if (!p) return window.PRODUCTS.slice(0, limit);
  return window.PRODUCTS.filter(x => x.id !== productId && x.cat === p.cat).slice(0, limit);
};

console.log(`[CyanShop Data] ✅ ${window.PRODUCTS.length} produtos e ${window.CATEGORIES.length} categorias carregados.`);
