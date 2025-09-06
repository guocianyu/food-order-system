import React, { useState, useEffect } from 'react';
import { Layout, Card, Typography, Row, Col, Button, Spin, Tag, Timeline, Divider } from 'antd';
import { CheckCircleOutlined, ArrowLeftOutlined, ClockCircleOutlined, ExclamationCircleOutlined, CheckCircleTwoTone, ShoppingCartOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../utils/languageResources';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const OrderConfirm = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);
  const { getText } = useLanguage();

  useEffect(() => {
    fetchOrderDetails();
    fetchSettings();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/orders/${orderId}`);
      setOrder(response.data);
    } catch (error) {
      console.error('獲取訂單詳情失敗:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/settings');
      setSettings(response.data);
    } catch (error) {
      console.error('獲取設定失敗:', error);
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          color: 'orange',
          text: '待確認',
          icon: <ClockCircleOutlined />,
          description: '您的訂單已提交，等待商家確認中...'
        };
      case 'confirmed':
        return {
          color: 'blue',
          text: '已確認',
          icon: <CheckCircleTwoTone twoToneColor="#52c41a" />,
          description: '訂單已確認，請在指定時間取餐'
        };
      case 'completed':
        return {
          color: 'green',
          text: '已完成',
          icon: <CheckCircleOutlined />,
          description: '訂單已完成'
        };
      case 'canceled':
        return {
          color: 'red',
          text: '已取消',
          icon: <ExclamationCircleOutlined />,
          description: '訂單已取消'
        };
      default:
        return {
          color: 'default',
          text: '未知狀態',
          icon: <ExclamationCircleOutlined />,
          description: '訂單狀態未知'
        };
    }
  };

  const getPickupTimeSlot = (slotId) => {
    if (!settings?.pickupTimeSlots) return null;
    return settings.pickupTimeSlots.find(slot => slot.id === slotId);
  };

  if (loading) {
    return (
      <Layout className="customer-layout">
        <Content className="customer-content">
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <Spin size="large" />
            <div style={{ marginTop: '16px' }}>載入中...</div>
          </div>
        </Content>
      </Layout>
    );
  }

  // 處理訂單ID為undefined的情況
  if (!orderId || orderId === 'undefined') {
    return (
      <Layout className="customer-layout">
        <Header className="customer-header">
          <div className="customer-header-content">
            <a href="/" className="customer-logo">{getText('restaurant-name')}</a>
            <div className="customer-nav">
              <Button 
                type="default" 
                icon={<ArrowLeftOutlined />}
                onClick={() => window.location.href = '/'}
                size="middle"
              >
                {getText('back-to-menu')}
              </Button>
              <Button 
                type="default" 
                icon={<ShoppingCartOutlined />}
                onClick={() => window.location.href = '/checkout'}
                size="middle"
              >
                {getText('shopping-cart')}
              </Button>
              <LanguageSwitcher />
            </div>
          </div>
        </Header>

        <Content className="customer-content">
          <Row justify="center" style={{ marginTop: '40px' }}>
            <Col xs={24} sm={20} md={16} lg={12}>
              <Card className="custom-card" style={{ textAlign: 'center' }}>
                <ExclamationCircleOutlined 
                  style={{ 
                    fontSize: '64px', 
                    color: '#ff4d4f', 
                    marginBottom: '24px' 
                  }} 
                />
                
                <Title level={2} style={{ color: '#ff4d4f', marginBottom: '16px' }}>
                  訂單編號錯誤
                </Title>
                
                <Text style={{ fontSize: '16px', marginBottom: '24px', display: 'block' }}>
                  無法找到有效的訂單編號
                </Text>
                
                <Text style={{ color: '#666', marginBottom: '32px', display: 'block' }}>
                  請檢查訂單編號是否正確，或聯繫商家確認訂單狀態
                </Text>
                
                <div style={{ marginBottom: '24px' }}>
                  <Text strong style={{ display: 'block', marginBottom: '8px' }}>商家資訊：</Text>
                  <Text>電話：02-2345-6789</Text>
                  <br />
                  <Text>地址：台北市信義區信義路五段7號</Text>
                </div>
                
                <Button 
                  type="primary" 
                  size="large"
                  onClick={() => window.location.href = '/'}
                  style={{ 
                    background: '#1a1a1a',
                    borderColor: '#1a1a1a',
                    marginRight: '16px'
                  }}
                >
                  返回首頁
                </Button>
                
                <Button 
                  size="large"
                  onClick={() => window.location.href = '/checkout'}
                >
                  重新下單
                </Button>
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className="customer-layout">
      <Header className="customer-header">
        <div className="customer-header-content">
          <a href="/" className="customer-logo">{getText('restaurant-name')}</a>
          <div className="customer-nav">
            <Button 
              type="default" 
              icon={<ArrowLeftOutlined />}
              onClick={() => window.location.href = '/'}
              size="middle"
            >
              {getText('back-to-menu')}
            </Button>
            <Button 
              type="default" 
              icon={<ShoppingCartOutlined />}
              onClick={() => window.location.href = '/checkout'}
              size="middle"
            >
              {getText('shopping-cart')}
            </Button>
            <LanguageSwitcher />
          </div>
        </div>
      </Header>

      <Content className="customer-content">
        <Row justify="center" style={{ marginTop: '40px' }}>
          <Col xs={24} sm={20} md={16} lg={12}>
            <Card className="custom-card">
              {/* 訂單狀態 */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <Title level={2} style={{ marginTop: '16px', marginBottom: '8px' }}>
                  訂單提交成功！
                </Title>
                <Text style={{ fontSize: '16px', color: '#666' }}>
                  訂單編號：{orderId}
                </Text>
              </div>

              {/* 訂單狀態標籤 */}
              {order && (
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <Tag 
                    color={getStatusInfo(order.status).color}
                    style={{ fontSize: '16px', padding: '8px 16px' }}
                  >
                    {getStatusInfo(order.status).icon} {getStatusInfo(order.status).text}
                  </Tag>
                  <div style={{ marginTop: '8px', color: '#666' }}>
                    {getStatusInfo(order.status).description}
                  </div>
                </div>
              )}

              {/* 訂單詳情 */}
              {order && (
                <div>
                  <Divider>訂單詳情</Divider>
                  
                  <div style={{ marginBottom: '16px' }}>
                    <Text strong>姓名：</Text>
                    <Text>{order.name}</Text>
                  </div>
                  
                  <div style={{ marginBottom: '16px' }}>
                    <Text strong>電話：</Text>
                    <Text>{order.phone}</Text>
                  </div>
                  
                  {order.pickupTime && (
                    <div style={{ marginBottom: '16px' }}>
                      <Text strong>取餐時間：</Text>
                      <Text>{order.pickupTime}</Text>
                    </div>
                  )}
                  
                  {order.notes && (
                    <div style={{ marginBottom: '16px' }}>
                      <Text strong>備註：</Text>
                      <Text>{order.notes}</Text>
                    </div>
                  )}

                  <Divider>訂單內容</Divider>
                  
                  {order.items?.map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      marginBottom: '8px'
                    }}>
                      <Text>{item.name} × {item.quantity}</Text>
                      <Text>NT$ {item.price * item.quantity}</Text>
                    </div>
                  ))}
                  
                  <Divider />
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}>
                    <Text>總計：</Text>
                    <Text>NT$ {order.total}</Text>
                  </div>
                </div>
              )}

              <div style={{ textAlign: 'center', marginTop: '32px' }}>
                <Button 
                  type="primary" 
                  size="large"
                  onClick={() => window.location.href = '/'}
                  style={{ 
                    background: '#1a1a1a',
                    borderColor: '#1a1a1a',
                    marginRight: '16px'
                  }}
                >
                  繼續點餐
                </Button>
                
                <Button 
                  size="large"
                  onClick={() => window.location.reload()}
                >
                  刷新狀態
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default OrderConfirm;