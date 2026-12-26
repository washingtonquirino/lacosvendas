/* ==========================================================
   Infantilize — Lógica da Loja Virtual (HTML/CSS/JS puro)
   Para personalizar o número do WhatsApp, altere abaixo:
   ========================================================== */

const WHATSAPP_NUMBER = '5583998007192'; // DDI + DDD + número (sem espaços ou traços)
const FREE_SHIPPING_THRESHOLD = 150;
const COUPONS = {
  PRIMEIRA10: { type: 'percent', value: 10, label: '10% de desconto (1ª compra)' },
  LACOS15: { type: 'percent', value: 15, label: '15% de desconto especial' }
};

// Categorias fiéis ao menu lateral da captura de tela
const CATEGORIES = [
  'Todos',
  'Clipes Divertidos',
  'Coleção Copa - Laços do Hexa',
  'Coleção Festas',
  'Escolar',
  'Faixinhas',
  'Kits RN',
  'Laços',
  'Linha Baby - Bico de Pato',
  'Parzinhos',
  'Tiaras',
  'Trio de Laços P',
  'Xuxinhas Divertidas'
];

// Catálogo inicial com as fotos geradas em images/
const PRODUCTS = [
  {
    id: 'laco-perola-neve',
    name: 'Laço Branco Organza Pérola 7cm',
    category: 'Laços',
    price: 24.90,
    badge: 'Novidade',
    image: 'images/laco-branco-perola.jpg',
    description: 'Laço delicado em cetim e organza branca com miolo cravejado de pérolas e strass prateado. Ideal para batizados, festas e ocasiões especiais.',
    finishes: ['Bico de pato', 'Faixinha RN', 'Xuxinha']
  },
  {
    id: 'laco-marinho-veludo',
    name: 'Laço Azul Marinho Veludo Cristal',
    category: 'Escolar',
    price: 22.90,
    badge: 'Mais vendido',
    image: 'images/laco-azul-marinho.jpg',
    description: 'Confeccionado em veludo azul marinho macio com detalhe central de strass. Versátil para o uniforme escolar ou passeios.',
    finishes: ['Bico de pato', 'Faixinha RN', 'Tiara']
  },
  {
    id: 'laco-preto-coracao',
    name: 'Laço Preto Veludo Pontas Longas',
    category: 'Coleção Festas',
    price: 29.90,
    badge: 'Destaque',
    image: 'images/laco-preto-veludo.jpg',
    description: 'Elegante laço em veludo preto com pontas alongadas e pingente de coração cravejado em strass prateado.',
    finishes: ['Bico de pato', 'Xuxinha']
  },
  {
    id: 'trio-lacos-rosa',
    name: 'Trio de Laços P Tons de Rosa',
    category: 'Trio de Laços P',
    price: 34.90,
    badge: 'Kit',
    image: 'images/trio-lacos-rosa.jpg',
    description: 'Conjunto com 3 laços em fita de gorgurão nos tons rosa bebê, rosé antigo e rosa pink. Ótima opção para combinar looks.',
    finishes: ['Bico de pato', 'Faixinha RN']
  },
  {
    id: 'laco-vermelho-festa',
    name: 'Laço Vermelho Veludo Festas',
    category: 'Coleção Festas',
    price: 26.90,
    badge: 'Festas',
    image: 'images/laco-vermelho-festa.jpg',
    description: 'Veludo vermelho vibrante com centro em strass prateado. Um clássico encantador para Natal, Ano Novo e ensaios fotográficos.',
    finishes: ['Bico de pato', 'Faixinha RN', 'Tiara']
  },
  {
    id: 'tiara-prata-perolas',
    name: 'Tiara Infantil Prata com Pérolas',
    category: 'Tiaras',
    price: 42.90,
    badge: 'Luxo',
    image: 'images/tiara-prata-perola.jpg',
    description: 'Tiara metálica leve e confortável revestida com flores de pérolas e cristais prateados. Perfeita para daminhas e festas.',
    finishes: ['Tiara']
  },
  {
    id: 'kit-faixinhas-rn',
    name: 'Kit RN Faixinhas Renda & Veludo',
    category: 'Kits RN',
    price: 36.90,
    badge: 'RN',
    image: 'images/faixinha-baby-rn.jpg',
    description: 'Par de faixinhas RN em meia de seda supermacia: um mini laço em renda marfim e outro em veludo vermelho com pingente dourado.',
    finishes: ['Faixinha RN']
  },
  {
    id: 'parzinho-rosa-baby',
    name: 'Parzinho Linha Baby Bico de Pato',
    category: 'Linha Baby - Bico de Pato',
    price: 19.90,
    badge: 'Baby',
    image: 'images/trio-lacos-rosa.jpg',
    description: 'Mini laços no bico de pato totalmente forrado com borrachinha antideslizante para segurar até nos cabelinhos mais finos.',
    finishes: ['Bico de pato', 'Faixinha RN']
  },
  {
    id: 'faixinha-branca-batizado',
    name: 'Faixinha Branca Cetim & Pérolas',
    category: 'Faixinhas',
    price: 25.90,
    badge: 'Delicado',
    image: 'images/laco-branco-perola.jpg',
    description: 'Faixinha confortável em meia de seda com laço branco em organza e acabamento em pérolas naturais.',
    finishes: ['Faixinha RN', 'Bico de pato']
  },
  {
    id: 'parzinho-festas-veludo',
    name: 'Parzinho Festas Vermelho & Prata',
    category: 'Parzinhos',
    price: 28.90,
    badge: 'Promo',
    image: 'images/laco-vermelho-festa.jpg',
    description: 'Dupla de laços vermelhos para maria-chiquinha com detalhe brilhante em strass prateado.',
    finishes: ['Bico de pato', 'Xuxinha']
  },
  {
    id: 'xuxinha-preta-coracao',
    name: 'Xuxinha Divertida Veludo Coração',
    category: 'Xuxinhas Divertidas',
    price: 18.90,
    badge: 'Novidade',
    image: 'images/laco-preto-veludo.jpg',
    description: 'Elástico macio que não puxa o cabelo, acompanhado de laço em veludo preto com mini coração brilhante.',
    finishes: ['Xuxinha', 'Bico de pato']
  },
  {
    id: 'clipe-marinho-brilho',
    name: 'Clipe Divertido Marinho Strass',
    category: 'Clipes Divertidos',
    price: 17.90,
    badge: 'Clássico',
    image: 'images/laco-azul-marinho.jpg',
    description: 'Hair clip leve em veludo azul marinho com aplique de brilho delicado para o dia a dia ou escola.',
    finishes: ['Bico de pato']
  }
];

const INFO_CONTENT = {
  sobre: {
    title: 'Sobre a Infantilize',
    text: 'A Infantilize nasceu do carinho pelos detalhes da infância. Cada laço, tiara e faixinha é produzido artesanalmente com fitas selecionadas, acabamentos confortáveis e muito cuidado para acompanhar momentos especiais.'
  },
  envio: {
    title: 'Envios e Prazos',
    text: 'O prazo de produção artesanal é de até 3 dias úteis após a confirmação do pedido. Enviamos para todo o Brasil via Correios e oferecemos frete grátis em compras acima de R$ 150,00.'
  },
  trocas: {
    title: 'Política de Trocas',
    text: 'Você pode solicitar troca em até 7 dias corridos após o recebimento, desde que a peça esteja sem sinais de uso e na embalagem original. Fale conosco pelo WhatsApp para agilizar o atendimento.'
  },
  contato: {
    title: 'Fale Conosco',
    text: 'Atendemos de segunda a sábado, das 09h às 18h, pelo WhatsApp (83) 99800-7192 ou e-mail contato@infantilize.com.br. Será um prazer ajudar você a escolher os laços ideais!'
  }
};

// Estado da aplicação (salvo localmente com try/catch)
const state = {
  category: 'Todos',
  search: '',
  sort: 'featured',
  finishFilter: 'all',
  onlyFavorites: false,
  maxPrice: 80,
  favorites: [],
  cart: [],
  couponCode: null,
  shipping: null,
  user: null,
  customerName: '',
  modalProductId: null,
  modalFinish: '',
  modalQty: 1,
  accountTab: 'login'
};

// Helpers de armazenamento seguro
function loadStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem('infantilize_state_v1') || 'null');
    if (saved) {
      state.favorites = Array.isArray(saved.favorites) ? saved.favorites : [];
      state.cart = Array.isArray(saved.cart) ? saved.cart : [];
      state.user = saved.user || null;
      state.customerName = saved.customerName || (state.user ? state.user.name : '');
    }
  } catch (err) {
    // Fallback silencioso em modo privado ou iframe restrito
  }
}

function saveStorage() {
  try {
    localStorage.setItem('infantilize_state_v1', JSON.stringify({
      favorites: state.favorites,
      cart: state.cart,
      user: state.user,
      customerName: state.customerName
    }));
  } catch (err) {
    // Ignora caso localStorage esteja bloqueado
  }
}

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2400);
}

// Renderização das categorias (pills + menu lateral)
function renderCategories() {
  const pillsEl = document.getElementById('categoryPills');
  const drawerNav = document.getElementById('drawerNav');

  pillsEl.innerHTML = CATEGORIES.map((cat) => `
    <button type="button" class="category-pill ${state.category === cat ? 'active' : ''}" data-category="${cat}">
      ${cat}
    </button>
  `).join('');

  const chevron = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

  drawerNav.innerHTML = `
    <button type="button" class="drawer-link ${state.category === 'Todos' ? 'active' : ''}" data-category="Todos">
      <span>Home</span>
    </button>
    <button type="button" class="drawer-link" data-category="Todos" data-scroll="catalogo">
      <span>Produtos</span>
    </button>
    ${CATEGORIES.filter((c) => c !== 'Todos').map((cat) => `
      <button type="button" class="drawer-link ${state.category === cat ? 'active' : ''}" data-category="${cat}">
        <span>${cat}</span>
        ${chevron}
      </button>
    `).join('')}
  `;

  document.querySelectorAll('.desktop-nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.navCategory === state.category);
  });
}

// Filtragem e ordenação
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    if (q && !`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)) return false;
    if (state.finishFilter !== 'all' && !p.finishes.includes(state.finishFilter)) return false;
    if (state.onlyFavorites && !state.favorites.includes(p.id)) return false;
    if (p.price > state.maxPrice) return false;
    return true;
  });

  if (state.sort === 'price_asc') list = list.slice().sort((a, b) => a.price - b.price);
  if (state.sort === 'price_desc') list = list.slice().sort((a, b) => b.price - a.price);
  if (state.sort === 'name_asc') list = list.slice().sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  return list;
}

// Renderização da vitrine de produtos
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('emptyState');
  const title = document.getElementById('catalogTitle');
  const count = document.getElementById('catalogCount');
  const resetChip = document.getElementById('resetFiltersBtn');

  const items = getFilteredProducts();
  title.textContent = state.category === 'Todos' ? 'Todos os produtos' : state.category;
  count.textContent = `${items.length} ${items.length === 1 ? 'produto' : 'produtos'}`;

  const hasFilters = state.category !== 'Todos' || state.search.trim() !== '' || state.finishFilter !== 'all' || state.onlyFavorites || state.maxPrice < 80 || state.sort !== 'featured';
  resetChip.hidden = !hasFilters;

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = items.map((p) => {
    const isFav = state.favorites.includes(p.id);
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-media" data-action="view" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <button type="button" class="fav-btn ${isFav ? 'is-fav' : ''}" data-action="fav" data-id="${p.id}" aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 21s-7-4.5-9.5-9C.7 8.4 2.7 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.9 1.5-1.8 3.2-2.9 5.2-2.9 4.1 0 6.1 3.9 4.3 7.5-2.5 4.5-9.5 9-9.5 9z"></path>
            </svg>
          </button>
        </div>
        <div class="product-body">
          <h3 class="product-name" data-action="view" data-id="${p.id}">${p.name}</h3>
          <p class="product-price">${formatBRL(p.price)}</p>
          <button type="button" class="product-buy-btn" data-action="buy" data-id="${p.id}">Comprar</button>
        </div>
      </article>
    `;
  }).join('');
}

// Carrinho
function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);

  let discount = 0;
  if (state.couponCode && COUPONS[state.couponCode]) {
    discount = subtotal * (COUPONS[state.couponCode].value / 100);
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = state.shipping === null ? 0 : (qualifiesFree ? 0 : state.shipping.value);
  const total = afterDiscount + shipping;
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);

  return { subtotal, discount, shipping, total, count, qualifiesFree };
}

function renderCart() {
  const { subtotal, discount, shipping, total, count, qualifiesFree } = getCartTotals();

  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartDrawerCount').textContent = count;

  const progressText = document.getElementById('shippingProgressText');
  const progressFill = document.getElementById('shippingProgressFill');
  if (qualifiesFree) {
    progressText.textContent = 'Parabéns! Você ganhou frete grátis!';
    progressFill.style.width = '100%';
  } else {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    progressText.textContent = `Faltam ${formatBRL(remaining)} para frete grátis!`;
    progressFill.style.width = `${pct}%`;
  }

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty-msg"><p>Sua sacola está vazia.</p><p>Escolha um laço bem lindo para começar!</p></div>`;
    footerEl.hidden = true;
    return;
  }

  footerEl.hidden = false;
  itemsEl.innerHTML = state.cart.map((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    if (!p) return '';
    const key = `${item.id}__${item.finish}`;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" class="cart-item-img">
        <div class="cart-item-info">
          <p class="cart-item-name">${p.name}</p>
          <p class="cart-item-finish">Acabamento: ${item.finish}</p>
          <p class="cart-item-price">${formatBRL(p.price * item.qty)}</p>
          <div class="cart-item-actions">
            <div class="qty-stepper">
              <button type="button" data-cart-action="dec" data-key="${key}" aria-label="Diminuir">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-action="inc" data-key="${key}" aria-label="Aumentar">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-action="remove" data-key="${key}">Remover</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cartSubtotal').textContent = formatBRL(subtotal);

  const discountRow = document.getElementById('discountRow');
  if (discount > 0) {
    discountRow.hidden = false;
    document.getElementById('cartDiscount').textContent = `- ${formatBRL(discount)}`;
  } else {
    discountRow.hidden = true;
  }

  const shippingRow = document.getElementById('shippingRow');
  if (state.shipping !== null) {
    shippingRow.hidden = false;
    document.getElementById('cartShipping').textContent = qualifiesFree ? 'Grátis' : formatBRL(shipping);
  } else {
    shippingRow.hidden = true;
  }

  document.getElementById('cartTotal').textContent = formatBRL(total);
}

function addToCart(productId, finish, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenFinish = finish || product.finishes[0];
  const existing = state.cart.find((item) => item.id === productId && item.finish === chosenFinish);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, finish: chosenFinish, qty });
  }

  saveStorage();
  renderCart();
  showToast('Adicionado à sacola!');
}

function toggleFavorite(productId) {
  const idx = state.favorites.indexOf(productId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast('Removido dos favoritos');
  } else {
    state.favorites.push(productId);
    showToast('Salvo nos favoritos!');
  }
  saveStorage();
  renderProducts();
}

// Drawers e Modais
function openDrawer(drawerId) {
  closeAllOverlays();
  const drawer = document.getElementById(drawerId);
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.getElementById('backdrop').hidden = false;
}

function closeAllOverlays() {
  document.querySelectorAll('.nav-drawer, .cart-drawer').forEach((el) => {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  });
  document.getElementById('backdrop').hidden = true;
  document.querySelectorAll('.modal').forEach((m) => {
    m.hidden = true;
  });
}

function openModal(modalId) {
  closeAllOverlays();
  document.getElementById(modalId).hidden = false;
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  state.modalProductId = p.id;
  state.modalFinish = p.finishes[0];
  state.modalQty = 1;

  document.getElementById('productModalImg').src = p.image;
  document.getElementById('productModalImg').alt = p.name;
  document.getElementById('productModalBadge').textContent = p.badge || '';
  document.getElementById('productModalBadge').hidden = !p.badge;
  document.getElementById('productModalCat').textContent = p.category;
  document.getElementById('productModalTitle').textContent = p.name;
  document.getElementById('productModalPrice').textContent = formatBRL(p.price);
  document.getElementById('productModalDesc').textContent = p.description;
  document.getElementById('modalQtyValue').textContent = '1';

  const finishesEl = document.getElementById('productFinishOptions');
  finishesEl.innerHTML = p.finishes.map((fin, idx) => `
    <button type="button" class="finish-option ${idx === 0 ? 'active' : ''}" data-finish="${fin}">${fin}</button>
  `).join('');

  openModal('productModal');
}

function selectCategory(cat, shouldScroll = true) {
  state.category = cat;
  renderCategories();
  renderProducts();
  closeAllOverlays();
  if (shouldScroll) {
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function resetAllFilters() {
  state.category = 'Todos';
  state.search = '';
  state.sort = 'featured';
  state.finishFilter = 'all';
  state.onlyFavorites = false;
  state.maxPrice = 80;

  document.getElementById('searchInput').value = '';
  document.getElementById('clearSearchBtn').hidden = true;
  document.getElementById('sortSelect').value = 'featured';
  document.getElementById('finishFilterSelect').value = 'all';
  document.getElementById('onlyFavoritesCheckbox').checked = false;
  document.getElementById('maxPriceRange').value = '80';
  document.getElementById('maxPriceValue').textContent = formatBRL(80);

  renderCategories();
  renderProducts();
}

function updateAccountUI() {
  const label = document.getElementById('drawerAccountLabel');
  if (state.user) {
    label.textContent = `Olá, ${state.user.name}`;
  } else {
    label.textContent = 'Entrar';
  }
}

function buildOrderMessage() {
  const { subtotal, discount, shipping, total, qualifiesFree } = getCartTotals();
  const lines = state.cart.map((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    return `• ${item.qty}x ${p.name} (${item.finish}) — ${formatBRL(p.price * item.qty)}`;
  });

  const nameInput = document.getElementById('customerNameInput');
  const customerName = (nameInput ? nameInput.value.trim() : '') || state.customerName || (state.user ? state.user.name : '');

  const parts = [
    'Olá, *Infantilize*! Gostaria de finalizar meu pedido:'
  ];
  if (customerName) {
    parts.push(`*Cliente:* ${customerName}`);
  }
  parts.push('', ...lines, '', `Subtotal: ${formatBRL(subtotal)}`);

  if (discount > 0) {
    parts.push(`Desconto (${state.couponCode}): -${formatBRL(discount)}`);
  }
  if (state.shipping !== null) {
    parts.push(`Frete estimado: ${qualifiesFree ? 'Grátis' : formatBRL(shipping)}`);
  }
  parts.push(`*Total: ${formatBRL(total)}*`);
  return parts.join('\n');
}

function sendOrderToWhatsApp() {
  if (state.cart.length === 0) {
    showToast('Sua sacola está vazia');
    return;
  }

  const nameInput = document.getElementById('customerNameInput');
  const nameFeedback = document.getElementById('customerNameFeedback');
  const customerName = nameInput ? nameInput.value.trim() : '';

  if (!customerName) {
    if (nameInput) {
      nameInput.classList.add('input-error');
      nameInput.focus();
    }
    if (nameFeedback) {
      nameFeedback.hidden = false;
      nameFeedback.textContent = 'Por favor, informe seu nome antes de enviar o pedido.';
    }
    showToast('Informe seu nome para finalizar');
    return;
  }

  state.customerName = customerName;
  saveStorage();
  if (nameInput) nameInput.classList.remove('input-error');
  if (nameFeedback) nameFeedback.hidden = true;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast('Redirecionando para o WhatsApp...');
}

// Eventos
function bindEvents() {
  // Menu e Carrinho
  document.getElementById('openMenuBtn').addEventListener('click', () => openDrawer('navDrawer'));
  document.getElementById('closeMenuBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
  document.getElementById('closeCartBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('backdrop').addEventListener('click', closeAllOverlays);

  // Fechar modais
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).hidden = true;
    });
  });

  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  // Escape fecha tudo
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Logo e CTAs do hero
  document.getElementById('logoLink').addEventListener('click', (e) => {
    e.preventDefault();
    resetAllFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('heroShopBtn').addEventListener('click', () => selectCategory('Todos', true));
  document.getElementById('heroFestasBtn').addEventListener('click', () => selectCategory('Coleção Festas', true));

  // Categorias (pills, menu lateral e desktop nav)
  document.getElementById('categoryPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (btn) selectCategory(btn.dataset.category, false);
  });

  document.getElementById('drawerNav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (btn) selectCategory(btn.dataset.category, true);
  });

  document.querySelectorAll('.desktop-nav-link').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.navCategory, true));
  });

  // Busca
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('searchInput');
  const toggleSearchBtn = document.getElementById('toggleSearchBtn');
  const clearSearchBtn = document.getElementById('clearSearchBtn');

  toggleSearchBtn.addEventListener('click', () => {
    const willOpen = searchPanel.hidden;
    searchPanel.hidden = !willOpen;
    toggleSearchBtn.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) searchInput.focus();
  });

  document.getElementById('closeSearchBtn').addEventListener('click', () => {
    searchPanel.hidden = true;
    toggleSearchBtn.setAttribute('aria-expanded', 'false');
  });

  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    clearSearchBtn.hidden = !searchInput.value;
    renderProducts();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    clearSearchBtn.hidden = true;
    renderProducts();
    searchInput.focus();
  });

  // Interações nos cards de produto
  document.getElementById('productsGrid').addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const { action, id } = actionBtn.dataset;
    if (action === 'fav') {
      e.stopPropagation();
      toggleFavorite(id);
    } else if (action === 'buy') {
      addToCart(id, null, 1);
      openDrawer('cartDrawer');
    } else if (action === 'view') {
      openProductModal(id);
    }
  });

  // Modal de produto
  document.getElementById('productFinishOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-finish]');
    if (!btn) return;
    state.modalFinish = btn.dataset.finish;
    document.querySelectorAll('#productFinishOptions .finish-option').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
  });

  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    document.getElementById('modalQtyValue').textContent = state.modalQty;
  });

  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    document.getElementById('modalQtyValue').textContent = state.modalQty;
  });

  document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
    if (!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalFinish, state.modalQty);
    document.getElementById('productModal').hidden = true;
    openDrawer('cartDrawer');
  });

  // Filtros
  document.getElementById('openFilterBtn').addEventListener('click', () => openModal('filterModal'));
  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

  const maxPriceRange = document.getElementById('maxPriceRange');
  maxPriceRange.addEventListener('input', () => {
    document.getElementById('maxPriceValue').textContent = formatBRL(Number(maxPriceRange.value));
  });

  document.getElementById('modalResetFiltersBtn').addEventListener('click', () => {
    resetAllFilters();
    document.getElementById('filterModal').hidden = true;
  });

  document.getElementById('applyFiltersBtn').addEventListener('click', () => {
    state.sort = document.getElementById('sortSelect').value;
    state.finishFilter = document.getElementById('finishFilterSelect').value;
    state.onlyFavorites = document.getElementById('onlyFavoritesCheckbox').checked;
    state.maxPrice = Number(maxPriceRange.value);
    renderProducts();
    document.getElementById('filterModal').hidden = true;
  });

  // Carrinho ações
  document.getElementById('cartItems').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const [id, finish] = btn.dataset.key.split('__');
    const item = state.cart.find((c) => c.id === id && c.finish === finish);
    if (!item) return;

    if (btn.dataset.cartAction === 'inc') item.qty += 1;
    if (btn.dataset.cartAction === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) {
        state.cart = state.cart.filter((c) => !(c.id === id && c.finish === finish));
      }
    }
    if (btn.dataset.cartAction === 'remove') {
      state.cart = state.cart.filter((c) => !(c.id === id && c.finish === finish));
    }

    saveStorage();
    renderCart();
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    state.cart = [];
    state.couponCode = null;
    state.shipping = null;
    document.getElementById('couponInput').value = '';
    document.getElementById('couponFeedback').hidden = true;
    document.getElementById('cepFeedback').hidden = true;
    saveStorage();
    renderCart();
    showToast('Sacola esvaziada');
  });

  // Nome do cliente no carrinho
  const customerNameInput = document.getElementById('customerNameInput');
  const customerNameFeedback = document.getElementById('customerNameFeedback');
  if (customerNameInput) {
    customerNameInput.value = state.customerName || '';
    customerNameInput.addEventListener('input', () => {
      state.customerName = customerNameInput.value.trim();
      saveStorage();
      if (state.customerName) {
        customerNameInput.classList.remove('input-error');
        customerNameFeedback.hidden = true;
      }
    });
  }

  // Cupom
  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const feedback = document.getElementById('couponFeedback');
    feedback.hidden = false;

    if (!code) {
      state.couponCode = null;
      feedback.textContent = 'Digite um código de cupom.';
      renderCart();
      return;
    }

    if (COUPONS[code]) {
      state.couponCode = code;
      feedback.textContent = `Cupom ${code} aplicado: ${COUPONS[code].label}!`;
      renderCart();
    } else {
      state.couponCode = null;
      feedback.textContent = 'Cupom inválido. Tente PRIMEIRA10.';
      renderCart();
    }
  });

  // CEP simulado
  const cepInput = document.getElementById('cepInput');
  cepInput.addEventListener('input', () => {
    const digits = cepInput.value.replace(/\D/g, '').slice(0, 8);
    cepInput.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  });

  document.getElementById('calcCepBtn').addEventListener('click', () => {
    const digits = cepInput.value.replace(/\D/g, '');
    const feedback = document.getElementById('cepFeedback');
    feedback.hidden = false;

    if (digits.length !== 8) {
      feedback.textContent = 'Informe um CEP válido com 8 dígitos.';
      return;
    }

    const prefix = Number(digits.slice(0, 2));
    let value = 22.90;
    let days = '5 a 8 dias úteis';
    if (prefix >= 50 && prefix <= 59) {
      value = 14.90;
      days = '2 a 4 dias úteis';
    } else if (prefix >= 1 && prefix <= 29) {
      value = 26.90;
      days = '6 a 9 dias úteis';
    }

    state.shipping = { cep: cepInput.value, value, days };
    const { qualifiesFree } = getCartTotals();
    feedback.textContent = qualifiesFree
      ? `CEP ${cepInput.value}: Frete grátis · ${days} (estimativa)`
      : `CEP ${cepInput.value}: ${formatBRL(value)} · ${days} (estimativa)`;
    renderCart();
  });

  // Finalizar WhatsApp e botão flutuante
  document.getElementById('checkoutWhatsappBtn').addEventListener('click', sendOrderToWhatsApp);
  document.getElementById('floatingWhatsappBtn').addEventListener('click', (e) => {
    const msg = state.cart.length > 0
      ? buildOrderMessage()
      : 'Olá, Infantilize! Gostaria de tirar uma dúvida sobre os laços.';
    e.currentTarget.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  });

  // Conta
  document.getElementById('openAccountBtn').addEventListener('click', () => openModal('accountModal'));
  document.getElementById('drawerLoginBtn').addEventListener('click', () => openModal('accountModal'));

  document.querySelectorAll('.account-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.accountTab = tab.dataset.tab;
      document.querySelectorAll('.account-tab').forEach((t) => t.classList.toggle('active', t === tab));
      const isRegister = state.accountTab === 'register';
      document.getElementById('nameFieldGroup').hidden = !isRegister;
      document.getElementById('accountSubmitBtn').textContent = isRegister ? 'Criar conta' : 'Entrar';
    });
  });

  document.getElementById('accountForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('accountEmail').value.trim();
    const rawName = document.getElementById('accountName').value.trim();
    const displayName = rawName || email.split('@')[0];

    state.user = { name: displayName, email };
    saveStorage();
    state.customerName = displayName;
    const cni = document.getElementById('customerNameInput');
    if (cni) cni.value = displayName;
    updateAccountUI();
    document.getElementById('accountModal').hidden = true;
    showToast(`Bem-vinda, ${displayName}!`);
  });

  // Rodapé institucional
  document.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = INFO_CONTENT[btn.dataset.infoModal];
      if (!data) return;
      document.getElementById('infoModalTitle').textContent = data.title;
      document.getElementById('infoModalText').textContent = data.text;
      openModal('infoModal');
    });
  });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  loadStorage();
  renderCategories();
  renderProducts();
  renderCart();
  updateAccountUI();
  bindEvents();
});
