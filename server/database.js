const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

// 資料庫文件路徑
const dbPath = path.join(__dirname, 'restaurant.db');

// 創建資料庫連接
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('資料庫連接錯誤:', err.message);
  } else {
    console.log('✅ 已連接到 SQLite 資料庫');
  }
});

// 初始化資料表
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // 用戶表
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'admin',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // 菜單項目表
      db.run(`CREATE TABLE IF NOT EXISTS menu_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        category TEXT,
        image_url TEXT,
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // 訂單表
      db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        customer_phone TEXT,
        total_amount REAL NOT NULL,
        status TEXT DEFAULT 'pending',
        pickup_time TEXT,
        order_items TEXT, -- JSON 格式存儲訂單項目
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // 時段設定表
      db.run(`CREATE TABLE IF NOT EXISTS time_slots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        pickup_rule TEXT DEFAULT 'today',
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`);

      // 插入預設管理員用戶
      const hashedPassword = bcrypt.hashSync('admin123', 10);
      db.run(`INSERT OR IGNORE INTO users (username, password, role) 
               VALUES ('admin', ?, 'admin')`, [hashedPassword], (err) => {
        if (err) {
          console.log('管理員用戶已存在或創建失敗');
        } else {
          console.log('✅ 預設管理員用戶已創建 (admin/admin123)');
        }
      });

      // 插入預設菜單項目
      const defaultMenuItems = [
        ['經典泡菜飯捲', '韓式泡菜，清爽開胃', 45, '韓式飯捲', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=200&fit=crop'],
        ['清爽鮪魚', '新鮮鮪魚，清爽不膩', 45, '韓式飯捲', 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=200&fit=crop'],
        ['德式燻腸', '德式燻腸，香氣濃郁', 45, '韓式飯捲', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=200&fit=crop'],
        ['香濃起士', '濃郁起士，奶香十足', 45, '韓式飯捲', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=200&fit=crop']
      ];

      db.run(`INSERT OR IGNORE INTO menu_items (name, description, price, category, image_url) 
               SELECT * FROM (SELECT ? as name, ? as description, ? as price, ? as category, ? as image_url) 
               WHERE NOT EXISTS (SELECT 1 FROM menu_items WHERE name = ?)`, 
        [...defaultMenuItems[0], defaultMenuItems[0][0]], (err) => {
        if (err) console.log('菜單項目插入錯誤:', err);
      });

      // 插入預設時段
      db.run(`INSERT OR IGNORE INTO time_slots (start_time, end_time, pickup_rule) 
               VALUES ('06:00', '12:00', 'today')`, (err) => {
        if (err) console.log('時段插入錯誤:', err);
      });

      resolve();
    });
  });
};

// 資料庫操作函數
const dbOperations = {
  // 用戶認證
  authenticateUser: (username, password) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
        if (err) {
          reject(err);
        } else if (row && bcrypt.compareSync(password, row.password)) {
          resolve(row);
        } else {
          resolve(null);
        }
      });
    });
  },

  // 獲取所有菜單項目
  getMenuItems: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM menu_items WHERE status = "active"', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  // 添加菜單項目
  addMenuItem: (item) => {
    return new Promise((resolve, reject) => {
      const { name, description, price, category, image_url } = item;
      db.run('INSERT INTO menu_items (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)',
        [name, description, price, category, image_url], function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...item });
        });
    });
  },

  // 獲取所有訂單
  getOrders: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  // 創建訂單
  createOrder: (order) => {
    return new Promise((resolve, reject) => {
      const { customer_name, customer_phone, total_amount, pickup_time, order_items } = order;
      db.run('INSERT INTO orders (customer_name, customer_phone, total_amount, pickup_time, order_items) VALUES (?, ?, ?, ?, ?)',
        [customer_name, customer_phone, total_amount, pickup_time, JSON.stringify(order_items)], function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...order });
        });
    });
  },

  // 更新訂單狀態
  updateOrderStatus: (id, status) => {
    return new Promise((resolve, reject) => {
      db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id], function(err) {
        if (err) reject(err);
        else resolve({ id, status });
      });
    });
  },

  // 獲取時段設定
  getTimeSlots: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM time_slots WHERE status = "active"', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
};

module.exports = { db, initDatabase, dbOperations };
