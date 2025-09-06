// 快速排錯腳本 - 檢查三個關鍵值
function debugI18n() {
    console.log('=== i18n 快速排錯 ===');
    
    // 1. 檢查 currentLanguage
    const currentLang = window.languageManager?.currentLanguage;
    console.log('1. currentLanguage:', currentLang);
    
    // 2. 檢查 zh-TW 字典中的鍵值
    const zhTWRole = window.languageResources?.['zh-TW']?.['userMgmt.field.role'];
    console.log('2. zh-TW userMgmt.field.role:', zhTWRole);
    
    // 3. 檢查 getText 結果
    const getTextResult = window.languageManager?.getText('userMgmt.field.role');
    console.log('3. getText result:', getTextResult);
    
    // 額外檢查
    console.log('4. languageResources 結構:', window.languageResources);
    console.log('5. languageManager 物件:', window.languageManager);
    console.log('6. __I18N__ 狀態:', window.__I18N__);
    
    // 檢查 normalizeLang 函數
    if (typeof window.normalizeLang === 'function') {
        console.log('7. normalizeLang("zh-TW"):', window.normalizeLang('zh-TW'));
        console.log('8. normalizeLang("zh"):', window.normalizeLang('zh'));
    }
    
    return {
        currentLang,
        zhTWRole,
        getTextResult
    };
}

// 自動執行排錯
if (typeof window !== 'undefined') {
    window.debugI18n = debugI18n;
    
    // 如果頁面已載入，立即執行
    if (document.readyState === 'complete') {
        setTimeout(debugI18n, 1000);
    } else {
        window.addEventListener('load', () => {
            setTimeout(debugI18n, 1000);
        });
    }
}
