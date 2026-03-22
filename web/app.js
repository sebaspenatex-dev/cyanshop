/* ═══════════════════════════════════════════════════════════
   CYANSHOP — Aplicação Principal (app.js)
   Versão: 2.0
   Módulos: Carrinho, Wishlist, Auth, Busca, Slider,
            Toast, Modal, Countdown, PWA, Segurança
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ──── ESTADO GLOBAL ──── */
const CS = {
  cart:    JSON.parse(localStorage.getItem('cs_cart')    || '[]'),
  wish:    JSON.parse(localStorage.getItem('cs_wish')    || '[]'),
  recent:  JSON.parse(localStorage.getItem('cs_recent')  || '[]'),
  auth:    JSON.parse(localStorage.getItem('cs_auth')    || 'null'),
  coupon:  null,
  heroIdx: 0,
  heroTimer: null,
  featPage: 1,
  featFilter: 'all',
  FEAT_PER_PAGE: 8,
};

const COUPONS = {
  'CYAN15': { type:'percent', value:15, min:50,   desc:'15% OFF acima de R$50' },
  'FRETE0': { type:'ship',    value:0,  min:0,    desc:'Frete grátis' },
  'BEMVINDO': { type:'percent', value:20, min:100, desc:'20% OFF para novos clientes' },
};

const BR = new Intl.NumberFormat('pt-BR', { style:'currency', currency:'BRL' });

/* ──── INIT ──── */
document.addEventListener('DOMContentLoaded', () => {
  initPage();
});

function initPage() {
  renderCategories();
  renderFlashSale();
  renderFeatured();
  renderRecent();
  updateCartUI();
  updateWishUI();
  initAuthUI();
  initScrollHeader();
  initSearchInput();
  initHeroSlider();
  startCountdown();
  checkCookieBanner();
  registerSW();
}

/* ──── SCROLL HEADER ──── */
function initScrollHeader() {
  const h = document.getElementById('siteHeader');
  if (!h) return;
  window.addEventListener('scroll', () => h.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
}

/* ──── HERO SLIDER ──── */
function initHeroSlider() {
  startHeroAuto();
}
function startHeroAuto() {
  clearInterval(CS.heroTimer);
  CS.heroTimer = setInterval(() => heroSlide(1), 5000);
}
function heroSlide(dir) {
  const track = document.getElementById('heroTrack');
  const dots  = document.querySelectorAll('.hero-dot');
  if (!track) return;
  const total = track.children.length;
  CS.heroIdx = (CS.heroIdx + dir + total) % total;
  track.style.transform = `translateX(-${CS.heroIdx * 100}%)`;
  dots.forEach((d,i) => d.classList.toggle('active', i === CS.heroIdx));
  startHeroAuto();
}
function goHeroSlide(n) {
  const track = document.getElementById('heroTrack');
  const dots  = document.querySelectorAll('.hero-dot');
  if (!track) return;
  CS.heroIdx = n;
  track.style.transform = `translateX(-${n * 100}%)`;
  dots.forEach((d,i) => d.classList.toggle('active', i === n));
  startHeroAuto();
}

/* ──── COUNTDOWN ──── */
function startCountdown() {
  let total = 5*3600 + 23*60 + 47;
  const pad = n => String(n).padStart(2,'0');
  const tick = () => {
    if (total < 0) total = 6*3600;
    const h = document.getElementById('ch');
    const m = document.getElementById('cm');
    const s = document.getElementById('cs');
    if (h) h.textContent = pad(Math.floor(total/3600));
    if (m) m.textContent = pad(Math.floor((total%3600)/60));
    if (s) s.textContent = pad(total%60);
    total--;
  };
  tick();
  setInterval(tick, 1000);
}

/* ──── RENDERIZAR CATEGORIAS ──── */
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid || !window.CATEGORIES) return;
  grid.innerHTML = window.CATEGORIES.map(c => `
    <a href="products.html?cat=${c.id}" class="cat-card">
      <div class="cat-img" style="background:linear-gradient(135deg,${c.gradient[0]},${c.gradient[1]})">
        <span>${c.emoji}</span>
      </div>
      <span class="cat-name">${c.name}</span>
      <span class="cat-count">${c.count.toLocaleString('pt-BR')} produtos</span>
    </a>`).join('');
}

/* ──── RENDERIZAR FLASH SALE ──── */
function renderFlashSale() {
  const wrap = document.getElementById('flashSaleContainer');
  if (!wrap || !window.FLASH_PRODUCTS) return;
  wrap.innerHTML = window.FLASH_PRODUCTS.map(p => productCardHTML(p)).join('');
}

/* ──── RENDERIZAR DESTAQUE ──── */
function renderFeatured(reset = true) {
  const grid = document.getElementById('featuredGrid');
  if (!grid || !window.PRODUCTS) return;
  const all = CS.featFilter === 'all' ? window.PRODUCTS : window.PRODUCTS.filter(p => p.tag === CS.featFilter);
  const slice = all.slice(0, CS.featPage * CS.FEAT_PER_PAGE);
  if (reset) grid.innerHTML = '';
  grid.innerHTML = slice.map(p => productCardHTML(p)).join('');
  const btn = document.getElementById('loadMoreBtn');
  if (btn) btn.style.display = slice.length >= all.length ? 'none' : 'block';
}
function filterFeatured(tag, el) {
  CS.featFilter = tag;
  CS.featPage = 1;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  renderFeatured();
}
function loadMore() {
  CS.featPage++;
  renderFeatured(false);
}

/* ──── RENDERIZAR RECENTES ──── */
function renderRecent() {
  const sec  = document.getElementById('recentSection');
  const grid = document.getElementById('recentGrid');
  if (!sec || !grid) return;
  if (CS.recent.length === 0) { sec.style.display = 'none'; return; }
  sec.style.display = 'block';
  const items = CS.recent.map(id => window.PRODUCTS.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = items.map(p => productCardHTML(p)).join('');
}
function addToRecent(id) {
  CS.recent = [id, ...CS.recent.filter(i => i !== id)].slice(0, 10);
  localStorage.setItem('cs_recent', JSON.stringify(CS.recent));
}
function clearRecent() {
  CS.recent = [];
  localStorage.removeItem('cs_recent');
  renderRecent();
}

/* ──── PRODUCT CARD HTML ──── */
function productCardHTML(p) {
  const inWish = CS.wish.includes(p.id);
  const stars  = '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5 - Math.floor(p.rating));
  return `
  <div class="product-card" onclick="openProduct(${p.id})">
    <div class="product-img-area">
      ${p.img 
        ? `<img class="product-img-el" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="product-emoji-placeholder" style="display:none">${p.emoji}</div>`
        : `<div class="product-emoji-placeholder">${p.emoji}</div>`
      }
      <div class="product-badges">
        ${p.discount ? `<span class="badge-pill badge-sale">-${p.discount}%</span>` : ''}
        ${p.tag==='novo' ? `<span class="badge-pill badge-new">Novo</span>` : ''}
        ${p.tag==='popular' ? `<span class="badge-pill badge-hot">🔥</span>` : ''}
      </div>
      <div class="product-actions-float">
        <button class="product-action-btn ${inWish?'active-wish':''}" onclick="event.stopPropagation();toggleWish(${p.id})" title="${inWish?'Remover dos favoritos':'Adicionar aos favoritos'}">
          ${inWish ? '❤️' : '🤍'}
        </button>
        <button class="product-action-btn" onclick="event.stopPropagation();openQuickView(${p.id})" title="Visualização rápida">👁️</button>
        <button class="product-action-btn" onclick="event.stopPropagation();shareProduct(${p.id})" title="Compartilhar">🔗</button>
      </div>
      <button class="product-add-strip" onclick="event.stopPropagation();addToCart(${p.id})">
        + Adicionar ao carrinho
      </button>
    </div>
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
        <span class="stars">${stars}</span>
        <span class="rating-num">(${p.reviews.toLocaleString('pt-BR')})</span>
      </div>
      <div class="product-price-row">
        <span class="price-now">${BR.format(p.price)}</span>
        ${p.original ? `<span class="price-was">${BR.format(p.original)}</span>` : ''}
        ${p.discount ? `<span class="price-off">-${p.discount}%</span>` : ''}
      </div>
      <div class="product-sold">🛒 ${p.sold} vendidos</div>
    </div>
  </div>`;
}

/* ──── ABRIR PRODUTO ──── */
function openProduct(id) {
  addToRecent(id);
  window.location.href = `product.html?id=${id}`;
}

/* ──── QUICK VIEW ──── */
function openQuickView(id) {
  event.stopPropagation && event.stopPropagation();
  const p = window.PRODUCTS.find(x => x.id === id);
  if (!p) return;
  addToRecent(id);
  const stars = '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5 - Math.floor(p.rating));
  const content = document.getElementById('quickViewContent');
  if (!content) return;
  content.innerHTML = `
    <div class="quick-view-grid">
      <div class="qv-img-area">${p.emoji}</div>
      <div class="qv-info">
        <div class="qv-brand">${p.brand}</div>
        <div class="qv-name">${p.name}</div>
        <div class="qv-rating">
          <span class="stars">${stars}</span>
          <span>(${p.reviews.toLocaleString('pt-BR')} avaliações)</span>
          <span>· ${p.sold} vendidos</span>
        </div>
        <div class="qv-price-block">
          <span class="qv-price">${BR.format(p.price)}</span>
          ${p.original ? `<span class="qv-was">${BR.format(p.original)}</span>` : ''}
          ${p.discount ? `<span class="qv-disc">-${p.discount}%</span>` : ''}
        </div>
        ${p.colors.length ? `
          <div>
            <div class="qv-label">Cor</div>
            <div class="color-opts">
              ${p.colors.map((c,i) => `<div class="color-swatch ${i===0?'active':''}" style="background:${c}" onclick="selectColor(this)" title="${c}"></div>`).join('')}
            </div>
          </div>` : ''}
        ${p.sizes.length ? `
          <div>
            <div class="qv-label">Tamanho</div>
            <div class="size-opts">
              ${p.sizes.map((s,i) => `<button class="size-opt ${i===0?'active':''}" onclick="selectSz(this)">${s}</button>`).join('')}
            </div>
          </div>` : ''}
        <div class="qv-actions">
          <button class="qv-add-btn" onclick="addToCart(${p.id});closeQuickView()">🛒 Adicionar ao carrinho</button>
          <button class="qv-wish-btn" onclick="toggleWish(${p.id})">
            ${CS.wish.includes(p.id) ? '❤️ Nos favoritos' : '🤍 Salvar nos favoritos'}
          </button>
          <a href="product.html?id=${p.id}" class="btn btn-ghost btn-sm" style="text-align:center;justify-content:center">Ver detalhes completos →</a>
        </div>
      </div>
    </div>`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeQuickView(e) {
  if (e && e.target !== document.getElementById('modalOverlay')) return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function selectColor(el) {
  el.closest('.color-opts').querySelectorAll('.color-swatch').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}
function selectSz(el) {
  el.closest('.size-opts').querySelectorAll('.size-opt').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

/* ──── CARRINHO ──── */
function addToCart(id, qty = 1) {
  const p = window.PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = CS.cart.find(i => i.id === id);
  if (ex) {
    ex.qty += qty;
  } else {
    CS.cart.push({ id, qty, name:p.name, brand:p.brand, price:p.price, emoji:p.emoji });
  }
  saveCart();
  updateCartUI();
  showToast('✅', `${p.name}`, 'Adicionado ao carrinho!', 'success');
}
function removeFromCart(id) {
  CS.cart = CS.cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartSidebar();
}
function updateQty(id, delta) {
  const item = CS.cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  if (item.qty === 0) { removeFromCart(id); return; }
  saveCart();
  updateCartUI();
  renderCartSidebar();
}
function saveCart() {
  localStorage.setItem('cs_cart', JSON.stringify(CS.cart));
}
function updateCartUI() {
  const total = CS.cart.reduce((s,i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  const label = document.getElementById('cartCountLabel');
  if (badge) { badge.textContent = total; badge.classList.toggle('show', total > 0); }
  if (label) label.textContent = `(${total})`;
}
function renderCartSidebar() {
  const list = document.getElementById('cartItemsList');
  const foot = document.getElementById('cartFoot');
  if (!list) return;
  if (CS.cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <p>Seu carrinho está vazio</p>
        <button class="btn btn-primary btn-sm" onclick="toggleCart()">Explorar produtos</button>
      </div>`;
    if (foot) foot.style.display = 'none';
    return;
  }
  list.innerHTML = CS.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-row">
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
          </div>
          <span class="cart-item-price">${BR.format(item.price * item.qty)}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remover">🗑️</button>
        </div>
      </div>
    </div>`).join('');
  const sub = CS.cart.reduce((s,i) => s + i.price * i.qty, 0);
  const freight = sub >= 99 ? 0 : 14.90;
  const discount = CS.coupon ? (CS.coupon.type === 'percent' ? sub * CS.coupon.value / 100 : 0) : 0;
  const total = sub + freight - discount;
  const subEl  = document.getElementById('cartSubtotal');
  const freqEl = document.getElementById('cartFreight');
  const totEl  = document.getElementById('cartTotal');
  const discEl = document.getElementById('cartDiscount');
  const discRow = document.getElementById('cartDiscountRow');
  if (subEl)  subEl.textContent  = BR.format(sub);
  if (freqEl) freqEl.textContent = freight === 0 ? 'Grátis 🎉' : BR.format(freight);
  if (totEl)  totEl.textContent  = BR.format(total);
  if (discEl && discRow) {
    discRow.style.display = discount > 0 ? 'flex' : 'none';
    discEl.textContent = `- ${BR.format(discount)}`;
  }
  if (foot) foot.style.display = 'block';
}
function toggleCart() {
  const sidebar  = document.getElementById('cartSidebar');
  const overlay  = document.getElementById('cartOverlay');
  const isOpen   = sidebar.classList.toggle('open');
  overlay.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) renderCartSidebar();
}
function applyCoupon() {
  const code = document.getElementById('couponInput')?.value?.trim()?.toUpperCase();
  if (!code) return;
  const c = COUPONS[code];
  if (!c) { showToast('❌','Cupom inválido','Código não encontrado ou expirado','error'); return; }
  const sub = CS.cart.reduce((s,i) => s + i.price * i.qty, 0);
  if (sub < c.min) { showToast('⚠️',`Mínimo ${BR.format(c.min)}`,`Este cupom requer pedido mínimo de ${BR.format(c.min)}`,'warning'); return; }
  CS.coupon = c;
  renderCartSidebar();
  showToast('🎉','Cupom aplicado!',c.desc,'success');
}
function goToCheckout() {
  if (CS.cart.length === 0) { showToast('⚠️','Carrinho vazio','Adicione produtos para continuar','warning'); return; }
  localStorage.setItem('cs_checkout_cart', JSON.stringify(CS.cart));
  window.location.href = 'checkout.html';
}

/* ──── WISHLIST ──── */
function toggleWish(id) {
  const p = window.PRODUCTS?.find(x => x.id === id);
  if (CS.wish.includes(id)) {
    CS.wish = CS.wish.filter(i => i !== id);
    showToast('💔','Removido','Produto removido dos favoritos','warning');
  } else {
    CS.wish.push(id);
    showToast('❤️','Favorito!',p ? `${p.name} salvo nos favoritos` : '','success');
  }
  localStorage.setItem('cs_wish', JSON.stringify(CS.wish));
  updateWishUI();
  renderFeatured();
  renderFlashSale();
  renderRecent();
}
function updateWishUI() {
  const badge = document.getElementById('wishBadge');
  if (badge) { badge.textContent = CS.wish.length; badge.classList.toggle('show', CS.wish.length > 0); }
}

/* ──── BUSCA ──── */
let searchTimer;
function initSearchInput() {
  const input = document.getElementById('searchInput');
  const drop  = document.getElementById('searchDrop');
  if (!input || !drop) return;
  input.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderSearchDrop(e.target.value.trim()), 220);
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') performSearch(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.header-search')) drop.classList.remove('open');
  });
}
function renderSearchDrop(q) {
  const drop = document.getElementById('searchDrop');
  if (!drop) return;
  if (!q) { drop.classList.remove('open'); return; }
  const results = window.searchProducts ? window.searchProducts(q).slice(0, 6) : [];
  if (results.length === 0) {
    drop.innerHTML = `<div class="search-no-results">Nenhum resultado para "<strong>${escHtml(q)}</strong>"</div>`;
  } else {
    drop.innerHTML = `<div class="search-drop-header">Resultados</div>` +
      results.map(p => `
        <div class="search-result" onclick="openProduct(${p.id})">
          <div class="search-result-img">${p.emoji}</div>
          <div class="search-result-info">
            <div class="search-result-name">${p.name}</div>
            <div class="search-result-meta">${p.brand} · ${p.cat}</div>
          </div>
          <span class="search-result-price">${BR.format(p.price)}</span>
        </div>`).join('');
  }
  drop.classList.add('open');
}
function performSearch() {
  const q = document.getElementById('searchInput')?.value?.trim();
  if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
}

/* ──── AUTENTICAÇÃO ──── */
function initAuthUI() {
  const auth = CS.auth;
  const guest  = document.getElementById('userDropGuest');
  const logged = document.getElementById('userDropLogged');
  const nameEl = document.getElementById('userDropName');
  const emailEl= document.getElementById('userDropEmail');
  if (!guest || !logged) return;
  if (auth) {
    guest.style.display  = 'none';
    logged.style.display = 'block';
    if (nameEl)  nameEl.textContent  = auth.name || 'Usuário';
    if (emailEl) emailEl.textContent = auth.email || '';
  } else {
    guest.style.display  = 'block';
    logged.style.display = 'none';
  }
}
function logout() {
  CS.auth = null;
  localStorage.removeItem('cs_auth');
  showToast('👋','Até logo!','Você saiu da sua conta','info');
  setTimeout(() => location.reload(), 1200);
}
function toggleUserMenu() {
  document.getElementById('userDrop').classList.toggle('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.user-menu')) {
    document.getElementById('userDrop')?.classList.remove('open');
  }
});

/* ──── MOBILE NAV ──── */
function toggleMobileNav() {
  const nav = document.getElementById('mainNav');
  const b   = document.getElementById('burger');
  if (!nav) return;
  const open = nav.classList.toggle('open');
  if (b) b.classList.toggle('open', open);
  if (open) {
    nav.style.cssText = `display:flex;flex-direction:column;position:fixed;top:0;left:0;right:0;bottom:0;background:var(--bg);z-index:150;padding:80px 24px 24px;gap:6px;overflow-y:auto;`;
  } else {
    nav.style.cssText = '';
  }
}

/* ──── NEWSLETTER ──── */
function subscribeEmail(e) {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  showToast('✉️','Inscrito!',`Confirmação enviada para ${email}`,'success');
  e.target.reset();
}

/* ──── COMPARTILHAR ──── */
function shareProduct(id) {
  const p = window.PRODUCTS?.find(x => x.id === id);
  const url = `${location.origin}/product.html?id=${id}`;
  if (navigator.share) {
    navigator.share({ title: p?.name || 'CyanShop', text: `Veja esta oferta: ${p?.name}`, url });
  } else {
    navigator.clipboard.writeText(url).then(() => showToast('🔗','Copiado!','Link do produto copiado','success'));
  }
}

/* ──── NAVEGAÇÃO AUXILIAR ──── */
function goTo(url) { window.location.href = url; }

/* ──── TOAST ──── */
function showToast(icon, title, text, type = 'info') {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div class="toast-text"><strong>${escHtml(title)}</strong><span>${escHtml(text)}</span></div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">×</button>`;
  wrap.appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .3s forwards'; setTimeout(() => t.remove(), 300); }, 4000);
}

/* ──── COOKIES ──── */
function acceptCookies() {
  localStorage.setItem('cs_cookies', '1');
  document.getElementById('cookieBar')?.remove();
}
function checkCookieBanner() {
  if (localStorage.getItem('cs_cookies')) document.getElementById('cookieBar')?.remove();
}

/* ──── SEGURANÇA — XSS SANITIZER ──── */
function escHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/* ──── PWA SERVICE WORKER ──── */
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(r => console.log('[SW] Registrado:', r.scope))
      .catch(e => console.warn('[SW] Erro:', e));
  }
}

/* ──── PAGAMENTOS — CONFIG ──── */
window.PAYMENT = {
  /* Stripe */
  stripe_pk: 'pk_test_SUA_CHAVE_STRIPE_AQUI',
  /* MercadoPago Brasil */
  mp_pk: 'APP_USR-SUA_CHAVE_MP_AQUI',
  /* PagSeguro */
  ps_token: 'SEU_TOKEN_PAGSEGURO_AQUI',
  /* Moedas aceitas */
  currency: 'BRL',
  methods: ['pix','cartao_credito','cartao_debito','boleto','mercadopago'],
};

/* Inicializar Stripe quando na página de checkout */
async function initStripe() {
  if (typeof Stripe === 'undefined') return null;
  return Stripe(window.PAYMENT.stripe_pk);
}

/* Inicializar MercadoPago quando na página de checkout */
async function initMP() {
  if (typeof MercadoPago === 'undefined') return null;
  return new MercadoPago(window.PAYMENT.mp_pk, { locale: 'pt-BR' });
}

/* ──── FORMATAÇÃO ──── */
window.BR   = BR;
window.fmtDate = (d) => new Intl.DateTimeFormat('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric' }).format(new Date(d));
window.fmtDatetime = (d) => new Intl.DateTimeFormat('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).format(new Date(d));

console.log('[CyanShop] ✅ App inicializado.');
