// ============================================
// IT Store — Authentication & Session Manager
// ============================================

const AuthManager = {
  SESSION_KEY: 'it_store_session',
  ADMIN_CODE: 'ADMIN123',

  init() {
    // Database initialization is now handled by js/db.js
  },

  getUsers() {
    return alasql('SELECT * FROM users');
  },

  register(name, email, password, isAdmin = false, adminCode = '') {
    const existingUser = alasql('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return { success: false, message: 'Email already registered' };
    }

    if (isAdmin && adminCode !== this.ADMIN_CODE) {
      return { success: false, message: window.t ? t('enterAdminCode') : 'Invalid Admin Code' };
    }

    const role = isAdmin ? 'admin' : 'customer';
    const joined = new Date().toISOString();
    alasql('INSERT INTO users (name, email, password, role, joined) VALUES (?, ?, ?, ?, ?)', [name, email, password, role, joined]);
    
    const newUser = alasql('SELECT * FROM users WHERE email = ?', [email])[0];
    
    this.setSession(newUser);
    return { success: true, user: newUser };
  },

  login(email, password) {
    const emailLower = email.toLowerCase().trim();
    let user = alasql('SELECT * FROM users WHERE email = ? AND password = ?', [emailLower, password]);

    if (user.length === 0) {
      // Hardcoded fallback logic to ensure Admin can ALWAYS login no matter if AlaSQL fails
      if (emailLower === 'admin@itstore.com' && password === 'admin123') {
        const fallbackAdmin = {
          id: 999,
          name: 'Admin User',
          email: 'admin@itstore.com',
          role: 'admin',
          joined: new Date().toISOString()
        };
        this.setSession(fallbackAdmin);
        return { success: true, user: fallbackAdmin };
      }
      return { success: false, message: window.t ? t('invalidLogic', { default: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' }) : 'Invalid Credentials' };
    }

    this.setSession(user[0]);
    return { success: true, user: user[0] };
  },

  // Set current session
  setSession(user) {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  },

  // Get current session
  getSession() {
    const session = localStorage.getItem(this.SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  // Logout
  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    location.href = 'index.html';
  },

  // Check if logged in
  isLoggedIn() {
    return !!this.getSession();
  },

  // Check if admin
  isAdmin() {
    const user = this.getSession();
    return user && user.role === 'admin';
  }
};

// Initialize on load
AuthManager.init();

// Global Helpers
window.checkAdminAccess = () => {
  if (!AuthManager.isAdmin()) {
    alert(t('adminOnly'));
    location.href = 'login.html';
  }
};
