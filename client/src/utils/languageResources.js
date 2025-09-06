// React 語言資源文件
import { useState, useEffect } from 'react';

// 註冊中文語言資源
if (typeof window !== 'undefined' && window.registerLocale) {
  window.registerLocale('zh-TW', {
    // 前台系統
    'restaurant-name': '飯捲男子김밥남자',
    'shopping-cart': '購物車',
    'admin-login': '管理員登入',
    'menu-title': '菜單',
    'checkout': '結帳',
    'order-confirm': '訂單確認',
    'language': '語言',
    'chinese': '繁體中文',
    'english': 'English',
    
    // 用戶管理相關
    'user-settings': '用戶設定',
    'role-admin': '管理員',
    'role-user': '用戶',
    
    // 注意：userMgmt.* 鍵值已移至 public/language-resources.js 避免覆蓋
    
    // 通用
    'loading': '載入中...',
    'save': '儲存',
    'cancel': '取消',
    'edit': '編輯',
    'delete': '刪除',
    'add': '新增',
    'search': '搜尋',
    'filter': '篩選',
    'status': '狀態',
    'active': '啟用',
    'inactive': '停用',
    'enabled': '啟用',
    'disabled': '停用',
    'today': '今天',
    'tomorrow': '明天',
    'pickup-time': '取餐時間',
    'breakfast': '早餐時段',
    'dinner': '晚餐時段',
    'pickup-rule-today': '今日可預訂（當天取餐）',
    'pickup-rule-tomorrow': '明日可預訂（隔天取餐）',
    'temporarily-closed': '暫時關閉',
    're-enable': '重新啟用',
    
    // 首頁內容
    'welcome': '歡迎光臨',
    'order-now': '立即訂購',
    'view-menu': '查看菜單',
    'contact-info': '聯絡資訊',
    'address': '地址',
    'phone': '電話',
    'hours': '營業時間',
    'pickup-hours': '取餐時間',
    'hero-subtitle': 'OUR BEST RECIPE',
    'hero-description': '飯捲男子김밥남자成立於2020年，專注於提供高品質的韓式飯捲和創新菜式。我們使用最新鮮的食材和傳統的烹飪技法，為每一位顧客帶來難忘的用餐體驗。從經典的韓式飯捲到創新的融合料理，每一道菜都承載著我們對美食的熱愛和對品質的堅持。',
    'menu-showcase-title': 'OUR MENU +',
    'menu-showcase-subtitle': '明天想吃什麼？馬上預訂，明天取餐不用等待，更方便、更快速',
    'add-to-cart': '加入購物車',
    'added-to-cart': '已加入購物車',
    'cart-empty': '購物車是空的',
    'image-loading': '圖片載入中...',
    'price': '價格',
    'description': '描述',
    'ingredients': '食材',
    'allergens': '過敏原',
    'contact-section-title': '聯絡我們',
    'contact-section-subtitle': '有任何問題或建議，歡迎隨時與我們聯繫',
    'business-hours': '營業時間',
    'pickup-time': '取餐時間',
    'minimum-order': '最低消費',
    'delivery-fee': '外送費',
    'details': '詳細',
    
    // 菜單頁面
    'menu-categories': '菜單分類',
    'add-to-cart': '加入購物車',
    'price': '價格',
    'description': '描述',
    'ingredients': '食材',
    'allergens': '過敏原',
    
    // 結帳頁面
    'order-summary': '訂單摘要',
    'total': '總計',
    'quantity': '數量',
    'subtotal': '小計',
    'tax': '稅',
    'delivery-fee': '運費',
    'customer-info': '客戶資訊',
    'name': '姓名',
    'email': '電子郵件',
    'phone-number': '電話號碼',
    'pickup-time': '取餐時間',
    'special-requests': '特殊要求',
    'place-order': '下單',
    'back-to-menu': '返回菜單',
    'submit-order': '送出預訂',
    'order-description': '請填寫您的預訂資訊，我們會盡快與您聯繫確認',
    'order-info': '預訂資訊',
    'phone': '電話',
    'name-placeholder': '請輸入您的姓名',
    'phone-placeholder': '請輸入您的電話號碼',
    'email-placeholder': '請輸入您的電子郵件',
    'pickup-time-label': '取餐時間',
    'special-requests-label': '特殊要求',
    'special-requests-placeholder': '請輸入任何特殊要求或備註',
    'name-required': '請輸入姓名',
    'phone-required': '請輸入電話號碼',
    'email-required': '請輸入電子郵件',
    'pickup-time-required': '請選擇取餐時間',
    'loading': '載入中...',
    'order-success': '訂單提交成功！',
    'order-error': '提交訂單失敗，請稍後再試',
    'settings-error': '無法載入取餐時間設定',
    'cart-items': '購物車商品',
    'item-name': '商品名稱',
    'item-price': '單價',
    'item-quantity': '數量',
    'item-total': '小計',
    'order-total': '訂單總計',
    
    // 後台系統
    'admin-dashboard': '餐廳預訂管理系統 - 後台 Dashboard',
    'loading': '載入中...',
    'loading-data': '正在獲取數據...',
    'error': '錯誤',
    'reload': '重新載入',
    'no-data': '無數據',
    'unable-load-data': '無法載入Dashboard數據',
    'today-orders': '今日訂單總數',
    'tomorrow-bookings': '明日預訂',
    'day-after-bookings': '後日預訂',
    'orders': '筆',
    'today-status-distribution': '今日訂單狀態分布',
    'pending': '待處理',
    'confirmed': '已確認',
    'completed': '已完成',
    'canceled': '已取消',
    'no-show': '未取餐',
    'hourly-analysis': '時段分析',
    'order-management': '訂單管理',
    'refresh-orders': '刷新訂單',
    'order-number': '訂單編號',
    'customer-name': '客戶姓名',
    'phone': '電話',
    'pickup-time': '取餐時間',
    'order-total': '訂單總額',
    'status': '狀態',
    'created-time': '建立時間',
    'actions': '操作',
    'confirm-order': '確認訂單',
    'complete-order': '完成訂單',
    'cancel-order': '取消訂單',
    'refresh-data': '刷新數據',
    'not-set': '未設定',
    'fetch-orders-failed': '獲取訂單失敗',
    'order-status-updated': '訂單狀態更新成功',
    'update-order-status-failed': '更新訂單狀態失敗',
    
    // 管理員登入頁面
    'admin-login-title': '管理員登入',
    'admin-system-title': '飯捲男子김밥남자 後台管理系統',
    'username': '用戶名',
    'password': '密碼',
    'login': '登入',
    'username-required': '請輸入用戶名',
    'password-required': '請輸入密碼',
    'username-placeholder': '用戶名',
    'password-placeholder': '密碼',
    'login-success': '登入成功！',
    'login-failed': '登入失敗，請檢查用戶名和密碼',
    'login-error': '登入時發生錯誤'
  });
  
  // Debug: 驗證 zh-TW userMgmt 鍵是否成功註冊
  console.debug('[i18n] React zh-TW check:',
    window.languageResources?.['zh-TW']?.['userMgmt.field.role'],
    window.languageResources?.['zh-TW']?.['userMgmt.role.admin'],
    window.languageResources?.['zh-TW']?.['userMgmt.role.user']);
}

// 註冊英文語言資源
if (typeof window !== 'undefined' && window.registerLocale) {
  window.registerLocale('en', {
    // 前台系統
    'restaurant-name': 'Kimbap Man 김밥남자',
    'shopping-cart': 'Shopping Cart',
    'admin-login': 'Admin Login',
    'menu-title': 'Menu',
    'checkout': 'Checkout',
    'order-confirm': 'Order Confirmation',
    'language': 'Language',
    'chinese': '繁體中文',
    'english': 'English',
    
    // 用戶管理相關
    'user-settings': 'User Settings',
    'role-admin': 'Administrator',
    'role-user': 'User',
    
    // 注意：userMgmt.* 鍵值已移至 public/language-resources.js 避免覆蓋
    
    // 通用
    'loading': 'Loading...',
    'save': 'Save',
    'cancel': 'Cancel',
    'edit': 'Edit',
    'delete': 'Delete',
    'add': 'Add',
    'search': 'Search',
    'filter': 'Filter',
    'status': 'Status',
    'active': 'Active',
    'inactive': 'Inactive',
    'enabled': 'Enabled',
    'disabled': 'Disabled',
    'today': 'Today',
    'tomorrow': 'Tomorrow',
    'pickup-time': 'Pickup Time',
    'breakfast': 'Breakfast Period',
    'dinner': 'Dinner Period',
    'pickup-rule-today': 'Available today (same-day pickup)',
    'pickup-rule-tomorrow': 'Available tomorrow (next-day pickup)',
    'temporarily-closed': 'Temporarily Closed',
    're-enable': 'Re-enable',
    
    // 首頁內容
    'welcome': 'Welcome',
    'order-now': 'Order Now',
    'view-menu': 'View Menu',
    'contact-info': 'Contact Information',
    'address': 'Address',
    'phone': 'Phone',
    'hours': 'Business Hours',
    'pickup-hours': 'Pickup Hours',
    'hero-subtitle': 'OUR BEST RECIPE',
    'hero-description': 'Kimbap Man 김밥남자 was established in 2020, specializing in providing high-quality Korean kimbap and innovative dishes. We use the freshest ingredients and traditional cooking techniques to bring every customer an unforgettable dining experience. From classic Korean kimbap to innovative fusion cuisine, every dish carries our love for food and commitment to quality.',
    'menu-showcase-title': 'OUR MENU +',
    'menu-showcase-subtitle': 'What do you want to eat tomorrow? Order now and pick up tomorrow without waiting, more convenient and faster',
    'add-to-cart': 'Add to Cart',
    'added-to-cart': 'Added to Cart',
    'cart-empty': 'Cart is empty',
    'image-loading': 'Loading image...',
    'price': 'Price',
    'description': 'Description',
    'ingredients': 'Ingredients',
    'allergens': 'Allergens',
    'contact-section-title': 'Contact Us',
    'contact-section-subtitle': 'If you have any questions or suggestions, please feel free to contact us',
    'business-hours': 'Business Hours',
    'pickup-time': 'Pickup Time',
    'minimum-order': 'Minimum Order',
    'delivery-fee': 'Delivery Fee',
    'details': 'Details',
    
    // 菜單頁面
    'menu-categories': 'Menu Categories',
    'add-to-cart': 'Add to Cart',
    'price': 'Price',
    'description': 'Description',
    'ingredients': 'Ingredients',
    'allergens': 'Allergens',
    
    // 結帳頁面
    'order-summary': 'Order Summary',
    'total': 'Total',
    'quantity': 'Quantity',
    'subtotal': 'Subtotal',
    'tax': 'Tax',
    'delivery-fee': 'Delivery Fee',
    'customer-info': 'Customer Information',
    'name': 'Name',
    'email': 'Email',
    'phone-number': 'Phone Number',
    'pickup-time': 'Pickup Time',
    'special-requests': 'Special Requests',
    'place-order': 'Place Order',
    'back-to-menu': 'Back to Menu',
    'submit-order': 'Submit Order',
    'order-description': 'Please fill in your order information, we will contact you soon to confirm',
    'order-info': 'Order Information',
    'phone': 'Phone',
    'name-placeholder': 'Please enter your name',
    'phone-placeholder': 'Please enter your phone number',
    'email-placeholder': 'Please enter your email',
    'pickup-time-label': 'Pickup Time',
    'special-requests-label': 'Special Requests',
    'special-requests-placeholder': 'Please enter any special requests or notes',
    'name-required': 'Please enter your name',
    'phone-required': 'Please enter your phone number',
    'email-required': 'Please enter your email',
    'pickup-time-required': 'Please select pickup time',
    'loading': 'Loading...',
    'order-success': 'Order submitted successfully!',
    'order-error': 'Failed to submit order, please try again later',
    'settings-error': 'Unable to load pickup time settings',
    'cart-items': 'Cart Items',
    'item-name': 'Item Name',
    'item-price': 'Price',
    'item-quantity': 'Quantity',
    'item-total': 'Subtotal',
    'order-total': 'Order Total',
    
    // 後台系統
    'admin-dashboard': 'Restaurant Booking Management System - Admin Dashboard',
    'loading': 'Loading...',
    'loading-data': 'Fetching data...',
    'error': 'Error',
    'reload': 'Reload',
    'no-data': 'No Data',
    'unable-load-data': 'Unable to load Dashboard data',
    'today-orders': 'Today\'s Total Orders',
    'tomorrow-bookings': 'Tomorrow\'s Bookings',
    'day-after-bookings': 'Day After Tomorrow\'s Bookings',
    'orders': 'orders',
    'today-status-distribution': 'Today\'s Order Status Distribution',
    'pending': 'Pending',
    'confirmed': 'Confirmed',
    'completed': 'Completed',
    'canceled': 'Canceled',
    'no-show': 'No-show',
    'hourly-analysis': 'Hourly Analysis',
    'order-management': 'Order Management',
    'refresh-orders': 'Refresh Orders',
    'order-number': 'Order Number',
    'customer-name': 'Customer Name',
    'phone': 'Phone',
    'pickup-time': 'Pickup Time',
    'order-total': 'Order Total',
    'status': 'Status',
    'created-time': 'Created Time',
    'actions': 'Actions',
    'confirm-order': 'Confirm Order',
    'complete-order': 'Complete Order',
    'cancel-order': 'Cancel Order',
    'refresh-data': 'Refresh Data',
    'not-set': 'Not Set',
    'fetch-orders-failed': 'Failed to fetch orders',
    'order-status-updated': 'Order status updated successfully',
    'update-order-status-failed': 'Failed to update order status',
    
    // 管理員登入頁面
    'admin-login-title': 'Admin Login',
    'admin-system-title': 'Kimbap Man 김밥남자 Admin Management System',
    'username': 'Username',
    'password': 'Password',
    'login': 'Login',
    'username-required': 'Please enter username',
    'password-required': 'Please enter password',
    'username-placeholder': 'Username',
    'password-placeholder': 'Password',
    'login-success': 'Login successful!',
    'login-failed': 'Login failed, please check username and password',
    'login-error': 'Error occurred during login'
  });
  
  // Debug: 驗證 en userMgmt 鍵是否成功註冊
  console.debug('[i18n] React en check:',
    window.languageResources?.en?.['userMgmt.field.role'],
    window.languageResources?.en?.['userMgmt.role.admin'],
    window.languageResources?.en?.['userMgmt.role.user']);
}

// 語言管理器 Hook
export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    // 監聽語言變化事件
    const handleLanguageChange = (event) => {
      setCurrentLanguage(event.detail.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const getText = (key) => {
    const resources = window.languageResources || {};
    return resources[currentLanguage]?.[key] || key;
  };

  const setLanguage = (lang) => {
    setCurrentLanguage(lang);
    localStorage.setItem('language', lang);
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  };

  return { currentLanguage, getText, setLanguage };
};

// 語言資源已通過 registerLocale 註冊到全局作用域
