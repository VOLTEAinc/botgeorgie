// Trading strategy types
export interface TradingStrategy {
  id: string;
  name: string;
  description: string;
  parameters: StrategyParameter[];
  isActive: boolean;
  performance: StrategyPerformance;
}

export interface StrategyParameter {
  name: string;
  type: 'number' | 'string' | 'boolean' | 'select';
  value: any;
  min?: number;
  max?: number;
  options?: string[];
  description: string;
}

export interface StrategyPerformance {
  totalReturn: number;
  sharpeRatio: number;
  maxDrawdown: number;
  winRate: number;
  totalTrades: number;
}

// Market data types
export interface MarketData {
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  timestamp: number;
}

export interface OrderBookData {
  symbol: string;
  bids: [number, number][];
  asks: [number, number][];
  timestamp: number;
}

// Trading types
export interface Trade {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  amount: number;
  price: number;
  timestamp: number;
  status: 'pending' | 'filled' | 'cancelled';
  strategy: string;
}

export interface Position {
  symbol: string;
  amount: number;
  averagePrice: number;
  unrealizedPnL: number;
  realizedPnL: number;
  timestamp: number;
}

// Portfolio types
export interface Portfolio {
  totalValue: number;
  availableBalance: number;
  positions: Position[];
  performance: PortfolioPerformance;
}

export interface PortfolioPerformance {
  totalReturn: number;
  totalReturnPercent: number;
  dayReturn: number;
  dayReturnPercent: number;
  bestPerformingAsset: string;
  worstPerformingAsset: string;
}

// Risk management types
export interface RiskSettings {
  maxPortfolioRisk: number;
  maxPositionSize: number;
  stopLossPercent: number;
  takeProfitPercent: number;
  dailyLossLimit: number;
  enableRiskManagement: boolean;
}

// User interface types
export interface User {
  id: string;
  email: string;
  name: string;
  apiKey: string;
  apiSecret: string;
  isActive: boolean;
  createdAt: string;
}

export interface AppState {
  user: User | null;
  portfolio: Portfolio;
  strategies: TradingStrategy[];
  trades: Trade[];
  marketData: MarketData[];
  riskSettings: RiskSettings;
  isAutopilotActive: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  timestamp: number;
  read: boolean;
}
