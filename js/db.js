// ============================================
// IT Store — Client-Side Database (AlaSQL)
// ============================================

// Initialize AlaSQL LocalStorage Database
try {
  alasql('CREATE LOCALSTORAGE DATABASE IF NOT EXISTS itstore');
  alasql('ATTACH LOCALSTORAGE DATABASE itstore');
  alasql('USE itstore');
} catch (err) {
  console.error('IT Store Database Attach Error (Storage might be corrupted). Falling back:', err);
  // Attempt to clear corrupted storage
  try {
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('alasql')) {
            localStorage.removeItem(key);
        }
    }
  } catch(e) {}
}

try {
  // Create Tables
  alasql(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name STRING,
      email STRING UNIQUE,
      password STRING,
      role STRING DEFAULT 'customer',
      joined STRING
    )
  `);

  alasql(`
    CREATE TABLE IF NOT EXISTS products (
      id INT PRIMARY KEY,
      name STRING,
      brand STRING,
      category STRING,
      subCategory STRING,
      price INT,
      rating FLOAT,
      reviews INT,
      image STRING,
      stock INT,
      sold INT,
      isNew BOOLEAN,
      discount INT,
      features STRING
    )
  `);

  alasql(`
    CREATE TABLE IF NOT EXISTS orders (
      id STRING PRIMARY KEY,
      userId INT,
      customerName STRING,
      customerEmail STRING,
      customerPhone STRING,
      customerAddress STRING,
      items STRING,
      subtotal INT,
      shippingFee INT,
      total INT,
      status STRING,
      date STRING
    )
  `);

  // Seed Data if Empty
  seedDatabase();

} catch (err) {
  console.error('IT Store Table Creation Error:', err);
}

function seedDatabase() {
  try {
    const adminQuery = alasql("SELECT * FROM users WHERE email = 'admin@itstore.com'");
    if (adminQuery.length === 0) {
      alasql(`INSERT INTO users (name, email, password, role, joined) VALUES (?, ?, ?, ?, ?)`,
        ['Admin User', 'admin@itstore.com', 'admin123', 'admin', new Date().toISOString()]
      );
      console.log("Database seeded: Admin User created.");
    } else {
      alasql(`UPDATE users SET password = 'admin123', role = 'admin' WHERE email = 'admin@itstore.com'`);
    }
  } catch(e) { console.error("Seed error:", e); }
}
