import React, { useState, useEffect } from 'react';
import { Button, Dropdown, Menu } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // 從 localStorage 讀取語言設置
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    // 監聽語言變化事件
    const handleLanguageChanged = (event) => {
      setCurrentLanguage(event.detail.language);
    };

    window.addEventListener('languageChanged', handleLanguageChanged);

    return () => {
      window.removeEventListener('languageChanged', handleLanguageChanged);
    };
  }, []);

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
    localStorage.setItem('language', lang);
    
    // 觸發語言更新事件
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  };

  const getLanguageText = (key) => {
    const resources = {
      'zh-TW': {
        'language': '語言',
        'chinese': '繁體中文',
        'english': 'English'
      },
      'en': {
        'language': 'Language',
        'chinese': '繁體中文',
        'english': 'English'
      }
    };
    return resources[currentLanguage][key] || key;
  };

  const menu = (
    <Menu>
      <Menu.Item key="zh-TW" onClick={() => handleLanguageChange('zh-TW')}>
        {getLanguageText('chinese')}
      </Menu.Item>
      <Menu.Item key="en" onClick={() => handleLanguageChange('en')}>
        {getLanguageText('english')}
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={['click']} placement="bottomRight">
      <Button 
        type="default" 
        icon={<GlobalOutlined />}
        size="middle"
        style={{ marginLeft: '8px' }}
      >
        {getLanguageText('language')}
      </Button>
    </Dropdown>
  );
};

export default LanguageSwitcher;
