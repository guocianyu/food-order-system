// 自定義 message 包裝器，支持語言切換
import { message as antdMessage } from 'antd';
import { useLanguage } from './languageResources';

// 創建一個全局的 message 實例
let globalGetText = null;

// 設置全局的 getText 函數
export const setGlobalGetText = (getTextFn) => {
  globalGetText = getTextFn;
};

// 自定義 message 包裝器
export const message = {
  success: (content, duration = 3) => {
    const translatedContent = globalGetText ? globalGetText(content) : content;
    return antdMessage.success(translatedContent, duration);
  },
  
  error: (content, duration = 3) => {
    const translatedContent = globalGetText ? globalGetText(content) : content;
    return antdMessage.error(translatedContent, duration);
  },
  
  warning: (content, duration = 3) => {
    const translatedContent = globalGetText ? globalGetText(content) : content;
    return antdMessage.warning(translatedContent, duration);
  },
  
  info: (content, duration = 3) => {
    const translatedContent = globalGetText ? globalGetText(content) : content;
    return antdMessage.info(translatedContent, duration);
  },
  
  loading: (content, duration = 0) => {
    const translatedContent = globalGetText ? globalGetText(content) : content;
    return antdMessage.loading(translatedContent, duration);
  }
};

// Hook 版本的 message，自動使用當前的語言
export const useMessage = () => {
  const { getText } = useLanguage();
  
  return {
    success: (content, duration = 3) => {
      return antdMessage.success(getText(content), duration);
    },
    
    error: (content, duration = 3) => {
      return antdMessage.error(getText(content), duration);
    },
    
    warning: (content, duration = 3) => {
      return antdMessage.warning(getText(content), duration);
    },
    
    info: (content, duration = 3) => {
      return antdMessage.info(getText(content), duration);
    },
    
    loading: (content, duration = 0) => {
      return antdMessage.loading(getText(content), duration);
    }
  };
};

export default message;
