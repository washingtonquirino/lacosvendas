// ============================================
    // CATÁLOGO DE LAÇOS
    // ============================================
    const PRODUCTS = [
      {
        id: 'princesa-veludo',
        name: 'Laço Princesa Veludo',
        category: 'veludo',
        toneLabel: 'Vinho Rosé',
        toneKey: 'Vinho Rosé',
        toneColor: '#5E0F37',
        size: '10 cm',
        price: 28.90,
        badge: 'Mais pedido',
        description: 'Veludo macio em tom vinho rosé profundo com miolo bordado em minipérolas.',
        image: 'images/princesa-veludo.jpg'
      },
      {
        id: 'festa-rubi',
        name: 'Laço Festa Glamour Rubi',
        category: 'veludo',
        toneLabel: 'Framboesa Real',
        toneKey: 'Framboesa',
        toneColor: '#9D174D',
        size: '12 cm',
        price: 36.50,
        badge: 'Edição Festa',
        description: 'Modelo estruturado em veludo e babado de tule framboesa com brilho de cristais.',
        image: 'images/festa-rubi.jpg'
      },
      {
        id: 'cetim-fucsia',
        name: 'Laço Cetim Duplo Fúcsia',
        category: 'cetim',
        toneLabel: 'Fúcsia Intenso',
        toneKey: 'Fúcsia',
        toneColor: '#DB2777',
        size: '11 cm + pontas',
        price: 22.00,
        badge: 'Destaque',
        description: 'Cetim acetinado de brilho suave com camadas duplas e pontas longas e fluidas.',
        image: 'images/cetim-fucsia.jpg'
      },
      {
        id: 'gorgurao-rose',
        name: 'Laço Boutique Rosê',
        category: 'cetim',
        toneLabel: 'Rosê Antigo',
        toneKey: 'Rosê Antigo',
        toneColor: '#D995A8',
        size: '9,5 cm',
        price: 18.50,
        badge: 'Clássico',
        description: 'Fita de gorgurão encorpada em tom rosê antigo com pesponto dourado sutil.',
        image: 'images/gorgurao-rose.jpg'
      },
      {
        id: 'trio-baby',
        name: 'Kit Trio Baby Nuvem',
        category: 'baby',
        toneLabel: 'Degradê Baby',
        toneKey: 'Degradê',
        toneColor: '#F472B6',
        size: '3 un. (5,5 cm)',
        price: 34.00,
        badge: 'Kit com 3',
        description: 'Três mini laços leves em linho misto degradê rosa sobre faixinha confortável.',
        image: 'images/trio-baby.jpg'
      },
      {
        id: 'organza-cerejeira',
        name: 'Laço Organza Cerejeira',
        category: 'organza',
        toneLabel: 'Blush Pérola',
        toneKey: 'Blush',
        toneColor: '#FBCFE8',
        size: '10,5 cm',
        price: 25.00,
        badge: 'Delicado',
        description: 'Organza translúcida em rosa blush claríssimo com miolo de pérolas delicadas.',
        image: 'images/organza-cerejeira.jpg'
      }
    ];

    const FINISH_OPTIONS = ['Bico de pato', 'Faixinha', 'Xuxinha'];

    // ============================================
    // ESTADO DA APLICAÇÃO
    // ============================================
    const STORAGE_KEY = 'atelie_laco_rosa_state_v1';
    let state = {
      selected: {}, // { productId: { qty: number, finish: string } }
      activeCategory: 'todos',
      activeTone: null,
      search: '',
      customerName: '',
      customerNote: '',
      storePhone: '5583998007192'
    };

    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            state.selected = parsed.selected || {};
            state.customerName = parsed.customerName || '';
            state.customerNote = parsed.customerNote || '';
          }
        }
      } catch (e) {
        // Ignora erro de storage em ambiente restrito
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          selected: state.selected,
          customerName: state.customerName,
          customerNote: state.customerNote
        }));
      } catch (e) {
        // Ignora erro de storage em ambiente restrito
      }
    }

    // ============================================
    // UTILITÁRIOS
    // ============================================
    function formatBRL(value) {
      return Number(value || 0).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      });
    }

    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    function getCartStats() {
      let totalQty = 0;
      let totalValue = 0;
      const items = [];

      Object.keys(state.selected).forEach((id) => {
        const entry = state.selected[id];
        const product = PRODUCTS.find((p) => p.id === id);
        if (product && entry && entry.qty > 0) {
          const subtotal = product.price * entry.qty;
          totalQty += entry.qty;
          totalValue += subtotal;
          items.push({
            product,
            qty: entry.qty,
            finish: entry.finish || FINISH_OPTIONS[0],
            subtotal
          });
        }
      });

      return { totalQty, totalValue, items };
    }

    function buildWhatsappMessage() {
      const { totalQty, totalValue, items } = getCartStats();
      if (items.length === 0) {
        return '';
      }

      const lines = [
        'Olá! Gostaria de fazer uma encomenda de laços no Ateliê Laço de Rosa:',
        ''
      ];

      items.forEach((item, idx) => {
        lines.push(
          `${idx + 1}. ${item.qty}x ${item.product.name} (${item.product.toneLabel}) — ${item.finish} — ${formatBRL(item.subtotal)}`
        );
      });

      lines.push('');
      lines.push(`Total de itens: ${totalQty}`);
      lines.push(`Valor total: ${formatBRL(totalValue)}`);

      if (state.customerName.trim()) {
        lines.push(`Nome: ${state.customerName.trim()}`);
      }
      if (state.customerNote.trim()) {
        lines.push(`Observações: ${state.customerNote.trim()}`);
      }

      lines.push('');
      lines.push('Pode confirmar o prazo de produção?');

      return lines.join('\n');
    }

    function openWhatsappOrder() {
      const msg = buildWhatsappMessage();
      if (!msg) {
        showToast('Selecione pelo menos um laço primeiro');
        return;
      }

      const rawPhone = '5583998007192';

      const url = `https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Abrindo lista no WhatsApp...');
    }

    function copyOrderText() {
      const msg = buildWhatsappMessage();
      if (!msg) {
        showToast('Nada selecionado para copiar');
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg)
          .then(() => showToast('Lista copiada!'))
          .catch(() => fallbackCopy(msg));
      } else {
        fallbackCopy(msg);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Lista copiada!');
      } catch (e) {
        showToast('Não foi possível copiar');
      }
      document.body.removeChild(ta);
    }

    // ============================================
    // RENDERIZAÇÃO
    // ============================================
    function getFilteredProducts() {
      const term = state.search.trim().toLowerCase();
      return PRODUCTS.filter((p) => {
        const matchCat = state.activeCategory === 'todos' || p.category === state.activeCategory;
        const matchTone = !state.activeTone || p.toneKey === state.activeTone;
        const matchSearch = !term ||
          p.name.toLowerCase().includes(term) ||
          p.toneLabel.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term);
        return matchCat && matchTone && matchSearch;
      });
    }

    function renderCatalog() {
      const grid = document.getElementById('productGrid');
      const filtered = getFilteredProducts();
      const countEl = document.getElementById('resultsCount');

      if (state.activeTone) {
        countEl.textContent = `${filtered.length} modelo(s) • Tom: ${state.activeTone}`;
      } else {
        countEl.textContent = `${filtered.length} modelo(s)`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <p style="font-weight:700;margin-bottom:8px;">Nenhum laço encontrado para esse filtro.</p>
            <button type="button" class="btn-secondary" id="resetFiltersBtn">Mostrar todos os laços</button>
          </div>
        `;
        const resetBtn = document.getElementById('resetFiltersBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.activeCategory = 'todos';
            state.activeTone = null;
            state.search = '';
            document.getElementById('searchInput').value = '';
            syncFilterChips();
            renderCatalog();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map((product) => {
        const entry = state.selected[product.id];
        const isSelected = Boolean(entry && entry.qty > 0);
        const qty = isSelected ? entry.qty : 0;
        const currentFinish = (entry && entry.finish) ? entry.finish : FINISH_OPTIONS[0];

        return `
          <article class="bow-card ${isSelected ? 'selected' : ''}" data-card-id="${product.id}" aria-selected="${isSelected}">
            <span class="card-badge">${product.badge}</span>
            <div class="card-check" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div class="card-media">
              <img src="${product.image}" alt="${product.name} - ${product.toneLabel}" loading="lazy" />
            </div>
            <div class="card-body">
              <div class="card-tone-row">
                <span class="tone-pill">
                  <span class="tone-dot" style="background:${product.toneColor};"></span>
                  ${product.toneLabel}
                </span>
                <span class="card-size">${product.size}</span>
              </div>

              <h3 class="card-title">${product.name}</h3>
              <p class="card-desc">${product.description}</p>

              <div class="finish-group" role="group" aria-label="Escolha o acabamento de ${product.name}">
                ${FINISH_OPTIONS.map((opt) => `
                  <button
                    type="button"
                    class="finish-btn ${currentFinish === opt ? 'active' : ''}"
                    data-action="finish"
                    data-id="${product.id}"
                    data-finish="${opt}"
                  >${opt}</button>
                `).join('')}
              </div>

              <div class="card-footer">
                <div class="price-wrap">
                  <span class="price-label">${isSelected ? `${qty}x no pedido` : 'Unidade'}</span>
                  <span class="price-value">${formatBRL(product.price)}</span>
                </div>

                ${isSelected ? `
                  <div class="qty-stepper" data-stop="true">
                    <button type="button" class="qty-btn" data-action="dec" data-id="${product.id}" aria-label="Diminuir quantidade">−</button>
                    <span class="qty-count">${qty}</span>
                    <button type="button" class="qty-btn" data-action="inc" data-id="${product.id}" aria-label="Aumentar quantidade">+</button>
                  </div>
                ` : `
                  <button type="button" class="btn-select" data-action="toggle" data-id="${product.id}">
                    + Selecionar
                  </button>
                `}
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderSummary() {
      const { totalQty, totalValue, items } = getCartStats();

      // Header
      document.getElementById('headerTotalText').textContent = formatBRL(totalValue);
      document.getElementById('headerCountBadge').textContent = String(totalQty);

      // Barra flutuante inferior
      const bar = document.getElementById('floatingBar');
      if (totalQty > 0) {
        bar.classList.add('visible');
      } else {
        bar.classList.remove('visible');
      }
      document.getElementById('barCountText').textContent =
        totalQty === 1 ? '1 laço selecionado' : `${totalQty} laços selecionados`;
      document.getElementById('barTotalText').textContent = formatBRL(totalValue);

      // Drawer total & botão enviar
      document.getElementById('drawerTotalText').textContent = formatBRL(totalValue);
      document.getElementById('sendWhatsappBtn').disabled = totalQty === 0;
      document.getElementById('clearCartBtn').style.display = totalQty > 0 ? 'inline-block' : 'none';

      // Lista de itens no drawer
      const listEl = document.getElementById('orderItemsContainer');
      if (items.length === 0) {
        listEl.innerHTML = `
          <div class="empty-state" style="padding:24px 16px;">
            <p style="font-weight:700;">Sua lista está vazia.</p>
            <p style="font-size:0.84rem;margin-top:4px;">Volte ao catálogo e toque nos cards para adicionar laços.</p>
          </div>
        `;
      } else {
        listEl.innerHTML = items.map((item) => `
          <div class="order-item">
            <img src="${item.product.image}" alt="${item.product.name}" class="order-thumb" />
            <div class="order-info">
              <div class="order-name">${item.product.name}</div>
              <div class="order-meta">${item.product.toneLabel} • ${item.finish}</div>
              <div class="order-subtotal">${item.qty}x ${formatBRL(item.product.price)} = ${formatBRL(item.subtotal)}</div>
            </div>
            <div class="qty-stepper" style="height:34px;">
              <button type="button" class="qty-btn" style="width:28px;font-size:1rem;" data-drawer-action="dec" data-id="${item.product.id}">−</button>
              <span class="qty-count" style="min-width:20px;font-size:0.82rem;">${item.qty}</span>
              <button type="button" class="qty-btn" style="width:28px;font-size:1rem;" data-drawer-action="inc" data-id="${item.product.id}">+</button>
            </div>
            <button type="button" class="order-remove" data-drawer-action="remove" data-id="${item.product.id}" aria-label="Remover item">Remover</button>
          </div>
        `).join('');
      }

      // Prévia da mensagem
      const previewEl = document.getElementById('messagePreview');
      const msg = buildWhatsappMessage();
      previewEl.textContent = msg || 'Selecione pelo menos um laço no catálogo para gerar a lista automática.';
    }

    function syncFilterChips() {
      document.querySelectorAll('#categoryFilters .filter-chip').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === state.activeCategory);
      });
      document.querySelectorAll('.palette-chip').forEach((btn) => {
        const isActive = state.activeTone === btn.dataset.filterTone;
        btn.style.outline = isActive ? '2.5px solid #3D0824' : 'none';
        btn.style.outlineOffset = isActive ? '2px' : '0';
      });
    }

    // ============================================
    // AÇÕES DE SELEÇÃO
    // ============================================
    function toggleProduct(id) {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;

      if (state.selected[id] && state.selected[id].qty > 0) {
        delete state.selected[id];
        showToast(`${product.name} removido`);
      } else {
        state.selected[id] = {
          qty: 1,
          finish: (state.selected[id] && state.selected[id].finish) || FINISH_OPTIONS[0]
        };
        showToast(`${product.name} adicionado!`);
      }
      saveState();
      renderCatalog();
      renderSummary();
    }

    function changeQty(id, delta) {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      const current = state.selected[id] || { qty: 0, finish: FINISH_OPTIONS[0] };
      const nextQty = current.qty + delta;

      if (nextQty <= 0) {
        delete state.selected[id];
        showToast(`${product.name} removido`);
      } else {
        state.selected[id] = { qty: nextQty, finish: current.finish };
      }
      saveState();
      renderCatalog();
      renderSummary();
    }

    function setFinish(id, finish) {
      if (state.selected[id]) {
        state.selected[id].finish = finish;
      } else {
        // Ao escolher o acabamento, já seleciona o card para facilitar
        state.selected[id] = { qty: 1, finish };
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) showToast(`${product.name} (${finish}) adicionado!`);
      }
      saveState();
      renderCatalog();
      renderSummary();
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================
    function bindEvents() {
      // Delegação nos cards do catálogo
      document.getElementById('productGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn) {
          const action = btn.dataset.action;
          const id = btn.dataset.id;
          if (action === 'finish') {
            e.stopPropagation();
            setFinish(id, btn.dataset.finish);
            return;
          }
          if (action === 'inc') {
            e.stopPropagation();
            changeQty(id, 1);
            return;
          }
          if (action === 'dec') {
            e.stopPropagation();
            changeQty(id, -1);
            return;
          }
          if (action === 'toggle') {
            e.stopPropagation();
            toggleProduct(id);
            return;
          }
        }

        const card = e.target.closest('.bow-card');
        if (card && !e.target.closest('[data-stop="true"]')) {
          toggleProduct(card.dataset.cardId);
        }
      });

      // Delegação na lista dentro do drawer
      document.getElementById('orderItemsContainer').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const action = btn.dataset.drawerAction;
        const id = btn.dataset.id;
        if (action === 'inc') changeQty(id, 1);
        if (action === 'dec') changeQty(id, -1);
        if (action === 'remove') {
          delete state.selected[id];
          saveState();
          renderCatalog();
          renderSummary();
        }
      });

      // Filtros de categoria
      document.getElementById('categoryFilters').addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        state.activeCategory = chip.dataset.category;
        state.activeTone = null;
        syncFilterChips();
        renderCatalog();
      });

      // Filtros da paleta rosa
      document.querySelectorAll('.palette-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const tone = chip.dataset.filterTone;
          state.activeTone = state.activeTone === tone ? null : tone;
          state.activeCategory = 'todos';
          syncFilterChips();
          renderCatalog();
          document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      // Busca
      document.getElementById('searchInput').addEventListener('input', (e) => {
        state.search = e.target.value;
        renderCatalog();
      });

      // Abrir/fechar drawer
      const drawer = document.getElementById('orderDrawer');
      const openDrawer = () => drawer.classList.add('open');
      const closeDrawer = () => drawer.classList.remove('open');

      document.getElementById('openDrawerHeader').addEventListener('click', openDrawer);
      document.getElementById('openDrawerHero').addEventListener('click', openDrawer);
      document.getElementById('openDrawerBar').addEventListener('click', openDrawer);
      document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });

      // Campos do formulário no drawer
      const nameInput = document.getElementById('customerName');
      const noteInput = document.getElementById('customerNote');

      nameInput.value = state.customerName;
      noteInput.value = state.customerNote;

      nameInput.addEventListener('input', (e) => {
        state.customerName = e.target.value;
        saveState();
        renderSummary();
      });
      noteInput.addEventListener('input', (e) => {
        state.customerNote = e.target.value;
        saveState();
        renderSummary();
      });

      // Ações finais
      document.getElementById('quickSendWpp').addEventListener('click', openWhatsappOrder);
      document.getElementById('sendWhatsappBtn').addEventListener('click', openWhatsappOrder);
      document.getElementById('copyOrderBtn').addEventListener('click', copyOrderText);
      document.getElementById('clearCartBtn').addEventListener('click', () => {
        state.selected = {};
        saveState();
        renderCatalog();
        renderSummary();
        showToast('Lista limpa');
      });

      // Fechar drawer com ESC
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          closeDrawer();
        }
      });
    }

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    loadState();
    syncFilterChips();
    renderCatalog();
    renderSummary();
    bindEvents();
