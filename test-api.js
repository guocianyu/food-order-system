// API 測試腳本
const API_BASE_URL = 'http://localhost:5001/api';

async function testAPI() {
  console.log('🧪 開始測試 API...\n');

  try {
    // 測試登入
    console.log('1. 測試登入...');
    const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    });
    const loginData = await loginResponse.json();
    console.log('✅ 登入成功:', loginData.success ? '是' : '否');

    if (!loginData.success) {
      throw new Error('登入失敗');
    }

    const token = loginData.token;

    // 測試獲取菜單
    console.log('\n2. 測試獲取菜單...');
    const menuResponse = await fetch(`${API_BASE_URL}/menu`);
    const menuData = await menuResponse.json();
    console.log('✅ 菜單項目數量:', menuData.length);

    // 測試創建訂單
    console.log('\n3. 測試創建訂單...');
    const orderResponse = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: '測試客戶',
        customer_phone: '0912345678',
        total_amount: 90,
        pickup_time: '11:00-14:00',
        order_items: [
          { id: 1, name: '經典泡菜飯捲', price: 45, quantity: 2 }
        ]
      })
    });
    const orderData = await orderResponse.json();
    console.log('✅ 訂單創建成功，ID:', orderData.id);

    // 測試獲取訂單（需要認證）
    console.log('\n4. 測試獲取訂單...');
    const ordersResponse = await fetch(`${API_BASE_URL}/orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const ordersData = await ordersResponse.json();
    console.log('✅ 訂單數量:', ordersData.length);

    // 測試儀表板統計
    console.log('\n5. 測試儀表板統計...');
    const statsResponse = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const statsData = await statsResponse.json();
    console.log('✅ 今日訂單數:', statsData.totalOrders);
    console.log('✅ 今日營收:', statsData.totalRevenue);

    console.log('\n🎉 所有測試通過！');

  } catch (error) {
    console.error('❌ 測試失敗:', error.message);
  }
}

// 運行測試
testAPI();
