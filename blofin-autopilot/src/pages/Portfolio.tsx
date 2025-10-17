import React from 'react';
import { Row, Col, Card, Table, Progress, Statistic } from 'antd';
import { Pie, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import {
  RiseOutlined,
  FallOutlined,
  DollarCircleOutlined,
  TrophyOutlined
} from '@ant-design/icons';

ChartJS.register(ArcElement, Tooltip, Legend);

const Portfolio: React.FC = () => {
  // Mock portfolio data
  const portfolioData = {
    totalValue: 25430.50,
    availableBalance: 5200.30,
    totalReturn: 4567.89,
    totalReturnPercent: 21.9,
    dayReturn: 1234.50,
    dayReturnPercent: 5.1,
  };

  const positions = [
    {
      key: '1',
      symbol: 'BTC',
      name: 'Bitcoin',
      amount: 0.5234,
      averagePrice: 42500.00,
      currentPrice: 43250.50,
      marketValue: 22632.45,
      pnl: 392.76,
      pnlPercent: 1.77,
      allocation: 45.2,
    },
    {
      key: '2',
      symbol: 'ETH',
      name: 'Ethereum',
      amount: 5.2345,
      averagePrice: 2850.00,
      currentPrice: 2987.20,
      marketValue: 15639.81,
      pnl: 718.19,
      pnlPercent: 4.81,
      allocation: 31.2,
    },
    {
      key: '3',
      symbol: 'ADA',
      name: 'Cardano',
      amount: 12000,
      averagePrice: 0.465,
      currentPrice: 0.485,
      marketValue: 5820.00,
      pnl: 240.00,
      pnlPercent: 4.30,
      allocation: 11.6,
    },
    {
      key: '4',
      symbol: 'USDT',
      name: 'Tether USD',
      amount: 3000,
      averagePrice: 1.00,
      currentPrice: 1.00,
      marketValue: 3000.00,
      pnl: 0,
      pnlPercent: 0,
      allocation: 12.0,
    },
  ];

  const allocationData = {
    labels: positions.map(p => p.symbol),
    datasets: [
      {
        data: positions.map(p => p.allocation),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.parsed}%`;
          }
        }
      }
    },
  };

  const performanceData = {
    labels: ['Profitable', 'Break Even', 'Loss'],
    datasets: [
      {
        data: [75, 15, 10],
        backgroundColor: ['#52c41a', '#faad14', '#f5222d'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const positionsColumns = [
    {
      title: 'Asset',
      dataIndex: 'symbol',
      key: 'symbol',
      render: (symbol: string, record: any) => (
        <div>
          <strong style={{ fontSize: '16px' }}>{symbol}</strong>
          <br />
          <span style={{ color: '#666', fontSize: '12px' }}>{record.name}</span>
        </div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number, record: any) => (
        <div>
          <div>{amount.toFixed(4)}</div>
          <div style={{ color: '#666', fontSize: '12px' }}>
            Avg: ${record.averagePrice.toFixed(2)}
          </div>
        </div>
      ),
    },
    {
      title: 'Current Price',
      dataIndex: 'currentPrice',
      key: 'currentPrice',
      render: (price: number) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Market Value',
      dataIndex: 'marketValue',
      key: 'marketValue',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'P&L',
      dataIndex: 'pnl',
      key: 'pnl',
      render: (pnl: number, record: any) => (
        <div>
          <div style={{ color: pnl >= 0 ? '#52c41a' : '#f5222d' }}>
            {pnl >= 0 ? <RiseOutlined /> : <FallOutlined />}
            ${Math.abs(pnl).toFixed(2)}
          </div>
          <div style={{ 
            color: record.pnlPercent >= 0 ? '#52c41a' : '#f5222d',
            fontSize: '12px' 
          }}>
            {record.pnlPercent >= 0 ? '+' : ''}{record.pnlPercent.toFixed(2)}%
          </div>
        </div>
      ),
    },
    {
      title: 'Allocation',
      dataIndex: 'allocation',
      key: 'allocation',
      render: (allocation: number) => (
        <div>
          <Progress percent={allocation} size="small" />
          <div style={{ textAlign: 'center', fontSize: '12px', marginTop: '4px' }}>
            {allocation.toFixed(1)}%
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Portfolio Summary */}
      <Row gutter={[16, 16]} className="portfolio-summary">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Portfolio Value"
              value={portfolioData.totalValue}
              precision={2}
              valueStyle={{ color: '#1890ff' }}
              prefix={<DollarCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Available Balance"
              value={portfolioData.availableBalance}
              precision={2}
              valueStyle={{ color: '#52c41a' }}
              prefix={<DollarCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Return"
              value={portfolioData.totalReturn}
              precision={2}
              valueStyle={{ color: '#52c41a' }}
              prefix={<TrophyOutlined />}
              suffix={`(${portfolioData.totalReturnPercent.toFixed(1)}%)`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Day Return"
              value={portfolioData.dayReturn}
              precision={2}
              valueStyle={{ color: portfolioData.dayReturn >= 0 ? '#52c41a' : '#f5222d' }}
              prefix={portfolioData.dayReturn >= 0 ? <RiseOutlined /> : <FallOutlined />}
              suffix={`(${portfolioData.dayReturnPercent.toFixed(1)}%)`}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        {/* Positions Table */}
        <Col xs={24} lg={16}>
          <Card title="Current Positions">
            <Table
              columns={positionsColumns}
              dataSource={positions}
              pagination={false}
              scroll={{ x: 800 }}
            />
          </Card>
        </Col>

        {/* Portfolio Analytics */}
        <Col xs={24} lg={8}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card title="Asset Allocation" style={{ height: '300px' }}>
                <div style={{ height: '200px' }}>
                  <Pie data={allocationData} options={pieOptions} />
                </div>
              </Card>
            </Col>
            <Col span={24}>
              <Card title="Performance Distribution" style={{ height: '300px' }}>
                <div style={{ height: '200px' }}>
                  <Doughnut data={performanceData} options={pieOptions} />
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Portfolio Metrics */}
      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={12}>
          <Card title="Portfolio Metrics">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Statistic
                  title="Sharpe Ratio"
                  value={2.34}
                  precision={2}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Max Drawdown"
                  value={-8.5}
                  precision={1}
                  suffix="%"
                  valueStyle={{ color: '#f5222d' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Win Rate"
                  value={75.3}
                  precision={1}
                  suffix="%"
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Total Trades"
                  value={1247}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Best Trade"
                  value={2456.78}
                  precision={2}
                  prefix="$"
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Worst Trade"
                  value={-445.32}
                  precision={2}
                  prefix="$"
                  valueStyle={{ color: '#f5222d' }}
                />
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Risk Analysis">
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Portfolio Risk Level:</span>
                <span className="risk-level medium">Medium</span>
              </div>
              <Progress percent={45} status="active" strokeColor="#faad14" />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Diversification Score:</span>
                <strong>7.8/10</strong>
              </div>
              <Progress percent={78} strokeColor="#52c41a" />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span>Largest Position:</span>
                <strong>BTC (45.2%)</strong>
              </div>
              <Progress percent={45.2} strokeColor="#1890ff" />
            </div>

            <div>
              <h4>Risk Recommendations:</h4>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li>Consider reducing BTC allocation</li>
                <li>Add more diversification to altcoins</li>
                <li>Current risk level is acceptable</li>
              </ul>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Portfolio;
