import React, { useState } from 'react';
import { Row, Col, Card, Form, Input, Select, Switch, Button, Tabs, notification, Divider } from 'antd';
import {
  UserOutlined,
  KeyOutlined,
  BellOutlined,
  SecurityScanOutlined,
  ApiOutlined,
  GlobalOutlined
} from '@ant-design/icons';

const { Option } = Select;
const { Password } = Input;
const { TabPane } = Tabs;

const Settings: React.FC = () => {
  const [form] = Form.useForm();
  const [apiForm] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const [userSettings, setUserSettings] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    timezone: 'UTC',
    language: 'en',
    theme: 'light',
  });

  const [apiSettings, setApiSettings] = useState({
    apiKey: 'bf_***************xyz',
    apiSecret: '***hidden***',
    testMode: true,
    rateLimitBuffer: 10,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    tradeAlerts: true,
    riskAlerts: true,
    portfolioUpdates: false,
    weeklyReports: true,
    systemMaintenance: true,
  });

  const handleUserSettingsSave = async (values: any) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setUserSettings(values);
      notification.success({
        message: 'Settings Saved',
        description: 'Your profile settings have been updated successfully.',
      });
    } catch (error) {
      notification.error({
        message: 'Error',
        description: 'Failed to save settings. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApiSettingsSave = async (values: any) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setApiSettings(values);
      notification.success({
        message: 'API Settings Saved',
        description: 'Your BloFin API configuration has been updated successfully.',
      });
    } catch (error) {
      notification.error({
        message: 'Error',
        description: 'Failed to save API settings. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const testApiConnection = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API test
      notification.success({
        message: 'Connection Successful',
        description: 'Successfully connected to BloFin API with current credentials.',
      });
    } catch (error) {
      notification.error({
        message: 'Connection Failed',
        description: 'Failed to connect to BloFin API. Please check your credentials.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationUpdate = (key: string, value: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: value
    }));
    
    notification.info({
      message: 'Notification Setting Updated',
      description: `${key} has been ${value ? 'enabled' : 'disabled'}.`,
    });
  };

  return (
    <div>
      <Tabs defaultActiveKey="profile" size="large">
        {/* Profile Settings */}
        <TabPane 
          tab={
            <span>
              <UserOutlined />
              Profile
            </span>
          } 
          key="profile"
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="Profile Information">
                <Form
                  form={form}
                  layout="vertical"
                  initialValues={userSettings}
                  onFinish={handleUserSettingsSave}
                >
                  <Form.Item 
                    name="name" 
                    label="Full Name"
                    rules={[{ required: true, message: 'Please input your name!' }]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Enter your full name" />
                  </Form.Item>

                  <Form.Item 
                    name="email" 
                    label="Email Address"
                    rules={[
                      { required: true, message: 'Please input your email!' },
                      { type: 'email', message: 'Please enter a valid email!' }
                    ]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Enter your email" />
                  </Form.Item>

                  <Form.Item name="timezone" label="Timezone">
                    <Select placeholder="Select timezone">
                      <Option value="UTC">UTC</Option>
                      <Option value="US/Eastern">US/Eastern</Option>
                      <Option value="US/Pacific">US/Pacific</Option>
                      <Option value="Europe/London">Europe/London</Option>
                      <Option value="Asia/Tokyo">Asia/Tokyo</Option>
                      <Option value="Asia/Shanghai">Asia/Shanghai</Option>
                    </Select>
                  </Form.Item>

                  <Form.Item name="language" label="Language">
                    <Select placeholder="Select language">
                      <Option value="en">English</Option>
                      <Option value="es">Español</Option>
                      <Option value="fr">Français</Option>
                      <Option value="de">Deutsch</Option>
                      <Option value="ja">日本語</Option>
                      <Option value="ko">한국어</Option>
                    </Select>
                  </Form.Item>

                  <Form.Item name="theme" label="Theme">
                    <Select placeholder="Select theme">
                      <Option value="light">Light</Option>
                      <Option value="dark">Dark</Option>
                      <Option value="auto">Auto</Option>
                    </Select>
                  </Form.Item>

                  <Form.Item>
                    <Button 
                      type="primary" 
                      htmlType="submit" 
                      loading={loading} 
                      block
                      size="large"
                    >
                      Save Profile Settings
                    </Button>
                  </Form.Item>
                </Form>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card title="Security Settings">
                <Form layout="vertical">
                  <Form.Item label="Change Password">
                    <Password placeholder="Current password" style={{ marginBottom: '8px' }} />
                    <Password placeholder="New password" style={{ marginBottom: '8px' }} />
                    <Password placeholder="Confirm new password" />
                  </Form.Item>

                  <Form.Item>
                    <Button type="default" block>
                      Update Password
                    </Button>
                  </Form.Item>

                  <Divider />

                  <Form.Item label="Two-Factor Authentication">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span>Enable 2FA</span>
                      <Switch defaultChecked={false} />
                    </div>
                    <div style={{ color: '#666', fontSize: '12px' }}>
                      Add an extra layer of security to your account
                    </div>
                  </Form.Item>

                  <Form.Item>
                    <Button type="default" block>
                      Setup 2FA
                    </Button>
                  </Form.Item>
                </Form>
              </Card>
            </Col>
          </Row>
        </TabPane>

        {/* API Settings */}
        <TabPane 
          tab={
            <span>
              <ApiOutlined />
              API Configuration
            </span>
          } 
          key="api"
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              <Card title="BloFin API Settings">
                <Form
                  form={apiForm}
                  layout="vertical"
                  initialValues={apiSettings}
                  onFinish={handleApiSettingsSave}
                >
                  <Form.Item 
                    name="apiKey" 
                    label="API Key"
                    rules={[{ required: true, message: 'Please input your API key!' }]}
                  >
                    <Input.Password 
                      prefix={<KeyOutlined />} 
                      placeholder="Enter your BloFin API key"
                      visibilityToggle
                    />
                  </Form.Item>

                  <Form.Item 
                    name="apiSecret" 
                    label="API Secret"
                    rules={[{ required: true, message: 'Please input your API secret!' }]}
                  >
                    <Input.Password 
                      prefix={<SecurityScanOutlined />} 
                      placeholder="Enter your BloFin API secret"
                      visibilityToggle
                    />
                  </Form.Item>

                  <Form.Item name="testMode" valuePropName="checked">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span>Test Mode</span>
                        <div style={{ color: '#666', fontSize: '12px' }}>
                          Use sandbox environment for testing
                        </div>
                      </div>
                      <Switch />
                    </div>
                  </Form.Item>

                  <Form.Item 
                    name="rateLimitBuffer" 
                    label="Rate Limit Buffer (%)"
                    rules={[{ required: true, min: 0, max: 50 }]}
                  >
                    <Select placeholder="Select rate limit buffer">
                      <Option value={0}>No Buffer (0%)</Option>
                      <Option value={5}>Conservative (5%)</Option>
                      <Option value={10}>Balanced (10%)</Option>
                      <Option value={20}>Safe (20%)</Option>
                      <Option value={30}>Very Safe (30%)</Option>
                    </Select>
                  </Form.Item>

                  <Form.Item>
                    <Row gutter={8}>
                      <Col span={12}>
                        <Button 
                          type="primary" 
                          htmlType="submit" 
                          loading={loading} 
                          block
                        >
                          Save API Settings
                        </Button>
                      </Col>
                      <Col span={12}>
                        <Button 
                          type="default" 
                          onClick={testApiConnection}
                          loading={loading} 
                          block
                        >
                          Test Connection
                        </Button>
                      </Col>
                    </Row>
                  </Form.Item>
                </Form>
              </Card>
            </Col>

            <Col xs={24} lg={8}>
              <Card title="API Status">
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Connection Status:</span>
                    <span style={{ color: '#52c41a', fontWeight: 'bold' }}>Connected</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Environment:</span>
                    <span style={{ color: apiSettings.testMode ? '#faad14' : '#1890ff', fontWeight: 'bold' }}>
                      {apiSettings.testMode ? 'Sandbox' : 'Production'}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Rate Limit Usage:</span>
                    <span>45/1000</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Last Request:</span>
                    <span style={{ fontSize: '12px', color: '#666' }}>2 minutes ago</span>
                  </div>
                </div>

                <Divider />

                <div style={{ padding: '12px', background: '#f0f2f5', borderRadius: '6px' }}>
                  <h4>API Permissions</h4>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    ✓ Read market data<br/>
                    ✓ Read account info<br/>
                    ✓ Place orders<br/>
                    ✓ Cancel orders<br/>
                    ✗ Withdraw funds
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </TabPane>

        {/* Notifications */}
        <TabPane 
          tab={
            <span>
              <BellOutlined />
              Notifications
            </span>
          } 
          key="notifications"
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="Notification Preferences">
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>Email Notifications</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Receive general notifications via email
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.emailNotifications}
                      onChange={(checked) => handleNotificationUpdate('emailNotifications', checked)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>Trade Alerts</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Get notified when trades are executed
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.tradeAlerts}
                      onChange={(checked) => handleNotificationUpdate('tradeAlerts', checked)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>Risk Alerts</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Receive alerts for risk management events
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.riskAlerts}
                      onChange={(checked) => handleNotificationUpdate('riskAlerts', checked)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>Portfolio Updates</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Daily portfolio performance summaries
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.portfolioUpdates}
                      onChange={(checked) => handleNotificationUpdate('portfolioUpdates', checked)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>Weekly Reports</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Comprehensive weekly performance reports
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.weeklyReports}
                      onChange={(checked) => handleNotificationUpdate('weeklyReports', checked)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span>System Maintenance</span>
                      <div style={{ color: '#666', fontSize: '12px' }}>
                        Notifications about system updates and maintenance
                      </div>
                    </div>
                    <Switch 
                      checked={notificationSettings.systemMaintenance}
                      onChange={(checked) => handleNotificationUpdate('systemMaintenance', checked)}
                    />
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card title="Notification History">
                <div style={{ marginBottom: '12px', padding: '8px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Trade Executed</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>BUY 0.1234 BTC at $43,250.50</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>2 minutes ago</div>
                </div>

                <div style={{ marginBottom: '12px', padding: '8px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Risk Alert</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Position size limit exceeded for ETHUSDT</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>15 minutes ago</div>
                </div>

                <div style={{ marginBottom: '12px', padding: '8px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Strategy Update</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Moving Average Crossover strategy activated</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>1 hour ago</div>
                </div>

                <div style={{ marginBottom: '12px', padding: '8px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Portfolio Update</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Daily portfolio performance: +5.1% (+$1,234.50)</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>6 hours ago</div>
                </div>

                <Button type="link" style={{ padding: 0 }}>
                  View all notifications
                </Button>
              </Card>
            </Col>
          </Row>
        </TabPane>

        {/* System */}
        <TabPane 
          tab={
            <span>
              <GlobalOutlined />
              System
            </span>
          } 
          key="system"
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="System Information">
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Version:</span>
                    <strong>1.0.0</strong>
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Build:</span>
                    <strong>2024.01.15.001</strong>
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Last Update:</span>
                    <strong>January 15, 2024</strong>
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Uptime:</span>
                    <strong>15d 4h 23m</strong>
                  </div>
                </div>

                <Divider />

                <div style={{ marginBottom: '16px' }}>
                  <h4>System Status</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#52c41a' }} />
                    <span>Trading Engine: Online</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#52c41a' }} />
                    <span>Market Data: Connected</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#52c41a' }} />
                    <span>Risk Management: Active</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#faad14' }} />
                    <span>Backup System: Standby</span>
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card title="System Actions">
                <div style={{ marginBottom: '16px' }}>
                  <Button type="default" block style={{ marginBottom: '8px' }}>
                    Export Configuration
                  </Button>
                  <Button type="default" block style={{ marginBottom: '8px' }}>
                    Import Configuration
                  </Button>
                  <Button type="default" block style={{ marginBottom: '8px' }}>
                    Download Logs
                  </Button>
                  <Button type="default" block style={{ marginBottom: '8px' }}>
                    Clear Cache
                  </Button>
                </div>

                <Divider />

                <div>
                  <h4 style={{ color: '#f5222d' }}>Danger Zone</h4>
                  <Button type="default" danger block style={{ marginBottom: '8px' }}>
                    Reset All Settings
                  </Button>
                  <Button type="default" danger block>
                    Factory Reset
                  </Button>
                </div>
              </Card>
            </Col>
          </Row>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Settings;
