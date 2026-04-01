// ============================================
// IT Store — Admin Panel Logic
// ============================================

let currentAdminSection = 'dashboard';
let salesChartPeriod = 'monthly';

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
    this.translateDOM();
  },

  toggle() {
    this.lang = this.lang === 'th' ? 'en' : 'th';
    localStorage.setItem('lang', this.lang);
    this.updateUI();
    this.translateDOM();
    // Refresh current section to apply template changes
    showAdminSection(currentAdminSection);
  },

  updateUI() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = this.lang === 'th' ? 'EN' : 'TH';
  },

  t(key, params = {}) {
    let str = TRANSLATIONS[this.lang][key] || key;
    for (const p in params) {
      str = str.replace(`{${p}}`, params[p]);
    }
    return str;
  },

  translateDOM() {
    document.querySelectorAll('[data-t]').forEach(el => {
      const key = el.getAttribute('data-t');
      const val = t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-t-placeholder]').forEach(el => {
      const key = el.getAttribute('data-t-placeholder');
      const val = t(key);
      if (val) el.placeholder = val;
    });
  }
};

window.toggleLang = () => LanguageManager.toggle();
window.t = (key, params) => LanguageManager.t(key, params);

// ─── Toast (shared) ───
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

// ─── Initialize ───
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  LanguageManager.init();
  updateAdminProfile();
  showDashboard();
});

function updateAdminProfile() {
  const user = AuthManager.getSession();
  if (user) {
    const userAvatar = document.querySelector('.sidebar-user-avatar');
    const userName = document.querySelector('.sidebar-user-info h4');
    const userEmail = document.querySelector('.sidebar-user-info p');
    
    if (userAvatar) userAvatar.textContent = user.name.substring(0, 2).toUpperCase();
    if (userName) userName.textContent = user.name;
    if (userEmail) userEmail.textContent = user.email;
  }
}

// ─── Sidebar ───
function toggleAdminSidebar() {
  const sidebar = document.getElementById('admin-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.toggle('mobile-open');
  overlay.classList.toggle('active');
}

function collapseSidebar() {
  document.getElementById('admin-sidebar').classList.toggle('collapsed');
}

function showAdminSection(section, linkEl) {
  // Update active link
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  currentAdminSection = section;

  // Close mobile sidebar
  const sidebar = document.getElementById('admin-sidebar');
  sidebar.classList.remove('mobile-open');
  document.getElementById('sidebar-overlay').classList.remove('active');

  const titles = {
    dashboard: { title: t('navDashboard'), sub: t('adminDashboardSub') },
    products: { title: t('navInventory'), sub: `${t('allProducts')} ${PRODUCTS.length} ${t('totalProducts')}` },
    orders: { title: t('navOrders'), sub: `${t('allOrders')} ${ORDERS.length} ${t('totalOrders')}` },
    customers: { title: t('navCustomers'), sub: `${t('allCustomers')} ${CUSTOMERS.length} ${t('totalCustomers')}` },
    analytics: { title: t('navAnalytics'), sub: t('adminAnalyticsSub') },
  };

  const info = titles[section] || titles.dashboard;
  document.getElementById('admin-page-title').innerHTML = `<h2>${info.title}</h2><p>${info.sub}</p>`;

  switch (section) {
    case 'dashboard': showDashboard(); break;
    case 'products': showAdminProducts(); break;
    case 'orders': showAdminOrders(); break;
    case 'customers': showAdminCustomers(); break;
    case 'analytics': showAnalytics(); break;
  }
}

// ──── DASHBOARD ───
function showDashboard() {
  const totalRevenue = ORDERS.reduce((s, o) => s + o.total, 0);
  const totalOrders = ORDERS.length;
  const totalCustomers = CUSTOMERS.length;
  const totalProducts = PRODUCTS.length;
  const pendingOrders = ORDERS.filter(o => o.status === 'pending').length;
  const topProducts = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 5);

  const content = document.getElementById('admin-content');
  content.innerHTML = `
    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card animate-fade-in-up">
        <div class="stat-card-header">
          <div class="stat-icon revenue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
        </div>
        <div class="stat-value">${formatPrice(totalRevenue)}</div>
        <div class="stat-label">${t('totalRevenue')}</div>
      </div>

      <div class="stat-card animate-fade-in-up" style="animation-delay: 0.1s">
        <div class="stat-card-header">
          <div class="stat-icon orders">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
        </div>
        <div class="stat-value">${totalOrders}</div>
        <div class="stat-label">${t('navOrders')}</div>
      </div>

      <div class="stat-card animate-fade-in-up" style="animation-delay: 0.2s">
        <div class="stat-card-header">
          <div class="stat-icon customers">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
        </div>
        <div class="stat-value">${totalCustomers}</div>
        <div class="stat-label">${t('navCustomers')}</div>
      </div>

      <div class="stat-card animate-fade-in-up" style="animation-delay: 0.3s">
        <div class="stat-card-header">
          <div class="stat-icon products">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <span class="badge badge-warning">${pendingOrders} ${t('status_pending')}</span>
        </div>
        <div class="stat-value">${totalProducts}</div>
        <div class="stat-label">${t('allProducts')}</div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="dashboard-grid">
      <div class="chart-card animate-fade-in-up" style="animation-delay: 0.4s">
        <div class="chart-header">
          <h3>${t('salesRevenue')}</h3>
          <div class="chart-tabs">
            <button class="chart-tab ${salesChartPeriod === 'daily' ? 'active' : ''}" onclick="changeSalesPeriod('daily')">${t('daily')}</button>
            <button class="chart-tab ${salesChartPeriod === 'weekly' ? 'active' : ''}" onclick="changeSalesPeriod('weekly')">${t('weekly')}</button>
            <button class="chart-tab ${salesChartPeriod === 'monthly' ? 'active' : ''}" onclick="changeSalesPeriod('monthly')">${t('monthly')}</button>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="sales-chart"></canvas>
        </div>
      </div>

      <div class="chart-card animate-fade-in-up" style="animation-delay: 0.5s">
        <div class="chart-header">
          <h3>${t('salesByCategory')}</h3>
        </div>
        <div class="chart-container">
          <canvas id="category-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="dashboard-grid" style="grid-template-columns: 1fr;">
      <div class="admin-card animate-fade-in-up" style="animation-delay: 0.6s">
        <div class="admin-card-header">
          <h3>${t('recentOrders')}</h3>
          <button class="btn btn-ghost btn-sm" onclick="showAdminSection('orders')">${t('viewAll')}</button>
        </div>
        <div class="data-table-wrapper">
          <table class="data-table" style="width: 100%;">
            <thead>
              <tr>
                <th>${t('orderId')}</th>
                <th>${t('customer')}</th>
                <th>${t('total')}</th>
                <th>${t('status')}</th>
                <th>${t('date')}</th>
              </tr>
            </thead>
            <tbody>
              ${ORDERS.slice(0, 8).map(order => `
                <tr>
                  <td><strong style="color:var(--primary-light);">${order.id}</strong></td>
                  <td>${order.customer.name}</td>
                  <td>${formatPrice(order.total)}</td>
                  <td><span class="badge badge-${getStatusColor(order.status)}">${getStatusText(order.status)}</span></td>
                  <td>${formatDate(order.date)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // Render charts
  setTimeout(() => {
    renderSalesChart();
    ChartEngine.drawDoughnutChart('category-chart', CATEGORY_SALES.labels, CATEGORY_SALES.data);
  }, 100);
}

function changeSalesPeriod(period) {
  salesChartPeriod = period;
  document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.chart-tab[onclick="changeSalesPeriod('${period}')"]`)?.classList.add('active');
  renderSalesChart();
}

function renderSalesChart() {
  const data = SALES_DATA[salesChartPeriod];
  if (data) {
    ChartEngine.drawLineChart('sales-chart', data.labels, data.data, {
      color: '#6c5ce7',
      colorEnd: '#00cec9'
    });
  }
}

// ─── PRODUCTS MANAGEMENT ───
function showAdminProducts() {
  const content = document.getElementById('admin-content');
  content.innerHTML = `
    <div class="admin-card animate-fade-in-up">
      <div class="admin-card-header">
        <h3>${t('navInventory')}</h3>
        <button class="btn btn-primary btn-sm" onclick="showProductModal()">
          ${ICON.plus || '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>'}
          ${t('addProduct')}
        </button>
      </div>
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>${t('product')}</th>
              <th>${t('navCategories')}</th>
              <th>${t('price')}</th>
              <th>${t('stock')}</th>
              <th>${t('sold')}</th>
              <th>${t('rating')}</th>
              <th>${t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            ${PRODUCTS.map(p => `
              <tr>
                <td>
                  <div class="product-cell">
                    <img src="${p.image}" alt="${p.name}" style="width:40px;height:40px;border-radius:var(--radius-sm);object-fit:cover;">
                    <div>
                      <h4 style="font-size:var(--text-sm);">${p.name}</h4>
                      <p style="font-size:var(--text-xs);color:var(--text-tertiary);">${p.brand}</p>
                    </div>
                  </div>
                </td>
                <td><span class="badge badge-primary">${CATEGORIES.find(c => c.id === p.category)?.name || p.category}</span></td>
                <td>
                  <strong>${formatPrice(p.price)}</strong>
                  ${p.originalPrice > p.price ? `<br><small style="color:var(--text-tertiary);text-decoration:line-through;">${formatPrice(p.originalPrice)}</small>` : ''}
                </td>
                <td>
                  <span style="color:${p.stock > 10 ? 'var(--success)' : p.stock > 0 ? 'var(--warning)' : 'var(--danger)'};">${p.stock}</span>
                </td>
                <td>${p.sold}</td>
                <td>
                  <span style="color:var(--warning);">★</span> ${p.rating}
                </td>
                <td>
                  <div class="actions-cell">
                    <button class="table-action-btn edit" title="${t('edit')}" onclick="showProductModal(${p.id})">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="table-action-btn delete" title="${t('delete')}" onclick="deleteProduct(${p.id})">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function showProductModal(productId = null) {
  const product = productId ? PRODUCTS.find(p => p.id === productId) : null;
  const isEdit = !!product;

  const modal = document.getElementById('modal-container');
  modal.innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
      <div class="modal" style="max-width:650px;">
        <div class="modal-header">
          <h3>${isEdit ? t('editProduct') : t('addProduct')}</h3>
          <button class="btn btn-ghost btn-icon" onclick="closeModal()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="product-form" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);">
            <div class="form-group" style="grid-column:1/-1;">
              <label class="form-label">${t('productName')} *</label>
              <input class="form-input" id="pf-name" value="${isEdit ? product.name : ''}" placeholder="${t('productName')}">
            </div>
            <div class="form-group">
              <label class="form-label">${t('brand')} *</label>
              <select class="form-select" id="pf-brand">
                ${BRANDS.map(b => `<option value="${b}" ${isEdit && product.brand === b ? 'selected' : ''}>${b}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">${t('navCategories')} *</label>
              <select class="form-select" id="pf-category">
                ${CATEGORIES.map(c => `<option value="${c.id}" ${isEdit && product.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">${t('price')} (฿) *</label>
              <input class="form-input" id="pf-price" type="number" value="${isEdit ? product.price : ''}" placeholder="0">
            </div>
            <div class="form-group">
              <label class="form-label">${t('stock')} *</label>
              <input class="form-input" id="pf-stock" type="number" value="${isEdit ? product.stock : 0}" placeholder="0">
            </div>
            <div class="form-group" style="grid-column:1/-1;">
              <label class="form-label">${t('description')}</label>
              <textarea class="form-textarea" id="pf-desc" rows="3" style="width:100%;padding:var(--space-sm);background:var(--bg-secondary);border:1px solid var(--border-color);border-radius:var(--radius-sm);color:var(--text-primary);resize:none;">${isEdit ? product.description : ''}</textarea>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button>
          <button class="btn btn-primary" onclick="saveProduct(${productId || 'null'})">${isEdit ? t('save') : t('addProduct')}</button>
        </div>
      </div>
    </div>
  `;
}

function saveProduct(productId) {
  const name = document.getElementById('pf-name').value.trim();
  const brand = document.getElementById('pf-brand').value;
  const category = document.getElementById('pf-category').value;
  const price = parseInt(document.getElementById('pf-price').value) || 0;
  const stock = parseInt(document.getElementById('pf-stock').value) || 0;
  const description = document.getElementById('pf-desc').value.trim();

  if (!name || !price) {
    showToast(t('fillRequired'), 'warning');
    return;
  }

  if (productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      product.name = name;
      product.brand = brand;
      product.category = category;
      product.price = price;
      product.stock = stock;
      product.description = description;
      showToast(t('updateSuccess'), 'success');
    }
  } else {
    const newProduct = {
      id: PRODUCTS.length + 1,
      name, brand, category, price, 
      originalPrice: price,
      description,
      specs: {},
      image: `https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80`,
      rating: 0,
      reviews: 0,
      stock,
      sold: 0,
      featured: false,
      isNew: true,
      discount: 0
    };
    PRODUCTS.unshift(newProduct);
    showToast(t('addSuccess'), 'success');
  }

  closeModal();
  showAdminProducts();
}

function deleteProduct(productId) {
  if (!confirm(t('confirmDelete'))) return;
  const idx = PRODUCTS.findIndex(p => p.id === productId);
  if (idx !== -1) {
    PRODUCTS.splice(idx, 1);
    showToast(t('deleteSuccess'), 'success');
    showAdminProducts();
  }
}

// ─── ORDERS MANAGEMENT ───
function showAdminOrders() {
  const content = document.getElementById('admin-content');
  content.innerHTML = `
    <div class="admin-card animate-fade-in-up">
      <div class="admin-card-header">
        <h3>${t('allOrders')}</h3>
        <div style="display:flex;gap:var(--space-sm);">
          <select class="sort-select" id="order-status-filter" onchange="filterOrders()" style="background:var(--bg-secondary);color:var(--text-primary);border:1px solid var(--border-color);padding:4px 8px;border-radius:var(--radius-sm);">
            <option value="all">${t('allStatuses')}</option>
            <option value="pending">${t('status_pending')}</option>
            <option value="processing">${t('status_processing')}</option>
            <option value="shipped">${t('status_shipped')}</option>
            <option value="delivered">${t('status_delivered')}</option>
          </select>
        </div>
      </div>
      <div class="data-table-wrapper">
        <table class="data-table" id="orders-table">
          <thead>
            <tr>
              <th>${t('orderId')}</th>
              <th>${t('customer')}</th>
              <th>${t('product')}</th>
              <th>${t('total')}</th>
              <th>${t('status')}</th>
              <th>${t('paymentMethod')}</th>
              <th>${t('date')}</th>
              <th>${t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            ${renderOrderRows(ORDERS)}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderOrderRows(orders) {
  return orders.map(order => `
    <tr>
      <td><strong style="color:var(--primary-light);">${order.id}</strong></td>
      <td>
        <div>
          <div style="font-weight:500;color:var(--text-primary);">${order.customer.name}</div>
          <div style="font-size:var(--text-xs);color:var(--text-tertiary);">${order.customer.email}</div>
        </div>
      </td>
      <td>${order.items.length} ${t('items')}</td>
      <td><strong>${formatPrice(order.total)}</strong></td>
      <td>
        <select class="status-dropdown" onchange="updateOrderStatus('${order.id}', this.value)" style="background:var(--bg-secondary);color:var(--text-primary);border:1px solid var(--border-color);padding:2px 4px;border-radius:4px;">
          ${ORDER_STATUSES.map(s => `<option value="${s}" ${order.status === s ? 'selected' : ''}>${getStatusText(s)}</option>`).join('')}
        </select>
      </td>
      <td>${order.paymentMethod}</td>
      <td>${formatDateTime(order.date)}</td>
      <td>
        <div class="actions-cell">
          <button class="table-action-btn view" title="${t('viewDetails')}" onclick="showOrderDetail('${order.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterOrders() {
  const filter = document.getElementById('order-status-filter').value;
  const filtered = filter === 'all' ? ORDERS : ORDERS.filter(o => o.status === filter);
  document.querySelector('#orders-table tbody').innerHTML = renderOrderRows(filtered);
}

function updateOrderStatus(orderId, newStatus) {
  const order = ORDERS.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    try {
      alasql('UPDATE orders SET status = ? WHERE id = ?', [newStatus, orderId]);
    } catch(e) { console.error('Failed to update DB order status:', e); }
    if(typeof window.saveOrders === 'function') window.saveOrders();
    showToast(`${t('updateStatus')} ${orderId} ${t('to')} "${getStatusText(newStatus)}"`, 'success');
  }
}

function showOrderDetail(orderId) {
  const order = ORDERS.find(o => o.id === orderId);
  if (!order) return;

  const statusIdx = ORDER_STATUSES.indexOf(order.status);

  const modal = document.getElementById('modal-container');
  modal.innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
      <div class="modal" style="max-width:700px;">
        <div class="modal-header">
          <h3>${t('orderId')} ${order.id}</h3>
          <button class="btn btn-ghost btn-icon" onclick="closeModal()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <!-- Status Steps -->
          <div class="order-status-steps" style="display:flex;justify-content:space-between;margin-bottom:var(--space-xl);position:relative;">
            ${ORDER_STATUSES.map((s, i) => `
              <div class="status-step ${i < statusIdx ? 'completed' : i === statusIdx ? 'active' : ''}" style="flex:1;text-align:center;">
                <div class="status-step-dot" style="width:24px;height:24px;border-radius:50%;background:${i <= statusIdx ? 'var(--primary)' : 'var(--bg-secondary)'};color:white;display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xs);font-size:10px;position:relative;z-index:2;">
                  ${i < statusIdx ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : (i + 1)}
                </div>
                <div class="status-step-label" style="font-size:var(--text-xs);color:${i <= statusIdx ? 'var(--text-primary)' : 'var(--text-tertiary)'};">${getStatusText(s)}</div>
              </div>
            `).join('')}
          </div>

          <!-- Customer Info -->
          <div class="order-info-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);margin-bottom:var(--space-xl);">
            <div class="order-info-item">
              <label style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('customerName')}</label>
              <p style="font-weight:500;">${order.customer.name}</p>
            </div>
            <div class="order-info-item">
              <label style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('email')}</label>
              <p style="font-weight:500;">${order.customer.email}</p>
            </div>
            <div class="order-info-item">
              <label style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('phone')}</label>
              <p style="font-weight:500;">${order.customer.phone}</p>
            </div>
            <div class="order-info-item">
              <label style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('paymentMethod')}</label>
              <p style="font-weight:500;">${order.paymentMethod}</p>
            </div>
          </div>
          <div class="order-info-item" style="margin-bottom:var(--space-xl);">
            <label style="font-size:var(--text-xs);color:var(--text-tertiary);">${t('shippingAddress')}</label>
            <p style="font-size:var(--text-sm);font-weight:500;">${order.customer.address}</p>
          </div>

          <!-- Items -->
          <h4 style="margin-bottom:var(--space-md);font-size:var(--text-base);">${t('items')}</h4>
          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t('product')}</th>
                  <th>${t('price')}</th>
                  <th>${t('quantity')}</th>
                  <th>${t('total')}</th>
                </tr>
              </thead>
              <tbody>
                ${order.items.map(item => `
                  <tr>
                    <td>${item.name}</td>
                    <td>${formatPrice(item.price)}</td>
                    <td>${item.quantity}</td>
                    <td><strong>${formatPrice(item.price * item.quantity)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div style="text-align:right;margin-top:var(--space-lg);font-size:var(--text-xl);font-weight:700;">
            ${t('total')}: <span style="color:var(--primary);">${formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ─── CUSTOMERS ───
function showAdminCustomers() {
  const content = document.getElementById('admin-content');
  content.innerHTML = `
    <div class="admin-card animate-fade-in-up">
      <div class="admin-card-header">
        <h3>${t('allCustomers')}</h3>
      </div>
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>${t('customer')}</th>
              <th>${t('phone')}</th>
              <th>${t('navOrders')}</th>
              <th>${t('totalSpent')}</th>
              <th>${t('joined')}</th>
            </tr>
          </thead>
          <tbody>
            ${CUSTOMERS.map(c => `
              <tr>
                <td>
                  <div class="customer-cell" style="display:flex;align-items:center;">
                    <div class="customer-avatar" style="width:32px;height:32px;background:var(--primary);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-right:var(--space-sm);font-weight:bold;font-size:14px;">${c.name.charAt(0)}</div>
                    <div>
                      <h4 style="font-size:var(--text-sm);margin:0;">${c.name}</h4>
                      <p style="font-size:var(--text-xs);color:var(--text-tertiary);margin:0;">${c.email}</p>
                    </div>
                  </div>
                </td>
                <td>${c.phone}</td>
                <td><span class="badge badge-primary">${c.orders} ${t('times')}</span></td>
                <td><strong>${formatPrice(c.totalSpent)}</strong></td>
                <td>${formatDate(c.joined)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ─── ANALYTICS ───
function showAnalytics() {
  const content = document.getElementById('admin-content');

  const totalRevenue = ORDERS.reduce((s, o) => s + o.total, 0);
  const avgOrderValue = ORDERS.length > 0 ? Math.round(totalRevenue / ORDERS.length) : 0;
  const deliveredCount = ORDERS.filter(o => o.status === 'delivered').length;

  content.innerHTML = `
    <!-- Stats Summary -->
    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:var(--space-lg);">
      <h2 style="font-size:var(--text-xl); font-weight:700;">${t('navAnalytics')}</h2>
      <button class="btn btn-secondary btn-sm" style="display:flex; align-items:center; gap:var(--space-xs);" onclick="exportAnalyticsToExcel()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        ${t('exportExcel')}
      </button>
    </div>
    <div class="stats-grid" style="margin-bottom:var(--space-xl);">
      <div class="stat-card animate-fade-in-up">
        <div class="stat-card-header">
          <div class="stat-icon revenue">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
        </div>
        <div class="stat-value">${formatPrice(totalRevenue)}</div>
        <div class="stat-label">${t('totalRevenue')}</div>
      </div>
      <div class="stat-card animate-fade-in-up" style="animation-delay:0.1s">
        <div class="stat-card-header">
          <div class="stat-icon orders">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
        </div>
        <div class="stat-value">${formatPrice(avgOrderValue)}</div>
        <div class="stat-label">${t('avgOrderValue')}</div>
      </div>
      <div class="stat-card animate-fade-in-up" style="animation-delay:0.2s">
        <div class="stat-card-header">
          <div class="stat-icon customers">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
        </div>
        <div class="stat-value">${deliveredCount}</div>
        <div class="stat-label">${t('status_delivered')}</div>
      </div>
      <div class="stat-card animate-fade-in-up" style="animation-delay:0.3s">
        <div class="stat-card-header">
          <div class="stat-icon products">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
        </div>
        <div class="stat-value">${PRODUCTS.reduce((s, p) => s + p.sold, 0)}</div>
        <div class="stat-label">${t('allProductsSold')}</div>
      </div>
    </div>

    <!-- Charts -->
    <div class="dashboard-grid" style="margin-bottom:var(--space-xl);">
      <div class="chart-card animate-fade-in-up" style="animation-delay:0.4s">
        <div class="chart-header">
          <h3>${t('monthlyRevenue')}</h3>
        </div>
        <div class="chart-container">
          <canvas id="analytics-revenue-chart"></canvas>
        </div>
      </div>
      <div class="chart-card animate-fade-in-up" style="animation-delay:0.5s">
        <div class="chart-header">
          <h3>${t('salesByCategory')}</h3>
        </div>
        <div class="chart-container">
          <canvas id="analytics-category-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Daily Chart -->
    <div class="chart-card animate-fade-in-up" style="animation-delay:0.6s">
      <div class="chart-header">
        <h3>${t('dailySalesCurrentWeek')}</h3>
      </div>
      <div class="chart-container">
        <canvas id="analytics-daily-chart"></canvas>
      </div>
    </div>
  `;

  setTimeout(() => {
    ChartEngine.drawLineChart('analytics-revenue-chart', SALES_DATA.monthly.labels, SALES_DATA.monthly.data, {
      color: '#00cec9', colorEnd: '#55efc4'
    });
    ChartEngine.drawDoughnutChart('analytics-category-chart', CATEGORY_SALES.labels, CATEGORY_SALES.data);
    ChartEngine.drawBarChart('analytics-daily-chart', SALES_DATA.daily.labels, SALES_DATA.daily.data);
  }, 100);
}

// ─── Modal ───
function closeModal() {
  document.getElementById('modal-container').innerHTML = '';
}

// ─── Resize charts on window resize ───
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (currentAdminSection === 'dashboard') {
      renderSalesChart();
      ChartEngine.drawDoughnutChart('category-chart', CATEGORY_SALES.labels, CATEGORY_SALES.data);
    } else if (currentAdminSection === 'analytics') {
      ChartEngine.drawLineChart('analytics-revenue-chart', SALES_DATA.monthly.labels, SALES_DATA.monthly.data, {
        color: '#00cec9', colorEnd: '#55efc4'
      });
      ChartEngine.drawDoughnutChart('analytics-category-chart', CATEGORY_SALES.labels, CATEGORY_SALES.data);
      ChartEngine.drawBarChart('analytics-daily-chart', SALES_DATA.daily.labels, SALES_DATA.daily.data);
    }
  }, 250);
});

// ─── Initialization ───
document.addEventListener('DOMContentLoaded', () => {
  if (!AuthManager.isAdmin()) {
    window.location.href = 'index.html';
    return;
  }
  ThemeManager.init();
  LanguageManager.init();
  updateAdminProfile();
  showDashboard();
});

function updateAdminProfile() {
  const user = AuthManager.getSession();
  if (user) {
    const userAvatar = document.querySelector('.sidebar-user-avatar');
    const userName = document.querySelector('.sidebar-user-info h4');
    const userEmail = document.querySelector('.sidebar-user-info p');
    
    if (userAvatar) userAvatar.textContent = user.name.substring(0, 2).toUpperCase();
    if (userName) userName.textContent = user.name;
    if (userEmail) userEmail.textContent = user.email;
  }
}

// ─── Analytics Export ───
window.exportAnalyticsToExcel = function() {
  const data = [
    [t('annualSummary'), new Date().getFullYear().toString()],
    [],
    ['Month', 'Revenue (THB)'],
    ...SALES_DATA.monthly.labels.map((label, i) => [label, SALES_DATA.monthly.data[i]]),
    [],
    ['Key Metrics', 'Value'],
    [t('totalRevenue'), ORDERS.reduce((s, o) => s + o.total, 0)],
    [t('avgOrderValue'), ORDERS.length > 0 ? Math.round(ORDERS.reduce((s, o) => s + o.total, 0) / ORDERS.length) : 0],
    [t('status_delivered'), ORDERS.filter(o => o.status === 'delivered').length],
  ];

  let csvContent = "\uFEFF"; // BOM
  data.forEach(row => {
    csvContent += row.join(",") + "\r\n";
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `ITStore_Analytics_${new Date().getFullYear()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast(t('updateSuccess'), 'success');
};
