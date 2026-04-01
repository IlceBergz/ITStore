// ============================================
// IT Store — Multi-language Translations
// ============================================

const TRANSLATIONS = {
  th: {
    // Navigation
    navHome: "หน้าแรก",
    navProducts: "สินค้าทั้งหมด",
    navCategories: "หมวดหมู่",
    navAdmin: "แอดมิน",
    navBack: "กลับ",
    navDashboard: "แดชบอร์ด",
    navInventory: "คลังสินค้า",
    navOrders: "คำสั่งซื้อ",
    navCustomers: "ลูกค้า",
    navAnalytics: "วิเคราะห์ยอดขาย",

    // Hero Section
    heroBadge: "ลดสูงสุดถึง 20% — สินค้าไอทีชั้นนำ",
    heroTitle: "อุปกรณ์ไอที<br><span class=\"gradient-text\">ครบวงจร</span> สำหรับ<br><span class=\"accent-text\">ทุกความต้องการ</span>",
    heroSub: "จำหน่ายสินค้าไอทีคุณภาพสูง ตั้งแต่ Laptop, Monitor, อุปกรณ์ Gaming ไปจนถึง Components สำหรับสาย Build PC พร้อมส่งฟรีทั่วประเทศ",
    shopNow: "เลือกซื้อสินค้า",
    viewCategories: "ดูหมวดหมู่",

    // Features
    freeShipping: "ส่งฟรีทั่วประเทศ",
    freeShippingSub: "สั่งซื้อ ฿2,000 ขึ้นไป",
    warranty: "รับประกันสินค้า",
    warrantySub: "สินค้าแท้ รับประกัน 100%",
    securePayment: "ชำระเงินสะดวก",
    securePaymentSub: "บัตรเครดิต / พร้อมเพย์ / โอน",

    // Sections
    featuredProducts: "สินค้าแนะนำ",
    newArrivals: "สินค้ามาใหม่",
    topSelling: "ขายดีที่สุด",
    allProducts: "สินค้าทั้งหมด",
    viewAll: "ดูทั้งหมด",
    categoriesSub: "เลือกซื้อตามหมวดหมู่ที่ต้องการ",
    featuredSub: "สินค้ายอดนิยมที่คัดสรรมาเพื่อคุณ",
    newSub: "อัปเดตสินค้าล่าสุดสำหรับคุณ",
    topSellingSub: "สินค้าที่ลูกค้าเลือกซื้อมากที่สุด",

    // Filters & Sorting
    all: "ทั้งหมด",
    sortRecommended: "แนะนำ",
    sortPriceLow: "ราคาต่ำ → สูง",
    sortPriceHigh: "ราคาสูง → ต่ำ",
    sortRating: "คะแนนสูงสุด",
    sortNewest: "ใหม่ล่าสุด",
    sortBestSelling: "ขายดีที่สุด",
    itemsFound: "สินค้ามากกว่า {n} รายการ",
    noProductsFound: "ไม่พบสินค้าในหมวดหมู่นี้",

    // Product Detail
    addToCart: "เพิ่มลงตะกร้า",
    buyNow: "ซื้อเลย",
    inStock: "มีสินค้า ({n})",
    lowStock: "เหลือน้อย ({n})",
    outOfStock: "สินค้าหมด",
    specs: "สเปค",
    relatedProducts: "สินค้าที่เกี่ยวข้อง",
    reviews: "รีวิว",
    brand: "แบรนด์",
    description: "รายละเอียดสินค้า",

    // Cart Drawer
    cartTitle: "ตะกร้าสินค้า",
    checkout: "ดำเนินการสั่งซื้อ",
    subtotal: "ยอดรวม",
    shipping: "ค่าจัดส่ง",
    total: "รวมทั้งสิ้น",
    free: "ฟรี",
    cartEmpty: "ตะกร้าของคุณยังไม่มีสินค้า",

    // Checkout
    checkoutTitle: "ดำเนินการสั่งซื้อ",
    shippingInfo: "ข้อมูลจัดส่ง",
    fullName: "ชื่อ-นามสกุล",
    customerName: "ชื่อลูกค้า",
    phone: "เบอร์โทร",
    email: "อีเมล",
    zipCode: "รหัสไปรษณีย์",
    address: "ที่อยู่จัดส่ง",
    shippingAddress: "ที่อยู่จัดส่ง",
    paymentMethod: "วิธีชำระเงิน",
    creditCard: "บัตรเครดิต / เดบิต",
    promptpay: "PromptPay / QR Code",
    bankTransfer: "โอนเงินผ่านธนาคาร",
    orderSummary: "สรุปคำสั่งซื้อ",
    countItems: "ยอดสินค้า ({n} ชิ้น)",
    discount: "ส่วนลด 5%",
    confirmOrder: "ยืนยันสั่งซื้อ",
    orderSuccess: "สั่งซื้อสำเร็จ!",
    orderNumber: "หมายเลขคำสั่งซื้อ",
    backHome: "กลับหน้าแรก",
    shopContinue: "เลือกซื้อต่อ",

    // Authentication
    login: "เข้าสู่ระบบ",
    register: "สมัครสมาชิก",
    logout: "ออกจากระบบ",
    emailPlaceholder: "อีเมลของคุณ",
    passwordPlaceholder: "รหัสผ่าน",
    adminCodePlaceholder: "รหัสแอดมิน (ถ้ามี)",
    loginHeader: "ยินดีต้อนรับกลับมา",
    loginSub: "เข้าสู่ระบบเพื่อจัดการคำสั่งซื้อของคุณ",
    registerHeader: "สร้างบัญชีใหม่",
    registerSub: "สมัครสมาชิกเพื่อรับสิทธิพิเศษมากมาย",
    noAccount: "ยังไม่มีบัญชี?",
    hasAccount: "มีบัญชีอยู่แล้ว?",
    loginSuccess: "เข้าสู่ระบบสำเร็จ",
    registerSuccess: "สมัครสมาชิกสำเร็จ",
    logoutSuccess: "ออกจากระบบแล้ว",
    invalidLogic: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    adminOnly: "ส่วนนี้สำหรับแอดมินเท่านั้น",
    enterAdminCode: "กรุณากรอกรหัสแอดมิน",
    registerAdmin: "สมัครสมาชิกในฐานะแอดมิน",

    // Admin Dashboard
    adminTitle: "แดชบอร์ด",
    adminSub: "ภาพรวมร้านค้า IT Store",
    adminDashboardSub: "ภาพรวมร้านค้า IT Store",
    adminAnalyticsSub: "วิเคราะห์ข้อมูลการขายเชิงลึก",
    totalRevenue: "รายได้รวม",
    avgOrderValue: "ค่าเฉลี่ยต่อคำสั่งซื้อ",
    totalOrders: "คำสั่งซื้อ",
    totalCustomers: "ลูกค้า",
    totalProducts: "สินค้าทั้งหมด",
    allOrders: "คำสั่งซื้อทั้งหมด",
    allCustomers: "รายชื่อลูกค้าทั้งหมด",
    allProductsSold: "สินค้าที่ขายได้ทั้งหมด",
    pendingOrders: "รอดำเนินการ",
    recentOrders: "คำสั่งซื้อล่าสุด",
    topSellingProducts: "สินค้าขายดี",
    salesPeriod: { day: "วัน", week: "สัปดาห์", month: "เดือน" },
    salesByCategory: "ยอดขายตามหมวดหมู่",
    monthlyRevenue: "รายได้รายเดือน",
    dailySalesCurrentWeek: "ยอดขายประจำสัปดาห์",
    daily: "รายวัน",
    weekly: "รายสัปดาห์",
    monthly: "รายเดือน",
    salesRevenue: "ยอดขายและรายได้",

    // Admin Sidebar
    menuPrimary: "เมนูหลัก",
    menuReports: "รายงาน",
    analytics: "วิเคราะห์ยอดขาย",

    // Table Headers
    orderId: "หมายเลข",
    customer: "ลูกค้า",
    product: "สินค้า",
    amount: "ยอดรวม",
    status: "สถานะ",
    date: "วันที่",
    actions: "จัดการ",
    stock: "สต็อก",
    sold: "ขายแล้ว",
    rating: "คะแนน",
    price: "ราคา",
    quantity: "จำนวน",
    totalSpent: "ยอดซื้อรวม",
    joined: "สมาชิกตั้งแต่",
    items: "รายการ",
    times: "ครั้ง",

    // Order Details & Statuses
    status_pending: "รอดำเนินการ",
    status_processing: "กำลังเตรียม",
    status_shipped: "จัดส่งแล้ว",
    status_delivered: "ส่งสำเร็จ",
    allStatuses: "ทุกสถานะ",
    viewDetails: "ดูรายละเอียด",
    updateStatus: "อัปเดตสถานะ",
    to: "เป็น",

    // Product Actions
    edit: "แก้ไข",
    delete: "ลบ",
    editProduct: "แก้ไขสินค้า",
    addProduct: "เพิ่มสินค้า",
    confirmDelete: "คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?",
    deleteSuccess: "ลบสินค้าสำเร็จ",
    addSuccess: "เพิ่มสินค้าสำเร็จ",
    updateSuccess: "อัปเดตข้อมูลสำเร็จ",
    fillRequired: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน",

    // UI Misc
    searchPlaceholder: "ค้นหาสินค้า... เช่น MacBook, RTX 4090",
    adminSearchPlaceholder: "ค้นหา...",
    noMatches: "ไม่พบสินค้าที่ตรงกัน",
    productInfo: "แบรนด์ · {price}",
    save: "บันทึก",
    cancel: "ยกเลิก",

    // PC Builder
    navPCBuilder: "จัดสเปคคอม",
    pcBuilderTitle: "ระบบจัดสเปคคอมพิวเตอร์",
    pcBuilderSub: "เลือกชิ้นส่วนที่คุณต้องการเพื่อประกอบเป็นคอมพิวเตอร์ในฝัน",
    selectComponent: "เลือกรายการ",
    changeComponent: "เปลี่ยน",
    removeComponent: "ลบ",
    totalBuildPrice: "ราคารวม:",
    addBuildToCart: "เพิ่มชุดนี้ลงตะกร้า",
    cpu: "ซีพียู",
    motherboard: "เมนบอร์ด",
    ram: "หน่วยความจำ (RAM)",
    gpu: "การ์ดจอ",
    storage: "พื้นที่เก็บข้อมูล",
    psu: "พาวเวอร์ซัพพลาย",
    case: "เคสคอมพิวเตอร์",
    cooler: "ระบายความร้อน",

    // Analytics Export
    exportExcel: "ส่งออกเป็น Excel",
    annualSummary: "สรุปยอดขายประจำปี",
  },
  en: {
    // Navigation
    navHome: "Home",
    navProducts: "All Products",
    navCategories: "Categories",
    navAdmin: "Admin",
    navBack: "Back",
    navDashboard: "Dashboard",
    navInventory: "Inventory",
    navOrders: "Orders",
    navCustomers: "Customers",
    navAnalytics: "Analytics",

    // Hero Section
    heroBadge: "Up to 20% Off — Top IT Hardware",
    heroTitle: "Premium IT<br><span class=\"gradient-text\">Hardware</span> for<br><span class=\"accent-text\">Every Need</span>",
    heroSub: "High-quality IT equipment from Laptops, Monitors, Gaming gear to PC Components. Free nationwide shipping.",
    shopNow: "Shop Now",
    viewCategories: "View Categories",

    // Features
    freeShipping: "Free Shipping",
    freeShippingSub: "On orders over ฿2,000",
    warranty: "Product Warranty",
    warrantySub: "100% Genuine Guaranteed",
    securePayment: "Easy Payment",
    securePaymentSub: "Cards / PromptPay / Bank",

    // Sections
    featuredProducts: "Featured Products",
    newArrivals: "New Arrivals",
    topSelling: "Top Selling",
    allProducts: "All Products",
    viewAll: "View All",
    categoriesSub: "Browse by your preferred category",
    featuredSub: "Highly rated items picked for you",
    newSub: "Latest additions to our inventory",
    topSellingSub: "Our most popular hardware",

    // Filters & Sorting
    all: "All",
    sortRecommended: "Featured",
    sortPriceLow: "Price: Low to High",
    sortPriceHigh: "Price: High to Low",
    sortRating: "Top Rated",
    sortNewest: "Newest Arrivals",
    sortBestSelling: "Best Selling",
    itemsFound: "Over {n} products found",
    noProductsFound: "No products in this category",

    // Product Detail
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    inStock: "In Stock ({n})",
    lowStock: "Low Stock ({n})",
    outOfStock: "Out of Stock",
    specs: "Specifications",
    relatedProducts: "Related Products",
    reviews: "Reviews",
    brand: "Brand",
    description: "Description",

    // Cart Drawer
    cartTitle: "Shopping Cart",
    checkout: "Checkout",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    free: "Free",
    cartEmpty: "Your cart is empty",

    // Checkout
    checkoutTitle: "Checkout Process",
    shippingInfo: "Shipping Information",
    fullName: "Full Name",
    customerName: "Customer Name",
    phone: "Phone Number",
    email: "Email Address",
    zipCode: "Zip Code",
    address: "Shipping Address",
    shippingAddress: "Shipping Address",
    paymentMethod: "Payment Method",
    creditCard: "Credit / Debit Card",
    promptpay: "PromptPay / QR Code",
    bankTransfer: "Direct Bank Transfer",
    orderSummary: "Order Summary",
    countItems: "Items ({n} pieces)",
    discount: "5% Discount",
    confirmOrder: "Place Order",
    orderSuccess: "Order Successful!",
    orderNumber: "Order Number",
    backHome: "Go to Home",
    shopContinue: "Continue Shopping",

    // Authentication
    login: "Log In",
    register: "Register",
    logout: "Log Out",
    emailPlaceholder: "Your email addr",
    passwordPlaceholder: "Password",
    adminCodePlaceholder: "Admin Code (Optional)",
    loginHeader: "Welcome Back",
    loginSub: "Log in to manage your orders",
    registerHeader: "Create Account",
    registerSub: "Join us for exclusive benefits",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    loginSuccess: "Login Successful",
    registerSuccess: "Registration Successful",
    logoutSuccess: "Logged out successfully",
    invalidLogic: "Invalid email or password",
    adminOnly: "This area is for admins only",
    enterAdminCode: "Please enter admin code",
    registerAdmin: "Register as administrator",

    // Admin Dashboard
    adminTitle: "Dashboard",
    adminSub: "IT Store Overview",
    adminDashboardSub: "IT Store Overview",
    adminAnalyticsSub: "Deep Sales Insights",
    totalRevenue: "Total Revenue",
    avgOrderValue: "Avg. Order Value",
    totalOrders: "Total Orders",
    totalCustomers: "Total Customers",
    totalProducts: "Total Products",
    allOrders: "All Orders",
    allCustomers: "All Customers",
    allProductsSold: "Total Products Sold",
    pendingOrders: "Pending",
    recentOrders: "Recent Orders",
    topSellingProducts: "Top Selling Products",
    salesPeriod: { day: "Day", week: "Week", month: "Month" },
    salesByCategory: "Sales by Category",
    monthlyRevenue: "Monthly Revenue",
    dailySalesCurrentWeek: "Weekly Sales",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    salesRevenue: "Sales & Revenue",

    // Admin Sidebar
    menuPrimary: "Main Menu",
    menuReports: "Reports",
    analytics: "Sales Analytics",

    // Table Headers
    orderId: "Order ID",
    customer: "Customer",
    product: "Product",
    amount: "Amount",
    status: "Status",
    date: "Date",
    actions: "Actions",
    stock: "Stock",
    sold: "Sold",
    rating: "Rating",
    price: "Price",
    quantity: "Quantity",
    totalSpent: "Total Spent",
    joined: "Joined",
    items: "items",
    times: "times",

    // Order Details & Statuses
    status_pending: "Pending",
    status_processing: "Processing",
    status_shipped: "Shipped",
    status_delivered: "Delivered",
    allStatuses: "All Statuses",
    viewDetails: "View Details",
    updateStatus: "Update Status",
    to: "to",

    // Product Actions
    edit: "Edit",
    delete: "Delete",
    editProduct: "Edit Product",
    addProduct: "Add Product",
    confirmDelete: "Are you sure you want to delete this product?",
    deleteSuccess: "Product deleted successfully",
    addSuccess: "Product added successfully",
    updateSuccess: "Product updated successfully",
    fillRequired: "Please fill in all required fields",

    // UI Misc
    searchPlaceholder: "Search... e.g., MacBook, RTX 4090",
    adminSearchPlaceholder: "Search...",
    noMatches: "No matching products found",
    productInfo: "{brand} · {price}",
    save: "Save",
    cancel: "Cancel",

    // PC Builder
    navPCBuilder: "PC Builder",
    pcBuilderTitle: "PC Builder System",
    pcBuilderSub: "Select the parts you need to build your dream PC",
    selectComponent: "Select",
    changeComponent: "Change",
    removeComponent: "Remove",
    totalBuildPrice: "Total Build Price:",
    addBuildToCart: "Add Build to Cart",
    cpu: "CPU",
    motherboard: "Motherboard",
    ram: "Memory (RAM)",
    gpu: "Graphics Card",
    storage: "Storage",
    psu: "Power Supply",
    case: "PC Case",
    cooler: "CPU Cooler",

    // Analytics Export
    exportExcel: "Export to Excel",
    annualSummary: "Annual Sales Summary",
  }
};

// Helper function for translations (Global)
window.t = (key, params = {}) => {
  const lang = localStorage.getItem('lang') || 'th';
  let str = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || key;
  
  if (typeof str === 'string') {
    for (const p in params) {
      str = str.replace(`{${p}}`, params[p]);
    }
  }
  return str;
};

// Global helper for elements with data-t
window.updateTranslations = () => {
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-t-placeholder]').forEach(el => {
    const key = el.getAttribute('data-t-placeholder');
    el.placeholder = t(key);
  });
};
