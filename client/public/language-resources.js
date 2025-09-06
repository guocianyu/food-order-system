// 語言資源文件 - 版本 2025-01-05-01
// 使用 registerLocale API 註冊語言資源

// 確保 registerLocale 函數已定義後再註冊
(function() {
  // 等待 registerLocale 函數可用
  function waitForRegisterLocale() {
    if (typeof window.registerLocale === 'function') {
      registerLanguages();
    } else {
      setTimeout(waitForRegisterLocale, 10);
    }
  }
  
  function registerLanguages() {
    // 註冊中文語言資源
    registerLocale('zh-TW', {
        // 後台系統
        'dashboard': '儀表板',
        'orders': '訂單管理',
        'menu': '菜單管理',
        'customers': '客戶管理',
        'store-info': '首頁管理',
        'booking-slots': '預訂/取餐時段',
        'user-management': '用戶管理',
        'logout': '登出',
        'admin-title': '訂單後台系統',
        'go-to-frontend': '前往前台',
        'language': '語言',
        'chinese': '繁體中文',
        'english': 'English',
        
        // 前台系統
        'restaurant-name': '飯捲男子김밥남자',
        'shopping-cart': '購物車',
        'admin-login': '管理員登入',
        'menu-title': '菜單',
        'checkout': '結帳',
        'order-confirm': '訂單確認',
        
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
        
        // 儀表板頁面
        'today-total-orders': '今日預定總捲數',
        'today-orders-desc': '已收到的「今天」訂單中的飯捲總數',
        'tomorrow-total-orders': '明日預定總捲數',
        'tomorrow-orders-desc': '已收到的「明天」訂單中的飯捲總數',
        'specific-date-orders': '指定日期預定總捲數',
        'specific-date-orders-desc': '已收到的「指定日期」訂單中的飯捲總數',
        'click-to-view-details': '點擊查看詳細訂單',
        'today-overview': '今日總覽',
        'copy-to-text': '複製成文字',
        'time-slots': '出餐時段',
        'copy-to-text-tooltip': '複製為文字',
        
        // 訂單管理頁面
        'order-management': '訂單管理',
        'order-list': '訂單列表',
        'order-status': '訂單狀態',
        'customer-name': '客戶姓名',
        'order-time': '訂單時間',
        'total-amount': '總金額',
        'actions': '操作',
        'view-details': '查看詳情',
        'update-status': '更新狀態',
        
        // 菜單管理頁面
        'menu-management': '菜單管理',
        'add-item': '新增項目',
        'item-name': '項目名稱',
        'price': '價格',
        'description': '描述',
        'category': '分類',
        'availability': '可用性',
        'edit-item': '編輯項目',
        'delete-item': '刪除項目',
        
        // 客戶管理頁面
        'customer-management': '客戶管理',
        'customer-list': '客戶列表',
        'phone-number': '電話號碼',
        'email': '電子郵件',
        'order-history': '訂單歷史',
        'last-order': '最後訂單',
        'total-orders': '總訂單數',
        'total-customers': '總客戶數',
        'active-customers': '活躍客戶',
        'avg-orders': '平均訂單數',
        'search-customers': '搜尋客戶姓名或電話...',
        'customer-name': '客戶姓名',
        'phone': '電話',
        'order-count': '累計訂單次數',
        'recent-order-date': '最近下單日期',
        'customer-details': '客戶詳細資訊',
        'customer-name-label': '客戶姓名：',
        'phone-label': '電話：',
        'order-count-label': '累計訂單次數：',
        'recent-order-label': '最近下單日期：',
        'view-details': '查看詳情',
        
        // 首頁管理頁面
        'store-management': '首頁管理',
        'restaurant-info': '餐廳資訊',
        'business-hours': '營業時間',
        'contact-info': '聯絡資訊',
        'hero-section': '首頁橫幅',
        'about-section': '關於我們',
        'update-info': '更新資訊',
        'homepage-info': '首頁資訊',
        'restaurant-name': '餐廳名稱',
        'contact-email': '聯絡信箱',
        'contact-phone': '聯絡電話',
        'restaurant-address': '餐廳地址',
        'main-title': '主標題',
        'subtitle': '副標題',
        'description': '描述',
        'save-update': '儲存更新',
        'main-title-placeholder': '例：美味餐廳',
        'subtitle-placeholder': '例：OUR BEST RECIPE',
        'description-placeholder': '例：我們提供最優質的服務...',
        'phone-placeholder': '例：02-1234-5678',
        'restaurant-name-required': '請輸入餐廳名稱',
        'invalid-phone': '請輸入有效的電話號碼',
        'address-too-long': '地址不能超過120個字元',
        'description-too-long': '描述文字不能超過500個字元',
        'restaurant-info-saved': '餐廳資訊已成功儲存並同步到前台',
        'homepage-info-saved': '首頁資訊已成功儲存並同步到前台',
        
        // 預訂時段頁面
        'booking-slots-management': '預訂/取餐時段管理',
        'time-slot-settings': '時段設定',
        'add-time-slot': '新增時段',
        'start-time': '開始時間',
        'end-time': '結束時間',
        'pickup-rule': '取餐規則',
        'max-orders': '最大訂單數',
        'current-orders': '目前訂單數',
        'available': '可預訂',
        'full': '已滿',
        'closed': '關閉',
        'booking-slots-title': '預訂/取餐時段設定',
        'booking-time-slots': '預訂時段',
        'pickup-time-slots': '取餐時段',
        'time-slot-name': '時段名稱',
        'time-slot-description': '時段描述',
        'time-slot-rule': '預訂規則',
        'time-slot-status': '狀態',
        'edit-time-slot': '編輯時段',
        'delete-time-slot': '刪除時段',
        'confirm-delete-slot': '確定要刪除此時段嗎？',
        'time-slot-added': '時段已新增',
        'time-slot-updated': '時段已更新',
        'time-slot-deleted': '時段已刪除',
        'time-slot-name-required': '請輸入時段名稱',
        'time-slot-description-required': '請輸入時段描述',
        'time-slot-rule-required': '請輸入預訂規則',
        'invalid-time-range': '結束時間必須晚於開始時間',
        'time-slot-exists': '此時段已存在',
        'breakfast-slot': '早餐時段',
        'lunch-slot': '午餐時段',
        'dinner-slot': '晚餐時段',
        'snack-slot': '點心時段',
        'pickup-today': '今天取餐',
        'pickup-tomorrow': '明日取餐',
        'pickup-today-desc': '在此時段完成預訂，今天即可取餐',
        'pickup-tomorrow-desc': '在此時段完成預訂，明天即可取餐',
        'enabled': '啟用',
        'temporarily-closed': '暫時關閉',
        're-enable': '重新啟用',
        'edit': '編輯',
        'delete': '刪除',
        'time-slot-updated-sync': '時段已更新並同步到前台',
        'time-slot-closed-sync': '時段已暫時關閉並同步到前台',
        'time-slot-added-sync': '已新增時段並同步到前台',
        'time-slot-added-booking': '已新增預訂時段',
        'time-slot-added-pickup': '已新增取餐時段並同步到前台',
        'canceled-no-changes': '已取消，未儲存任何變更。',
        'no-time-slots': '目前沒有設定任何時段',
        
        // 用戶管理頁面
        'user-management': '用戶管理',
        'admin-accounts': '管理員帳戶',
        'add-admin': '新增管理員',
        'username': '用戶名',
        'role': '角色',
        'permissions': '權限',
        'last-login': '最後登入',
        'account-status': '帳戶狀態',
        'super-admin': '超級管理員',
        'admin': '管理員',
        'moderator': '協調員',
        
        // 用戶管理頁面詳細內容
        'user-settings': 'User Settings',
        'save-changes': 'Save Changes',
        'cancel-changes': 'Cancel',
        'user-name': 'User Name',
        'account-email': 'Account (Email/ID)',
        'user-role': 'Role',
        'role-admin': 'Administrator',
        'role-user': 'User',
        'current-password': 'Current Password',
        'new-password': 'New Password',
        'confirm-password': 'Confirm New Password',
        'password-rule-tip': 'At least 8 characters, including letters and numbers.',
        'forgot-password': 'Forgot Password?',
        'forgot-password-desc': 'If you forgot your password, you can reset it via email.',
        'send-reset-email': 'Send Password Reset Email',
        'changes-cancelled': 'Changes cancelled',
        'current-password-placeholder': 'Enter current password to change password',
        'new-password-placeholder': 'Enter new password to change password',
        'confirm-password-placeholder': 'Please enter new password again',
        
        // User Management 命名空間鍵值
        'userMgmt.title': 'User Settings',
        'userMgmt.section.profile': 'Profile',
        'userMgmt.section.security': 'Security',
        'userMgmt.field.role': 'Role',
        'userMgmt.role.admin': 'Administrator',
        'userMgmt.role.user': 'User',
        'userMgmt.field.currentPassword': 'Current Password',
        'userMgmt.field.newPassword': 'New Password',
        'userMgmt.field.confirmPassword': 'Confirm New Password',
        'userMgmt.btn.save': 'Save Changes',
        'userMgmt.btn.cancel': 'Cancel',
        'userMgmt.ph.currentPassword': 'Enter current password to change password',
        'userMgmt.ph.newPassword': 'Enter new password to change password',
        'userMgmt.ph.confirmPassword': 'Please enter new password again',
        
        // 通知訊息
        'invalid-page-number': 'Please enter a valid page number',
        'copied': 'Copied',
        'copy-failed': 'Copy failed, please select text manually',
        'switched-to-today-orders': 'Switched to today\'s order management',
        'switched-to-tomorrow-orders': 'Switched to tomorrow\'s order management',
        'switched-to-specific-date-orders': 'Switched to specific date order management',
        'restaurant-name-required': 'Please enter restaurant name',
        'invalid-phone': 'Please enter a valid phone number',
        'address-too-long': 'Address cannot exceed 120 characters',
        'restaurant-info-saved': 'Restaurant information saved and synced to frontend',
        'description-too-long': 'Description cannot exceed 500 characters',
        'homepage-info-saved': 'Homepage information saved and synced to frontend',
        'all-info-saved': 'All information saved and synced to frontend',
        'menu-item-deleted': 'Menu item deleted',
        'copied-to-clipboard': 'Copied to clipboard',
        'user-name-required': 'Please enter user name',
        'personal-info-updated': 'Personal information updated',
        'new-email-required': 'Please enter new email',
        'invalid-email-format': 'Please enter valid email format',
        'account-updated': 'Account updated',
        'fill-all-password-fields': 'Please fill all password fields',
        'password-mismatch': 'New password and confirm password do not match',
        'password-too-short': 'New password must be at least 6 characters',
        'incorrect-old-password': 'Incorrect old password',
        'password-updated': 'Password updated successfully',
        
        // 訂單管理頁面詳細內容
        'order-history': '歷史訂單',
        'today': '今日',
        'tomorrow': '明日',
        'specific-date': '指定日期',
        'order-number': '訂單編號',
        'customer-name': '客戶姓名',
        'pickup-time': '取餐時段',
        'order-content': '訂單內容',
        'total-amount': '總金額',
        'status': '狀態',
        'actions': '操作',
        'total-orders': '共',
        'per-page': '筆',
        'orders-per-page': '筆/頁',
        'page': '頁',
        'of': '共',
        'first-page': '首頁',
        'previous-page': '上一頁',
        'next-page': '下一頁',
        'last-page': '末頁',
        'no-orders': '沒有找到訂單',
        'loading-orders': '載入訂單中...',
        'pending': '待確認',
        'confirmed': '已確認',
        'completed': '已完成',
        'cancelled': '已取消',
        'confirm-order': '確認',
        'complete-order': '完成',
        'cancel-order': '取消',
        'confirm': '確認',
        'complete': '完成',
        'cancel': '取消',
        'order-status-updated': '訂單狀態已更新',
        'view-details': '查看詳情',
        'jump-to': '跳至',
        'jump-to-page': '跳轉到指定頁面',
        
        // 歷史訂單模態框內容
        'order-history-title': '歷史訂單',
        'date-range': '日期範圍',
        'all-history': '全部歷史',
        'yesterday': '昨天',
        'past-week': '過去一週',
        'past-month': '過去一個月',
        'custom-date': '自訂日期',
        'status-filter': '狀態篩選',
        'all-status': '全部狀態',
        'order-date': '下單日期',
        'close': '關閉',
        
        // 其他模態框標題
        'customer-details': '客戶詳細資訊',
        'add-time-slot': '新增時段',
        
        // 菜單管理頁面詳細內容
        'add-item': '新增品項',
        'edit-item': '編輯品項',
        'add-category': '新增分類',
        'all-categories': '全部',
        'double-click-edit': '雙擊編輯名稱',
        'item-cover-image': '品項封面圖',
        'upload-image': '上傳圖片',
        'upload-hint': '支援 JPG/PNG/WebP，大小 ≤ 10MB',
        'remove': '移除',
        'item-name': '名稱',
        'item-name-placeholder': '請輸入品項名稱',
        'item-description': '說明',
        'item-description-placeholder': '請輸入品項說明',
        'item-price': '價格 (TWD)',
        'item-price-placeholder': '例如：120 或 12000',
        'item-category': '分類',
        'uncategorized': '未分類',
        'korean-rolls': '韓式飯捲',
        'soup': '湯品',
        'drinks': '飲品',
        'korean-healthy-tea': '韓式健康茶',
        'dim-sum': '點心',
        'enter-category-name': '輸入新分類名稱',
        'preview': '預覽',
        'no-image-uploaded': '尚未上傳圖片',
        'item-name-preview': '品項名稱',
        'item-description-preview': '品項說明',
        'cancel': '取消',
        'save': '儲存',
        'edit-item': '編輯品項',
        'delete-item': '刪除品項',
        'confirm-delete': '確定要刪除這個品項嗎？',
        'item-deleted': '品項已刪除',
        'item-saved': '品項已儲存',
        'item-updated': '品項已更新'
    });
    
    // Debug: 驗證 zh-TW userMgmt 鍵是否成功註冊
    console.debug('[i18n] zh-TW check:',
      window.languageResources?.['zh-TW']?.['userMgmt.field.role'],
      window.languageResources?.['zh-TW']?.['userMgmt.role.admin'],
      window.languageResources?.['zh-TW']?.['userMgmt.role.user']);
    
    // 標記 zh-TW 就緒
    if (typeof window.markReady === 'function') {
      window.markReady('zh-TW');
    }

    // 註冊英文語言資源
    registerLocale('en', {
        // 後台系統
        'dashboard': 'Dashboard',
        'orders': 'Order Management',
        'menu': 'Menu Management',
        'customers': 'Customer Management',
        'store-info': 'Store Management',
        'booking-slots': 'Booking/Pickup Slots',
        'user-management': 'User Management',
        'logout': 'Logout',
        'admin-title': 'Order Management System',
        'go-to-frontend': 'Go to Frontend',
        'language': 'Language',
        'chinese': '繁體中文',
        'english': 'English',
        
        // 前台系統
        'restaurant-name': 'Kimbap Man 김밥남자',
        'shopping-cart': 'Shopping Cart',
        'admin-login': 'Admin Login',
        'menu-title': 'Menu',
        'checkout': 'Checkout',
        'order-confirm': 'Order Confirmation',
        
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
        
        // 儀表板頁面
        'today-total-orders': 'Today\'s Total Orders',
        'today-orders-desc': 'Total kimbap count from orders received for "today"',
        'tomorrow-total-orders': 'Tomorrow\'s Total Orders',
        'tomorrow-orders-desc': 'Total kimbap count from orders received for "tomorrow"',
        'specific-date-orders': 'Specific Date Orders',
        'specific-date-orders-desc': 'Total kimbap count from orders received for "specific date"',
        'click-to-view-details': 'Click to view detailed orders',
        'today-overview': 'Today\'s Overview',
        'copy-to-text': 'Copy as Text',
        'time-slots': 'Time Slots',
        'copy-to-text-tooltip': 'Copy as text',
        
        // 訂單管理頁面
        'order-management': 'Order Management',
        'order-list': 'Order List',
        'order-status': 'Order Status',
        'customer-name': 'Customer Name',
        'order-time': 'Order Time',
        'total-amount': 'Total Amount',
        'actions': 'Actions',
        'view-details': 'View Details',
        'update-status': 'Update Status',
        
        // 菜單管理頁面
        'menu-management': 'Menu Management',
        'add-item': 'Add Item',
        'item-name': 'Item Name',
        'price': 'Price',
        'description': 'Description',
        'category': 'Category',
        'availability': 'Availability',
        'edit-item': 'Edit Item',
        'delete-item': 'Delete Item',
        
        // 客戶管理頁面
        'customer-management': 'Customer Management',
        'customer-list': 'Customer List',
        'phone-number': 'Phone Number',
        'email': 'Email',
        'order-history': 'Order History',
        'last-order': 'Last Order',
        'total-orders': 'Total Orders',
        'total-customers': 'Total Customers',
        'active-customers': 'Active Customers',
        'avg-orders': 'Average Orders',
        'search-customers': 'Search customer name or phone...',
        'customer-name': 'Customer Name',
        'phone': 'Phone',
        'order-count': 'Order Count',
        'recent-order-date': 'Recent Order Date',
        'customer-details': 'Customer Details',
        'customer-name-label': 'Customer Name:',
        'phone-label': 'Phone:',
        'order-count-label': 'Order Count:',
        'recent-order-label': 'Recent Order Date:',
        'view-details': 'View Details',
        
        // 首頁管理頁面
        'store-management': 'Store Management',
        'restaurant-info': 'Restaurant Information',
        'business-hours': 'Business Hours',
        'contact-info': 'Contact Information',
        'hero-section': 'Hero Section',
        'about-section': 'About Us',
        'update-info': 'Update Information',
        'homepage-info': 'Homepage Information',
        'restaurant-name': 'Restaurant Name',
        'contact-email': 'Contact Email',
        'contact-phone': 'Contact Phone',
        'restaurant-address': 'Restaurant Address',
        'main-title': 'Main Title',
        'subtitle': 'Subtitle',
        'description': 'Description',
        'save-update': 'Save Update',
        'main-title-placeholder': 'e.g.: Delicious Restaurant',
        'subtitle-placeholder': 'e.g.: OUR BEST RECIPE',
        'description-placeholder': 'e.g.: We provide the best service...',
        'phone-placeholder': 'e.g.: 02-1234-5678',
        'restaurant-name-required': 'Please enter restaurant name',
        'invalid-phone': 'Please enter a valid phone number',
        'address-too-long': 'Address cannot exceed 120 characters',
        'description-too-long': 'Description cannot exceed 500 characters',
        'restaurant-info-saved': 'Restaurant information saved and synced to frontend',
        'homepage-info-saved': 'Homepage information saved and synced to frontend',
        
        // 預訂時段頁面
        'booking-slots-management': 'Booking/Pickup Slots Management',
        'time-slot-settings': 'Time Slot Settings',
        'add-time-slot': 'Add Time Slot',
        'start-time': 'Start Time',
        'end-time': 'End Time',
        'pickup-rule': 'Pickup Rule',
        'max-orders': 'Max Orders',
        'current-orders': 'Current Orders',
        'available': 'Available',
        'full': 'Full',
        'closed': 'Closed',
        'booking-slots-title': 'Booking/Pickup Time Slots Settings',
        'booking-time-slots': 'Booking Time Slots',
        'pickup-time-slots': 'Pickup Time Slots',
        'time-slot-name': 'Time Slot Name',
        'time-slot-description': 'Time Slot Description',
        'time-slot-rule': 'Booking Rule',
        'time-slot-status': 'Status',
        'edit-time-slot': 'Edit Time Slot',
        'delete-time-slot': 'Delete Time Slot',
        'confirm-delete-slot': 'Are you sure you want to delete this time slot?',
        'time-slot-added': 'Time slot added',
        'time-slot-updated': 'Time slot updated',
        'time-slot-deleted': 'Time slot deleted',
        'time-slot-name-required': 'Please enter time slot name',
        'time-slot-description-required': 'Please enter time slot description',
        'time-slot-rule-required': 'Please enter booking rule',
        'invalid-time-range': 'End time must be later than start time',
        'time-slot-exists': 'This time slot already exists',
        'breakfast-slot': 'Breakfast Slot',
        'lunch-slot': 'Lunch Slot',
        'dinner-slot': 'Dinner Slot',
        'snack-slot': 'Snack Slot',
        'pickup-today': 'Pickup Today',
        'pickup-tomorrow': 'Pickup Tomorrow',
        'pickup-today-desc': 'Complete booking in this time slot, pickup today',
        'pickup-tomorrow-desc': 'Complete booking in this time slot, pickup tomorrow',
        'enabled': 'Enabled',
        'temporarily-closed': 'Temporarily Closed',
        're-enable': 'Re-enable',
        'edit': 'Edit',
        'delete': 'Delete',
        'time-slot-updated-sync': 'Time slot updated and synced to frontend',
        'time-slot-closed-sync': 'Time slot temporarily closed and synced to frontend',
        'time-slot-added-sync': 'Time slot added and synced to frontend',
        'time-slot-added-booking': 'Booking time slot added',
        'time-slot-added-pickup': 'Pickup time slot added and synced to frontend',
        'canceled-no-changes': 'Canceled, no changes saved.',
        'no-time-slots': 'No time slots configured',
        
        // 用戶管理頁面
        'user-management': 'User Management',
        'admin-accounts': 'Admin Accounts',
        'add-admin': 'Add Admin',
        'username': 'Username',
        'role': 'Role',
        'permissions': 'Permissions',
        'last-login': 'Last Login',
        'account-status': 'Account Status',
        'super-admin': 'Super Admin',
        'admin': 'Admin',
        'moderator': 'Moderator',
        
        // 用戶管理頁面詳細內容
        'user-settings': '用戶設定',
        'save-changes': '儲存變更',
        'cancel-changes': '取消',
        'user-name': '用戶名稱',
        'account-email': '帳號 (Email/ID)',
        'user-role': '角色',
        'role-admin': '管理員',
        'role-user': '用戶',
        'current-password': '舊密碼',
        'new-password': '新密碼',
        'confirm-password': '確認新密碼',
        'password-rule-tip': '至少8個字符，包含字母和數字。',
        'forgot-password': '忘記密碼？',
        'forgot-password-desc': '如果您忘記密碼，可以透過 Email 重新設定密碼。',
        'send-reset-email': '發送重設密碼信件',
        'changes-cancelled': '變更已取消',
        'current-password-placeholder': '如需修改密碼請輸入舊密碼',
        'new-password-placeholder': '如需修改密碼請輸入新密碼',
        'confirm-password-placeholder': '請再次輸入新密碼',
        
        // User Management 命名空間鍵值
        'userMgmt.title': '用戶設定',
        'userMgmt.section.profile': '基本資料',
        'userMgmt.section.security': '安全性',
        'userMgmt.field.role': '角色',
        'userMgmt.role.admin': '管理員',
        'userMgmt.role.user': '用戶',
        'userMgmt.field.currentPassword': '當前密碼',
        'userMgmt.field.newPassword': '新密碼',
        'userMgmt.field.confirmPassword': '確認新密碼',
        'userMgmt.btn.save': '儲存變更',
        'userMgmt.btn.cancel': '取消',
        'userMgmt.ph.currentPassword': '如需修改密碼請輸入當前密碼',
        'userMgmt.ph.newPassword': '如需修改密碼請輸入新密碼',
        'userMgmt.ph.confirmPassword': '請再次輸入新密碼',
        
        // 通知訊息
        'invalid-page-number': '請輸入有效的頁碼',
        'copied': '已複製',
        'copy-failed': '複製失敗，請手動選取文字',
        'switched-to-today-orders': '已切換到今日訂單管理',
        'switched-to-tomorrow-orders': '已切換到明日訂單管理',
        'switched-to-specific-date-orders': '已切換到指定日期訂單管理',
        'restaurant-name-required': '請輸入餐廳名稱',
        'invalid-phone': '請輸入有效的電話號碼',
        'address-too-long': '地址不能超過120個字元',
        'restaurant-info-saved': '餐廳資訊已成功儲存並同步到前台',
        'description-too-long': '描述文字不能超過500個字元',
        'homepage-info-saved': '首頁資訊已成功儲存並同步到前台',
        'all-info-saved': '所有資訊已成功儲存並同步到前台',
        'menu-item-deleted': '菜單項目已刪除',
        'copied-to-clipboard': '已複製到剪貼板',
        'user-name-required': '請輸入用戶名稱',
        'personal-info-updated': '個人資訊已更新',
        'new-email-required': '請輸入新的 Email',
        'invalid-email-format': '請輸入有效的 Email 格式',
        'account-updated': '帳號已更新',
        'fill-all-password-fields': '請填寫所有密碼欄位',
        'password-mismatch': '新密碼與確認密碼不一致',
        'password-too-short': '新密碼至少需要6個字元',
        'incorrect-old-password': '舊密碼不正確',
        'password-updated': '密碼已成功更新',
        
        // 訂單管理頁面詳細內容
        'order-history': 'Order History',
        'today': 'Today',
        'tomorrow': 'Tomorrow',
        'specific-date': 'Specific Date',
        'order-number': 'Order Number',
        'customer-name': 'Customer Name',
        'pickup-time': 'Pickup Time',
        'order-content': 'Order Content',
        'total-amount': 'Total Amount',
        'status': 'Status',
        'actions': 'Actions',
        'total-orders': 'Total',
        'per-page': 'per page',
        'orders-per-page': 'orders per page',
        'page': 'Page',
        'of': 'of',
        'first-page': 'First',
        'previous-page': 'Previous',
        'next-page': 'Next',
        'last-page': 'Last',
        'no-orders': 'No orders found',
        'loading-orders': 'Loading orders...',
        'pending': 'Pending',
        'confirmed': 'Confirmed',
        'completed': 'Completed',
        'cancelled': 'Cancelled',
        'confirm-order': 'Confirm',
        'complete-order': 'Complete',
        'cancel-order': 'Cancel',
        'confirm': 'Confirm',
        'complete': 'Complete',
        'cancel': 'Cancel',
        'order-status-updated': 'Order status updated',
        'view-details': 'View Details',
        'jump-to': 'Jump to',
        'jump-to-page': 'Jump to specified page',
        
        // 歷史訂單模態框內容
        'order-history-title': 'Order History',
        'date-range': 'Date Range',
        'all-history': 'All History',
        'yesterday': 'Yesterday',
        'past-week': 'Past Week',
        'past-month': 'Past Month',
        'custom-date': 'Custom Date',
        'status-filter': 'Status Filter',
        'all-status': 'All Status',
        'order-date': 'Order Date',
        'close': 'Close',
        
        // 其他模態框標題
        'customer-details': 'Customer Details',
        'add-time-slot': 'Add Time Slot',
        
        // 菜單管理頁面詳細內容
        'add-item': 'Add Item',
        'edit-item': 'Edit Item',
        'add-category': 'Add Category',
        'all-categories': 'All',
        'double-click-edit': 'Double-click to edit name',
        'item-cover-image': 'Item Cover Image',
        'upload-image': 'Upload Image',
        'upload-hint': 'Supports JPG/PNG/WebP, size ≤ 10MB',
        'remove': 'Remove',
        'item-name': 'Name',
        'item-name-placeholder': 'Please enter item name',
        'item-description': 'Description',
        'item-description-placeholder': 'Please enter item description',
        'item-price': 'Price (TWD)',
        'item-price-placeholder': 'e.g.: 120 or 12000',
        'item-category': 'Category',
        'uncategorized': 'Uncategorized',
        'korean-rolls': 'Korean Rolls',
        'soup': 'Soup',
        'drinks': 'Drinks',
        'korean-healthy-tea': 'Korean Healthy Tea',
        'dim-sum': 'Dim Sum',
        'enter-category-name': 'Enter new category name',
        'preview': 'Preview',
        'no-image-uploaded': 'No image uploaded',
        'item-name-preview': 'Item Name',
        'item-description-preview': 'Item Description',
        'cancel': 'Cancel',
        'save': 'Save',
        'delete-item': 'Delete Item',
        'confirm-delete': 'Are you sure you want to delete this item?',
        'item-deleted': 'Item deleted',
        'item-saved': 'Item saved',
        'item-updated': 'Item updated'
    });
    
    // Debug: 驗證 en userMgmt 鍵是否成功註冊
    console.debug('[i18n] en check:',
      window.languageResources?.en?.['userMgmt.field.role'],
      window.languageResources?.en?.['userMgmt.role.admin'],
      window.languageResources?.en?.['userMgmt.role.user']);
    
    // 標記 en 就緒
    if (typeof window.markReady === 'function') {
      window.markReady('en');
    }
  }
  
  // 開始等待並註冊語言
  waitForRegisterLocale();
})();

// i18n 就緒事件：等 en 與 zh-TW 都 registerLocale 後觸發一次
// markReady 函數現在在 i18n-guard.js 中定義

// 語言代碼標準化和別名映射
const LANGUAGE_ALIASES = {
    'en': 'en',
    'en-US': 'en',
    'en_GB': 'en',
    'en-GB': 'en',
    'en_US': 'en',

    'zh': 'zh-TW',
    'zh-TW': 'zh-TW',
    'zh_Hant_TW': 'zh-TW',
    'zh-Hant-TW': 'zh-TW',
    'zh-Hant': 'zh-TW',
    'zh_TW': 'zh-TW'
};

function normalizeLang(code) {
    if (!code || typeof code !== 'string') return 'en';
    const c = code.trim();
    return LANGUAGE_ALIASES[c] || LANGUAGE_ALIASES[c.replace('_','-')] || 'en';
}

// 暴露到全局範圍供調試使用
window.normalizeLang = normalizeLang;

// 統一語言來源並同步到 <html lang>
function getLang() {
    const fromLS = localStorage.getItem('language') || localStorage.getItem('lang');
    const fromDoc = document.documentElement.lang;
    const fromI18n = (window.i18n && window.i18n.language);
    return normalizeLang(fromLS || fromI18n || fromDoc || 'en');
}

function setHtmlLang(lang) {
    const n = normalizeLang(lang);
    document.documentElement.lang = n;
    localStorage.setItem('language', n);
    localStorage.setItem('lang', n);
    if (window.i18n?.changeLanguage) window.i18n.changeLanguage(n);
}

// 修正 getText() 的取值與 fallback
const DEFAULT_LANG = 'en';
const FALLBACKS = ['en', 'zh-TW']; // 回退順序

function getDict(lang) {
    const n = normalizeLang(lang);
    return languageResources[n] || languageResources[DEFAULT_LANG] || {};
}

function getText(key) {
    const langNow = getLang();
    console.log(`getText(${key}) - 當前語言: ${langNow}`);
    
    // 每次即時讀取全局語言資源
    const res = window.languageResources;
    if (!res || typeof res !== 'object') {
        console.warn('[i18n] languageResources not loaded yet, returning key:', key);
        return key;
    }
    
    const lang = normalizeLang(langNow);
    if (res[lang] && key in res[lang]) {
        console.log(`getText(${key}) - 結果: ${res[lang][key]}`);
        return res[lang][key];
    }

    // 再依 fallback 取
    for (const fb of FALLBACKS) {
        if (res[fb] && key in res[fb]) {
            console.log(`使用 fallback 語言 ${fb}，結果: ${res[fb][key]}`);
            return res[fb][key];
        }
    }

    // 落底用 key 本身（方便排錯）
    console.warn('[i18n] missing key:', key, 'langNow=', langNow);
    return key;
}

// 全域翻譯套用函數
function applyTranslations(root = document) {
    const lm = window.languageManager;
    if (!lm) {
        console.warn('[i18n] languageManager not available');
        return;
    }
    
    console.log('[i18n] applyTranslations called on root:', root);
    
    // 處理文字內容
    root.querySelectorAll('[data-lang]').forEach(el => {
        const k = el.getAttribute('data-lang');
        const text = lm.getText(k);
        el.textContent = text;
        console.debug('[i18n] set textContent for', k, ':', text);
    });
    
    // 處理 placeholder
    root.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const k = el.getAttribute('data-lang-placeholder');
        const text = lm.getText(k);
        el.setAttribute('placeholder', text);
        console.debug('[i18n] set placeholder for', k, ':', text);
    });
    
    // 處理 option 文字
    root.querySelectorAll('option[data-lang]').forEach(el => {
        const k = el.getAttribute('data-lang');
        const text = lm.getText(k);
        el.textContent = text;
        console.debug('[i18n] set option text for', k, ':', text);
    });
    
    // 處理 title
    root.querySelectorAll('[data-lang-title]').forEach(el => {
        const k = el.getAttribute('data-lang-title');
        const text = lm.getText(k);
        el.setAttribute('title', text);
        console.debug('[i18n] set title for', k, ':', text);
    });
    
    // 處理 tooltip
    root.querySelectorAll('[data-lang-tooltip]').forEach(el => {
        const k = el.getAttribute('data-lang-tooltip');
        const text = lm.getText(k);
        el.setAttribute('data-tooltip', text);
        console.debug('[i18n] set tooltip for', k, ':', text);
    });
    
    // 處理 aria-label
    root.querySelectorAll('[data-lang-aria-label]').forEach(el => {
        const k = el.getAttribute('data-lang-aria-label');
        const text = lm.getText(k);
        el.setAttribute('aria-label', text);
        console.debug('[i18n] set aria-label for', k, ':', text);
    });
    
    // 處理 value
    root.querySelectorAll('[data-lang-value]').forEach(el => {
        const k = el.getAttribute('data-lang-value');
        const text = lm.getText(k);
        el.setAttribute('value', text);
        console.debug('[i18n] set value for', k, ':', text);
    });
}

// 確保 applyTranslations 暴露到全局範圍
window.applyTranslations = window.applyTranslations || applyTranslations;

function reapplyUserManagement() {
    const root = document.querySelector('#user-management-section');
    if (!root) {
        console.warn('[i18n] User Management section not found');
        return;
    }

    // 先記住目前選中值
    const sel = root.querySelector('#user-role');
    const selectedValue = sel?.value;

    console.debug('[i18n] reapplyUserManagement - selectedValue:', selectedValue);

    // 套用翻譯
    applyTranslations(root);

    // 再保險更新 option（有些框架會覆寫）
    if (sel) {
        sel.querySelectorAll('option[data-lang]').forEach(opt => {
            const key = opt.getAttribute('data-lang');
            if (key) {
                const text = window.languageManager.getText(key);
                opt.textContent = text;
                console.debug('[i18n] reapply option text for', key, ':', text);
            }
        });
        
        // 還原選中值
        if (selectedValue != null) {
            sel.value = selectedValue;
            console.debug('[i18n] restored selected value:', selectedValue);
        }
    }
}

// 確保 reapplyUserManagement 暴露到全局範圍
window.reapplyUserManagement = window.reapplyUserManagement || reapplyUserManagement;

// DOM 變動監聽（處理晚到的渲染覆蓋）
(function mountUmObserver(){
    const root = document.querySelector('#user-management-section');
    if (!root || window.__umObserver) return;

    let timer = null;
    window.__umObserver = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            console.debug('[i18n] DOM mutation detected, reapplying translations');
            reapplyUserManagement();
        }, 50);
    });
    
    window.__umObserver.observe(root, {
        childList: true, 
        subtree: true, 
        characterData: true,
        attributes: true,
        attributeFilter: ['data-lang']
    });
    
    console.debug('[i18n] User Management DOM observer mounted');
})();

// 語言切換功能
class LanguageManager {
    constructor() {
        // 使用 bootLang 啟動，避免閃爍
        const boot = (window.__I18N__ && window.__I18N__.bootLang) || getLang();
        this.currentLanguage = boot;
        // 初始化資源字典
        this.resources = { en: {}, 'zh-TW': {} };
        console.log('LanguageManager 初始化，當前語言:', this.currentLanguage);
        console.log('bootLang:', window.__I18N__?.bootLang);
        console.log('localStorage 中的語言:', localStorage.getItem('language'));
        console.debug('[i18n] LanguageManager ready');
        this.init();
    }
    
    getText(key) {
        console.debug('[i18n] getText', { key, langNow: this.currentLanguage });
        
        const lang = normalizeLang(this.currentLanguage);
        console.debug('[i18n] normalized lang:', lang, 'from:', this.currentLanguage);
        
        // 優先讀取當前語言的資源
        if (this.resources[lang] && key in this.resources[lang]) {
            console.debug('[i18n] getText found in', lang, ':', this.resources[lang][key]);
            return this.resources[lang][key];
        }
        
        // Fallback 到 en
        if (this.resources['en'] && key in this.resources['en']) {
            console.warn('[i18n] getText fallback to en:', this.resources['en'][key], '(original lang:', lang, ')');
            return this.resources['en'][key];
        }
        
        console.warn('[i18n] missing key:', key, 'lang=', lang, 'available langs:', Object.keys(this.resources));
        return key;
    }
    
    setLanguage(lang) {
        console.debug('[i18n] setLanguage input=', lang);
        console.debug('[i18n] normalized=', normalizeLang(lang));
        console.debug('[i18n] currentLanguage(before)=', this.currentLanguage);
        
        const n = normalizeLang(lang);
        setHtmlLang(n);
        this.currentLanguage = n;
        
        console.debug('[i18n] currentLanguage(after)=', this.currentLanguage);
        console.debug('[i18n] document.documentElement.lang=', document.documentElement.lang);
        console.debug('[i18n] localStorage.language=', localStorage.getItem('language'));
        
        this.updateLanguage();
        document.dispatchEvent(new Event('languageChanged'));
        console.log('語言切換事件已觸發:', n);
    }
    
    init() {
        this.updateLanguage();
        this.bindEvents();
        this.bindUserManagementEvents();
        
        // 健康檢查
        this.sanityCheckI18n();
    }
    
    sanityCheckI18n() {
        const res = window.languageResources;
        if (!res) {
            console.warn('[i18n] languageResources not available for sanity check');
            return;
        }
        
        const keys = Object.keys(res);
        console.debug('[i18n] available resource keys:', keys);
        console.debug('[i18n] current normalized lang:', getLang());

        // 檢查幾個關鍵鍵值
        const probeKeys = ['role-admin', 'role-user', 'user-settings'];
        const report = {};
        ['en','zh-TW'].forEach(L => {
            report[L] = {};
            probeKeys.forEach(k => {
                report[L][k] = (res[L]?.[k]);
            });
        });
        console.table(report);
        
        // 驗證關鍵翻譯
        console.log('驗證 role-admin 翻譯:');
        console.log('  en:', res.en?.['role-admin']);
        console.log('  zh-TW:', res['zh-TW']?.['role-admin']);
    }
    
    bindUserManagementEvents() {
        // 監聽語言切換事件，專門針對 User Management 頁面
        window.addEventListener('languageChanged', () => {
            console.log('語言切換事件觸發，更新 User Management 頁面');
            this.applyTranslationsToUserManagement();
        });
        
        // 監聽頁面切換事件，當進入 User Management 頁面時重新套用翻譯
        document.addEventListener('click', (event) => {
            const target = event.target.closest('[data-page="user-management"]');
            if (target) {
                console.log('進入 User Management 頁面，重新套用翻譯');
                setTimeout(() => {
                    this.applyTranslationsToUserManagement();
                }, 100);
            }
        });
    }
    
    
    updateLanguage(root = document) {
        console.log('更新語言到:', this.currentLanguage);
        console.log('找到的元素數量:', root.querySelectorAll('[data-lang]').length);
        
        // 使用全域的翻譯套用函數
        applyTranslations(root);
        
        // 特殊處理語言按鈕：在英文介面顯示中文，在中文介面顯示英文
        this.updateLanguageButton();
    }
    
    // 專門針對 User Management 頁面的翻譯函數
    applyTranslationsToUserManagement() {
        const root = document.querySelector('#user-management-section') || document;
        console.debug('[i18n] applying on User Management:', {
            lang: this.currentLanguage,
            root: document.querySelector('#user-management-section') ? '#user-management-section' : 'document',
            counts: {
                text: root.querySelectorAll('[data-lang]').length,
                ph: root.querySelectorAll('[data-lang-placeholder]').length,
                title: root.querySelectorAll('[data-lang-title]').length,
                tooltip: root.querySelectorAll('[data-lang-tooltip]').length,
                aria: root.querySelectorAll('[data-lang-aria-label]').length,
                value: root.querySelectorAll('[data-lang-value]').length,
                option: root.querySelectorAll('option[data-lang]').length,
            }
        });
        this.updateLanguage(root);
    }
    
    updateLanguageButton() {
        // 特殊處理語言按鈕：在中文頁面顯示「English」，在英文頁面顯示「中文」
        const languageButton = document.querySelector('[data-lang="language"]');
        if (languageButton) {
            if (this.currentLanguage === 'en') {
                // 英文頁面顯示「中文」（讓用戶知道可以切換到中文）
                languageButton.textContent = '中文';
            } else {
                // 中文頁面顯示「English」（讓用戶知道可以切換到英文）
                languageButton.textContent = 'English';
            }
        }
    }
    
    bindEvents() {
        // 綁定語言切換按鈕事件
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-lang-switch]')) {
                const lang = e.target.getAttribute('data-lang-switch');
                this.setLanguage(lang);
            }
        });
    }
}

// 確保語言切換事件一定重套
document.removeEventListener('languageChanged', window.__umLangHandler || (()=>{}));
window.__umLangHandler = () => {
    console.debug('[i18n] languageChanged event triggered, reapplying User Management');
    reapplyUserManagement();
};
document.addEventListener('languageChanged', window.__umLangHandler);

// 頁面載入時的重套用
window.addEventListener('DOMContentLoaded', () => {
    if (location.pathname.includes('user-management')) {
        console.debug('[i18n] DOMContentLoaded, reapplying User Management');
        reapplyUserManagement();
    }
});

// 讓外面可以檢查 class 是否備妥
window.LanguageManager = LanguageManager;

// 實例化 LanguageManager 並設置 reference
if (!window.languageManager) {
  window.languageManager = new LanguageManager();
  // 讓 window.languageResources 成為 LanguageManager.resources 的 reference
  window.languageResources = window.languageManager.resources;
  console.debug('[i18n] LanguageManager instantiated and window.languageResources set as reference');
}
console.debug('[i18n] LanguageManager class ready');

// 額外的保險措施：在 window.onload 時再次更新
window.addEventListener('load', () => {
    console.log('Window 完全載入，再次更新語言');
    if (window.languageManager) {
            window.languageManager.updateLanguage();
    }
});

// User Management 頁面事件監聽
function reapplyUserManagement(){
  console.log('[i18n] reapplyUserManagement called');
  const root = document.querySelector('#user-management-section') || document;
  console.log('[i18n] User Management root found:', root);
  if (window.languageManager) {
    window.languageManager.applyTranslationsToUserManagement();
} else {
    console.warn('[i18n] languageManager not available');
  }
}

// 重複的事件監聽器已移除，統一使用上面的處理

// 語言資源已通過 registerLocale 註冊到全局作用域
console.log('語言資源已註冊到全局作用域');

// window.languageResources 已在上面設置為 LanguageManager.resources 的 reference

// 修復：一次性補註冊 userMgmt 三個鍵
if (typeof window.registerLocale === 'function') {
  // repair: zh-TW
  window.registerLocale('zh-TW', {
    'userMgmt.field.role': '角色',
    'userMgmt.role.admin': '管理員',
    'userMgmt.role.user' : '用戶',
  });

  // repair: en
  window.registerLocale('en', {
    'userMgmt.field.role': 'Role',
    'userMgmt.role.admin': 'Administrator',
    'userMgmt.role.user' : 'User',
  });

  console.debug('[i18n] repair: userMgmt keys registered');
  
  // 修復後立即重套 UM 頁
  if (typeof window.reapplyUserManagement === 'function') {
    setTimeout(() => {
      window.reapplyUserManagement();
      console.debug('[i18n] repair: User Management reapplied');
    }, 100);
  }
}

// 修改 registerLocale 以使用 LanguageManager.resources
if (typeof window.registerLocale === 'function') {
  const originalRegisterLocale = window.registerLocale;
  window.registerLocale = function(lang, obj) {
    // 調用原始的 registerLocale 邏輯
    originalRegisterLocale(lang, obj);
    
    // 同時寫入 LanguageManager.resources
    if (window.languageManager && window.languageManager.resources) {
      if (!window.languageManager.resources[lang]) {
        window.languageManager.resources[lang] = {};
      }
      
      for (const [key, value] of Object.entries(obj || {})) {
        if (window.languageManager.resources[lang][key]) {
          console.warn('[i18n] Key already exists in LanguageManager.resources, skipping:', key);
          continue;
        }
        window.languageManager.resources[lang][key] = value;
        console.debug('[i18n] Added to LanguageManager.resources:', lang, key, value);
      }
    }
  };
}
