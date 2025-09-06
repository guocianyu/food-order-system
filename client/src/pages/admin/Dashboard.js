import React, { useState, useEffect } from 'react';
import { Layout, Card, Row, Col, Statistic, Progress, Typography, Space, Divider, Tag, List, Avatar } from 'antd';
import { 
  ShoppingCartOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined, 
  CloseCircleOutlined,
  UserOutlined,
  CalendarOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import axios from 'axios';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard/stats');
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('獲取Dashboard數據失敗:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#faad14',
      confirmed: '#1890ff',
      completed: '#52c41a',
      canceled: '#ff4d4f',
      noShow: '#722ed1'
    };
    return colors[status] || '#d9d9d9';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: '待處理',
      confirmed: '已確認',
      completed: '已完成',
      canceled: '已取消',
      noShow: '未取餐'
    };
    return texts[status] || status;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <ClockCircleOutlined />,
      confirmed: <CheckCircleOutlined />,
      completed: <CheckCircleOutlined />,
      canceled: <CloseCircleOutlined />,
      noShow: <UserOutlined />
    };
    return icons[status] || <ClockCircleOutlined />;
  };

  if (loading) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Text>載入中...</Text>
        </Content>
      </Layout>
    );
  }

  if (!dashboardData) {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Content style={{ padding: '24px' }}>
          <Text>無法載入數據</Text>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ 
        background: '#fff', 
        padding: '0 24px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center'
      }}>
        <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
          <BarChartOutlined style={{ marginRight: '8px' }} />
          餐廳預訂管理系統 - 後台 Dashboard
        </Title>
      </Header>

      <Content style={{ padding: '24px' }}>
        {/* 今日訂單總數 */}
        <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
          <Col span={24}>
            <Card>
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="今日訂單總數"
                    value={dashboardData.today.total}
                    prefix={<ShoppingCartOutlined style={{ color: '#1890ff' }} />}
                    suffix="筆"
                    valueStyle={{ color: '#1890ff', fontSize: '32px' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="明日預訂"
                    value={dashboardData.future.tomorrow}
                    prefix={<CalendarOutlined style={{ color: '#52c41a' }} />}
                    suffix="筆"
                    valueStyle={{ color: '#52c41a', fontSize: '24px' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="後日預訂"
                    value={dashboardData.future.dayAfterTomorrow}
                    prefix={<CalendarOutlined style={{ color: '#faad14' }} />}
                    suffix="筆"
                    valueStyle={{ color: '#faad14', fontSize: '24px' }}
                  />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          {/* 今日訂單狀態分布 */}
          <Col xs={24} lg={12}>
            <Card title="今日訂單狀態分布" extra={<Tag color="blue">即時更新</Tag>}>
              <Space direction="vertical" style={{ width: '100%' }}>
                {Object.entries(dashboardData.today.statusDistribution).map(([status, count]) => (
                  <div key={status} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Tag 
                        color={getStatusColor(status)} 
                        icon={getStatusIcon(status)}
                        style={{ marginRight: '8px' }}
                      >
                        {getStatusText(status)}
                      </Tag>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', minWidth: '120px' }}>
                      <Progress 
                        percent={dashboardData.today.total > 0 ? (count / dashboardData.today.total) * 100 : 0}
                        size="small"
                        strokeColor={getStatusColor(status)}
                        style={{ flex: 1, marginRight: '8px' }}
                        showInfo={false}
                      />
                      <Text strong style={{ minWidth: '30px', textAlign: 'right' }}>
                        {count}
                      </Text>
                    </div>
                  </div>
                ))}
              </Space>
            </Card>
          </Col>

          {/* 整體訂單狀態分布 */}
          <Col xs={24} lg={12}>
            <Card title="整體訂單狀態分布" extra={<Tag color="green">歷史統計</Tag>}>
              <Space direction="vertical" style={{ width: '100%' }}>
                {Object.entries(dashboardData.overall.statusDistribution).map(([status, count]) => {
                  const total = Object.values(dashboardData.overall.statusDistribution).reduce((a, b) => a + b, 0);
                  return (
                    <div key={status} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Tag 
                          color={getStatusColor(status)} 
                          icon={getStatusIcon(status)}
                          style={{ marginRight: '8px' }}
                        >
                          {getStatusText(status)}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', minWidth: '120px' }}>
                        <Progress 
                          percent={total > 0 ? (count / total) * 100 : 0}
                          size="small"
                          strokeColor={getStatusColor(status)}
                          style={{ flex: 1, marginRight: '8px' }}
                          showInfo={false}
                        />
                        <Text strong style={{ minWidth: '30px', textAlign: 'right' }}>
                          {count}
                        </Text>
                      </div>
                    </div>
                  );
                })}
              </Space>
            </Card>
          </Col>
        </Row>

        {/* 時段分析 */}
        {dashboardData.hourlyStats && Object.keys(dashboardData.hourlyStats).length > 0 && (
          <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
            <Col span={24}>
              <Card title="今日時段訂單分析" extra={<Tag color="purple">熱門時段</Tag>}>
                <Row gutter={[8, 8]}>
                  {Object.entries(dashboardData.hourlyStats)
                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                    .map(([hour, count]) => (
                      <Col key={hour} xs={8} sm={6} md={4} lg={3}>
                        <Card size="small" style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
                            {hour}:00
                          </div>
                          <div style={{ fontSize: '14px', color: '#666' }}>
                            {count} 筆訂單
                          </div>
                        </Card>
                      </Col>
                    ))}
                </Row>
              </Card>
            </Col>
          </Row>
        )}

        {/* 使用情境說明 */}
        <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
          <Col span={24}>
            <Card title="使用情境說明" type="inner">
              <List
                dataSource={[
                  {
                    title: '快速了解今日狀況',
                    description: '老闆或員工打開後台 → 第一眼看到今日訂單數與狀態 → 確認需要處理的訂單量'
                  },
                  {
                    title: '時段規劃',
                    description: '可以快速知道哪個時段訂單最多，方便安排出餐和人力配置'
                  },
                  {
                    title: '提前備料',
                    description: '預先看到明天、後天的訂單數，提早備料和準備食材'
                  },
                  {
                    title: '狀態管理',
                    description: '清楚掌握待處理、已確認、已完成等各狀態訂單數量，提高營運效率'
                  }
                ]}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar icon={<CheckCircleOutlined />} style={{ backgroundColor: '#52c41a' }} />}
                      title={item.title}
                      description={item.description}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default Dashboard;