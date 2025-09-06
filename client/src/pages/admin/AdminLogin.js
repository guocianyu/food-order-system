import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth';
import { useLanguage } from '../../utils/languageResources';
import { useMessage } from '../../utils/message';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import './AdminLogin.css';

const { Title, Text } = Typography;

const AdminLogin = () => {
  const { getText } = useLanguage();
  const message = useMessage();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const result = await AuthService.login(values.username, values.password);
      
      if (result.success) {
        message.success(getText('login-success'));
        navigate('/admin/dashboard');
      } else {
        message.error(result.error || getText('login-failed'));
      }
    } catch (error) {
      message.error(getText('login-error'));
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-background">
        <div className="admin-login-content">
          <Card className="admin-login-card" bordered={false}>
            <div className="admin-login-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <Title level={2} className="admin-login-title" style={{ margin: 0 }}>
                  {getText('admin-login-title')}
                </Title>
                <LanguageSwitcher />
              </div>
              <Text type="secondary" className="admin-login-subtitle">
                {getText('admin-system-title')}
              </Text>
            </div>

            <Form
              name="admin-login"
              onFinish={onFinish}
              autoComplete="off"
              size="large"
              className="admin-login-form"
            >
              <Form.Item
                name="username"
                rules={[
                  { required: true, message: getText('username-required') },
                ]}
              >
                <Input
                  prefix={<UserOutlined className="site-form-item-icon" />}
                  placeholder={getText('username-placeholder')}
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: getText('password-required') },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder={getText('password-placeholder')}
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  icon={<LoginOutlined />}
                  className="admin-login-button"
                  block
                >
                  {getText('login')}
                </Button>
              </Form.Item>
            </Form>

            <div className="admin-login-footer">
              <Space direction="vertical" size="small">
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  預設管理員帳號：admin
                </Text>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  預設密碼：admin123
                </Text>
              </Space>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
