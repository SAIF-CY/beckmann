(() => {
  'use strict';

  const products = Array.isArray(window.BECKMANN_PRODUCTS)
    ? window.BECKMANN_PRODUCTS.slice()
    : [];

  const grid = document.querySelector('[data-catalog-grid]');
  if (!grid) return;

  const filtersEl = document.querySelector('[data-catalog-filters]');
  const searchEl = document.querySelector('[data-catalog-search]');
  const countEl = document.querySelector('[data-catalog-count]');
  const emptyEl = document.querySelector('[data-catalog-empty]');
  const resetEl = document.querySelector('[data-catalog-reset]');
  const moreEl = document.querySelector('[data-catalog-more]');

  const dialog = document.querySelector('[data-product-dialog]');
  const dialogClose = document.querySelector('[data-product-close]');
  const dialogImage = document.querySelector('[data-product-dialog-image]');
  const dialogLine = document.querySelector('[data-product-dialog-line]');
  const dialogName = document.querySelector('[data-product-dialog-name]');
  const dialogDesc = document.querySelector('[data-product-dialog-desc]');
  const dialogSpecs = document.querySelector('[data-product-dialog-specs]');
  const dialogPrice = document.querySelector('[data-product-dialog-price]');
  const dialogPix = document.querySelector('[data-product-dialog-pix]');
  const dialogQuote = document.querySelector('[data-product-dialog-quote]');
  const dialogLink = document.querySelector('[data-product-dialog-link]');

  const CATEGORIES = [
    { id: 'all', label: 'Todos' },
    { id: 'mesas', label: 'Mesas' },
    { id: 'gaveteiros', label: 'Gaveteiros' },
    { id: 'balcoes', label: 'Balcões' },
    { id: 'armarios', label: 'Armários com pia' },
    { id: 'acessorios', label: 'Acessórios' },
  ];

  const PAGE_SIZE = 6;
  const state = { category: 'all', query: '', visible: PAGE_SIZE };
  let currentProduct = null;
  let searchTimer = null;

  const brl = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const money = (value) =>
    typeof value === 'number' && value > 0 ? brl.format(value) : null;

  const escapeHtml = (value) =>
    String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const normalize = (value) =>
    String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  const byId = (id) => products.find((p) => String(p.id) === String(id));

  /* ---------------- filtros ---------------- */

  const available = CATEGORIES.filter(
    (cat) => cat.id === 'all' || products.some((p) => p.category === cat.id)
  );

  if (filtersEl) {
    filtersEl.innerHTML = available.map((cat) => `
      <button class="catalog__filter${cat.id === 'all' ? ' is-active' : ''}"
              type="button"
              data-category="${escapeHtml(cat.id)}"
              aria-pressed="${cat.id === 'all' ? 'true' : 'false'}">
        ${escapeHtml(cat.label)}
      </button>
    `).join('');

    filtersEl.addEventListener('click', (event) => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      state.category = button.getAttribute('data-category');
      state.visible = PAGE_SIZE;
      filtersEl.querySelectorAll('[data-category]').forEach((el) => {
        const active = el === button;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.query = searchEl.value.trim();
        state.visible = PAGE_SIZE;
        render();
      }, 120);
    });
  }

  if (resetEl) {
    resetEl.addEventListener('click', () => {
      state.category = 'all';
      state.query = '';
      state.visible = PAGE_SIZE;
      if (searchEl) searchEl.value = '';
      filtersEl?.querySelectorAll('[data-category]').forEach((el) => {
        const active = el.getAttribute('data-category') === 'all';
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
      });
      render();
      searchEl?.focus();
    });
  }

  if (moreEl) {
    moreEl.addEventListener('click', () => {
      state.visible += PAGE_SIZE;
      render();
    });
  }

  /* ---------------- cards ---------------- */

  const cardMarkup = (product, index) => {
    const id = escapeHtml(product.id);
    const name = escapeHtml(product.name);
    const image = product.image ? escapeHtml(product.image) : '';
    const price = money(product.price);
    const pix = money(product.pixPrice);
    const specs = Array.isArray(product.specs) ? product.specs.slice(0, 3) : [];

    return `
      <article class="catalog-card" style="--i:${index}">
        <button class="catalog-card__media" type="button" data-product-open="${id}"
                aria-label="Ver detalhes de ${name}">
          <span class="catalog-card__initial" aria-hidden="true">B</span>
          ${image ? `<img src="${image}" alt="" width="700" height="700" loading="lazy" decoding="async">` : ''}
          ${product.line ? `<span class="catalog-card__line">${escapeHtml(product.line)}</span>` : ''}
          ${product.badge ? `<span class="catalog-card__badge">${escapeHtml(product.badge)}</span>` : ''}
        </button>
        <div class="catalog-card__body">
          <button class="catalog-card__name" type="button" data-product-open="${id}">${name}</button>
          ${specs.length ? `<p class="catalog-card__specs">${specs.map(escapeHtml).join(' · ')}</p>` : ''}
          <div class="catalog-card__price">
            ${price
              ? `<span class="catalog-card__price-label">a partir de</span>
                 <strong>${price}</strong>
                 ${pix ? `<span class="catalog-card__pix">${pix} no Pix</span>` : ''}`
              : '<strong>Sob consulta</strong>'}
          </div>
          <div class="catalog-card__actions">
            <button class="catalog-card__quote" type="button" data-product-quote="${id}">Solicitar orçamento</button>
            <button class="catalog-card__details" type="button" data-product-open="${id}">Detalhes ↗</button>
          </div>
        </div>
      </article>
    `;
  };

  const filtered = () => {
    const query = normalize(state.query);
    return products.filter((product) => {
      if (state.category !== 'all' && product.category !== state.category) return false;
      if (!query) return true;
      const haystack = normalize([
        product.name,
        product.line,
        product.description,
        ...(Array.isArray(product.specs) ? product.specs : []),
      ].join(' '));
      return haystack.includes(query);
    });
  };

  function render() {
    const list = filtered();
    const total = list.length;
    const visible = list.slice(0, state.visible);

    grid.innerHTML = visible.map(cardMarkup).join('');
    grid.hidden = total === 0;

    if (countEl) {
      countEl.textContent = `${total} ${total === 1 ? 'produto' : 'produtos'}`;
    }

    if (emptyEl) emptyEl.hidden = total !== 0;
    if (moreEl) moreEl.hidden = total <= state.visible;

    document.dispatchEvent(new CustomEvent('catalog:rendered'));
  }

  /* ---------------- detalhes / modal ---------------- */

  function openProduct(product) {
    if (!dialog) return;
    currentProduct = product;

    if (dialogImage) {
      if (product.image) {
        dialogImage.src = product.image;
        dialogImage.alt = product.name;
        dialogImage.hidden = false;
      } else {
        dialogImage.hidden = true;
        dialogImage.removeAttribute('src');
      }
    }
    if (dialogLine) dialogLine.textContent = product.line || 'Beckmann';
    if (dialogName) dialogName.textContent = product.name;
    if (dialogDesc) dialogDesc.textContent = product.description || '';
    if (dialogSpecs) {
      dialogSpecs.innerHTML = (Array.isArray(product.specs) ? product.specs : [])
        .map((spec) => `<li>${escapeHtml(spec)}</li>`)
        .join('');
    }
    if (dialogPrice) dialogPrice.textContent = money(product.price) || 'Sob consulta';
    if (dialogPix) dialogPix.textContent = money(product.pixPrice)
      ? `${money(product.pixPrice)} no Pix · até 10x sem juros`
      : 'Consulte as condições de pagamento';
    if (dialogLink) {
      if (product.link) {
        dialogLink.href = product.link;
        dialogLink.hidden = false;
      } else {
        dialogLink.hidden = true;
      }
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialogClose?.focus();
  }

  function closeProduct() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  dialogClose?.addEventListener('click', closeProduct);

  if (dialog) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeProduct();
    });
    dialog.addEventListener('close', () => { currentProduct = null; });
  }

  /* ---------------- orçamento ---------------- */

  function requestQuote(product) {
    if (!product) return;

    const textarea = document.getElementById('projeto');
    const message = `Tenho interesse no produto: ${product.name} (${product.line}). Gostaria de um orçamento.`;
    if (textarea) {
      textarea.value = textarea.value.trim()
        ? `${textarea.value.trim()}\n\n${message}`
        : message;
    }

    const status = document.querySelector('[data-form-status]');
    if (status) {
      status.textContent = 'Produto adicionado ao pedido de orçamento. Preencha seus dados para enviar pelo WhatsApp.';
    }

    const target = document.getElementById('contato');
    if (target) {
      if (typeof window.beckmannScrollTo === 'function') {
        window.beckmannScrollTo(target);
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }

    window.setTimeout(() => {
      document.getElementById('nome')?.focus({ preventScroll: true });
    }, 650);
  }

  dialogQuote?.addEventListener('click', () => {
    const product = currentProduct;
    closeProduct();
    requestQuote(product);
  });

  /* ---------------- eventos dos cards ---------------- */

  grid.addEventListener('click', (event) => {
    const openButton = event.target.closest('[data-product-open]');
    if (openButton) {
      const product = byId(openButton.getAttribute('data-product-open'));
      if (product) openProduct(product);
      return;
    }

    const quoteButton = event.target.closest('[data-product-quote]');
    if (quoteButton) {
      const product = byId(quoteButton.getAttribute('data-product-quote'));
      if (product) requestQuote(product);
    }
  });

  /* ---------------- início ---------------- */

  if (products.length === 0 && emptyEl) {
    emptyEl.hidden = false;
    emptyEl.querySelector('p').textContent =
      'O catálogo está sendo atualizado. Fale com a equipe para conhecer os produtos disponíveis.';
  }

  render();
})();
