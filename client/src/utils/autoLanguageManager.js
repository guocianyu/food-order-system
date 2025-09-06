// React 自動語言切換管理器
import { useEffect, useRef } from 'react';

class ReactAutoLanguageManager {
    constructor() {
        this.translationCache = new Map();
        this.autoDetectedElements = new Set();
        this.observers = new Map();
        this.isInitialized = false;
    }

    // 初始化自動語言切換
    init() {
        if (this.isInitialized) return;
        
        console.log('初始化 React 自動語言切換管理器...');
        
        // 監聽語言切換事件
        this.bindLanguageChangeEvents();
        
        this.isInitialized = true;
        console.log('React 自動語言切換管理器初始化完成');
    }

    // 綁定語言切換事件
    bindLanguageChangeEvents() {
        window.addEventListener('languageChanged', (event) => {
            this.updateAutoTranslatedElements(event.detail.language);
        });
    }

    // 更新自動翻譯的元素
    updateAutoTranslatedElements(language) {
        console.log(`更新 React 自動翻譯元素到語言: ${language}`);
        
        this.autoDetectedElements.forEach(element => {
            const originalText = element.getAttribute('data-original-text');
            const translationKey = element.getAttribute('data-lang');
            
            if (originalText && translationKey) {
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
        
        if (window.languageResources && window.languageResources[language]) {
            // 嘗試直接匹配
            translatedText = window.languageResources[language][originalText];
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
        if (language === 'zh-TW') {
            return text; // 原文就是中文
        }

        // 簡單的翻譯映射表
        const translationMap = {
            'zh-TW': {
                '飯捲男子김밥남자': 'Kimbap Man 김밥남자',
                '購物車': 'Shopping Cart',
                '管理員登入': 'Admin Login',
                '菜單': 'Menu',
                '結帳': 'Checkout',
                '訂單確認': 'Order Confirmation',
                '載入中...': 'Loading...',
                '儲存': 'Save',
                '取消': 'Cancel',
                '編輯': 'Edit',
                '刪除': 'Delete',
                '新增': 'Add',
                '搜尋': 'Search',
                '篩選': 'Filter',
                '狀態': 'Status',
                '啟用': 'Active',
                '停用': 'Inactive',
                '今天': 'Today',
                '明天': 'Tomorrow',
                '取餐時間': 'Pickup Time',
                '早餐時段': 'Breakfast Period',
                '晚餐時段': 'Dinner Period',
                '今日可預訂（當天取餐）': 'Available today (same-day pickup)',
                '明日可預訂（隔天取餐）': 'Available tomorrow (next-day pickup)',
                '暫時關閉': 'Temporarily Closed',
                '重新啟用': 'Re-enable'
            },
            'en': {
                'Kimbap Man 김밥남자': '飯捲男子김밥남자',
                'Shopping Cart': '購物車',
                'Admin Login': '管理員登入',
                'Menu': '菜單',
                'Checkout': '結帳',
                'Order Confirmation': '訂單確認',
                'Loading...': '載入中...',
                'Save': '儲存',
                'Cancel': '取消',
                'Edit': '編輯',
                'Delete': '刪除',
                'Add': '新增',
                'Search': '搜尋',
                'Filter': '篩選',
                'Status': '狀態',
                'Active': '啟用',
                'Inactive': '停用',
                'Today': '今天',
                'Tomorrow': '明天',
                'Pickup Time': '取餐時間',
                'Breakfast Period': '早餐時段',
                'Dinner Period': '晚餐時段',
                'Available today (same-day pickup)': '今日可預訂（當天取餐）',
                'Available tomorrow (next-day pickup)': '明日可預訂（隔天取餐）',
                'Temporarily Closed': '暫時關閉',
                'Re-enable': '重新啟用'
            }
        };

        return translationMap[language]?.[text] || text;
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
const reactAutoLanguageManager = new ReactAutoLanguageManager();

// React Hook for auto language management
export const useAutoLanguage = () => {
    const managerRef = useRef(reactAutoLanguageManager);

    useEffect(() => {
        managerRef.current.init();
        
        return () => {
            // 清理邏輯（如果需要）
        };
    }, []);

    return {
        getStats: () => managerRef.current.getStats(),
        addTranslationRule: (originalText, translations) => 
            managerRef.current.addTranslationRule(originalText, translations)
    };
};

export default reactAutoLanguageManager;
