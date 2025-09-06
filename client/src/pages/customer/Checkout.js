import React, { useState, useEffect } from 'react';
import { Layout, Card, Button, Typography, Row, Col, Input, Form, Divider, TimePicker } from 'antd';
import { ArrowLeftOutlined, ShoppingCartOutlined, ClockCircleOutlined } from '@ant-design/icons';
import axios from 'axios';
import dayjs from 'dayjs';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../utils/languageResources';
import { useMessage } from '../../utils/message';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Checkout = () => {
  const [form] = Form.useForm();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getText } = useLanguage();
  const message = useMessage();
  
  // 模擬購物車數據
  const cartItems = [
    { id: 1, name: '蔬菜多多', price: 45, quantity: 2 },
    { id: 2, name: '辣炒豬肉', price: 45, quantity: 1 }
  ];

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/settings');
      setSettings(response.data);
    } catch (error) {
      console.error('獲取設定失敗:', error);
      message.error(getText('settings-error'));
    } finally {
      setLoading(false);
    }
  };
  
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const onFinish = async (values) => {
    try {
      const orderData = {
        ...values,
        pickupTime: values.pickupTime ? values.pickupTime.format('HH:mm') : null,
        items: cartItems,
        total: getCartTotal(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const response = await axios.post('http://localhost:5001/api/orders', orderData);
      const orderId = response.data.orderId;
      
      message.success(getText('order-success'));
      // 跳轉到訂單確認頁面
      window.location.href = `/order/${orderId}`;
    } catch (error) {
      console.error('提交訂單失敗:', error);
      message.error(getText('order-error'));
    }
  };

  if (loading) {
    return (
      <Layout className="customer-layout">
        <Content className="customer-content">
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <div>{getText('loading')}</div>
          </div>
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
              onClick={() => window.history.back()}
              style={{
                borderColor: '#e9ecef',
                color: '#333333'
              }}
            >
              {getText('back-to-menu')}
            </Button>
            <LanguageSwitcher />
          </div>
        </div>
      </Header>

      <Content className="customer-content">
        <div style={{ textAlign: 'center', marginBottom: '48px', padding: '0' }}>
          <Title level={1} style={{ 
            fontSize: '48px', 
            fontWeight: '300', 
            color: '#1a1a1a', 
            marginBottom: '16px',
            letterSpacing: '-1px'
          }}>
            {getText('submit-order')}
          </Title>
          <Text style={{ fontSize: '16px', color: '#666666' }}>
            {getText('order-description')}
          </Text>
        </div>

        <div style={{ padding: '0' }}>
          <div style={{ 
            display: 'flex', 
            gap: '16px',
            flexDirection: window.innerWidth < 768 ? 'column' : 'row'
          }}>
            {/* 預訂資訊表單 */}
            <div style={{ flex: '1', minWidth: '0' }}>
              <Card 
                className="custom-card"
                style={{ 
                  width: '100%',
                  maxWidth: 'none'
                }}
              >
                <Title level={3} style={{ 
                  marginBottom: '32px', 
                  color: '#1a1a1a',
                  fontSize: '24px',
                  fontWeight: '600'
                }}>
                  {getText('order-info')}
                </Title>
                
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onFinish}
                  autoComplete="off"
                  className="checkout-form-content"
                >
                  <Form.Item
                    label={<span style={{ fontWeight: '500', color: '#333333' }}>{getText('name')}</span>}
                    name="name"
                    rules={[{ required: true, message: getText('name-required') }]}
                  >
                    <Input 
                      placeholder={getText('name-placeholder')} 
                      style={{ 
                        height: '48px',
                        borderRadius: '8px',
                        border: '1px solid #e9ecef'
                      }}
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span style={{ fontWeight: '500', color: '#333333' }}>{getText('phone')}</span>}
                    name="phone"
                    rules={[
                      { required: true, message: getText('phone-required') },
                      { pattern: /^09\d{8}$/, message: '請輸入正確的手機號碼' }
                    ]}
                  >
                    <Input 
                      placeholder={getText('phone-placeholder')} 
                      style={{ 
                        height: '48px',
                        borderRadius: '8px',
                        border: '1px solid #e9ecef'
                      }}
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span style={{ fontWeight: '500', color: '#333333' }}>{getText('pickup-time-label')}</span>}
                    name="pickupTime"
                    rules={[{ required: true, message: getText('pickup-time-required') }]}
                  >
                    <TimePicker
                      format="HH:mm"
                      placeholder={getText('pickup-time-required')}
                      style={{ 
                        width: '100%',
                        height: '48px',
                        borderRadius: '8px',
                        border: '1px solid #e9ecef'
                      }}
                      showNow={false}
                      minuteStep={30}
                      disabledTime={(current) => {
                        const hour = current.hour();
                        const minute = current.minute();
                        
                        // 如果沒有取餐時段設定，使用預設時間
                        if (!settings?.pickupTimeSlots || settings.pickupTimeSlots.length === 0) {
                          // 預設營業時間 (06:00 - 22:00)
                          if (hour < 6 || hour > 21) {
                            return {
                              disabledHours: () => {
                                const hours = [];
                                for (let i = 0; i < 6; i++) hours.push(i); // 0-5點
                                for (let i = 22; i < 24; i++) hours.push(i); // 22-23點
                                return hours;
                              }
                            };
                          }
                        } else {
                          // 根據後台設定的取餐時段來限制時間
                          const isInPickupSlot = settings.pickupTimeSlots.some(slot => {
                            const slotStart = parseInt(slot.startTime.split(':')[0]);
                            const slotEnd = parseInt(slot.endTime.split(':')[0]);
                            return hour >= slotStart && hour <= slotEnd;
                          });
                          
                          if (!isInPickupSlot) {
                            return {
                              disabledHours: () => {
                                const disabledHours = [];
                                for (let i = 0; i < 24; i++) {
                                  const isDisabled = !settings.pickupTimeSlots.some(slot => {
                                    const slotStart = parseInt(slot.startTime.split(':')[0]);
                                    const slotEnd = parseInt(slot.endTime.split(':')[0]);
                                    return i >= slotStart && i <= slotEnd;
                                  });
                                  if (isDisabled) disabledHours.push(i);
                                }
                                return disabledHours;
                              }
                            };
                          }
                        }
                        
                        // 只允許整點和半點時間 (30分鐘間隔)
                        return {
                          disabledMinutes: (selectedHour) => {
                            const minutes = [];
                            for (let i = 1; i < 30; i++) minutes.push(i); // 禁用1-29分鐘
                            for (let i = 31; i < 60; i++) minutes.push(i); // 禁用31-59分鐘
                            return minutes;
                          }
                        };
                      }}
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span style={{ fontWeight: '500', color: '#333333' }}>{getText('special-requests-label')}</span>}
                    name="notes"
                  >
                    <Input.TextArea 
                      placeholder={getText('special-requests-placeholder')} 
                      rows={3}
                      style={{ 
                        borderRadius: '8px',
                        border: '1px solid #e9ecef'
                      }}
                    />
                  </Form.Item>
                </Form>
              </Card>
            </div>

            {/* 預訂摘要 */}
            <div style={{ flex: '1', minWidth: '0' }}>
              <Card 
                className="custom-card"
                style={{
                  border: 'none',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                  borderRadius: '16px',
                  position: 'sticky',
                  top: '24px',
                  height: 'fit-content',
                  width: '100%',
                  maxWidth: 'none'
                }}
              >
                <Title level={3} style={{ 
                  marginBottom: '24px', 
                  color: '#1a1a1a',
                  fontSize: '24px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '0 8px'
                }}>
                  <ShoppingCartOutlined />
                  {getText('order-summary')}
                </Title>
                
                <div style={{ marginBottom: '24px', padding: '0 8px' }}>
                  {cartItems.map((item, index) => (
                    <div key={item.id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '16px 0',
                      borderBottom: index < cartItems.length - 1 ? '1px solid #f0f0f0' : 'none'
                    }}>
                      <div>
                        <Text style={{ fontWeight: '500', color: '#333333' }}>
                          {item.name}
                        </Text>
                        <div style={{ fontSize: '14px', color: '#666666' }}>
                          {getText('quantity')}: {item.quantity}
                        </div>
                      </div>
                      <Text style={{ fontWeight: '600', color: '#1a1a1a' }}>
                        NT$ {item.price * item.quantity}
                      </Text>
                    </div>
                  ))}
                </div>
                
                <Divider style={{ margin: '24px 0' }} />
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '32px',
                  padding: '0 8px'
                }}>
                  <Text style={{ fontSize: '18px', fontWeight: '600', color: '#1a1a1a' }}>
                    {getText('total')}
                  </Text>
                  <Text style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a1a' }}>
                    NT$ {getCartTotal()}
                  </Text>
                </div>
                
                <div style={{ padding: '0 8px' }}>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    size="large"
                    onClick={() => form.submit()}
                    style={{ 
                      width: '100%',
                      height: '48px',
                      background: '#1a1a1a',
                      borderColor: '#1a1a1a',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontWeight: '500'
                    }}
                  >
                    {getText('place-order')}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default Checkout;