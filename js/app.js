// ============================================
// IT Store — Main Application
// ============================================

// ─── State ───
let currentPage = 'home';
let activeCategory = null;
let activeBrand = null;
let activeSort = 'featured';
let viewMode = 'grid';
let searchQuery = '';

let currentBuild = {
  cpu: null,
  motherboard: null,
  ram: null,
  gpu: null,
  storage: null,
  psu: null,
  case: null,
  cooler: null
};

// ─── Theme Management ───
const ThemeManager = {
  theme: localStorage.getItem('theme') || 'dark',

  init() {
    this.updateUI();
    // Listen for OS changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem('theme')) {
        this.theme = e.matches ? 'dark' : 'light';
        this.updateUI();
      }
    });
  },

  toggle() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', this.theme);
    this.updateUI();
  },

  updateUI() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const sunIcons = document.querySelectorAll('.sun-icon');
    const moonIcons = document.querySelectorAll('.moon-icon');
    sunIcons.forEach(i => i.style.display = this.theme === 'dark' ? 'block' : 'none');
    moonIcons.forEach(i => i.style.display = this.theme === 'dark' ? 'none' : 'block');
  }
};

window.toggleTheme = () => ThemeManager.toggle();

// ─── Language Management ───
const LanguageManager = {
  lang: localStorage.getItem('lang') || 'th',

  init() {
    this.updateUI();
  },

  toggle() {
    this.lang = this.lang === 'th' ? 'en' : 'th';
    localStorage.setItem('lang', this.lang);
    this.updateUI();
    // Re-render current page
    handleRoute();
  },

  updateUI() {
    // Update data-t elements
    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.getAttribute('data-t');
      if (TRANSLATIONS[this.lang][key]) {
        el.innerHTML = TRANSLATIONS[this.lang][key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-t-placeholder]').forEach(el => {
      const key = el.getAttribute('data-t-placeholder');
      if (TRANSLATIONS[this.lang][key]) {
        el.placeholder = TRANSLATIONS[this.lang][key];
      }
    });

    // Update toggle button text
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.innerText = this.lang === 'th' ? 'EN' : 'TH';
    }

    // Refresh Auth UI
    renderAuthUI();
  },

  t(key, params = {}) {
    let str = TRANSLATIONS[this.lang][key] || key;
    for (const p in params) {
      str = str.replace(`{${p}}`, params[p]);
    }
    return str;
  }
};

window.toggleLang = () => LanguageManager.toggle();
window.t = (key, params) => LanguageManager.t(key, params);

// ─── Icons (inline SVG helpers) ───
const ICON = {
  star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starEmpty: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  cart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
  heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  minus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  grid: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  filter: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>',
  laptop: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
  monitor: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  mouse: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="3" width="12" height="18" rx="6"/><line x1="12" y1="7" x2="12" y2="11"/></svg>',
  cpu: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  headphones: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
  wifi: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
  sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z"/></svg>',
  truck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  creditCard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
};

const CATEGORY_ICONS = {
  laptops: ICON.laptop,
  monitors: ICON.monitor,
  peripherals: ICON.mouse,
  components: ICON.cpu,
  accessories: ICON.headphones,
  networking: ICON.wifi,
};

// ─── Initialize ───
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  LanguageManager.init();
  Cart.init();
  setupEventListeners();
  handleRoute();
});

window.addEventListener('hashchange', handleRoute);

// ─── Routing ───
function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home';
  const [page, param] = hash.split('/');

  if (page === 'product' && param) {
    showProductDetail(parseInt(param));
  } else if (page === 'checkout') {
    showCheckout();
  } else if (page === 'order-success') {
    showOrderSuccess();
  } else if (page === 'products') {
    showProducts();
  } else if (page === 'categories') {
    showCategories();
  } else if (page === 'build-pc') {
    showPCBuilder();
  } else {
    showHome();
  }

  currentPage = page;
  updateNavActive();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(page, param) {
  window.location.hash = param ? `${page}/${param}` : page;
}

function updateNavActive() {
  document.querySelectorAll('.nav-links a[data-page], .mobile-nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === currentPage);
  });
}

// ─── Event Listeners ───
function setupEventListeners() {
  // Header scroll
  window.addEventListener('scroll', () => {
    document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 30);
  });

  // Search
  document.getElementById('search-toggle').addEventListener('click', openSearch);
  document.getElementById('search-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeSearch();
  });
  document.getElementById('search-input').addEventListener('input', e => {
    handleSearch(e.target.value);
  });

  // Mobile menu
  document.getElementById('mobile-menu-toggle').addEventListener('click', openMobileNav);
  document.getElementById('mobile-nav-overlay').addEventListener('click', closeMobileNav);

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape') {
      closeSearch();
      closeMobileNav();
    }
  });
}

// ─── Search ───
function openSearch() {
  document.getElementById('search-overlay').classList.add('active');
  document.getElementById('search-input').focus();
}

function closeSearch() {
  document.getElementById('search-overlay').classList.remove('active');
  document.getElementById('search-input').value = '';
  document.getElementById('search-results').innerHTML = '';
}

function handleSearch(query) {
  const resultsEl = document.getElementById('search-results');
  if (query.length < 2) {
    resultsEl.innerHTML = '';
    return;
  }

  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  ).slice(0, 8);

  if (matches.length === 0) {
    resultsEl.innerHTML = `<div style="padding:1rem;text-align:center;color:var(--text-tertiary);">${t('noMatches')}</div>`;
    return;
  }

  resultsEl.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="closeSearch(); navigateTo('product', ${p.id});">
      <img src="${p.image}" alt="${p.name}">
      <div class="search-result-info">
        <h4>${p.name}</h4>
        <p>${t('productInfo', { brand: p.brand, price: formatPrice(p.price) })}</p>
      </div>
    </div>
  `).join('');
}

// ─── Mobile Nav ───
function openMobileNav() {
  document.getElementById('mobile-nav').classList.add('active');
  document.getElementById('mobile-nav-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('active');
  document.getElementById('mobile-nav-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ─── Toast ───
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = {
    success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
    error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--info)" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };
  toast.innerHTML = `
    ${icons[type] || icons.info}
    <span class="toast-message">${message}</span>
    <span class="toast-close" onclick="this.parentElement.remove()">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ─── Render Stars ───
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.round(rating) ? ICON.star : ICON.starEmpty;
  }
  return html;
}

// ─── Product Card ───
function renderProductCard(product) {
  const discountBadge = product.discount > 0
    ? `<span class="badge badge-danger">-${product.discount}%</span>`
    : product.isNew
    ? `<span class="badge badge-accent">${t('status_new') || 'NEW'}</span>`
    : '';

  return `
    <div class="product-card animate-fade-in-up" onclick="navigateTo('product', ${product.id})">
      <div class="product-card-badge">${discountBadge}</div>
      <div class="product-card-actions">
        <button onclick="event.stopPropagation(); Cart.add(${product.id})" title="${t('addToCart')}">${ICON.cart}</button>
        <button onclick="event.stopPropagation()" title="${t('heart')}">${ICON.heart}</button>
      </div>
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${renderStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">${formatPrice(product.price)}</span>
            ${product.originalPrice > product.price ? `<span class="product-price-old">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <button class="product-add-btn" onclick="event.stopPropagation(); Cart.add(${product.id})" title="${t('addToCart')}">
            ${ICON.plus}
          </button>
        </div>
      </div>
    </div>
  `;
}

// ─── HOME PAGE ───
function showHome() {
  const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 8);
  const newProducts = PRODUCTS.filter(p => p.isNew);
  const topSelling = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 4);

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <!-- Hero -->
    <section class="hero" id="hero-section">
      <div class="hero-bg">
        <div class="hero-grid-pattern"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            ${ICON.sparkles}
            <span>${t('heroBadge')}</span>
          </div>
          <h1>${t('heroTitle')}</h1>
          <p class="hero-description">${t('heroSub')}</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" onclick="navigateTo('products')">
              ${t('shopNow')} ${ICON.arrowRight}
            </button>
            <button class="btn btn-secondary btn-lg" onclick="navigateTo('categories')">
              ${t('viewCategories')}
            </button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-value">24+</div>
              <div class="hero-stat-label">${t('totalProducts')}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">5K+</div>
              <div class="hero-stat-label">${t('totalCustomers')}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">99%</div>
              <div class="hero-stat-label">${t('onTimeDelivery') || 'Quality'}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-glow"></div>
        <div class="hero-product-showcase">
          <div class="hero-product-card">
            <img src="${featuredProducts[0]?.image}" alt="${featuredProducts[0]?.name}">
            <h4>${featuredProducts[0]?.name}</h4>
            <div class="price">${formatPrice(featuredProducts[0]?.price)}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Service Features -->
    <section class="page-section" style="padding-top:0;">
      <div class="container">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--space-lg);">
          <div class="glass-card" style="padding:var(--space-xl);display:flex;align-items:center;gap:var(--space-md);">
            ${ICON.truck}
            <div>
              <div style="font-weight:600;font-size:var(--text-sm);">${t('freeShipping')}</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('freeShippingSub')}</div>
            </div>
          </div>
          <div class="glass-card" style="padding:var(--space-xl);display:flex;align-items:center;gap:var(--space-md);">
            ${ICON.shield}
            <div>
              <div style="font-weight:600;font-size:var(--text-sm);">${t('warranty')}</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('warrantySub')}</div>
            </div>
          </div>
          <div class="glass-card" style="padding:var(--space-xl);display:flex;align-items:center;gap:var(--space-md);">
            ${ICON.creditCard}
            <div>
              <div style="font-weight:600;font-size:var(--text-sm);">${t('securePayment')}</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('securePaymentSub')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="page-section" id="categories-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('navCategories')}</h2>
            <p class="section-subtitle">${t('categoriesSub')}</p>
          </div>
          <a href="#categories" class="btn btn-ghost">${t('viewAll')} ${ICON.arrowRight}</a>
        </div>
        <div class="categories-grid">
          ${CATEGORIES.map(cat => `
            <div class="category-card animate-fade-in-up" onclick="filterByCategory('${cat.id}')">
              <div class="category-icon">${CATEGORY_ICONS[cat.id] || ICON.cpu}</div>
              <h4>${cat.name}</h4>
              <p>${cat.count} ${t('totalProducts')}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('featuredProducts')}</h2>
            <p class="section-subtitle">${t('featuredSub')}</p>
          </div>
          <a href="#products" class="btn btn-ghost">${t('viewAll')} ${ICON.arrowRight}</a>
        </div>
        <div class="products-grid">
          ${featuredProducts.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="page-section" style="padding-top:0;">
      <div class="container">
        <div class="promo-banner">
          <h2 data-t="promoTitle">🔥 โปรโมชั่นสุดพิเศษ</h2>
          <p data-t="promoSub">สั่งซื้อครบ ฿50,000 รับส่วนลดทันที 5% พร้อมจัดส่งฟรีทั่วประเทศ!</p>
          <button class="btn btn-secondary btn-lg" onclick="navigateTo('products')" style="background:white;color:var(--bg-primary);">
            ${t('shopNow')} ${ICON.arrowRight}
          </button>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    ${newProducts.length > 0 ? `
    <section class="page-section" style="padding-top:0;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('newArrivals')}</h2>
            <p class="section-subtitle">${t('newSub')}</p>
          </div>
        </div>
        <div class="products-grid">
          ${newProducts.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- Top Selling -->
    <section class="page-section" style="padding-top:0;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('topSelling')}</h2>
            <p class="section-subtitle">${t('topSellingSub')}</p>
          </div>
          <a href="#products" class="btn btn-ghost">${t('viewAll')} ${ICON.arrowRight}</a>
        </div>
        <div class="products-grid">
          ${topSelling.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>
  `;
}

// ─── PRODUCTS PAGE ───
function showProducts() {
  const products = getFilteredProducts();
  const main = document.getElementById('main-content');
  main.innerHTML = `
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${activeCategory ? CATEGORIES.find(c => c.id === activeCategory).name : t('allProducts')}</h2>
            <p class="section-subtitle">${t('itemsFound', { n: products.length })}</p>
          </div>
          <div class="filter-actions">
            <div class="sort-dropdown">
              <select onchange="changeSort(this.value)">
                <option value="featured" ${activeSort === 'featured' ? 'selected' : ''}>${t('sortRecommended')}</option>
                <option value="price-low" ${activeSort === 'price-low' ? 'selected' : ''}>${t('sortPriceLow')}</option>
                <option value="price-high" ${activeSort === 'price-high' ? 'selected' : ''}>${t('sortPriceHigh')}</option>
                <option value="rating" ${activeSort === 'rating' ? 'selected' : ''}>${t('sortRating')}</option>
                <option value="newest" ${activeSort === 'newest' ? 'selected' : ''}>${t('sortNewest')}</option>
              </select>
            </div>
            <div class="view-toggle">
              <button class="${viewMode === 'grid' ? 'active' : ''}" onclick="setViewMode('grid')">${ICON.grid}</button>
              <button class="${viewMode === 'list' ? 'active' : ''}" onclick="setViewMode('list')">${ICON.list}</button>
            </div>
          </div>
        </div>

        <div class="products-grid ${viewMode === 'list' ? 'list-view' : ''}" id="products-grid">
          ${products.length > 0
            ? products.map(p => renderProductCard(p)).join('')
            : `<div style="grid-column:1/-1;text-align:center;padding:var(--space-xl);color:var(--text-tertiary);">${t('noProductsFound')}</div>`
          }
        </div>
      </div>
    </section>
  `;
}

function getFilteredProducts() {
  let filtered = [...PRODUCTS];

  if (activeCategory) {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q)
    );
  }

  switch (activeSort) {
    case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
    case 'newest': filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    case 'best-selling': filtered.sort((a, b) => b.sold - a.sold); break;
    default: filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return filtered;
}

function filterByCategory(cat) {
  activeCategory = cat;
  if (currentPage !== 'products') {
    navigateTo('products');
  } else {
    showProducts();
  }
}

function changeSort(sort) {
  activeSort = sort;
  showProducts();
}

function setViewMode(mode) {
  viewMode = mode;
  showProducts();
}

// ─── CATEGORIES PAGE ───
function showCategories() {
  const main = document.getElementById('main-content');
  main.innerHTML = `
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('navCategories')}</h2>
            <p class="section-subtitle">${t('categoriesSub')}</p>
          </div>
        </div>
        <div class="categories-grid">
          ${CATEGORIES.map(cat => `
            <div class="category-card animate-fade-in-up" onclick="filterByCategory('${cat.id}')" style="cursor:pointer;">
              <div class="category-icon">${CATEGORY_ICONS[cat.id] || ICON.cpu}</div>
              <h4>${cat.name}</h4>
              <p>${cat.count} ${t('totalProducts')}</p>
            </div>
          `).join('')}
        </div>

        ${CATEGORIES.map(cat => {
          const catProducts = PRODUCTS.filter(p => p.category === cat.id);
          if (catProducts.length === 0) return '';
          return `
            <div style="margin-top:var(--space-3xl);">
              <div class="section-header">
                <div>
                  <h3 class="section-title" style="font-size:var(--text-2xl);">${cat.name}</h3>
                  <p class="section-subtitle">${catProducts.length} ${t('totalProducts')}</p>
                </div>
                <button class="btn btn-ghost" onclick="filterByCategory('${cat.id}')">${t('viewAll')} ${ICON.arrowRight}</button>
              </div>
              <div class="products-grid">
                ${catProducts.slice(0, 4).map(p => renderProductCard(p)).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

// ─── PRODUCT DETAIL PAGE ───
function showProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    navigateTo('home');
    return;
  }

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <section class="product-detail page-section">
      <div class="container detail-container">
        <div class="detail-grid">
          <div class="detail-gallery">
            <div class="detail-image-main glass-card">
              <img src="${product.image}" alt="${product.name}">
            </div>
          </div>
          <div class="detail-content">
            <div class="detail-path">
              <a href="#home">${t('navHome')}</a> / 
              <a href="#products">${t('navProducts')}</a> / 
              <span>${product.name}</span>
            </div>
            <div class="detail-brand">${product.brand}</div>
            <h1 class="detail-title">${product.name}</h1>
            <div class="detail-meta">
              <div class="detail-rating">
                <div class="stars">${renderStars(product.rating)}</div>
                <span>${product.rating} (${product.reviews} ${t('reviews')})</span>
              </div>
              <div class="detail-stock ${product.stock > 0 ? '' : 'out-of-stock'}">
                ${product.stock > 0 
                    ? (product.stock < 5 ? t('lowStock', { n: product.stock }) : t('inStock', { n: product.stock }))
                    : t('outOfStock')}
              </div>
            </div>
            <div class="detail-price-box">
              <div class="detail-price">${formatPrice(product.price)}</div>
              ${product.originalPrice > product.price ? `
                <div class="detail-price-old">${formatPrice(product.originalPrice)}</div>
                <div class="detail-discount">${t('discount')} ${product.discount}%</div>
              ` : ''}
            </div>
            <p class="detail-desc">${product.description}</p>
            
            <div class="detail-actions">
              <div class="quantity-selector">
                <button onclick="updateDetailQty(-1)">-</button>
                <input type="number" value="1" id="detail-qty" readonly>
                <button onclick="updateDetailQty(1)">+</button>
              </div>
              <button class="btn btn-primary btn-lg" onclick="handleAddToCart(${product.id})" style="flex:1;">
                ${t('addToCart')}
              </button>
            </div>
          </div>
        </div>

        <div class="detail-extra" style="margin-top:var(--space-3xl);">
          <div class="detail-tabs">
            <button class="detail-tab active">${t('specs')}</button>
            <button class="detail-tab">${t('reviews')}</button>
          </div>
          <div class="detail-tab-content glass-card" style="padding:var(--space-xl);">
            <div class="specs-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:var(--space-md);">
              ${Object.entries(product.specs).map(([k, v]) => `
                <div style="display:flex;justify-content:space-between;padding:var(--space-sm);border-bottom:1px solid var(--border-color);">
                  <strong style="color:var(--text-tertiary);">${k}</strong>
                  <span>${v}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function updateDetailQty(delta) {
  const input = document.getElementById('detail-qty');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  input.value = val;
}

function handleAddToCart(id) {
  const qty = parseInt(document.getElementById('detail-qty')?.value || 1);
  Cart.add(id, qty);
}

// ─── CHECKOUT PAGE ───
function showCheckout() {
  if (Cart.items.length === 0) {
    navigateTo('products');
    showToast(t('cartEmpty'), 'warning');
    return;
  }

  const cartItems = Cart.items;
  const subtotal = Cart.getSubtotal();
  const total = Cart.getTotal();

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <section class="checkout-page page-section">
      <div class="container">
        <div class="checkout-grid" style="display:grid;grid-template-columns:1.5fr 1fr;gap:var(--space-2xl);">
          <div class="checkout-form glass-card" style="padding:var(--space-2xl);">
            <h2 class="checkout-section-title" style="margin-bottom:var(--space-xl);">${t('shippingInfo')}</h2>
            <form id="checkout-form" onsubmit="event.preventDefault(); handlePlaceOrder(event);">
              <div style="display:grid;gap:var(--space-md);">
                <div class="form-group" style="display:grid;gap:var(--space-xs);">
                  <label style="font-weight:600;font-size:var(--text-sm);">${t('fullName')}</label>
                  <input type="text" id="ship-name" required placeholder="John Doe" style="padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);">
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);">
                  <div class="form-group" style="display:grid;gap:var(--space-xs);">
                    <label style="font-weight:600;font-size:var(--text-sm);">${t('phone')}</label>
                    <input type="tel" id="ship-phone" required placeholder="08x-xxx-xxxx" style="padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);">
                  </div>
                  <div class="form-group" style="display:grid;gap:var(--space-xs);">
                    <label style="font-weight:600;font-size:var(--text-sm);">${t('email')}</label>
                    <input type="email" id="ship-email" required placeholder="john@example.com" style="padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);">
                  </div>
                </div>
                <div class="form-group" style="display:grid;gap:var(--space-xs);">
                  <label style="font-weight:600;font-size:var(--text-sm);">${t('address')}</label>
                  <textarea id="ship-address" required rows="3" style="padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);resize:none;"></textarea>
                </div>
                <div class="form-group" style="display:grid;gap:var(--space-xs);">
                  <label style="font-weight:600;font-size:var(--text-sm);">${t('zipCode')}</label>
                  <input type="text" id="ship-zip" required placeholder="10xxx" style="padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);width:50%;">
                </div>
              </div>

              <h2 class="checkout-section-title" style="margin-top:var(--space-2xl);margin-bottom:var(--space-xl);">${t('paymentMethod')}</h2>
              <div class="payment-methods" style="display:grid;gap:var(--space-sm);">
                <label class="payment-method" style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md);border:1px solid var(--border-color);border-radius:var(--radius-md);cursor:pointer;">
                  <input type="radio" name="payment" value="card" checked>
                  <span>${ICON.creditCard} ${t('creditCard')}</span>
                </label>
                <label class="payment-method" style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md);border:1px solid var(--border-color);border-radius:var(--radius-md);cursor:pointer;">
                  <input type="radio" name="payment" value="promptpay">
                  <span>${t('promptpay')}</span>
                </label>
                <label class="payment-method" style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md);border:1px solid var(--border-color);border-radius:var(--radius-md);cursor:pointer;">
                  <input type="radio" name="payment" value="transfer">
                  <span>${t('bankTransfer')}</span>
                </label>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-2xl);">
                ${t('confirmOrder')}
              </button>
            </form>
          </div>

          <div class="checkout-summary-wrap">
            <div class="checkout-summary glass-card" style="padding:var(--space-2xl);position:sticky;top:calc(var(--header-height) + var(--space-xl));">
              <h2 class="checkout-section-title" style="margin-bottom:var(--space-xl);">${t('orderSummary')}</h2>
              <div class="checkout-items" style="display:grid;gap:var(--space-md);margin-bottom:var(--space-xl);">
                ${cartItems.map(item => `
                  <div class="checkout-item" style="display:flex;gap:var(--space-md);align-items:center;">
                    <img src="${item.image}" alt="${item.name}" style="width:50px;height:50px;border-radius:var(--radius-sm);object-fit:cover;">
                    <div style="flex:1;">
                      <h4 style="font-size:var(--text-sm);">${item.name}</h4>
                      <p style="font-size:var(--text-xs);color:var(--text-tertiary);">x ${item.quantity}</p>
                    </div>
                    <div style="font-weight:600;">${formatPrice(item.price * item.quantity)}</div>
                  </div>
                `).join('')}
              </div>
              <div style="border-top:1px solid var(--border-color);padding-top:var(--space-md);display:grid;gap:var(--space-sm);">
                <div style="display:flex;justify-content:space-between;">
                  <span>${t('subtotal')}</span>
                  <span>${formatPrice(subtotal)}</span>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span>${t('shipping')}</span>
                  <span style="color:var(--success);">${t('free')}</span>
                </div>
                <div style="display:flex;justify-content:space-between;font-weight:700;font-size:var(--text-lg);margin-top:var(--space-sm);color:var(--text-primary);border-top:1px solid var(--border-color);padding-top:var(--space-md);">
                  <span>${t('total')}</span>
                  <span>${formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Payment Slip Modal -->
      <div id="payment-modal" class="modal-overlay" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;align-items:center;justify-content:center;backdrop-filter:blur(5px);">
        <div class="modal-content glass-card" style="padding:var(--space-2xl);width:90%;max-width:400px;text-align:center;position:relative;">
          <button type="button" class="btn btn-ghost btn-icon" style="position:absolute;top:var(--space-md);right:var(--space-md);" onclick="closePaymentModal()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <h2 style="margin-bottom:var(--space-md);">${t('promptpay')}</h2>
          <img src="qrcode.jpg" alt="QR Code Payment" style="width:200px;height:200px;object-fit:cover;margin:0 auto var(--space-md);border-radius:var(--radius-md);border:1px solid var(--border-color);background:white;padding:10px;">
          <div style="text-align:left;margin-bottom:var(--space-xl);">
            <label style="font-weight:600;font-size:var(--text-sm);display:block;margin-bottom:var(--space-xs);">แนบสลิปการโอนเงิน <span style="color:var(--danger)">*</span></label>
            <input type="file" id="payment-slip" accept="image/*" style="width:100%;padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);">
          </div>
          <button type="button" class="btn btn-primary btn-lg w-full" onclick="submitOrderWithSlip()">
            ชำระเงินสำเร็จ
          </button>
        </div>
      </div>
    </section>
  `;
}

function handlePlaceOrder(event) {
  event.preventDefault();
  
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  if (paymentMethod === 'promptpay' || paymentMethod === 'transfer') {
    document.getElementById('payment-modal').style.display = 'flex';
    return;
  }
  
  finalizeOrder();
}

function closePaymentModal() {
  document.getElementById('payment-modal').style.display = 'none';
}

function submitOrderWithSlip() {
  const fileInput = document.getElementById('payment-slip');
  if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
    showToast('กรุณาแนบสลิปการโอนเงินเพื่อยืนยัน', 'error');
    return;
  }
  closePaymentModal();
  finalizeOrder();
}

function finalizeOrder() {
  try {
    const name = document.getElementById('ship-name').value;
    const phone = document.getElementById('ship-phone').value;
    const email = document.getElementById('ship-email').value;
    const address = document.getElementById('ship-address').value;
    
    const orderId = generateOrderId();
    const date = new Date().toISOString();
    
    const newOrder = {
      id: orderId,
      customer: { name, phone, email, address },
      items: [...Cart.items],
      total: Cart.getTotal(),
      status: 'pending',
      date: date
    };
    
    // Insert to DB (failsafe)
    try {
      if (typeof alasql !== 'undefined') {
        alasql(`INSERT INTO orders (id, customerName, customerEmail, customerPhone, customerAddress, items, subtotal, shippingFee, total, status, date) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
        [orderId, name, email, phone, address, JSON.stringify(newOrder.items), newOrder.total, 0, newOrder.total, 'pending', date]);
      }
    } catch(dbErr) {
      console.warn("Database storage failed, using memory state only:", dbErr);
    }
    
    ORDERS.unshift(newOrder); // Keep global state synced for UI
    if (typeof window.saveOrders === 'function') window.saveOrders();

    Cart.clear();
    // Pass orderId to success page explicitly using hash params or sessionStorage string
    sessionStorage.setItem('lastOrder', orderId);
    navigateTo('order-success');
  } catch (err) {
    console.error('finalizeOrder error:', err);
    alert('เกิดข้อผิดพลาดระบบขัดข้อง กรุณาลองใหม่อีกครั้ง: ' + err.message);
  }
}

// ─── ORDER SUCCESS ───
function showOrderSuccess() {
  // If no session order, user shouldn't be here
  const orderId = sessionStorage.getItem('lastOrder');
  if (!orderId) {
    navigateTo('home');
    return;
  }
  
  // Refresh ORDERS from DB if admin modified it in another tab or same session
  let order = ORDERS.find(o => o.id === orderId);
  try {
    const dbOrder = alasql('SELECT * FROM orders WHERE id = ?', [orderId])[0];
    if (dbOrder) {
      order = {
        ...dbOrder,
        customer: { name: dbOrder.customerName, email: dbOrder.customerEmail, phone: dbOrder.customerPhone, address: dbOrder.customerAddress },
        items: JSON.parse(dbOrder.items || "[]")
      };
      // Update local ORDERS array element too just in case
      const idx = ORDERS.findIndex(o => o.id === orderId);
      if (idx > -1) ORDERS[idx] = order;
    }
  } catch(e) {}

  if (!order) {
    navigateTo('home');
    return;
  }

  const statusIdx = ORDER_STATUSES.indexOf(order.status);

  const main = document.getElementById('main-content');
  main.innerHTML = `
    <section class="page-section" style="min-height:70vh;display:flex;align-items:center;justify-content:center;padding:var(--space-2xl) 0;">
      <div class="container" style="max-width:800px;">
        <div class="glass-card animate-fade-in-up" style="padding:var(--space-3xl);">
          
          <div style="text-align:center;">
            <div style="width:80px;height:80px;background:var(--success);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xl);">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h1 style="margin-bottom:var(--space-sm);">${t('orderSuccess')}</h1>
            <p style="color:var(--text-secondary);margin-bottom:var(--space-2xl);">
              ${t('orderNumber')}: <strong style="color:var(--text-primary);">${order.id}</strong><br>
              ขอบคุณที่ไว้วางใจใช้บริการ IT Store คุณสามารถตรวจสอบสถานะคำสั่งซื้อได้ที่นี่
            </p>
          </div>

          <!-- Status Steps -->
          <div class="order-status-steps" style="display:flex;justify-content:space-between;margin-bottom:var(--space-2xl);position:relative;">
            ${ORDER_STATUSES.map((s, i) => `
              <div class="status-step ${i < statusIdx ? 'completed' : i === statusIdx ? 'active' : ''}" style="flex:1;text-align:center;position:relative;">
                ${i < ORDER_STATUSES.length - 1 ? `<div style="position:absolute;top:12px;left:50%;width:100%;height:2px;background:${i < statusIdx ? 'var(--primary)' : 'var(--bg-secondary)'};z-index:1;"></div>` : ''}
                <div class="status-step-dot" style="width:24px;height:24px;border-radius:50%;background:${i <= statusIdx ? 'var(--primary)' : 'var(--bg-secondary)'};color:white;display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xs);font-size:10px;position:relative;z-index:2;">
                  ${i < statusIdx ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : (i + 1)}
                </div>
                <div class="status-step-label" style="font-size:var(--text-xs);color:${i <= statusIdx ? 'var(--text-primary)' : 'var(--text-tertiary)'};">${getStatusText(s)}</div>
              </div>
            `).join('')}
          </div>

          <!-- Order details -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px, 1fr));gap:var(--space-md);background:var(--bg-secondary);padding:var(--space-xl);border-radius:var(--radius-md);margin-bottom:var(--space-2xl);">
             <div>
               <h4 style="font-size:var(--text-sm);margin-bottom:var(--space-xs);">${t('shippingAddress')}</h4>
               <p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.5;">
                 <strong style="color:var(--text-primary);">${order.customer.name}</strong><br>
                 ${order.customer.address}<br>
                 Tel: ${order.customer.phone}
               </p>
             </div>
             <div>
               <h4 style="font-size:var(--text-sm);margin-bottom:var(--space-xs);">${t('orderSummary')}</h4>
               <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);margin-bottom:8px;">
                 <span style="color:var(--text-secondary);">${order.items.length} ${t('items')}</span>
                 <strong style="color:var(--text-primary);">${formatPrice(order.total)}</strong>
               </div>
               <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);margin-bottom:8px;">
                 <span style="color:var(--text-secondary);">${t('date')}</span>
                 <span style="color:var(--text-primary);">${formatDate(order.date)}</span>
               </div>
               <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);">
                 <span style="color:var(--text-secondary);">สถานะปัจจุบัน</span>
                 <span class="badge badge-${getStatusColor(order.status)}">${getStatusText(order.status)}</span>
               </div>
             </div>
          </div>

          <div style="display:flex;gap:var(--space-md);justify-content:center;">
             <button class="btn btn-ghost btn-lg" onclick="handleRoute()">
               <svg style="margin-right:8px;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
               รีเฟรชสถานะ
             </button>
             <button class="btn btn-secondary btn-lg" onclick="navigateTo('products')">${t('shopContinue')}</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ─── PC BUILDER ───
const BUILDER_SLOTS = [
  { id: 'cpu', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>' },
  { id: 'motherboard', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10"/></svg>' },
  { id: 'ram', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="8" width="20" height="8" rx="2"/><line x1="6" y1="8" x2="6" y2="16"/><line x1="10" y1="8" x2="10" y2="16"/><line x1="14" y1="8" x2="14" y2="16"/><line x1="18" y1="8" x2="18" y2="16"/></svg>' },
  { id: 'gpu', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/></svg>' },
  { id: 'storage', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>' },
  { id: 'psu', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2M22 12h-2M12 22v-2M2 12h2"/></svg>' },
  { id: 'case', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2"/><rect x="8" y="6" width="8" height="12" rx="1"/></svg>' },
  { id: 'cooler', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 4c-3 0-5 2-5 5s2 5 5 5 5-2 5-5-2-5-5-5z"/></svg>' },
];

function showPCBuilder() {
  const main = document.getElementById('main-content');
  
  let totalBuildPrice = 0;
  let allSelected = true;
  
  const slotsHTML = BUILDER_SLOTS.map(slot => {
    const selectedProduct = currentBuild[slot.id];
    if (selectedProduct) {
      totalBuildPrice += selectedProduct.price;
    } else {
      allSelected = false;
    }

    return `
      <div class="pc-slot glass-card" style="display:flex; align-items:center; gap:var(--space-md); padding:var(--space-md); margin-bottom:var(--space-sm);">
        <div class="slot-icon" style="flex-shrink:0; width:48px; height:48px; background:var(--bg-glass); border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; color:var(--text-secondary);">
          ${slot.icon}
        </div>
        <div class="slot-details" style="flex:1; overflow:hidden;">
          <h4 style="font-size:var(--text-sm); color:var(--text-secondary);">${t(slot.id)}</h4>
          ${selectedProduct ? `
            <div style="display:flex; gap:var(--space-md); align-items:center; margin-top:var(--space-xs);">
              <img src="${selectedProduct.image}" style="width:40px; height:40px; border-radius:4px; object-fit:cover;">
              <div style="flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                <div style="font-weight:600; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${selectedProduct.name}</div>
                <div style="font-size:var(--text-sm); color:var(--primary); font-weight:700;">${formatPrice(selectedProduct.price)}</div>
              </div>
            </div>
          ` : `
            <div style="font-size:var(--text-sm); font-weight:500; color:var(--text-primary); margin-top:var(--space-sm);">${t('selectComponent')}</div>
          `}
        </div>
        <div class="slot-actions" style="flex-shrink:0; display:flex; gap:var(--space-xs);">
          ${selectedProduct ? `
            <button class="btn btn-ghost btn-sm btn-icon" title="${t('removeComponent')}" onclick="removeBuildComponent('${slot.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            <button class="btn btn-secondary btn-sm" onclick="showComponentSelection('${slot.id}')">${t('changeComponent')}</button>
          ` : `
            <button class="btn btn-primary btn-sm" onclick="showComponentSelection('${slot.id}')">${t('selectComponent')}</button>
          `}
        </div>
      </div>
    `;
  }).join('');

  main.innerHTML = `
    <section class="page-header" style="text-align:center; padding:var(--space-3xl) 0 var(--space-xl);">
      <div class="container animate-fade-in-up">
        <h1 class="text-gradient">${t('pcBuilderTitle')}</h1>
        <p style="color:var(--text-secondary); max-width:600px; margin:0 auto; margin-top:var(--space-sm);">${t('pcBuilderSub')}</p>
      </div>
    </section>
    
    <section class="page-section" style="padding-top:0;">
      <div class="container">
        <div class="pc-builder-container">
          <div class="pc-slots animate-fade-in-up" style="animation-delay: 0.1s;">
            ${slotsHTML}
          </div>
          
          <div class="pc-summary glass-card animate-fade-in-up" style="animation-delay: 0.2s;">
            <h3 style="margin-bottom:var(--space-md);">${t('totalBuildPrice')}</h3>
            <div style="font-size:var(--text-3xl); font-weight:800; color:var(--primary); margin-bottom:var(--space-xl);">
              ${formatPrice(totalBuildPrice)}
            </div>
            
            <button class="btn btn-primary btn-lg w-full" onclick="addBuildToCart()" ${totalBuildPrice === 0 ? 'disabled' : ''}>
              ${t('addBuildToCart')}
            </button>
            ${!allSelected && totalBuildPrice > 0 ? `<p style="font-size:var(--text-xs); color:var(--warning); margin-top:var(--space-md); text-align:center;">บางชิ้นส่วนยังไม่ได้เลือก (อาจประกอบไม่ได้)</p>` : ''}
          </div>
        </div>
      </div>
    </section>

    <!-- Modal Container -->
    <div id="builder-modal-container"></div>
  `;
}

// ─── PC BUILDER LOGIC ───

window.showComponentSelection = function(subCategory) {
  const container = document.getElementById('builder-modal-container');
  
  // Filter products by subCategory
  const availableProducts = PRODUCTS.filter(p => p.subCategory === subCategory);
  
  const modalHTML = `
    <div class="cart-overlay active" style="z-index: 1000;" onclick="closeComponentSelection()"></div>
    <div class="cart-drawer active" style="z-index: 1001; width:100%; max-width:500px;">
      <div class="cart-header">
        <h3>${t(subCategory)}</h3>
        <button class="btn btn-ghost btn-icon" onclick="closeComponentSelection()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="cart-items" style="padding:var(--space-md);">
        ${availableProducts.length === 0 ? `<p style="text-align:center;color:var(--text-secondary); padding:var(--space-xl);">${t('noProductsFound')}</p>` : 
          availableProducts.map(p => `
            <div class="glass-card" style="display:flex; gap:var(--space-md); padding:var(--space-md); margin-bottom:var(--space-sm); cursor:pointer; align-items:center; transition:var(--transition);" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border-color)'" onclick="selectBuildComponent('${subCategory}', ${p.id})">
              <img src="${p.image}" alt="${p.name}" style="width:60px; height:60px; object-fit:cover; border-radius:var(--radius-sm);">
              <div style="flex:1;">
                <h4 style="font-size:var(--text-sm); line-height:1.4;">${p.name}</h4>
                <div style="font-weight:700; color:var(--primary); margin-top:var(--space-xs);">${formatPrice(p.price)}</div>
              </div>
              <button class="btn btn-secondary btn-sm">${t('selectComponent')}</button>
            </div>
          `).join('')
        }
      </div>
    </div>
  `;
  container.innerHTML = modalHTML;
};

window.closeComponentSelection = function() {
  document.getElementById('builder-modal-container').innerHTML = '';
};

window.selectBuildComponent = function(subCategory, productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    currentBuild[subCategory] = product;
    closeComponentSelection();
    showPCBuilder();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

window.removeBuildComponent = function(subCategory) {
  currentBuild[subCategory] = null;
  showPCBuilder();
};

window.addBuildToCart = function() {
  let itemsAdded = 0;
  Object.values(currentBuild).forEach(product => {
    if (product) {
      Cart.addItem(product.id, 1, false);
      itemsAdded++;
    }
  });
  
  if (itemsAdded > 0) {
    showToast(`เพิ่มสินค้า ${itemsAdded} รายการลงตะกร้าแล้ว`, 'success');
    // Clear build
    Object.keys(currentBuild).forEach(k => currentBuild[k] = null);
    showPCBuilder();
    Cart.render();
    toggleCart();
  }
};

// ─── Initialization ───
function init() {
  ThemeManager.init();
  LanguageManager.init();
  renderAuthUI();
  handleRoute();
  updateCartBadge();
  
  // Close search/cart on escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSearch();
      closeCart();
    }
  });
}

// ─── Auth UI ───
function renderAuthUI() {
  const container = document.getElementById('user-profile');
  const isAdmin = AuthManager.isAdmin();
  
  // Toggle Admin Nav Links
  const adminDesktop = document.getElementById('nav-admin-desktop');
  const adminMobile = document.getElementById('nav-admin-mobile');
  if (adminDesktop) adminDesktop.style.display = isAdmin ? 'inline-block' : 'none';
  if (adminMobile) adminMobile.style.display = isAdmin ? 'flex' : 'none';

  if (!container) return;

  const user = AuthManager.getSession();
  if (user) {
    container.innerHTML = `
      <div class="user-info">
        <span class="user-name">${user.name}</span>
        <button class="btn-logout" onclick="AuthManager.logout()">${t('logout')}</button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <a href="login.html" class="auth-btn-header">${t('login')}</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', init);
