// 語言引導腳本 - 只做語言決定，不觸發 setLanguage
(function bootstrapLang(){
  const saved = localStorage.getItem('language') || document.documentElement.getAttribute('lang') || 'en';
  const map = {'en':'en','en-US':'en','en_GB':'en','zh':'zh-TW','zh-TW':'zh-TW','zh_TW':'zh-TW','zh-Hant':'zh-TW','zh-Hant-TW':'zh-TW'};
  const norm = map[saved] || map[saved?.replace('_','-')] || 'en';
  
  document.documentElement.lang = norm;
  window.__I18N__ = window.__I18N__ || {};
  window.__I18N__.bootLang = norm;
  document.documentElement.setAttribute('data-i18n-ready','false');
  
  console.debug('[i18n] bootstrapLang lang =', norm);
  
  // Fallback：2 秒內沒等到 i18nReady，仍然啟動
  setTimeout(function(){
    if (document.documentElement.getAttribute('data-i18n-ready') !== 'true') {
      document.dispatchEvent(new Event('i18nReady'));
      console.warn('[i18n] Fallback i18nReady dispatched');
    }
  }, 2000);
})();
