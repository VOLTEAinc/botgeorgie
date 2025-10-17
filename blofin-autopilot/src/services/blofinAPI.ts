import axios from 'axios';
import { MarketData, OrderBookData, Trade, Portfolio } from '../types';

// BloFin API configuration
const API_BASE_URL = 'https://openapi.blofin.com';
const WS_BASE_URL = 'wss://ws.blofin.com/ws/v1';

class BloFinAPIService {
  private apiKey: string = '';
  private apiSecret: string = '';
  private baseURL: string = API_BASE_URL;

  constructor() {
    this.setupInterceptors();
  }

  setCredentials(apiKey: string, apiSecret: string) {
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
  }

  private setupInterceptors() {
    axios.interceptors.request.use(
      (config) => {
        if (this.apiKey) {
          config.headers['Authorization'] = `Bearer ${this.apiKey}`;
        }
        config.headers['Content-Type'] = 'application/json';
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Market data endpoints
  async getMarketData(symbols: string[]): Promise<MarketData[]> {
    try {
      const response = await axios.get(`${this.baseURL}/api/v1/market/tickers`, {
        params: { symbols: symbols.join(',') }
      });
      
      return response.data.data.map((ticker: any) => ({
        symbol: ticker.symbol,
        price: parseFloat(ticker.last),
        change24h: parseFloat(ticker.change24h),
        volume24h: parseFloat(ticker.volume24h),
        high24h: parseFloat(ticker.high24h),
        low24h: parseFloat(ticker.low24h),
        timestamp: Date.now()
      }));
    } catch (error) {
      console.error('Failed to fetch market data:', error);
      // Return mock data for development
      return this.getMockMarketData(symbols);
    }
  }

  async getOrderBook(symbol: string): Promise<OrderBookData> {
    try {
      const response = await axios.get(`${this.baseURL}/api/v1/market/depth`, {
        params: { symbol }
      });
      
      return {
        symbol,
        bids: response.data.data.bids.map((bid: string[]) => [parseFloat(bid[0]), parseFloat(bid[1])]),
        asks: response.data.data.asks.map((ask: string[]) => [parseFloat(ask[0]), parseFloat(ask[1])]),
        timestamp: Date.now()
      };
    } catch (error) {
      console.error('Failed to fetch order book:', error);
      return this.getMockOrderBook(symbol);
    }
  }

  // Trading endpoints
  async placeOrder(
    symbol: string,
    side: 'buy' | 'sell',
    amount: number,
    price?: number,
    type: 'market' | 'limit' = 'market'
  ): Promise<Trade> {
    try {
      const orderData = {
        symbol,
        side,
        amount: amount.toString(),
        type,
        ...(price && { price: price.toString() })
      };

      const response = await axios.post(`${this.baseURL}/api/v1/trade/order`, orderData);
      
      return {
        id: response.data.data.orderId,
        symbol,
        side,
        amount,
        price: price || 0,
        timestamp: Date.now(),
        status: 'pending',
        strategy: 'manual'
      };
    } catch (error) {
      console.error('Failed to place order:', error);
      throw error;
    }
  }

  async getOpenOrders(): Promise<Trade[]> {
    try {
      const response = await axios.get(`${this.baseURL}/api/v1/trade/orders/open`);
      
      return response.data.data.map((order: any) => ({
        id: order.orderId,
        symbol: order.symbol,
        side: order.side,
        amount: parseFloat(order.amount),
        price: parseFloat(order.price),
        timestamp: order.createTime,
        status: order.status,
        strategy: 'unknown'
      }));
    } catch (error) {
      console.error('Failed to fetch open orders:', error);
      return [];
    }
  }

  async cancelOrder(orderId: string): Promise<boolean> {
    try {
      await axios.delete(`${this.baseURL}/api/v1/trade/order/${orderId}`);
      return true;
    } catch (error) {
      console.error('Failed to cancel order:', error);
      return false;
    }
  }

  // Portfolio endpoints
  async getPortfolio(): Promise<Portfolio> {
    try {
      const response = await axios.get(`${this.baseURL}/api/v1/account/balance`);
      
      const balances = response.data.data;
      const totalValue = balances.reduce((sum: number, balance: any) => 
        sum + (parseFloat(balance.available) + parseFloat(balance.locked)), 0
      );

      return {
        totalValue,
        availableBalance: balances.find((b: any) => b.currency === 'USDT')?.available || 0,
        positions: balances.filter((b: any) => parseFloat(b.available) > 0).map((balance: any) => ({
          symbol: balance.currency,
          amount: parseFloat(balance.available),
          averagePrice: 1, // This would need to be calculated from trade history
          unrealizedPnL: 0,
          realizedPnL: 0,
          timestamp: Date.now()
        })),
        performance: {
          totalReturn: 0,
          totalReturnPercent: 0,
          dayReturn: 0,
          dayReturnPercent: 0,
          bestPerformingAsset: '',
          worstPerformingAsset: ''
        }
      };
    } catch (error) {
      console.error('Failed to fetch portfolio:', error);
      return this.getMockPortfolio();
    }
  }

  // WebSocket connection for real-time data
  connectWebSocket(onMessage: (data: any) => void): WebSocket {
    const ws = new WebSocket(WS_BASE_URL);
    
    ws.onopen = () => {
      console.log('WebSocket connected');
      // Subscribe to relevant channels
      ws.send(JSON.stringify({
        op: 'subscribe',
        args: ['tickers', 'trades']
      }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
    };

    return ws;
  }

  // Mock data methods for development
  private getMockMarketData(symbols: string[]): MarketData[] {
    return symbols.map(symbol => ({
      symbol,
      price: Math.random() * 100 + 1,
      change24h: (Math.random() - 0.5) * 10,
      volume24h: Math.random() * 1000000,
      high24h: Math.random() * 110 + 1,
      low24h: Math.random() * 90 + 1,
      timestamp: Date.now()
    }));
  }

  private getMockOrderBook(symbol: string): OrderBookData {
    const basePrice = Math.random() * 100 + 1;
    return {
      symbol,
      bids: Array.from({ length: 10 }, (_, i) => [
        basePrice - (i + 1) * 0.01,
        Math.random() * 1000
      ]),
      asks: Array.from({ length: 10 }, (_, i) => [
        basePrice + (i + 1) * 0.01,
        Math.random() * 1000
      ]),
      timestamp: Date.now()
    };
  }

  private getMockPortfolio(): Portfolio {
    return {
      totalValue: 10000,
      availableBalance: 5000,
      positions: [
        {
          symbol: 'BTC',
          amount: 0.5,
          averagePrice: 45000,
          unrealizedPnL: 1000,
          realizedPnL: 500,
          timestamp: Date.now()
        },
        {
          symbol: 'ETH',
          amount: 5,
          averagePrice: 3000,
          unrealizedPnL: 500,
          realizedPnL: 200,
          timestamp: Date.now()
        }
      ],
      performance: {
        totalReturn: 1700,
        totalReturnPercent: 20.4,
        dayReturn: 150,
        dayReturnPercent: 1.8,
        bestPerformingAsset: 'BTC',
        worstPerformingAsset: 'ETH'
      }
    };
  }
}

export const blofinAPI = new BloFinAPIService();
