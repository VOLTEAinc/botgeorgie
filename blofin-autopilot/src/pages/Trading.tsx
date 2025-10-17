import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Select, Input, Form, notification } from 'antd';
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const { Option } = Select;

const Trading: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('BTCUSDT');
  const [orderType, setOrderType] = useState('market');
  const [orderSide, setOrderSide] = useState('buy');
  const [form] = Form.useForm();

  // Mock market data
  const [marketData, setMarketData] = useState({
    BTCUSDT: { price: 43250.5, change: 2.3 },
    ETHUSDT: { price: 2987.2, change: -1.2 },
    ADAUSDT: { price: 0.485, change: 0.8 },
  });

  // Mock order book data
  const [orderBook, setOrderBook] = useState({
    bids: [
      { price: 43248.5, amount: 0.5234 },
      { price: 43247.8, amount: 1.2345 },
      { price: 43246.2, amount: 0.8765 },
      { price: 43245.1, amount: 2.1234 },
      { price: 43244.7, amount: 0.9876 },
    ],
    asks: [
      { price: 43251.2, amount: 0.7654 },
      { price: 43252.8, amount: 1.4567 },
      { price: 43253.5, amount: 0.6789 },
      { price: 43254.9, amount: 1.8901 },
      { price: 43255.3, amount: 0.5432 },
    ]
  });

  // Mock trades data
  const [trades, setTrades] = useState([
    {
      key: '1',
      time: '15:23:45',
      symbol: 'BTCUSDT',
      side: 'Buy',
      amount: 0.1234,
      price: 43250.5,
      total: 5335.33,
      status: 'Filled'
    },
    {
      key: '2',
      time: '15:20:12',
      symbol: 'ETHUSDT',
      side: 'Sell',
      amount: 2.5,
      price: 2987.2,
      total: 7468.00,
      status: 'Filled'
    },
    {
      key: '3',
      time: '15:18:33',
      symbol: 'ADAUSDT',
      side: 'Buy',
      amount: 1000,
      price: 0.485,
      total: 485.00,
      status: 'Cancelled'
    },
  ]);

  // Price chart data
  const chartData = {
    labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'],
    datasets: [
      {
        label: selectedSymbol,
        data: [43000, 43150, 42980, 43200, 43100, 43300, 43250],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1,
      },
    ],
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
        text: `${selectedSymbol} Price Chart`,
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

  const orderBookColumns = [
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (value: number) => value.toFixed(4),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (value: number, record: any, index: number) => (
        <span style={{ color: index < 5 ? '#f5222d' : '#52c41a' }}>
          {value.toFixed(2)}
        </span>
      ),
    },
  ];

  const tradesColumns = [
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: 'Symbol',
      dataIndex: 'symbol',
      key: 'symbol',
    },
    {
      title: 'Side',
      dataIndex: 'side',
      key: 'side',
      render: (side: string) => (
        <span style={{ color: side === 'Buy' ? '#52c41a' : '#f5222d' }}>
          {side}
        </span>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (value: number) => value.toFixed(4),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span style={{ 
          color: status === 'Filled' ? '#52c41a' : 
                status === 'Cancelled' ? '#f5222d' : '#1890ff' 
        }}>
          {status}
        </span>
      ),
    },
  ];

  const handlePlaceOrder = (values: any) => {
    console.log('Order placed:', values);
    notification.success({
      message: 'Order Placed',
      description: `${orderSide.toUpperCase()} order for ${values.amount} ${selectedSymbol} placed successfully`,
    });
    form.resetFields();
  };

  const handleQuickTrade = (side: 'buy' | 'sell', percentage: number) => {
    const currentPrice = marketData[selectedSymbol as keyof typeof marketData].price;
    const amount = (10000 * percentage / 100) / currentPrice; // Assuming $10k balance
    
    notification.success({
      message: 'Quick Trade Executed',
      description: `${side.toUpperCase()} ${amount.toFixed(4)} ${selectedSymbol} at market price`,
    });
  };

  return (
    <div>
      <Row gutter={[16, 16]}>
        {/* Trading Controls */}
        <Col xs={24} lg={8}>
          <Card title="Place Order" className="trading-panel">
            <Form form={form} layout="vertical" onFinish={handlePlaceOrder}>
              {/* Symbol Selection */}
              <Form.Item label="Trading Pair">
                <Select 
                  value={selectedSymbol} 
                  onChange={setSelectedSymbol}
                  size="large"
                >
                  <Option value="BTCUSDT">BTC/USDT</Option>
                  <Option value="ETHUSDT">ETH/USDT</Option>
                  <Option value="ADAUSDT">ADA/USDT</Option>
                </Select>
              </Form.Item>

              {/* Current Price Display */}
              <div style={{ 
                padding: '12px', 
                background: '#f0f2f5', 
                borderRadius: '6px', 
                marginBottom: '16px' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Current Price:</span>
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
                    ${marketData[selectedSymbol as keyof typeof marketData].price.toFixed(2)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>24h Change:</span>
                  <span style={{ 
                    color: marketData[selectedSymbol as keyof typeof marketData].change >= 0 ? '#52c41a' : '#f5222d' 
                  }}>
                    {marketData[selectedSymbol as keyof typeof marketData].change >= 0 ? '+' : ''}
                    {marketData[selectedSymbol as keyof typeof marketData].change.toFixed(2)}%
                  </span>
                </div>
              </div>

              {/* Order Type */}
              <Form.Item label="Order Type">
                <Select value={orderType} onChange={setOrderType} size="large">
                  <Option value="market">Market Order</Option>
                  <Option value="limit">Limit Order</Option>
                </Select>
              </Form.Item>

              {/* Buy/Sell Toggle */}
              <Form.Item label="Side">
                <Select value={orderSide} onChange={setOrderSide} size="large">
                  <Option value="buy">Buy</Option>
                  <Option value="sell">Sell</Option>
                </Select>
              </Form.Item>

              {/* Amount */}
              <Form.Item 
                name="amount" 
                label="Amount"
                rules={[{ required: true, message: 'Please input amount' }]}
              >
                <Input 
                  placeholder="0.00" 
                  size="large"
                  suffix={selectedSymbol.replace('USDT', '')}
                />
              </Form.Item>

              {/* Price (for limit orders) */}
              {orderType === 'limit' && (
                <Form.Item 
                  name="price" 
                  label="Price"
                  rules={[{ required: true, message: 'Please input price' }]}
                >
                  <Input 
                    placeholder="0.00" 
                    size="large"
                    suffix="USDT"
                  />
                </Form.Item>
              )}

              {/* Submit Button */}
              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  size="large"
                  style={{ 
                    backgroundColor: orderSide === 'buy' ? '#52c41a' : '#f5222d',
                    borderColor: orderSide === 'buy' ? '#52c41a' : '#f5222d',
                  }}
                >
                  {orderSide === 'buy' ? 'BUY' : 'SELL'} {selectedSymbol}
                </Button>
              </Form.Item>
            </Form>

            {/* Quick Trade Buttons */}
            <div style={{ marginTop: '16px' }}>
              <h4>Quick Trade</h4>
              <Row gutter={[8, 8]}>
                <Col span={12}>
                  <Button 
                    block 
                    onClick={() => handleQuickTrade('buy', 25)}
                    style={{ color: '#52c41a', borderColor: '#52c41a' }}
                  >
                    Buy 25%
                  </Button>
                </Col>
                <Col span={12}>
                  <Button 
                    block 
                    onClick={() => handleQuickTrade('sell', 25)}
                    style={{ color: '#f5222d', borderColor: '#f5222d' }}
                  >
                    Sell 25%
                  </Button>
                </Col>
                <Col span={12}>
                  <Button 
                    block 
                    onClick={() => handleQuickTrade('buy', 50)}
                    style={{ color: '#52c41a', borderColor: '#52c41a' }}
                  >
                    Buy 50%
                  </Button>
                </Col>
                <Col span={12}>
                  <Button 
                    block 
                    onClick={() => handleQuickTrade('sell', 50)}
                    style={{ color: '#f5222d', borderColor: '#f5222d' }}
                  >
                    Sell 50%
                  </Button>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* Price Chart */}
        <Col xs={24} lg={16}>
          <Card title={`${selectedSymbol} Price Chart`} style={{ height: '600px' }}>
            <div style={{ height: '500px' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        {/* Order Book */}
        <Col xs={24} lg={12}>
          <Card title="Order Book" className="trading-panel">
            <div className="order-book">
              <Table
                columns={orderBookColumns}
                dataSource={[...orderBook.asks.reverse(), ...orderBook.bids]}
                pagination={false}
                size="small"
                rowKey={(record, index) => `${record.price}-${index}`}
              />
            </div>
          </Card>
        </Col>

        {/* Recent Trades */}
        <Col xs={24} lg={12}>
          <Card title="Recent Trades" className="trading-panel">
            <Table
              columns={tradesColumns}
              dataSource={trades}
              pagination={{ pageSize: 5, size: 'small' }}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Trading;
