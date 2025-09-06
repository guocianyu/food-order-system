const express = require('express');
const cors = require('cors');
const multer = require('multer');
const mockData = require('./mockData');

const app = express();
const PORT = 5001;

// 配置 multer 用於處理文件上傳
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB 限制
  },
  fileFilter: (req, file, cb) => {
    // 只允許圖片文件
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

// 直接提供管理員面板
app.get('/admin-dashboard-modern.html', (req, res) => {
  console.log('收到管理員面板請求');
  res.sendFile('/Users/guo/Downloads/testing/client/public/admin-dashboard-modern.html');
});

// 測試路由
app.get('/test', (req, res) => {
  res.json({ message: '測試路由工作正常' });
});

// 靜態文件服務
app.use(express.static('/Users/guo/Downloads/testing/client/public'));

// 模擬數據
let data = { ...mockData };

// 路由
app.get('/api/settings', (req, res) => {
  res.json(data.settings);
});

// 更新設定
app.put('/api/settings', (req, res) => {
  try {
    data.settings = { ...data.settings, ...req.body };
    res.json({ success: true, message: '設定更新成功' });
  } catch (error) {
    console.error('更新設定失敗:', error);
    res.status(500).json({ error: '更新設定失敗' });
  }
});

app.get('/api/menu', (req, res) => {
  const { available } = req.query;
  let menu = data.menu;
  
  if (available === 'true') {
    menu = menu.filter(item => item.isAvailable);
  }
  
  res.json(menu);
});

app.get('/api/menu/:id', (req, res) => {
  const item = data.menu.find(item => item._id === req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: '菜單項目未找到' });
  }
});

// 新增菜單項目
app.post('/api/menu', (req, res) => {
  const newItem = {
    _id: (data.menu.length + 1).toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  
  data.menu.push(newItem);
  res.status(201).json(newItem);
});

// 刪除菜單項目
app.delete('/api/menu/:id', (req, res) => {
  const index = data.menu.findIndex(item => item._id === req.params.id);
  if (index !== -1) {
    const deletedItem = data.menu.splice(index, 1)[0];
    res.json(deletedItem);
  } else {
    res.status(404).json({ message: '菜單項目未找到' });
  }
});

// 分類管理 API
// 獲取所有分類
app.get('/api/categories', (req, res) => {
  // 從菜單中提取所有分類並統計數量
  const categoryMap = new Map();
  
  data.menu.forEach(item => {
    const categoryName = item.category || '未分類';
    if (categoryMap.has(categoryName)) {
      categoryMap.get(categoryName).itemCount++;
    } else {
      categoryMap.set(categoryName, {
        _id: categoryName,
        name: categoryName,
        description: getCategoryDescription(categoryName),
        icon: getCategoryIcon(categoryName),
        itemCount: 1
      });
    }
  });
  
  const categories = Array.from(categoryMap.values());
  res.json(categories);
});

// 新增分類
app.post('/api/categories', (req, res) => {
  const { name, description, icon } = req.body;
  
  // 檢查分類是否已存在
  const existingCategory = data.menu.find(item => item.category === name);
  if (existingCategory) {
    return res.status(400).json({ message: '分類已存在' });
  }
  
  // 創建新分類（實際上是更新現有菜單項目的分類）
  const newCategory = {
    _id: name,
    name,
    description: description || '',
    icon: icon || '📂',
    itemCount: 0
  };
  
  res.status(201).json(newCategory);
});

// 更新分類
app.put('/api/categories/:id', (req, res) => {
  const { name, description, icon } = req.body;
  const oldName = req.params.id;
  
  // 更新所有使用該分類的菜單項目
  data.menu.forEach(item => {
    if (item.category === oldName) {
      item.category = name;
    }
  });
  
  const updatedCategory = {
    _id: name,
    name,
    description: description || '',
    icon: icon || '📂',
    itemCount: data.menu.filter(item => item.category === name).length
  };
  
  res.json(updatedCategory);
});

// 刪除分類
app.delete('/api/categories/:id', (req, res) => {
  const categoryName = req.params.id;
  
  // 將該分類下的所有菜單項目移至「未分類」
  data.menu.forEach(item => {
    if (item.category === categoryName) {
      item.category = '未分類';
    }
  });
  
  res.json({ message: '分類已刪除，相關菜單項目已移至「未分類」' });
});

// 輔助函數：獲取分類說明
function getCategoryDescription(categoryName) {
  const descriptions = {
    '韓式飯捲': '傳統韓式飯捲，多種口味選擇',
    '點心': '精緻點心，適合搭配飲品',
    '韓式健康茶': '天然韓式茶飲，健康養生',
    '未分類': '尚未分類的菜單項目'
  };
  return descriptions[categoryName] || '';
}

// 輔助函數：獲取分類圖示
function getCategoryIcon(categoryName) {
  const icons = {
    '韓式飯捲': '🍙',
    '點心': '🍰',
    '韓式健康茶': '🍵',
    '未分類': '📂'
  };
  return icons[categoryName] || '📂';
}

app.post('/api/orders', (req, res) => {
  const orderId = `ORD-${Date.now()}`;
  const order = {
    ...req.body,
    _id: orderId,
    orderId: orderId,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  data.orders.push(order);
  res.json(order);
});

// 獲取單個訂單詳情
app.get('/api/orders/:orderId', (req, res) => {
  const { orderId } = req.params;
  const order = data.orders.find(o => o.orderId === orderId || o._id === orderId);
  
  if (!order) {
    return res.status(404).json({ error: '訂單不存在' });
  }
  
  res.json(order);
});

// 更新訂單狀態（管理員用）
app.put('/api/orders/:orderId/status', (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  
  const orderIndex = data.orders.findIndex(o => o.orderId === orderId || o._id === orderId);
  
  if (orderIndex === -1) {
    return res.status(404).json({ error: '訂單不存在' });
  }
  
  data.orders[orderIndex].status = status;
  data.orders[orderIndex].updatedAt = new Date().toISOString();
  
  res.json(data.orders[orderIndex]);
});

// 添加 /checkout 端點以兼容前端
app.post('/checkout', (req, res) => {
  const order = {
    _id: Date.now().toString(),
    orderNumber: 'ORD-' + Date.now(),
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString(),
    pickupTime: '請等待確認'
  };
  
  data.orders.push(order);
  res.json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const order = data.orders.find(order => order._id === req.params.id);
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: '訂單未找到' });
  }
});

app.get('/api/orders', (req, res) => {
  res.json(data.orders);
});

app.put('/api/orders/:id', (req, res) => {
  const order = data.orders.find(order => order._id === req.params.id);
  if (order) {
    order.status = req.body.status;
    res.json(order);
  } else {
    res.status(404).json({ message: '訂單未找到' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === data.admin.username && password === data.admin.password) {
    const token = 'mock-jwt-token-' + Date.now();
    res.json({ 
      success: true, 
      token,
      user: { username: data.admin.username }
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: '用戶名或密碼錯誤' 
    });
  }
});

// 管理員路由
app.get('/api/admin/menu', (req, res) => {
  // 如果沒有手動排序，則按創建時間倒序排序（最新的在前）
  // 如果有手動排序，保持現有順序
  if (!data.menuOrder) {
    const sortedMenu = data.menu.sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeB - timeA;
    });
    res.json(sortedMenu);
  } else {
    // 按手動排序順序返回
    const orderedMenu = data.menuOrder.map(id => 
      data.menu.find(item => item._id === id)
    ).filter(Boolean);
    res.json(orderedMenu);
  }
});

app.post('/api/admin/menu', upload.single('image'), (req, res) => {
  try {
    const newItem = {
      _id: Date.now().toString(),
      name: req.body.name,
      description: req.body.description || '',
      price: parseInt(req.body.price) || 0,
      category: req.body.category || '未分類',
      image: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` : null,
      isAvailable: req.body.isAvailable === 'true' || req.body.isAvailable === true,
      createdAt: new Date().toISOString()
    };
    data.menu.push(newItem);
    
    // 如果有手動排序，將新項目添加到開頭
    if (data.menuOrder) {
      data.menuOrder.unshift(newItem._id);
    }
    
    res.json(newItem);
  } catch (error) {
    console.error('新增菜單項目錯誤:', error);
    res.status(500).json({ message: '新增菜單項目失敗' });
  }
});

app.put('/api/admin/menu/:id', upload.single('image'), (req, res) => {
  try {
    const index = data.menu.findIndex(item => item._id === req.params.id);
    if (index !== -1) {
      const updateData = {
        name: req.body.name,
        description: req.body.description || '',
        price: parseInt(req.body.price) || 0,
        category: req.body.category || '未分類'
      };
      
      // 處理圖片更新
      if (req.file) {
        // 有新圖片上傳
        updateData.image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      } else if (req.body.removeImage === 'true') {
        // 移除圖片
        updateData.image = null;
      }
      // 如果沒有圖片相關操作，保持原有圖片
      
      data.menu[index] = { ...data.menu[index], ...updateData };
      res.json(data.menu[index]);
    } else {
      res.status(404).json({ message: '菜單項目未找到' });
    }
  } catch (error) {
    console.error('更新菜單項目錯誤:', error);
    res.status(500).json({ message: '更新菜單項目失敗' });
  }
});

app.delete('/api/admin/menu/:id', (req, res) => {
  const index = data.menu.findIndex(item => item._id === req.params.id);
  if (index !== -1) {
    data.menu.splice(index, 1);
    res.json({ message: '菜單項目已刪除' });
  } else {
    res.status(404).json({ message: '菜單項目未找到' });
  }
});

// 重新排序菜單項目
app.put('/api/admin/menu/reorder', (req, res) => {
  try {
    const { items } = req.body;
    
    console.log('重新排序請求:', items);
    console.log('當前菜單項目:', data.menu.map(item => item._id));
    
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ message: '無效的排序數據' });
    }

    // 直接更新菜單順序數組，不進行驗證
    data.menuOrder = items.map(item => item.id);
    console.log('更新後的菜單順序:', data.menuOrder);

    res.json({ message: '菜單順序已更新' });
  } catch (error) {
    console.error('重新排序錯誤:', error);
    res.status(500).json({ message: '重新排序失敗' });
  }
});

app.get('/api/admin/orders', (req, res) => {
  res.json(data.orders);
});

app.put('/api/admin/orders/:id/status', (req, res) => {
  const order = data.orders.find(order => order._id === req.params.id);
  if (order) {
    order.status = req.body.status;
    res.json(order);
  } else {
    res.status(404).json({ message: '訂單未找到' });
  }
});

app.get('/api/admin/settings', (req, res) => {
  res.json(data.settings);
});

app.put('/api/admin/settings', (req, res) => {
  data.settings = { ...data.settings, ...req.body };
  res.json(data.settings);
});

// Dashboard API
app.get('/api/dashboard/stats', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  // 獲取查詢參數中的指定日期
  const selectedDate = req.query.date || dayAfterTomorrow;

  // 今日訂單
  const todayOrders = data.orders.filter(order => 
    order.createdAt && order.createdAt.split('T')[0] === today
  );

  // 明日訂單
  const tomorrowOrders = data.orders.filter(order => 
    order.pickupDate && order.pickupDate === tomorrow
  );

  // 後日訂單
  const dayAfterTomorrowOrders = data.orders.filter(order => 
    order.pickupDate && order.pickupDate === dayAfterTomorrow
  );

  // 訂單狀態分布
  const statusDistribution = {
    pending: data.orders.filter(order => order.status === 'pending').length,
    confirmed: data.orders.filter(order => order.status === 'confirmed').length,
    completed: data.orders.filter(order => order.status === 'completed').length,
    canceled: data.orders.filter(order => order.status === 'canceled').length,
    noShow: data.orders.filter(order => order.status === 'no-show').length
  };

  // 今日狀態分布
  const todayStatusDistribution = {
    pending: todayOrders.filter(order => order.status === 'pending').length,
    confirmed: todayOrders.filter(order => order.status === 'confirmed').length,
    completed: todayOrders.filter(order => order.status === 'completed').length,
    canceled: todayOrders.filter(order => order.status === 'canceled').length,
    noShow: todayOrders.filter(order => order.status === 'no-show').length
  };

  // 計算捲數統計
  const calculateRollCount = (orders) => {
    return orders.reduce((total, order) => {
      return total + order.items.reduce((orderTotal, item) => {
        return orderTotal + item.quantity;
      }, 0);
    }, 0);
  };

  const todayRollCount = calculateRollCount(todayOrders);
  const tomorrowRollCount = calculateRollCount(tomorrowOrders);
  const dayAfterTomorrowRollCount = calculateRollCount(dayAfterTomorrowOrders);

  // 廚房生產清單統計
  const kitchenProductionStats = {
    // 按品項彙總
    itemSummary: {},
    // 客製化統計
    customizationStats: {}
  };

  // 計算今日所有訂單的品項統計
  const allTodayOrders = data.orders.filter(order => 
    order.pickupDate && order.pickupDate === today
  );

  allTodayOrders.forEach(order => {
    order.items.forEach(item => {
      // 品項統計
      if (!kitchenProductionStats.itemSummary[item.name]) {
        kitchenProductionStats.itemSummary[item.name] = 0;
      }
      kitchenProductionStats.itemSummary[item.name] += item.quantity;

      // 客製化統計（如果有notes）
      if (order.notes) {
        const customizations = order.notes.split(/[,，、]/).map(note => note.trim());
        customizations.forEach(customization => {
          if (customization && customization !== '') {
            if (!kitchenProductionStats.customizationStats[customization]) {
              kitchenProductionStats.customizationStats[customization] = 0;
            }
            kitchenProductionStats.customizationStats[customization] += item.quantity;
          }
        });
      }
    });
  });

  // 時段分析
  const hourlyStats = {};
  todayOrders.forEach(order => {
    if (order.pickupTime) {
      const hour = order.pickupTime.split(':')[0];
      hourlyStats[hour] = (hourlyStats[hour] || 0) + 1;
    }
  });

  // 分時段看板數據（30分鐘間隔）
  const timeSlotStats = {};
  const timeSlotDetails = {};
  
  // 生成時段（6:00-22:00，每30分鐘一個時段）
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 6; hour < 22; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const nextMinute = minute + 30;
        const nextHour = nextMinute >= 60 ? hour + 1 : hour;
        const nextMinuteStr = nextMinute >= 60 ? '00' : nextMinute.toString().padStart(2, '0');
        const nextTimeStr = `${nextHour.toString().padStart(2, '0')}:${nextMinuteStr}`;
        
        slots.push({
          slot: `${timeStr}-${nextTimeStr}`,
          startTime: timeStr,
          endTime: nextTimeStr,
          capacity: 100, // 預設容量
          currentCount: 0,
          items: {}
        });
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();
  
  // 初始化時段數據
  timeSlots.forEach(slot => {
    timeSlotStats[slot.slot] = {
      capacity: slot.capacity,
      currentCount: 0,
      percentage: 0
    };
    timeSlotDetails[slot.slot] = {
      items: {},
      orders: []
    };
  });

  // 計算每個時段的訂單和品項統計
  allTodayOrders.forEach(order => {
    if (order.pickupTime) {
      const orderTime = order.pickupTime;
      const [hour, minute] = orderTime.split(':').map(Number);
      
      // 找到對應的時段
      const slotIndex = Math.floor((hour - 6) * 2 + minute / 30);
      if (slotIndex >= 0 && slotIndex < timeSlots.length) {
        const slot = timeSlots[slotIndex];
        const slotKey = slot.slot;
        
        // 更新時段統計
        timeSlotStats[slotKey].currentCount += order.items.reduce((total, item) => total + item.quantity, 0);
        timeSlotStats[slotKey].percentage = Math.round((timeSlotStats[slotKey].currentCount / timeSlotStats[slotKey].capacity) * 100);
        
        // 更新時段明細
        order.items.forEach(item => {
          if (!timeSlotDetails[slotKey].items[item.name]) {
            timeSlotDetails[slotKey].items[item.name] = 0;
          }
          timeSlotDetails[slotKey].items[item.name] += item.quantity;
        });
        
        timeSlotDetails[slotKey].orders.push({
          orderId: order._id,
          customerName: order.customerName,
          items: order.items,
          notes: order.notes
        });
      }
    }
  });

  res.json({
    today: {
      total: todayOrders.length,
      rollCount: todayRollCount,
      statusDistribution: todayStatusDistribution
    },
    future: {
      tomorrow: {
        orderCount: tomorrowOrders.length,
        rollCount: tomorrowRollCount
      },
      dayAfterTomorrow: {
        orderCount: dayAfterTomorrowOrders.length,
        rollCount: dayAfterTomorrowRollCount
      }
    },
    overall: {
      statusDistribution
    },
    hourlyStats,
    kitchenProduction: kitchenProductionStats,
    timeSlotBoard: {
      stats: timeSlotStats,
      details: timeSlotDetails,
      slots: timeSlots
    }
  });
});

// 錯誤處理
// 客戶管理API
app.get('/api/customers', (req, res) => {
  // 從訂單數據中提取客戶信息
  const customerMap = new Map();
  
  data.orders.forEach(order => {
    const phone = order.customerPhone;
    if (!customerMap.has(phone)) {
      customerMap.set(phone, {
        name: order.customerName,
        phone: phone,
        orderCount: 0,
        totalRolls: 0,
        lastOrderDate: null,
        orders: []
      });
    }
    
    const customer = customerMap.get(phone);
    customer.orderCount++;
    customer.totalRolls += order.items.reduce((sum, item) => sum + item.quantity, 0);
    customer.orders.push(order);
    
    // 更新最後訂購日期
    const orderDate = new Date(order.createdAt);
    if (!customer.lastOrderDate || orderDate > new Date(customer.lastOrderDate)) {
      customer.lastOrderDate = order.createdAt;
    }
  });
  
  // 轉換為數組並格式化日期
  const customers = Array.from(customerMap.values()).map(customer => ({
    ...customer,
    lastOrderDate: customer.lastOrderDate ? new Date(customer.lastOrderDate).toLocaleDateString('zh-TW') : null
  }));
  
  res.json(customers);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: '服務器內部錯誤' });
});

// 啟動服務器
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

app.listen(PORT, () => {
  console.log(`🚀 演示服務器運行在端口 ${PORT}`);
  console.log(`📱 API地址: http://localhost:${PORT}/api`);
  console.log(`🎯 演示模式：數據存儲在內存中`);
  console.log(`👤 管理員帳號：${data.admin.username} / ${data.admin.password}`);
});
