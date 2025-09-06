import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Typography, Button, Table, Tag, Space, Modal } from 'antd';
import { ShoppingCartOutlined, CalendarOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import axios from 'axios';
import { useLanguage } from '../../utils/languageResources';
import { useMessage } from '../../utils/message';
import LanguageSwitcher from '../../components/LanguageSwitcher';

const { Title, Text } = Typography;

const SimpleDashboard = () => {
  const { getText } = useLanguage();
  const message = useMessage();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    fetchOrders();
  }, []);

  const fetchDashboardData = async () => {
    try {
      console.log('正在獲取Dashboard數據...');
      const response = await axios.get('/api/dashboard/stats');
      console.log('Dashboard數據:', response.data);
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('獲取Dashboard數據失敗:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const response = await axios.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('獲取訂單失敗:', error);
      message.error(getText('fetch-orders-failed'));
    } finally {
      setOrdersLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      message.success(getText('order-status-updated'));
      fetchOrders(); // 重新載入訂單列表
    } catch (error) {
      console.error('更新訂單狀態失敗:', error);
      message.error(getText('update-order-status-failed'));
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'orange',
      confirmed: 'blue',
      completed: 'green',
      canceled: 'red'
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: getText('pending'),
      confirmed: getText('confirmed'),
      completed: getText('completed'),
      canceled: getText('canceled')
    };
    return texts[status] || status;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <ClockCircleOutlined />,
      confirmed: <CheckCircleOutlined />,
      completed: <CheckCircleOutlined />,
      canceled: <CloseCircleOutlined />
    };
    return icons[status] || <ClockCircleOutlined />;
  };

  if (loading) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Title level={2}>{getText('loading')}</Title>
        <Text>{getText('loading-data')}</Text>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Title level={2} style={{ color: 'red' }}>{getText('error')}</Title>
        <Text>{error}</Text>
        <br />
        <Button onClick={fetchDashboardData} style={{ marginTop: '16px' }}>
          {getText('reload')}
        </Button>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Title level={2}>{getText('no-data')}</Title>
        <Text>{getText('unable-load-data')}</Text>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0 }}>
          {getText('admin-dashboard')}
        </Title>
        <LanguageSwitcher />
      </div>

      <Row gutter={[16, 16]}>
        <Col span={8}>
          <Card>
            <Statistic
              title={getText('today-orders')}
              value={dashboardData.today.total}
              prefix={<ShoppingCartOutlined style={{ color: '#1890ff' }} />}
              suffix={getText('orders')}
              valueStyle={{ color: '#1890ff', fontSize: '32px' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title={getText('tomorrow-bookings')}
              value={dashboardData.future.tomorrow}
              prefix={<CalendarOutlined style={{ color: '#52c41a' }} />}
              suffix={getText('orders')}
              valueStyle={{ color: '#52c41a', fontSize: '24px' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title={getText('day-after-bookings')}
              value={dashboardData.future.dayAfterTomorrow}
              prefix={<CalendarOutlined style={{ color: '#faad14' }} />}
              suffix={getText('orders')}
              valueStyle={{ color: '#faad14', fontSize: '24px' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card title={getText('today-status-distribution')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{getText('pending')} (Pending):</Text>
                <Text strong>{dashboardData.today.statusDistribution.pending} {getText('orders')}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{getText('confirmed')} (Confirmed):</Text>
                <Text strong>{dashboardData.today.statusDistribution.confirmed} {getText('orders')}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{getText('completed')} (Completed):</Text>
                <Text strong>{dashboardData.today.statusDistribution.completed} {getText('orders')}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{getText('canceled')} (Canceled):</Text>
                <Text strong>{dashboardData.today.statusDistribution.canceled} {getText('orders')}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>{getText('no-show')} (No-show):</Text>
                <Text strong>{dashboardData.today.statusDistribution.noShow} {getText('orders')}</Text>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card title={getText('hourly-analysis')}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {Object.entries(dashboardData.hourlyStats || {})
                .sort(([a], [b]) => parseInt(a) - parseInt(b))
                .map(([hour, count]) => (
                  <div key={hour} style={{ 
                    background: '#f0f0f0', 
                    padding: '8px 12px', 
                    borderRadius: '4px',
                    textAlign: 'center',
                    minWidth: '80px'
                  }}>
                    <div style={{ fontWeight: 'bold', color: '#1890ff' }}>
                      {hour}:00
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {count} {getText('orders')}
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card title={getText('order-management')} extra={
            <Button onClick={fetchOrders} loading={ordersLoading}>
              {getText('refresh-orders')}
            </Button>
          }>
            <Table
              dataSource={orders}
              loading={ordersLoading}
              rowKey="orderId"
              pagination={{ pageSize: 10 }}
              columns={[
                {
                  title: getText('order-number'),
                  dataIndex: 'orderId',
                  key: 'orderId',
                  width: 120
                },
                {
                  title: getText('customer-name'),
                  dataIndex: 'name',
                  key: 'name',
                  width: 100
                },
                {
                  title: getText('phone'),
                  dataIndex: 'phone',
                  key: 'phone',
                  width: 120
                },
                {
                  title: getText('pickup-time'),
                  dataIndex: 'pickupTime',
                  key: 'pickupTime',
                  width: 120,
                  render: (time) => time || getText('not-set')
                },
                {
                  title: getText('order-total'),
                  dataIndex: 'total',
                  key: 'total',
                  width: 100,
                  render: (total) => `NT$ ${total}`
                },
                {
                  title: getText('status'),
                  dataIndex: 'status',
                  key: 'status',
                  width: 100,
                  render: (status) => (
                    <Tag color={getStatusColor(status)} icon={getStatusIcon(status)}>
                      {getStatusText(status)}
                    </Tag>
                  )
                },
                {
                  title: getText('created-time'),
                  dataIndex: 'createdAt',
                  key: 'createdAt',
                  width: 150,
                  render: (date) => new Date(date).toLocaleString('zh-TW')
                },
                {
                  title: getText('actions'),
                  key: 'actions',
                  width: 200,
                  render: (_, record) => (
                    <Space>
                      {record.status === 'pending' && (
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => updateOrderStatus(record.orderId, 'confirmed')}
                        >
                          {getText('confirm-order')}
                        </Button>
                      )}
                      {record.status === 'confirmed' && (
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => updateOrderStatus(record.orderId, 'completed')}
                        >
                          {getText('complete-order')}
                        </Button>
                      )}
                      {record.status === 'pending' && (
                        <Button
                          danger
                          size="small"
                          onClick={() => updateOrderStatus(record.orderId, 'canceled')}
                        >
                          {getText('cancel-order')}
                        </Button>
                      )}
                    </Space>
                  )
                }
              ]}
            />
          </Card>
        </Col>
      </Row>

      <div style={{ marginTop: '24px', textAlign: 'center' }}>
        <Button onClick={fetchDashboardData} type="primary">
          {getText('refresh-data')}
        </Button>
      </div>
    </div>
  );
};

export default SimpleDashboard;
