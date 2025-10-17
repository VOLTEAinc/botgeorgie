import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Button, Switch, Alert, Space } from 'antd';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  TrophyOutlined,
  DollarCircleOutlined,
  RiseOutlined,
  FallOutlined
} from '@ant-design/icons';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  const [isAutopilotActive, setIsAutopilotActive] = useState(false);
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 25430.50,
    dayChange: 1234.50,
    dayChangePercent: 5.1,
    totalReturn: 4567.89,
    totalReturnPercent: 21.9,
  });

  const [performanceData, setPerformanceData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Portfolio Value',
        data: [20000, 21500, 19800, 23400, 24800, 25430],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
  });

  const toggleAutopilot = () => {
    setIsAutopilotActive(!isAutopilotActive);
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Portfolio Performance',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value: any) {
            return '$' + value.toLocaleString();
          }
        }
      }
    },
  };

  return (
    <div>
      {/* Autopilot Control */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card>
            <Row align="middle" justify="space-between">
              <Col>
                <Space size="large">
                  <div>
                    <h2 style={{ margin: 0, color: isAutopilotActive ? '#52c41a' : '#8c8c8c' }}>
                      {isAutopilotActive ? 'Autopilot Active' : 'Autopilot Inactive'}
                    </h2>
                    <p style={{ margin: 0, color: '#666' }}>
                      {isAutopilotActive 
                        ? 'Trading strategies are running automatically' 
                        : 'Click to start automated trading'
                      }
                    </p>
                  </div>
                </Space>
              </Col>
              <Col>
                <Button
                  type="primary"
                  size="large"
                  icon={isAutopilotActive ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={toggleAutopilot}
                  style={{
                    backgroundColor: isAutopilotActive ? '#f5222d' : '#52c41a',
                    borderColor: isAutopilotActive ? '#f5222d' : '#52c41a',
                  }}
                >
                  {isAutopilotActive ? 'Stop Autopilot' : 'Start Autopilot'}
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      {/* Status Alert */}
      {isAutopilotActive && (
        <Row style={{ marginBottom: 24 }}>
          <Col span={24}>
            <Alert
              message="Autopilot Status"
              description="3 strategies active • Last trade: 2 minutes ago • Risk level: Low"
              type="success"
              showIcon
            />
          </Col>
        </Row>
      )}

      {/* Portfolio Stats */}
      <Row gutter={[16, 16]} className="dashboard-stats">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <Statistic
              title={<span style={{ color: 'white' }}>Total Portfolio Value</span>}
              value={portfolioData.totalValue}
              precision={2}
              valueStyle={{ color: 'white', fontSize: '24px' }}
              prefix={<DollarCircleOutlined />}
            />
            <div className={`stat-change ${portfolioData.dayChange >= 0 ? 'positive' : 'negative'}`}>
              {portfolioData.dayChange >= 0 ? <RiseOutlined /> : <FallOutlined />}
              {Math.abs(portfolioData.dayChangePercent)}% today
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <Statistic
              title={<span style={{ color: 'white' }}>Day Change</span>}
              value={portfolioData.dayChange}
              precision={2}
              valueStyle={{ color: 'white', fontSize: '24px' }}
              prefix={portfolioData.dayChange >= 0 ? <RiseOutlined /> : <FallOutlined />}
            />
            <div className="stat-change">
              {portfolioData.dayChangePercent}% from yesterday
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <Statistic
              title={<span style={{ color: 'white' }}>Total Return</span>}
              value={portfolioData.totalReturn}
              precision={2}
              valueStyle={{ color: 'white', fontSize: '24px' }}
              prefix={<TrophyOutlined />}
            />
            <div className="stat-change">
              {portfolioData.totalReturnPercent}% total return
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
            <Statistic
              title={<span style={{ color: 'white' }}>Active Strategies</span>}
              value={isAutopilotActive ? 3 : 0}
              valueStyle={{ color: 'white', fontSize: '24px' }}
            />
            <div className="stat-change">
              {isAutopilotActive ? 'Running smoothly' : 'Paused'}
            </div>
          </Card>
        </Col>
      </Row>

      {/* Performance Chart */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Portfolio Performance" style={{ height: '400px' }}>
            <div className="chart-container">
              <Line data={performanceData} options={chartOptions} />
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Quick Actions" style={{ height: '400px' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Button type="primary" block size="large">
                View Trading History
              </Button>
              <Button block size="large">
                Adjust Risk Settings
              </Button>
              <Button block size="large">
                Configure Strategies
              </Button>
              <Button block size="large">
                Export Reports
              </Button>
              
              <div style={{ marginTop: '24px' }}>
                <h4>Today's Summary</h4>
                <p><strong>Trades Executed:</strong> 12</p>
                <p><strong>Win Rate:</strong> 75%</p>
                <p><strong>Best Trade:</strong> +$234</p>
                <p><strong>Worst Trade:</strong> -$45</p>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="Recent Activity">
            <div>
              <div style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <strong>15:23</strong> - Strategy "Moving Average Crossover" executed BUY BTCUSDT at $43,250
              </div>
              <div style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <strong>14:45</strong> - Risk management triggered: Stop-loss for ETHUSDT position
              </div>
              <div style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <strong>14:12</strong> - Strategy "Grid Trading" placed 6 limit orders for ADAUSDT
              </div>
              <div style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                <strong>13:58</strong> - Portfolio rebalancing completed successfully
              </div>
              <div style={{ padding: '8px 0' }}>
                <strong>13:30</strong> - Daily P&L target reached: +5.1% (+$1,234.50)
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
