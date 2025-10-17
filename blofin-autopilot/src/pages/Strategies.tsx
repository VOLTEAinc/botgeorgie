import React, { useState } from 'react';
import { Row, Col, Card, Switch, Button, Table, Modal, Form, InputNumber, Select, notification } from 'antd';
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  SettingOutlined,
  TrophyOutlined,
  AlertOutlined,
  RobotOutlined
} from '@ant-design/icons';

const { Option } = Select;

const Strategies: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [configModalVisible, setConfigModalVisible] = useState(false);
  const [form] = Form.useForm();

  const [strategies, setStrategies] = useState([
    {
      id: '1',
      name: 'Moving Average Crossover',
      description: 'Buy when short-term MA crosses above long-term MA, sell when opposite occurs',
      isActive: true,
      performance: {
        totalReturn: 15.6,
        sharpeRatio: 1.8,
        maxDrawdown: -8.2,
        winRate: 68.5,
        totalTrades: 234
      },
      parameters: {
        shortPeriod: 10,
        longPeriod: 30,
        symbol: 'BTCUSDT'
      }
    },
    {
      id: '2',
      name: 'RSI Mean Reversion',
      description: 'Buy when RSI < 30 (oversold), sell when RSI > 70 (overbought)',
      isActive: false,
      performance: {
        totalReturn: 12.3,
        sharpeRatio: 1.4,
        maxDrawdown: -12.5,
        winRate: 72.1,
        totalTrades: 189
      },
      parameters: {
        period: 14,
        overboughtLevel: 70,
        oversoldLevel: 30,
        symbol: 'ETHUSDT'
      }
    },
    {
      id: '3',
      name: 'Grid Trading',
      description: 'Place buy/sell orders at regular intervals around current price',
      isActive: true,
      performance: {
        totalReturn: 8.9,
        sharpeRatio: 2.1,
        maxDrawdown: -5.3,
        winRate: 85.2,
        totalTrades: 567
      },
      parameters: {
        gridSize: 0.01,
        gridLevels: 10,
        baseAmount: 100,
        symbol: 'ADAUSDT'
      }
    },
    {
      id: '4',
      name: 'Bollinger Bands',
      description: 'Buy when price touches lower band, sell when price touches upper band',
      isActive: false,
      performance: {
        totalReturn: 18.7,
        sharpeRatio: 1.6,
        maxDrawdown: -10.1,
        winRate: 61.3,
        totalTrades: 145
      },
      parameters: {
        period: 20,
        standardDeviations: 2,
        symbol: 'BTCUSDT'
      }
    },
    {
      id: '5',
      name: 'DCA Strategy',
      description: 'Dollar-cost averaging with regular purchases regardless of price',
      isActive: true,
      performance: {
        totalReturn: 25.4,
        sharpeRatio: 1.2,
        maxDrawdown: -15.8,
        winRate: 45.6,
        totalTrades: 89
      },
      parameters: {
        interval: '1d',
        amount: 100,
        symbol: 'BTCUSDT'
      }
    }
  ]);

  const toggleStrategy = (strategyId: string) => {
    setStrategies(prev => 
      prev.map(strategy => 
        strategy.id === strategyId 
          ? { ...strategy, isActive: !strategy.isActive }
          : strategy
      )
    );
    
    const strategy = strategies.find(s => s.id === strategyId);
    notification.success({
      message: 'Strategy Updated',
      description: `${strategy?.name} has been ${!strategy?.isActive ? 'activated' : 'deactivated'}`,
    });
  };

  const openConfigModal = (strategyId: string) => {
    const strategy = strategies.find(s => s.id === strategyId);
    if (strategy) {
      setSelectedStrategy(strategyId);
      form.setFieldsValue(strategy.parameters);
      setConfigModalVisible(true);
    }
  };

  const handleConfigSave = (values: any) => {
    setStrategies(prev => 
      prev.map(strategy => 
        strategy.id === selectedStrategy 
          ? { ...strategy, parameters: values }
          : strategy
      )
    );
    
    setConfigModalVisible(false);
    notification.success({
      message: 'Configuration Saved',
      description: 'Strategy parameters have been updated successfully',
    });
  };

  const strategyColumns = [
    {
      title: 'Strategy',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RobotOutlined style={{ color: record.isActive ? '#52c41a' : '#8c8c8c' }} />
            <strong style={{ fontSize: '16px' }}>{name}</strong>
          </div>
          <div style={{ color: '#666', fontSize: '12px', marginTop: '4px' }}>
            {record.description}
          </div>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'status',
      render: (isActive: boolean, record: any) => (
        <div style={{ textAlign: 'center' }}>
          <Switch
            checked={isActive}
            onChange={() => toggleStrategy(record.id)}
            checkedChildren="ON"
            unCheckedChildren="OFF"
          />
          <div style={{ 
            color: isActive ? '#52c41a' : '#8c8c8c',
            fontSize: '12px',
            marginTop: '4px'
          }}>
            {isActive ? 'Active' : 'Inactive'}
          </div>
        </div>
      ),
    },
    {
      title: 'Return',
      dataIndex: ['performance', 'totalReturn'],
      key: 'return',
      render: (totalReturn: number) => (
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            color: totalReturn >= 0 ? '#52c41a' : '#f5222d',
            fontSize: '16px',
            fontWeight: 'bold'
          }}>
            {totalReturn >= 0 ? '+' : ''}{totalReturn.toFixed(1)}%
          </div>
        </div>
      ),
    },
    {
      title: 'Sharpe Ratio',
      dataIndex: ['performance', 'sharpeRatio'],
      key: 'sharpe',
      render: (sharpeRatio: number) => (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '16px' }}>{sharpeRatio.toFixed(2)}</div>
        </div>
      ),
    },
    {
      title: 'Win Rate',
      dataIndex: ['performance', 'winRate'],
      key: 'winRate',
      render: (winRate: number) => (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '16px' }}>{winRate.toFixed(1)}%</div>
        </div>
      ),
    },
    {
      title: 'Total Trades',
      dataIndex: ['performance', 'totalTrades'],
      key: 'trades',
      render: (totalTrades: number) => (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '16px' }}>{totalTrades}</div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: any) => (
        <div style={{ textAlign: 'center' }}>
          <Button
            type="text"
            icon={<SettingOutlined />}
            onClick={() => openConfigModal(record.id)}
            title="Configure Strategy"
          />
        </div>
      ),
    },
  ];

  const activeStrategies = strategies.filter(s => s.isActive);
  const totalActiveStrategies = activeStrategies.length;
  const averageReturn = totalActiveStrategies > 0 
    ? activeStrategies.reduce((sum, s) => sum + s.performance.totalReturn, 0) / totalActiveStrategies 
    : 0;

  return (
    <div>
      {/* Strategy Overview */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <RobotOutlined style={{ fontSize: '32px', color: '#1890ff', marginBottom: '8px' }} />
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                {totalActiveStrategies}
              </div>
              <div style={{ color: '#666' }}>Active Strategies</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <TrophyOutlined style={{ fontSize: '32px', color: '#52c41a', marginBottom: '8px' }} />
              <div style={{ 
                fontSize: '24px', 
                fontWeight: 'bold',
                color: averageReturn >= 0 ? '#52c41a' : '#f5222d'
              }}>
                {averageReturn >= 0 ? '+' : ''}{averageReturn.toFixed(1)}%
              </div>
              <div style={{ color: '#666' }}>Average Return</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <AlertOutlined style={{ fontSize: '32px', color: '#faad14', marginBottom: '8px' }} />
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
                Medium
              </div>
              <div style={{ color: '#666' }}>Risk Level</div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Strategy Controls */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: 0 }}>Strategy Management</h3>
                <p style={{ margin: '4px 0 0', color: '#666' }}>
                  Configure and monitor your automated trading strategies
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button 
                  type="primary" 
                  icon={<PlayCircleOutlined />}
                  onClick={() => {
                    notification.success({
                      message: 'All Strategies Started',
                      description: 'All available strategies have been activated',
                    });
                  }}
                >
                  Start All
                </Button>
                <Button 
                  icon={<PauseCircleOutlined />}
                  onClick={() => {
                    setStrategies(prev => prev.map(s => ({ ...s, isActive: false })));
                    notification.warning({
                      message: 'All Strategies Stopped',
                      description: 'All strategies have been deactivated',
                    });
                  }}
                >
                  Stop All
                </Button>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Strategies Table */}
      <Row>
        <Col span={24}>
          <Card title="Available Strategies">
            <Table
              columns={strategyColumns}
              dataSource={strategies}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: 800 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Configuration Modal */}
      <Modal
        title={`Configure ${strategies.find(s => s.id === selectedStrategy)?.name}`}
        open={configModalVisible}
        onCancel={() => setConfigModalVisible(false)}
        onOk={form.submit}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleConfigSave}
        >
          {selectedStrategy && (() => {
            const strategy = strategies.find(s => s.id === selectedStrategy);
            if (!strategy) return null;

            switch (strategy.name) {
              case 'Moving Average Crossover':
                return (
                  <>
                    <Form.Item name="shortPeriod" label="Short Period" rules={[{ required: true }]}>
                      <InputNumber min={1} max={100} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="longPeriod" label="Long Period" rules={[{ required: true }]}>
                      <InputNumber min={1} max={200} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="symbol" label="Trading Pair" rules={[{ required: true }]}>
                      <Select style={{ width: '100%' }}>
                        <Option value="BTCUSDT">BTC/USDT</Option>
                        <Option value="ETHUSDT">ETH/USDT</Option>
                        <Option value="ADAUSDT">ADA/USDT</Option>
                      </Select>
                    </Form.Item>
                  </>
                );
              
              case 'RSI Mean Reversion':
                return (
                  <>
                    <Form.Item name="period" label="RSI Period" rules={[{ required: true }]}>
                      <InputNumber min={2} max={50} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="overboughtLevel" label="Overbought Level" rules={[{ required: true }]}>
                      <InputNumber min={50} max={90} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="oversoldLevel" label="Oversold Level" rules={[{ required: true }]}>
                      <InputNumber min={10} max={50} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="symbol" label="Trading Pair" rules={[{ required: true }]}>
                      <Select style={{ width: '100%' }}>
                        <Option value="BTCUSDT">BTC/USDT</Option>
                        <Option value="ETHUSDT">ETH/USDT</Option>
                        <Option value="ADAUSDT">ADA/USDT</Option>
                      </Select>
                    </Form.Item>
                  </>
                );

              case 'Grid Trading':
                return (
                  <>
                    <Form.Item name="gridSize" label="Grid Size (%)" rules={[{ required: true }]}>
                      <InputNumber min={0.001} max={0.1} step={0.001} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="gridLevels" label="Grid Levels" rules={[{ required: true }]}>
                      <InputNumber min={2} max={20} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="baseAmount" label="Base Amount (USDT)" rules={[{ required: true }]}>
                      <InputNumber min={10} max={10000} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="symbol" label="Trading Pair" rules={[{ required: true }]}>
                      <Select style={{ width: '100%' }}>
                        <Option value="BTCUSDT">BTC/USDT</Option>
                        <Option value="ETHUSDT">ETH/USDT</Option>
                        <Option value="ADAUSDT">ADA/USDT</Option>
                      </Select>
                    </Form.Item>
                  </>
                );

              default:
                return <div>Configuration not available for this strategy.</div>;
            }
          })()}
        </Form>
      </Modal>
    </div>
  );
};

export default Strategies;
