// 自動語言切換管理器
class AutoLanguageManager {
    constructor() {
        this.translationCache = new Map();
        this.autoDetectedElements = new Set();
        this.isInitialized = false;
    }

    // 初始化自動語言切換
    init() {
        if (this.isInitialized) return;
        
        console.log('初始化自動語言切換管理器...');
        
        // 0. 清理之前的自動翻譯標記
        this.cleanupAutoTranslations();
        
        // 1. 自動檢測現有文本
        this.autoDetectTextElements();
        
        // 2. 監聽動態內容變化
        this.observeDynamicContent();
        
        // 3. 監聽語言切換事件
        this.bindLanguageChangeEvents();
        
        this.isInitialized = true;
        console.log('自動語言切換管理器初始化完成');
    }
    
    // 清理之前的自動翻譯標記
    cleanupAutoTranslations() {
        const autoElements = document.querySelectorAll('[data-auto-translated="true"]');
        autoElements.forEach(element => {
            // 恢復原始文本
            const originalText = element.getAttribute('data-original-text');
            if (originalText) {
                element.textContent = originalText;
            }
            // 移除自動翻譯標記
            element.removeAttribute('data-auto-translated');
            element.removeAttribute('data-original-text');
        });
        this.autoDetectedElements.clear();
        console.log(`清理了 ${autoElements.length} 個自動翻譯標記`);
    }

    // 自動檢測包含中文文本的元素
    autoDetectTextElements() {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: (node) => {
                    // 只處理文本節點，且不包含在已標記的元素中
                    if (node.parentElement && 
                        !node.parentElement.hasAttribute('data-lang') &&
                        !node.parentElement.hasAttribute('data-auto-translated') &&
                        /[\u4e00-\u9fff]/.test(node.textContent.trim()) &&
                        node.textContent.trim().length > 0) {
                        return NodeFilter.FILTER_ACCEPT;
                    }
                    return NodeFilter.FILTER_SKIP;
                }
            }
        );

        let node;
        while (node = walker.nextNode()) {
            this.markElementForTranslation(node.parentElement, node.textContent.trim());
        }
    }

    // 標記元素需要翻譯
    markElementForTranslation(element, originalText) {
        if (element.hasAttribute('data-auto-translated')) return;
        
        // 跳過已經有手動翻譯標記的元素
        if (element.hasAttribute('data-lang')) return;
        
        // 跳過某些不需要翻譯的元素
        if (this.shouldSkipElement(element)) return;
        
        // 不設置 data-lang 屬性，而是直接存儲原始文本
        element.setAttribute('data-auto-translated', 'true');
        element.setAttribute('data-original-text', originalText);
        
        this.autoDetectedElements.add(element);
        
        console.log(`自動標記翻譯元素: "${originalText}"`);
    }

    // 注意：不再需要生成翻譯鍵，直接使用原始文本進行翻譯

    // 判斷是否應該跳過某個元素
    shouldSkipElement(element) {
        // 跳過腳本、樣式、註釋等
        if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(element.tagName)) return true;
        
        // 跳過已經有 data-lang 屬性的元素
        if (element.hasAttribute('data-lang')) return true;
        
        // 跳過輸入框、按鈕等交互元素（除非明確需要翻譯）
        if (['INPUT', 'BUTTON', 'TEXTAREA'].includes(element.tagName)) return true;
        
        // 跳過包含圖標或特殊符號的元素
        if (element.querySelector('svg, i[class*="icon"], .icon')) return true;
        
        // 跳過包含數字、特殊字符的文本
        const text = element.textContent.trim();
        if (/^[\d\s\-_\.]+$/.test(text)) return true; // 純數字或特殊字符
        if (text.length < 2) return true; // 太短的文本
        if (text.length > 50) return true; // 太長的文本（可能是動態內容）
        
        // 跳過包含特殊字符的文本
        if (/[<>{}[\]()]/.test(text)) return true;
        
        return false;
    }

    // 監聽動態內容變化
    observeDynamicContent() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            this.autoDetectTextElements();
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // 綁定語言切換事件
    bindLanguageChangeEvents() {
        // 監聽語言切換事件
        window.addEventListener('languageChanged', (event) => {
            this.updateAutoTranslatedElements(event.detail.language);
        });
    }

    // 更新自動翻譯的元素
    updateAutoTranslatedElements(language) {
        console.log(`更新自動翻譯元素到語言: ${language}`);
        
        this.autoDetectedElements.forEach(element => {
            const originalText = element.getAttribute('data-original-text');
            
            if (originalText) {
                const translatedText = this.getTranslation(originalText, language);
                if (translatedText && translatedText !== originalText) {
                    element.textContent = translatedText;
                }
            }
        });
    }

    // 獲取翻譯文本
    getTranslation(originalText, language) {
        // 首先檢查緩存
        const cacheKey = `${originalText}-${language}`;
        if (this.translationCache.has(cacheKey)) {
            return this.translationCache.get(cacheKey);
        }

        // 嘗試從語言資源中獲取翻譯
        let translatedText = null;
        
        if (window.languageManager && window.languageManager.getText) {
            // 嘗試直接匹配
            translatedText = window.languageManager.getText(originalText);
        }

        // 如果沒有找到，嘗試智能匹配
        if (!translatedText || translatedText === originalText) {
            translatedText = this.smartTranslate(originalText, language);
        }

        // 緩存結果
        this.translationCache.set(cacheKey, translatedText);
        
        return translatedText;
    }

    // 智能翻譯（基於規則和模式匹配）
    smartTranslate(text, language) {
        if (language === 'en') {
            return text; // 原文就是英文
        }

        // 擴展的翻譯映射表
        const translationMap = {
            'zh-TW': {
                '儀表板': 'Dashboard',
                '訂單管理': 'Order Management',
                '菜單管理': 'Menu Management',
                '客戶管理': 'Customer Management',
                '首頁管理': 'Store Management',
                '預訂/取餐時段': 'Booking/Pickup Slots',
                '用戶管理': 'User Management',
                '登出': 'Logout',
                '訂單後台系統': 'Order Management System',
                '前往前台': 'Go to Frontend',
                '語言': 'Language',
                '繁體中文': 'Traditional Chinese',
                'English': 'English',
                '今日預定總捲數': 'Today\'s Total Orders',
                '明日預定總捲數': 'Tomorrow\'s Total Orders',
                '指定日期預定總捲數': 'Specific Date Orders',
                '點擊查看詳細訂單': 'Click to view detailed orders',
                '今日總覽': 'Today\'s Overview',
                '出餐時段': 'Time Slots',
                '複製成文字': 'Copy as Text',
                '複製為文字': 'Copy as text',
                '歷史訂單': 'Order History',
                '全部歷史': 'All History',
                '全部狀態': 'All Status',
                '日期範圍': 'Date Range',
                '狀態篩選': 'Status Filter',
                '訂單編號': 'Order Number',
                '客戶姓名': 'Customer Name',
                '取餐時段': 'Pickup Time',
                '訂單內容': 'Order Content',
                '總金額': 'Total Amount',
                '狀態': 'Status',
                '下單日期': 'Order Date',
                '操作': 'Actions',
                '已確認': 'Confirmed',
                '待確認': 'Pending',
                '已完成': 'Completed',
                '已取消': 'Cancelled',
                '確認': 'Confirm',
                '取消': 'Cancel',
                '關閉': 'Close'
            },
            'en': {
                'Dashboard': '儀表板',
                'Order Management': '訂單管理',
                'Menu Management': '菜單管理',
                'Customer Management': '客戶管理',
                'Store Management': '首頁管理',
                'Booking/Pickup Slots': '預訂/取餐時段',
                'User Management': '用戶管理',
                'Logout': '登出',
                'Order Management System': '訂單後台系統',
                'Go to Frontend': '前往前台',
                'Language': '語言',
                'Traditional Chinese': '繁體中文',
                'English': 'English',
                'Today\'s Total Orders': '今日預定總捲數',
                'Tomorrow\'s Total Orders': '明日預定總捲數',
                'Specific Date Orders': '指定日期預定總捲數',
                'Click to view detailed orders': '點擊查看詳細訂單',
                'Today\'s Overview': '今日總覽',
                'Time Slots': '出餐時段',
                'Copy as Text': '複製成文字',
                'Copy as text': '複製為文字',
                'Order History': '歷史訂單',
                'All History': '全部歷史',
                'All Status': '全部狀態',
                'Date Range': '日期範圍',
                'Status Filter': '狀態篩選',
                'Order Number': '訂單編號',
                'Customer Name': '客戶姓名',
                'Pickup Time': '取餐時段',
                'Order Content': '訂單內容',
                'Total Amount': '總金額',
                'Status': '狀態',
                'Order Date': '下單日期',
                'Actions': '操作',
                'Confirmed': '已確認',
                'Pending': '待確認',
                'Completed': '已完成',
                'Cancelled': '已取消',
                'Confirm': '確認',
                'Cancel': '取消',
                'Close': '關閉'
            }
        };

        return translationMap[language]?.[text] || text;
    }

    // 手動添加翻譯規則
    addTranslationRule(originalText, translations) {
        // 可以動態添加翻譯規則
        console.log('添加翻譯規則:', originalText, translations);
    }

    // 獲取統計信息
    getStats() {
        return {
            totalAutoDetected: this.autoDetectedElements.size,
            cacheSize: this.translationCache.size,
            isInitialized: this.isInitialized
        };
    }
}

// 創建全局實例
window.autoLanguageManager = new AutoLanguageManager();

// 添加手動重置功能
window.resetAutoLanguage = function() {
    console.log('手動重置自動語言切換管理器...');
    window.autoLanguageManager.cleanupAutoTranslations();
    window.autoLanguageManager.isInitialized = false;
    window.autoLanguageManager.init();
};

// 在 DOM 載入完成後初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.autoLanguageManager.init();
    });
} else {
    window.autoLanguageManager.init();
}
