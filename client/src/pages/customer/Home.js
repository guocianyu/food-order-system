import React, { useState, useEffect } from 'react';
import { Layout, Card, Button, Typography, Row, Col, Badge, Image } from 'antd';
import { ShoppingCartOutlined, LoginOutlined, EnvironmentOutlined, PhoneOutlined, ClockCircleOutlined } from '@ant-design/icons';
import axios from 'axios';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../utils/languageResources';
import { useMessage } from '../../utils/message';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Home = () => {
  const [settings, setSettings] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCartDetails, setShowCartDetails] = useState(false);
  const { getText } = useLanguage();
  const message = useMessage();

  useEffect(() => {
    fetchSettings();
    fetchMenu();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/settings');
      console.log('Settings loaded:', response.data);
      setSettings(response.data);
    } catch (error) {
      console.error('獲取設置失敗:', error);
    }
  };

  const fetchMenu = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/menu?available=true');
      setMenuItems(response.data);
    } catch (error) {
      console.error('獲取菜單失敗:', error);
    }
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    message.success(`${item.name} ${getText('add-to-cart')}`);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // 按分類分組菜單
  const getMenuByCategory = () => {
    const categories = {};
    menuItems.forEach(item => {
      if (!categories[item.category]) {
        categories[item.category] = [];
      }
      categories[item.category].push(item);
    });
    return categories;
  };

  return (
    <Layout className="customer-layout">
      <Header className="customer-header">
        <div className="customer-header-content">
          <a href="/" className="customer-logo">{getText('restaurant-name')}</a>
          <div className="customer-nav">
            <Badge count={getCartItemCount()} showZero={false}>
              <Button 
                type="default" 
                icon={<ShoppingCartOutlined />}
                onClick={() => window.location.href = '/checkout'}
                size="middle"
              >
                {getText('shopping-cart')}
              </Button>
            </Badge>
            <Button 
              type="default" 
              icon={<LoginOutlined />}
              onClick={() => window.open('/admin-login.html', '_blank')}
              size="middle"
            >
              {getText('admin-login')}
            </Button>
            <LanguageSwitcher />
          </div>
        </div>
      </Header>

      <Content className="customer-content">
        {/* 主標題區域 */}
        <div className="hero-section">
          <h1 className="hero-title">{getText('restaurant-name')}</h1>
          <h2 className="hero-subtitle">{getText('hero-subtitle')}</h2>
          <p className="hero-description">
            {getText('hero-description')}
          </p>
        </div>



        {/* 菜單展示區域 */}
        <div className="menu-showcase">
          <h2 className="menu-showcase-title">{getText('menu-showcase-title')}</h2>
          <p className="menu-showcase-subtitle">{getText('menu-showcase-subtitle')}</p>
          
          <Row gutter={[24, 24]}>
            {/* 菜單列表 - 佔3/4寬度 */}
            <Col xs={24} lg={18}>
              {Object.entries(getMenuByCategory()).map(([category, items]) => (
                <div key={category} style={{ marginBottom: '48px' }}>
                  <Title level={3} style={{ 
                    marginBottom: '24px', 
                    color: '#333333',
                    fontSize: '32px',
                    fontWeight: '600',
                    letterSpacing: '-0.5px'
                  }}>
                    {category}
                  </Title>
                  <Row gutter={[16, 16]}>
                    {items.map(item => (
                      <Col xs={24} sm={12} md={6} key={item._id}>
                        <Card
                          className="menu-card"
                          cover={
                            <Image
                              src={item.image}
                              alt={item.name}
                              style={{ height: '200px', objectFit: 'cover' }}
                              fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxN"
                              placeholder={
                                <div style={{ 
                                  height: '200px', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'center',
                                  background: '#f8f9fa',
                                  color: '#999'
                                }}>
                                  圖片載入中...
                                </div>
                              }
                            />
                          }
                          actions={[
                            <Button 
                              type="primary" 
                              onClick={() => addToCart(item)}
                              style={{ 
                                width: 'calc(100% - 16px)',
                                margin: '0 8px',
                                background: '#333333',
                                borderColor: '#333333',
                                fontWeight: '500'
                              }}
                            >
                              {getText('add-to-cart')}
                            </Button>
                          ]}
                        >
                          <Card.Meta
                            title={
                              <span style={{ 
                                fontSize: '16px', 
                                fontWeight: '600', 
                                color: '#333333' 
                              }}>
                                {item.name}
                              </span>
                            }
                            description={
                              <div>
                                <div style={{ 
                                  marginBottom: '8px', 
                                  color: '#666666',
                                  fontSize: '14px',
                                  lineHeight: '1.4'
                                }}>
                                  {item.description}
                                </div>
                                <div style={{ 
                                  fontSize: '16px', 
                                  fontWeight: '600', 
                                  color: '#333333' 
                                }}>
                                  NT${item.price}
                                </div>
                              </div>
                            }
                          />
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </div>
              ))}
            </Col>

            {/* 餐廳信息 - 佔1/4寬度 */}
            <Col xs={24} lg={6}>
              <Card
                className="restaurant-info-card"
                style={{
                  position: 'sticky',
                  top: '24px',
                  background: '#ffffff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
                }}
              >
                <Title level={4} style={{ 
                  color: '#333333', 
                  marginBottom: '24px',
                  fontSize: '18px',
                  fontWeight: '600',
                  letterSpacing: '0.5px'
                }}>
                  {getText('contact-info')}
                </Title>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <svg style={{ width: '16px', height: '16px', marginRight: '12px' }} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-6a1 1 0 00-1-1H9a1 1 0 00-1 1v6a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"></path>
                    </svg>
                    <div>
                      <div style={{ fontSize: '12px', color: '#999999', marginBottom: '2px' }}>{getText('restaurant-name')}</div>
                      <Text style={{ color: '#333333', fontWeight: '500' }}>
                        {settings?.businessInfo?.name || '飯捲男子김밥남자'}
                      </Text>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <svg style={{ width: '16px', height: '16px', marginRight: '12px' }} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                    </svg>
                    <div>
                      <div style={{ fontSize: '12px', color: '#999999', marginBottom: '2px' }}>{getText('address')}</div>
                      <Text style={{ color: '#333333' }}>
                        {settings?.businessInfo?.address || '台北市信義區信義路五段7號'}
                      </Text>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <svg style={{ width: '16px', height: '16px', marginRight: '12px' }} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                    </svg>
                    <div>
                      <div style={{ fontSize: '12px', color: '#999999', marginBottom: '2px' }}>{getText('phone')}</div>
                      <Text style={{ color: '#333333' }}>
                        {settings?.businessInfo?.phone || '02-2345-6789'}
                      </Text>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <svg style={{ width: '16px', height: '16px', marginRight: '12px' }} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                    </svg>
                    <div>
                      <div style={{ fontSize: '12px', color: '#999999', marginBottom: '2px' }}>{getText('business-hours')}</div>
                      <Text style={{ color: '#333333' }}>
                        {settings?.operatingHours || '11:00 - 22:00'}
                      </Text>
                    </div>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </div>

        {/* 漂浮購物車Bar */}
        {getCartItemCount() > 0 && (
          <div style={{
            position: 'fixed',
            bottom: '0',
            left: '0',
            right: '0',
            background: '#ffffff',
            borderTop: '1px solid #e9ecef',
            boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.1)',
            padding: '16px 24px',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingCartOutlined style={{ fontSize: '20px', color: '#333333' }} />
                <Text strong style={{ fontSize: '16px', color: '#333333' }}>
                  {getText('shopping-cart')} ({getCartItemCount()})
                </Text>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Text style={{ color: '#666666' }}>{getText('total')}:</Text>
                <Text strong style={{ fontSize: '18px', color: '#333333' }}>
                  NT${getCartTotal()}
                </Text>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Button 
                type="default"
                onClick={() => setShowCartDetails(!showCartDetails)}
                style={{
                  borderColor: '#e9ecef',
                  color: '#333333'
                }}
              >
                {showCartDetails ? getText('cancel') : getText('details')}
              </Button>
              <Button 
                type="primary" 
                onClick={() => window.location.href = '/checkout'}
                style={{ 
                  background: '#333333',
                  borderColor: '#333333',
                  fontWeight: '500'
                }}
              >
                {getText('checkout')}
              </Button>
            </div>
          </div>
        )}

        {/* 購物車詳細展開 */}
        {showCartDetails && getCartItemCount() > 0 && (
          <>
            {/* 背景遮罩 */}
            <div 
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.3)',
                zIndex: 998
              }}
              onClick={() => setShowCartDetails(false)}
            />
            
            {/* 購物車詳情視窗 */}
            <div style={{
              position: 'fixed',
              bottom: '80px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#ffffff',
              border: '1px solid #e9ecef',
              borderRadius: '8px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              padding: '24px',
              zIndex: 999,
              maxWidth: '400px',
              width: '90%',
              maxHeight: '400px',
              overflowY: 'auto'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '16px' 
              }}>
                <Text strong style={{ fontSize: '18px', color: '#333333' }}>購物車詳情</Text>
                <Button 
                  type="text" 
                  size="small"
                  onClick={() => setShowCartDetails(false)}
                  style={{ 
                    padding: '4px 8px',
                    minWidth: 'auto',
                    height: 'auto',
                    color: '#999999'
                  }}
                >
                  ✕
                </Button>
              </div>
            
            <div style={{ marginBottom: '16px' }}>
              {cart.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: index < cart.length - 1 ? '1px solid #f0f0f0' : 'none'
                }}>
                  <div style={{ flex: 1 }}>
                    <Text style={{ fontWeight: '500', color: '#333333' }}>{item.name}</Text>
                    <div style={{ fontSize: '14px', color: '#666666' }}>
                      NT${item.price} × {item.quantity}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Button 
                      size="small"
                      onClick={() => {
                        if (item.quantity > 1) {
                          setCart(cart.map(cartItem =>
                            cartItem._id === item._id
                              ? { ...cartItem, quantity: cartItem.quantity - 1 }
                              : cartItem
                          ));
                        } else {
                          setCart(cart.filter(cartItem => cartItem._id !== item._id));
                        }
                      }}
                    >
                      -
                    </Button>
                    <Text style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</Text>
                    <Button 
                      size="small"
                      onClick={() => {
                        setCart(cart.map(cartItem =>
                          cartItem._id === item._id
                            ? { ...cartItem, quantity: cartItem.quantity + 1 }
                            : cartItem
                        ));
                      }}
                    >
                      +
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '16px',
              borderTop: '1px solid #e9ecef'
            }}>
              <Text strong style={{ fontSize: '16px', color: '#333333' }}>
                總計: NT${getCartTotal()}
              </Text>
              <Button 
                type="primary"
                onClick={() => window.location.href = '/checkout'}
                style={{
                  background: '#333333',
                  borderColor: '#333333'
                }}
              >
                結帳
              </Button>
            </div>
            </div>
          </>
        )}
      </Content>
    </Layout>
  );
};

export default Home;