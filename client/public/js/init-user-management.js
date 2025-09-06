// 首次渲染/頁面初始化 - 等 i18nReady 與 LanguageManager 準備好才跑
(function initUM(){
  function ready(){ 
    return window.LanguageManager 
        && window.__I18N__?.registered?.has('en') 
        && window.__I18N__?.registered?.has('zh-TW'); 
  }

  function start(){
    if (!window.languageManager) {
      window.languageManager = new window.LanguageManager();
      console.debug('[i18n] LanguageManager instance ready');
    }
    // 強制先設為 bootLang 再 apply
    window.languageManager.setLanguage(window.__I18N__.bootLang);
    const root = document.querySelector('#user-management-section') || document;
    if (typeof window.reapplyUserManagement === 'function') {
      window.reapplyUserManagement();
    } else if (typeof window.applyTranslations === 'function') {
      window.applyTranslations(root);
    }
    
    // 保險：確保解除隱藏與二次套用
    document.documentElement.setAttribute('data-i18n-ready','true');
    const um = document.getElementById('user-management-section');
    if (um) {
      um.removeAttribute('hidden');
      um.style.visibility = 'visible';
    }
    if (typeof window.applyTranslations === 'function') {
      window.applyTranslations(um || document);
    }
    console.debug('[i18n] UM shown & translations re-applied');
    
    // 詳細 debug 輸出
    console.debug('[i18n] bootLang =', window.__I18N__?.bootLang,
                  'current =', window.languageManager?.currentLanguage,
                  'zhTW.admin =', window.languageResources?.['zh-TW']?.['userMgmt.role.admin']);
  }

  function wait(){ ready() ? start() : setTimeout(wait, 30); }

  // 確保只在 i18nReady 後才啟動
  document.addEventListener('i18nReady', wait, {once:true});

  // 之後語言切換就重套
  document.addEventListener('languageChanged', ()=>{
    const root = document.querySelector('#user-management-section') || document;
    if (typeof window.reapplyUserManagement === 'function') window.reapplyUserManagement();
    else if (typeof window.applyTranslations === 'function') window.applyTranslations(root);
  });
})();
