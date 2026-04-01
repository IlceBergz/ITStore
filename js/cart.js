// ============================================
// IT Store — Cart Functionality
// ============================================

const Cart = {
  items: [],
  
  init() {
    this.load();
    this.updateUI();
  },

  load() {
    try {
      const saved = localStorage.getItem('itstore_cart');
      this.items = saved ? JSON.parse(saved) : [];
    } catch {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem('itstore_cart', JSON.stringify(this.items));
    this.updateUI();
  },

  add(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = this.items.find(item => item.productId === productId);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    } else {
      this.items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        quantity: Math.min(quantity, product.stock)
      });
    }
    
    this.save();
    showToast(`เพิ่ม ${product.name} ลงตะกร้าแล้ว`, 'success');
  },

  remove(productId) {
    this.items = this.items.filter(item => item.productId !== productId);
    this.save();
  },

  updateQuantity(productId, quantity) {
    const item = this.items.find(i => i.productId === productId);
    if (!item) return;

    const product = PRODUCTS.find(p => p.id === productId);
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    
    item.quantity = Math.min(quantity, product ? product.stock : 99);
    this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getDiscount() {
    // 5% discount for orders over 50,000
    const subtotal = this.getSubtotal();
    return subtotal >= 50000 ? Math.round(subtotal * 0.05) : 0;
  },

  getShipping() {
    // Free shipping over 2,000
    return this.getSubtotal() >= 2000 ? 0 : 150;
  },

  getTotal() {
    return this.getSubtotal() - this.getDiscount() + this.getShipping();
  },

  updateUI() {
    // Update cart count badges
    const countEls = document.querySelectorAll('.cart-count');
    const count = this.getCount();
    countEls.forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });

    // Update cart drawer if open
    this.renderCartDrawer();
  },

  renderCartDrawer() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartFooterEl = document.getElementById('cart-footer');
    if (!cartItemsEl) return;

    if (this.items.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-bag"></i>
          <p>ตะกร้าของคุณว่างเปล่า</p>
          <button class="btn btn-primary" onclick="toggleCart(); window.location.hash='#products';">เลือกซื้อสินค้า</button>
        </div>
      `;
      if (cartFooterEl) cartFooterEl.style.display = 'none';
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    if (cartFooterEl) cartFooterEl.style.display = 'block';

    cartItemsEl.innerHTML = this.items.map(item => `
      <div class="cart-item" data-id="${item.productId}">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-controls">
            <button class="cart-item-qty-btn" onclick="Cart.updateQuantity(${item.productId}, ${item.quantity - 1})">−</button>
            <span class="cart-item-qty">${item.quantity}</span>
            <button class="cart-item-qty-btn" onclick="Cart.updateQuantity(${item.productId}, ${item.quantity + 1})">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="Cart.remove(${item.productId})" title="ลบ">
          <i data-lucide="x"></i>
        </button>
      </div>
    `).join('');

    // Update summary
    const summaryEl = document.getElementById('cart-summary');
    if (summaryEl) {
      const discount = this.getDiscount();
      const shipping = this.getShipping();
      summaryEl.innerHTML = `
        <div class="cart-summary-row">
          <span>ยอดสินค้า (${this.getCount()} ชิ้น)</span>
          <span>${formatPrice(this.getSubtotal())}</span>
        </div>
        ${discount > 0 ? `
        <div class="cart-summary-row" style="color: var(--success);">
          <span>ส่วนลด 5%</span>
          <span>-${formatPrice(discount)}</span>
        </div>` : ''}
        <div class="cart-summary-row">
          <span>ค่าจัดส่ง</span>
          <span>${shipping === 0 ? '<span style="color: var(--success);">ฟรี</span>' : formatPrice(shipping)}</span>
        </div>
        <div class="cart-summary-row total">
          <span>รวมทั้งสิ้น</span>
          <span class="cart-total-value">${formatPrice(this.getTotal())}</span>
        </div>
      `;
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
};

// ─── Cart Drawer Toggle ───
function toggleCart() {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  if (!overlay || !drawer) return;

  const isOpen = drawer.classList.contains('active');
  if (isOpen) {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    Cart.renderCartDrawer();
  }
}
