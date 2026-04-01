const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

// Connect to SQLite DB
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
  }
});

function initDb() {
  db.serialize(() => {
    // Create Users Table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'customer',
        joined DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Products Table
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        brand TEXT,
        category TEXT,
        subCategory TEXT,
        price INTEGER,
        rating REAL,
        reviews INTEGER,
        image TEXT,
        stock INTEGER,
        sold INTEGER,
        isNew BOOLEAN,
        discount INTEGER,
        features TEXT
      )
    `);

    // Check if products are empty, then seed
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (!err && row.count === 0) {
        console.log("Empty products table detected. Seeding initial data...");
        seedProducts();
      }
    });
    
    // Seed admin user if not exists
    db.get("SELECT COUNT(*) as count FROM users WHERE email='admin@itstore.com'", (err, row) => {
      if (!err && row.count === 0) {
        const hash = bcrypt.hashSync('admin123', 10);
        db.run("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", ['Admin User', 'admin@itstore.com', hash, 'admin']);
        console.log("Admin user created (admin@itstore.com / admin123).");
      }
    });
  });
}

function seedProducts() {
  // Use the exact mock data from the frontend format
  const mockProducts = [
    { id: 1, name: 'MacBook Pro 16" M3 Max', brand: 'Apple', category: 'laptops', subCategory: '', price: 129900, rating: 4.9, reviews: 128, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000', stock: 15, sold: 45, isNew: true, discount: 0, features: JSON.stringify(['M3 Max Chip', '36GB RAM', '1TB SSD', 'Liquid Retina XDR']) },
    { id: 2, name: 'ROG Strix SCAR 18', brand: 'ASUS', category: 'laptops', subCategory: '', price: 119990, rating: 4.8, reviews: 85, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000', stock: 8, sold: 112, isNew: true, discount: 5, features: JSON.stringify(['Intel Core i9-14900HX', 'RTX 4090 16GB', '32GB RAM', '2TB SSD']) },
    { id: 3, name: 'Dell XPS 15', brand: 'Dell', category: 'laptops', subCategory: '', price: 89900, rating: 4.7, reviews: 342, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000', stock: 25, sold: 430, isNew: false, discount: 10, features: JSON.stringify(['Intel Core i7-13700H', 'RTX 4070', '16GB RAM', '1TB SSD']) },
    { id: 4, name: 'Samsung Odyssey OLED G9', brand: 'Samsung', category: 'monitors', subCategory: '', price: 59900, rating: 4.9, reviews: 56, image: 'https://images.unsplash.com/photo-1551645120-d70bfe84c826?auto=format&fit=crop&q=80&w=1000', stock: 5, sold: 28, isNew: true, discount: 0, features: JSON.stringify(['49" Dual QHD', 'OLED Panel', '240Hz Refresh Rate', '0.03ms Response Time']) },
    { id: 5, name: 'LG UltraGear 27"', brand: 'LG', category: 'monitors', subCategory: '', price: 15900, rating: 4.8, reviews: 892, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000', stock: 45, sold: 1250, isNew: false, discount: 15, features: JSON.stringify(['27" QHD (2560x1440)', 'Nano IPS', '165Hz Refresh Rate', '1ms GTG']) },
    { id: 6, name: 'Logitech G Pro X Superlight', brand: 'Logitech', category: 'peripherals', subCategory: '', price: 5490, rating: 4.9, reviews: 1540, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000', stock: 120, sold: 5400, isNew: false, discount: 0, features: JSON.stringify(['< 63g Weight', 'HERO 25K Sensor', 'LIGHTSPEED Wireless', 'Zero Additives PTFE']) },
    { id: 7, name: 'Keychron Q1 Pro', brand: 'Keychron', category: 'peripherals', subCategory: '', price: 7990, rating: 4.8, reviews: 320, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000', stock: 30, sold: 850, isNew: true, discount: 0, features: JSON.stringify(['75% Layout', 'Wireless Custom', 'QMK/VIA Support', 'CNC Aluminum Body']) },
    { id: 8, name: 'Intel Core i9-14900K', brand: 'Intel', category: 'components', subCategory: 'cpu', price: 23900, rating: 4.8, reviews: 65, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=1000', stock: 15, sold: 120, isNew: true, discount: 0, features: JSON.stringify(['24 Cores / 32 Threads', 'Up to 6.0 GHz', 'LGA 1700', '125W Base Power']) },
    { id: 9, name: 'AMD Ryzen 9 7950X3D', brand: 'AMD', category: 'components', subCategory: 'cpu', price: 25900, rating: 4.9, reviews: 82, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=1000', stock: 10, sold: 95, isNew: false, discount: 5, features: JSON.stringify(['16 Cores / 32 Threads', '3D V-Cache', 'AM5 Socket', '120W TDP']) },
    { id: 10, name: 'ROG MAXIMUS Z790 HERO', brand: 'ASUS', category: 'components', subCategory: 'motherboard', price: 24900, rating: 4.8, reviews: 45, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000', stock: 8, sold: 55, isNew: false, discount: 0, features: JSON.stringify(['LGA 1700', 'DDR5 Support', 'PCIe 5.0', 'Wi-Fi 6E']) },
    { id: 11, name: 'MSI MAG B650 TOMAHAWK WIFI', brand: 'MSI', category: 'components', subCategory: 'motherboard', price: 8500, rating: 4.7, reviews: 120, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000', stock: 25, sold: 310, isNew: false, discount: 0, features: JSON.stringify(['AM5 Socket', 'DDR5 Support', 'PCIe 4.0', 'Wi-Fi 6E']) },
    { id: 12, name: 'Corsair Dominator Titanium RGB 64GB (2x32GB) DDR5 6000MHz', brand: 'Corsair', category: 'components', subCategory: 'ram', price: 14900, rating: 4.9, reviews: 30, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=1000', stock: 12, sold: 40, isNew: true, discount: 0, features: JSON.stringify(['64GB Kit (2x32GB)', 'DDR5 6000MHz', 'CL30 Timing', 'Customizable Top Bar']) },
    { id: 13, name: 'G.Skill Trident Z5 Neo RGB 32GB (2x16GB) DDR5 6000MHz', brand: 'G.Skill', category: 'components', subCategory: 'ram', price: 6500, rating: 4.8, reviews: 210, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=1000', stock: 40, sold: 520, isNew: false, discount: 0, features: JSON.stringify(['32GB Kit (2x16GB)', 'DDR5 6000MHz', 'AMD EXPO profile', 'CL30 Timing']) },
    { id: 14, name: 'ROG Strix GeForce RTX 4090 OC Edition 24GB GDDR6X', brand: 'ASUS', category: 'components', subCategory: 'gpu', price: 84900, rating: 4.9, reviews: 45, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=1000', stock: 5, sold: 18, isNew: true, discount: 0, features: JSON.stringify(['NVIDIA Ada Lovelace', '24GB GDDR6X', 'DLSS 3', 'Patented Vapor Chamber']) },
    { id: 15, name: 'GIGABYTE GeForce RTX 4070 Ti SUPER GAMING OC 16G', brand: 'GIGABYTE', category: 'components', subCategory: 'gpu', price: 34500, rating: 4.8, reviews: 88, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=1000', stock: 15, sold: 150, isNew: true, discount: 0, features: JSON.stringify(['16GB GDDR6X', 'WINDFORCE Cooling', 'RGB Fusion', 'Dual BIOS']) },
    { id: 16, name: 'Samsung 990 PRO PCIe 4.0 NVMe M.2 SSD 2TB', brand: 'Samsung', category: 'components', subCategory: 'storage', price: 7900, rating: 4.9, reviews: 350, image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e265c?auto=format&fit=crop&q=80&w=1000', stock: 50, sold: 820, isNew: false, discount: 10, features: JSON.stringify(['Read: up to 7,450 MB/s', 'Write: up to 6,900 MB/s', 'PCIe 4.0 x4', 'V-NAND TLC']) },
    { id: 17, name: 'WD_BLACK SN850X NVMe SSD 1TB', brand: 'Western Digital', category: 'components', subCategory: 'storage', price: 4200, rating: 4.8, reviews: 420, image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e265c?auto=format&fit=crop&q=80&w=1000', stock: 80, sold: 1250, isNew: false, discount: 0, features: JSON.stringify(['Read: up to 7,300 MB/s', 'Write: up to 6,300 MB/s', 'PCIe 4.0 x4', 'Game Mode 2.0']) },
    { id: 18, name: 'Sony WH-1000XM5', brand: 'Sony', category: 'accessories', subCategory: '', price: 14990, rating: 4.8, reviews: 524, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000', stock: 42, sold: 680, isNew: false, discount: 15, features: JSON.stringify(['Industry Leading ANC', '30hr Battery Life', 'Multi-point Connection', 'Hi-Res Audio']) },
    { id: 19, name: 'ASUS RT-AX89X', brand: 'ASUS', category: 'networking', subCategory: '', price: 13900, rating: 4.7, reviews: 112, image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1000', stock: 18, sold: 245, isNew: false, discount: 0, features: JSON.stringify(['Wi-Fi 6 (802.11ax)', 'Dual 10G Ports', 'AiMesh Supported', 'AiProtection Pro']) },
    { id: 20, name: 'Corsair RM1000x 1000W 80 Plus Gold Fully Modular', brand: 'Corsair', category: 'components', subCategory: 'psu', price: 7990, rating: 4.9, reviews: 142, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000', stock: 20, sold: 450, isNew: true, discount: 0, features: JSON.stringify(['1000W Power', '80 Plus Gold', 'Fully Modular', 'Zero RPM Fan Mode']) },
    { id: 21, name: 'NZXT H9 Flow Dual-Chamber Mid-Tower', brand: 'NZXT', category: 'components', subCategory: 'case', price: 6590, rating: 4.8, reviews: 85, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=1000', stock: 12, sold: 310, isNew: false, discount: 0, features: JSON.stringify(['Dual-Chamber Design', 'Excellent Airflow', 'Includes 4x 120mm Fans', 'Cable Management Bar']) },
    { id: 22, name: 'NZXT Kraken Elite 360 RGB AIO Liquid Cooler', brand: 'NZXT', category: 'components', subCategory: 'cooler', price: 10900, rating: 4.7, reviews: 64, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=1000', stock: 8, sold: 180, isNew: false, discount: 5, features: JSON.stringify(['360mm Radiator', '2.36" LCD Display', 'F120 RGB Core Fans', 'Asetek 7th Gen Pump']) }
  ];

  const stmt = db.prepare(`
    INSERT INTO products (id, name, brand, category, subCategory, price, rating, reviews, image, stock, sold, isNew, discount, features) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  mockProducts.forEach(p => {
    stmt.run([
      p.id, p.name, p.brand, p.category, p.subCategory, p.price, p.rating, p.reviews, p.image, p.stock, p.sold, p.isNew ? 1 : 0, p.discount, p.features
    ]);
  });
  
  stmt.finalize();
  console.log("Initial products seeded to database.");
}

module.exports = {
  db,
  initDb
};
