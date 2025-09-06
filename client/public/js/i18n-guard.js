// i18n 守門員 - 必須在所有 script 之前載入
(function(){
  // 保證全域命名空間存在
  window.__I18N__ = window.__I18N__ || {};
  window.__I18N__.registered = window.__I18N__.registered || new Set();
  
  // 單例容器
  const store = { en:{}, 'zh-TW':{} };

  // 只合併，不覆蓋既有值；同時做內容健檢（避免 en 放中文、zh-TW 放英文）
  const looksCJK = s => /[\u4e00-\u9fff]/.test(String(s||''));

  // 追蹤工具
  function __trace(msg, lang, obj) {
    const st = (new Error()).stack?.split('\n').slice(2,7).join('\n') || '';
    const pick = k => obj && obj[k];
    console.warn('[i18n][trace]', msg, { lang,
      'userMgmt.field.role': pick('userMgmt.field.role'),
      'userMgmt.role.admin': pick('userMgmt.role.admin'),
      'userMgmt.role.user' : pick('userMgmt.role.user'),
    }, '\n', st);
  }

  // 對外註冊 API（語系檔一律呼叫這個）
  window.registerLocale = function(lang, obj){
    if (!store[lang]) store[lang] = {};
    
    // 追蹤誰在寫
    __trace('registerLocale called', lang, obj);
    
    // 追蹤誰寫入
    console.group('[i18n] registerLocale', lang);
    console.table(Object.keys(obj||{}).slice(0,10));
    console.trace();
    console.groupEnd();

    // 防止 zh-TW 被英文覆蓋 / en 被中文覆蓋（只警告並忽略）
    const enWords = /Role|Administrator|User/;
    const zhWords = /角色|管理員|用戶/;

    ['userMgmt.field.role','userMgmt.role.admin','userMgmt.role.user'].forEach(k => {
      if (!obj) return;
      const v = obj[k];
      if (v == null) return;

      if (lang === 'zh-TW' && enWords.test(String(v))) {
        console.warn('[i18n] BLOCK write: EN text into zh-TW for', k, '->', v);
        delete obj[k]; // 忽略這筆
      }
      if (lang === 'en' && zhWords.test(String(v))) {
        console.warn('[i18n] BLOCK write: ZH text into EN for', k, '->', v);
        delete obj[k];
      }
    });

    // 安全合併：允許覆蓋空值/錯語言值，不寫入空值
    function isZh(v){ return /[一-龥]/.test(String(v||'')); }
    function isEnRoleWords(v){ return /^(Role|Administrator|User)$/.test(String(v||'')); }
    function isZhRoleWords(v){ return /^(角色|管理員|用戶)$/.test(String(v||'')); }

    for (const [k, vRaw] of Object.entries(obj || {})) {
      // 1) 不寫入空值
      if (vRaw == null) continue;
      const v = typeof vRaw === 'string' ? vRaw.trim() : vRaw;
      if (v === '') continue;

      // 2) 阻擋錯語言值（只忽略這筆，不要把 undefined 寫進 store）
      if (lang === 'zh-TW' && isEnRoleWords(v)) continue;
      if (lang === 'en'    && isZhRoleWords(v)) continue;

      const cur = store[lang][k];

      // 3) 允許覆蓋「空/未定義/錯語言」的舊值
      const curIsEmpty = (cur == null || cur === '');
      const curWrongLang =
          (lang === 'zh-TW' && isEnRoleWords(cur)) ||
          (lang === 'en'    && isZhRoleWords(cur));

      if (curIsEmpty || curWrongLang) {
        store[lang][k] = v;
        console.debug('[i18n] updated', lang, k, ':', cur, '->', v);
      }
      // 如果既有值是正常的，就保持不動
    }
  };

  // 將 window.languageResources 做成唯讀代理：禁止整包覆蓋，只能讀
  window.languageResources = new Proxy(store, {
    set(){ console.error('[i18n] Direct assignment to languageResources is blocked. Use registerLocale(lang, obj).'); return false; },
    defineProperty(){ return false; },
    deleteProperty(){ return false; }
  });

  // markReady 函數
  function markReady(lang){
    window.__I18N__ = window.__I18N__ || {};
    if (!window.__I18N__.registered) window.__I18N__.registered = new Set();
    window.__I18N__.registered.add(lang);
    console.debug('[i18n] markReady', lang, 'registered:', Array.from(window.__I18N__.registered));
    if (window.__I18N__.registered.has('en') && window.__I18N__.registered.has('zh-TW')) {
      document.dispatchEvent(new Event('i18nReady'));
      console.debug('[i18n] i18nReady event dispatched');
    }
  }
  window.markReady = markReady; // 給語系檔呼叫

  // 方便調試
  window.__dumpLocales = () => ({ en: {...store.en}, 'zh-TW': {...store['zh-TW']} });
  
  console.debug('[i18n] i18n-guard loaded');
})();
