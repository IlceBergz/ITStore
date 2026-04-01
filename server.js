const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const { db, initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Database
initDb();

// Middleware
app.use(cors());
app.use(express.json());

// ─── API ENDPOINTS ───

// Get all products
app.get('/api/products', (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Parse features JSON string back to array for the frontend
    const products = rows.map(r => ({
      ...r,
      isNew: r.isNew === 1,
      features: r.features ? JSON.parse(r.features) : []
    }));
    res.json({ products });
  });
});

// Register User
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Please provide all required fields' });
  }

  // Check if user exists
  db.get("SELECT email FROM users WHERE email = ?", [email], (err, row) => {
    if (row) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const hash = bcrypt.hashSync(password, 10);
    db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hash],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        
        // Return session data (mock JWT structure)
        res.json({
          status: 'success',
          user: {
            id: this.lastID,
            name,
            email,
            role: 'customer'
          }
        });
      }
    );
  });
});

// Login User
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      status: 'success',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  });
});

// ─── STATIC FILES ───
// Serve frontend files (HTML, CSS, JS)
app.use(express.static(__dirname));

// Send all other requests to index.html (SPA Fallback)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
