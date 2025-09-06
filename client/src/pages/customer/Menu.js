import React, { useState, useEffect } from 'react';
import { Layout, Card, Button, Typography, Row, Col, Badge, Image } from 'antd';
import { ShoppingCartOutlined, LoginOutlined } from '@ant-design/icons';
import axios from 'axios';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../utils/languageResources';
import { useMessage } from '../../utils/message';

const { Header, Content } = Layout;
const { Title } = Typography;

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const { getText } = useLanguage();
  const message = useMessage();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await axios.get('/api/menu?available=true');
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
    message.success(`${item.name} ${getText('added-to-cart')}`);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      message.warning(getText('cart-empty'));
      return;
    }
    window.location.href = '/checkout';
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

  const renderMenuItem = (item) => (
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
                background: '#f5f5f5',
                color: '#999'
              }}>
                {getText('image-loading')}
              </div>
            }
          />
        }
        actions={[
          <Button 
            type="primary" 
            onClick={() => addToCart(item)}
            style={{ width: '100%' }}
          >
            {getText('add-to-cart')}
          </Button>
        ]}
      >
        <Card.Meta
          title={item.name}
          description={
            <div>
              <div style={{ marginBottom: '8px' }}>{item.description}</div>
              <div className="menu-price">NT${item.price}</div>
            </div>
          }
        />
      </Card>
    </Col>
  );

  return (
    <Layout className="customer-layout">
      <Header className="customer-header">
        <div className="customer-header-content">
          <a href="/" className="customer-logo" style={{ fontSize: '18px', fontWeight: 'bold' }}>
            {getText('restaurant-name')}
          </a>
          <div className="customer-nav">
            <Badge count={getCartItemCount()} size="small">
              <Button 
                type="primary" 
                icon={<ShoppingCartOutlined />}
                onClick={proceedToCheckout}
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
        <Card className="custom-card">
          <Title level={2} style={{ marginBottom: '24px' }}>{getText('menu-title')}</Title>
          {Object.entries(getMenuByCategory()).map(([category, items]) => (
            <div key={category} style={{ marginBottom: '32px' }}>
              <Title level={4} style={{ 
                marginBottom: '16px', 
                color: '#1890ff',
                borderBottom: '2px solid #1890ff',
                paddingBottom: '8px'
              }}>
                {category}
              </Title>
              <Row gutter={[16, 16]}>
                {items.map(renderMenuItem)}
              </Row>
            </div>
          ))}
        </Card>
      </Content>
    </Layout>
  );
};

export default Menu;