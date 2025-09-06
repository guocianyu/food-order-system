const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { initDatabase, dbOperations } = require('./database');

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_change_in_production';

// 配置 multer 用於處理文件上傳
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB 限制
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('只允許上傳圖片文件'), false);
    }
  }
});

// 中間件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 靜態文件服務
app.use(express.static('../client/public'));

// JWT 認證中間件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: '需要認證令牌' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: '無效的認證令牌' });
    }
    req.user = user;
    next();
  });
};

// 初始化資料庫
initDatabase().then(() => {
  console.log('✅ 資料庫初始化完成');
}).catch(err => {
  console.error('❌ 資料庫初始化失敗:', err);
});

// 認證路由
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: '用戶名和密碼不能為空' });
    }

    const user = await dbOperations.authenticateUser(username, password);
    
    if (user) {
      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      res.json({
        success: true,
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      });
    } else {
      res.status(401).json({ error: '用戶名或密碼錯誤' });
    }
  } catch (error) {
    console.error('登入錯誤:', error);
    res.status(500).json({ error: '服務器錯誤' });
  }
});

// 設置路由
app.get('/api/settings', (req, res) => {
  res.json({
    storeName: '飯捲男子김밥남자',
    address: '台北市信義區信義路五段7號',
    phone: '02-2345-6789',
    hours: '週一至週日 06:00-22:00',
    pickupSlots: [
      { start: '06:00', end: '12:00', rule: 'today' }
    ]
  });
});

// 菜單路由
app.get('/api/menu', async (req, res) => {
  try {
    const { available } = req.query;
    let menu = await dbOperations.getMenuItems();
    
    if (available === 'true') {
      menu = menu.filter(item => item.status === 'active');
    }
    
    res.json(menu);
  } catch (error) {
    console.error('獲取菜單錯誤:', error);
    res.status(500).json({ error: '獲取菜單失敗' });
  }
});

// 添加菜單項目（需要認證）
app.post('/api/menu', authenticateToken, async (req, res) => {
  try {
    const menuItem = await dbOperations.addMenuItem(req.body);
    res.json(menuItem);
  } catch (error) {
    console.error('添加菜單項目錯誤:', error);
    res.status(500).json({ error: '添加菜單項目失敗' });
  }
});

// 訂單路由
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await dbOperations.getOrders();
    res.json(orders);
  } catch (error) {
    console.error('獲取訂單錯誤:', error);
    res.status(500).json({ error: '獲取訂單失敗' });
  }
});

// 創建訂單
app.post('/api/orders', async (req, res) => {
  try {
    const order = await dbOperations.createOrder(req.body);
    res.json(order);
  } catch (error) {
    console.error('創建訂單錯誤:', error);
    res.status(500).json({ error: '創建訂單失敗' });
  }
});

// 更新訂單狀態（需要認證）
app.put('/api/orders/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const result = await dbOperations.updateOrderStatus(id, status);
    res.json(result);
  } catch (error) {
    console.error('更新訂單狀態錯誤:', error);
    res.status(500).json({ error: '更新訂單狀態失敗' });
  }
});

// 時段設定路由
app.get('/api/time-slots', async (req, res) => {
  try {
    const timeSlots = await dbOperations.getTimeSlots();
    res.json(timeSlots);
  } catch (error) {
    console.error('獲取時段錯誤:', error);
    res.status(500).json({ error: '獲取時段失敗' });
  }
});

// 儀表板統計
app.get('/api/dashboard/stats', authenticateToken, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const orders = await dbOperations.getOrders();
    const menuItems = await dbOperations.getMenuItems();
    
    const todayOrders = orders.filter(order => 
      order.created_at.startsWith(today)
    );
    
    const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total_amount, 0);
    const totalOrders = todayOrders.length;
    const totalMenuItems = menuItems.length;
    
    res.json({
      totalRevenue,
      totalOrders,
      totalMenuItems,
      pendingOrders: todayOrders.filter(order => order.status === 'pending').length,
      completedOrders: todayOrders.filter(order => order.status === 'completed').length
    });
  } catch (error) {
    console.error('獲取儀表板統計錯誤:', error);
    res.status(500).json({ error: '獲取統計數據失敗' });
  }
});

// 文件上傳（需要認證）
app.post('/api/upload', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: '沒有上傳文件' });
  }
  
  // 這裡可以將文件保存到雲端存儲或本地文件系統
  // 目前返回一個模擬的URL
  res.json({
    success: true,
    url: `https://via.placeholder.com/400x200?text=${encodeURIComponent(req.file.originalname)}`
  });
});

// 錯誤處理中間件
app.use((error, req, res, next) => {
  console.error('服務器錯誤:', error);
  
  // 處理 multer 文件上傳錯誤
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: '文件大小超過限制 (10MB)' });
  }
  
  if (error.code === 'LIMIT_FILE_COUNT') {
    return res.status(400).json({ error: '文件數量超過限制' });
  }
  
  if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({ error: '意外的文件字段' });
  }
  
  if (error.message === '只允許上傳圖片文件') {
    return res.status(400).json({ error: '只允許上傳圖片文件' });
  }
  
  res.status(500).json({ error: '內部服務器錯誤' });
});

// 404 處理
app.use('*', (req, res) => {
  res.status(404).json({ error: '找不到請求的資源' });
});

// 啟動服務器
app.listen(PORT, () => {
  console.log(`🚀 餐廳訂單系統服務器運行在端口 ${PORT}`);
  console.log(`📱 API地址: http://localhost:${PORT}/api`);
  console.log(`🎯 資料庫模式：SQLite 持久化存儲`);
  console.log(`👤 管理員帳號：admin / admin123`);
  console.log(`🔐 JWT 認證已啟用`);
});

module.exports = app;
