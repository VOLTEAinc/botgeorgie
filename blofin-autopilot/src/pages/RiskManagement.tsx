import React, { useState } from 'react';
import { Row, Col, Card, Form, InputNumber, Switch, Button, Alert, Progress, Table, notification } from 'antd';
import {
  ShieldCheckOutlined,
  WarningOutlined,
  SafetyOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';

const RiskManagement: React.FC = () => {
  const [form] = Form.useForm();
  
  const [riskSettings, setRiskSettings] = useState({
    maxPortfolioRisk: 75,
    maxPositionSize: 20,
    stopLossPercent: 5,
    takeProfitPercent: 10,
    dailyLossLimit: 5,
    enableRiskManagement: true,
    enableStopLoss: true,
    enableTakeProfit: true,
    enablePositionSizing: true,
  });

  const [riskAnalysis, setRiskAnalysis] = useState({
    currentRisk: 45.2,
    diversificationScore: 7.8,
    largestPosition: { symbol: 'BTC', percentage: 45.2 },
    portfolioVaR: -2.8, // Value at Risk (95% confidence, 1-day)
    expectedShortfall: -4.2,
  });

  // Mock risk events data
  const riskEvents = [
    {
      key: '1',
      time: '14:23:45',
      event: 'Position Size Limit Exceeded',
      symbol: 'ETHUSDT',
      action: 'Order Rejected',
      severity: 'warning',
    },
    {
      key: '2',
      time: '13:15:22',
      event: 'Stop Loss Triggered',
      symbol: 'ADAUSDT',
      action: 'Position Closed',
      severity: 'info',
    },
    {
      key: '3',
      time: '12:45:18',
      event: 'Daily Loss Limit Approached',
      symbol: 'Portfolio',
      action: 'Warning Issued',
      severity: 'warning',
    },
    {
      key: '4',
      time: '11:30:33',
      event: 'Take Profit Executed',
      symbol: 'BTCUSDT',
      action: 'Profit Secured',
      severity: 'success',
    },
  ];

  const handleSaveSettings = (values: any) => {
    setRiskSettings(values);
    notification.success({
      message: 'Risk Settings Updated',
      description: 'Your risk management settings have been saved successfully.',
    });
  };

  const getRiskLevelColor = (risk: number) => {
    if (risk <= 30) return '#52c41a';
    if (risk <= 60) return '#faad14';
    return '#f5222d';
  };

  const getRiskLevelText = (risk: number) => {
    if (risk <= 30) return 'Low';
    if (risk <= 60) return 'Medium';
    return 'High';
  };

  const riskEventsColumns = [
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
      width: 100,
    },
    {
      title: 'Event',
      dataIndex: 'event',
      key: 'event',
      render: (event: string, record: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {record.severity === 'warning' && <WarningOutlined style={{ color: '#faad14' }} />}
          {record.severity === 'success' && <SafetyOutlined style={{ color: '#52c41a' }} />}
          {record.severity === 'error' && <ExclamationCircleOutlined style={{ color: '#f5222d' }} />}
          {record.severity === 'info' && <ShieldCheckOutlined style={{ color: '#1890ff' }} />}
          <span>{event}</span>
        </div>
      ),
    },
    {
      title: 'Symbol',
      dataIndex: 'symbol',
      key: 'symbol',
      width: 100,
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];

  return (
    <div>
      {/* Risk Overview */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <ShieldCheckOutlined 
                style={{ 
                  fontSize: '32px', 
                  color: getRiskLevelColor(riskAnalysis.currentRisk), 
                  marginBottom: '8px' 
                }} 
              />
              <div style={{ 
                fontSize: '24px', 
                fontWeight: 'bold',
                color: getRiskLevelColor(riskAnalysis.currentRisk)
              }}>
                {getRiskLevelText(riskAnalysis.currentRisk)}
              </div>
              <div style={{ color: '#666' }}>Risk Level</div>
              <Progress 
                percent={riskAnalysis.currentRisk} 
                strokeColor={getRiskLevelColor(riskAnalysis.currentRisk)}
                size="small"
                style={{ marginTop: '8px' }}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <SafetyOutlined style={{ fontSize: '32px', color: '#1890ff', marginBottom: '8px' }} />
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                {riskAnalysis.diversificationScore}/10
              </div>
              <div style={{ color: '#666' }}>Diversification</div>
              <Progress 
                percent={riskAnalysis.diversificationScore * 10} 
                strokeColor="#1890ff"
                size="small"
                style={{ marginTop: '8px' }}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <WarningOutlined style={{ fontSize: '32px', color: '#faad14', marginBottom: '8px' }} />
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f5222d' }}>
                {riskAnalysis.portfolioVaR.toFixed(1)}%
              </div>
              <div style={{ color: '#666' }}>Portfolio VaR (1d)</div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                95% confidence
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Risk Status Alert */}
      <Row style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Alert
            message="Risk Management Status"
            description={`Current portfolio risk: ${riskAnalysis.currentRisk}% | Largest position: ${riskAnalysis.largestPosition.symbol} (${riskAnalysis.largestPosition.percentage}%) | All risk controls are active`}
            type={riskAnalysis.currentRisk > 60 ? 'warning' : 'success'}
            showIcon
            closable
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {/* Risk Settings */}
        <Col xs={24} lg={12}>
          <Card title="Risk Management Settings">
            <Form
              form={form}
              layout="vertical"
              initialValues={riskSettings}
              onFinish={handleSaveSettings}
            >
              <Form.Item name="enableRiskManagement" valuePropName="checked">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Enable Risk Management</span>
                  <Switch />
                </div>
              </Form.Item>

              <Form.Item 
                name="maxPortfolioRisk" 
                label="Maximum Portfolio Risk (%)"
                rules={[{ required: true, min: 1, max: 100 }]}
              >
                <InputNumber 
                  min={1} 
                  max={100} 
                  style={{ width: '100%' }}
                  formatter={value => `${value}%`}
                  parser={value => value!.replace('%', '')}
                />
              </Form.Item>

              <Form.Item 
                name="maxPositionSize" 
                label="Maximum Position Size (%)"
                rules={[{ required: true, min: 1, max: 50 }]}
              >
                <InputNumber 
                  min={1} 
                  max={50} 
                  style={{ width: '100%' }}
                  formatter={value => `${value}%`}
                  parser={value => value!.replace('%', '')}
                />
              </Form.Item>

              <Form.Item name="enableStopLoss" valuePropName="checked">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Enable Stop Loss</span>
                  <Switch />
                </div>
              </Form.Item>

              <Form.Item 
                name="stopLossPercent" 
                label="Stop Loss (%)"
                rules={[{ required: true, min: 0.1, max: 20 }]}
              >
                <InputNumber 
                  min={0.1} 
                  max={20} 
                  step={0.1}
                  style={{ width: '100%' }}
                  formatter={value => `${value}%`}
                  parser={value => value!.replace('%', '')}
                />
              </Form.Item>

              <Form.Item name="enableTakeProfit" valuePropName="checked">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Enable Take Profit</span>
                  <Switch />
                </div>
              </Form.Item>

              <Form.Item 
                name="takeProfitPercent" 
                label="Take Profit (%)"
                rules={[{ required: true, min: 0.1, max: 50 }]}
              >
                <InputNumber 
                  min={0.1} 
                  max={50} 
                  step={0.1}
                  style={{ width: '100%' }}
                  formatter={value => `${value}%`}
                  parser={value => value!.replace('%', '')}
                />
              </Form.Item>

              <Form.Item 
                name="dailyLossLimit" 
                label="Daily Loss Limit (%)"
                rules={[{ required: true, min: 1, max: 20 }]}
              >
                <InputNumber 
                  min={1} 
                  max={20} 
                  style={{ width: '100%' }}
                  formatter={value => `${value}%`}
                  parser={value => value!.replace('%', '')}
                />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block size="large">
                  Save Risk Settings
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* Risk Analysis */}
        <Col xs={24} lg={12}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card title="Position Risk Analysis">
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span>Current Portfolio Risk:</span>
                    <span style={{ fontWeight: 'bold', color: getRiskLevelColor(riskAnalysis.currentRisk) }}>
                      {riskAnalysis.currentRisk}%
                    </span>
                  </div>
                  <Progress 
                    percent={riskAnalysis.currentRisk} 
                    strokeColor={getRiskLevelColor(riskAnalysis.currentRisk)}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span>Largest Position ({riskAnalysis.largestPosition.symbol}):</span>
                    <span style={{ fontWeight: 'bold' }}>
                      {riskAnalysis.largestPosition.percentage}%
                    </span>
                  </div>
                  <Progress 
                    percent={riskAnalysis.largestPosition.percentage} 
                    strokeColor="#1890ff"
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span>Diversification Score:</span>
                    <span style={{ fontWeight: 'bold', color: '#52c41a' }}>
                      {riskAnalysis.diversificationScore}/10
                    </span>
                  </div>
                  <Progress 
                    percent={riskAnalysis.diversificationScore * 10} 
                    strokeColor="#52c41a"
                  />
                </div>

                <div style={{ padding: '12px', background: '#f0f2f5', borderRadius: '6px' }}>
                  <h4>Risk Metrics</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span>Value at Risk (95%, 1d):</span>
                    <strong style={{ color: '#f5222d' }}>{riskAnalysis.portfolioVaR}%</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Expected Shortfall:</span>
                    <strong style={{ color: '#f5222d' }}>{riskAnalysis.expectedShortfall}%</strong>
                  </div>
                </div>
              </Card>
            </Col>

            <Col span={24}>
              <Card title="Risk Recommendations">
                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ color: '#52c41a' }}>✓ Good Practices</h4>
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    <li>Risk management is enabled</li>
                    <li>Stop loss orders are active</li>
                    <li>Position sizing is controlled</li>
                  </ul>
                </div>

                <div>
                  <h4 style={{ color: '#faad14' }}>⚠ Recommendations</h4>
                  <ul style={{ paddingLeft: '20px', margin: 0 }}>
                    <li>Consider reducing BTC allocation (45.2%)</li>
                    <li>Add more diversification to portfolio</li>
                    <li>Monitor correlation between positions</li>
                    <li>Review stop-loss levels regularly</li>
                  </ul>
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Recent Risk Events */}
      <Row style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card title="Recent Risk Events">
            <Table
              columns={riskEventsColumns}
              dataSource={riskEvents}
              pagination={{ pageSize: 10 }}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default RiskManagement;
