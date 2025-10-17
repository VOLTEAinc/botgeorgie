import { TradingStrategy, MarketData, Trade, Position } from '../types';

// Base strategy interface
abstract class BaseStrategy {
  abstract execute(marketData: MarketData[], portfolio: Position[]): Promise<Trade[]>;
  abstract getName(): string;
  abstract getDescription(): string;
}

// Moving Average Crossover Strategy
class MovingAverageCrossoverStrategy extends BaseStrategy {
  private shortPeriod: number;
  private longPeriod: number;
  private symbol: string;

  constructor(shortPeriod: number = 10, longPeriod: number = 30, symbol: string = 'BTCUSDT') {
    super();
    this.shortPeriod = shortPeriod;
    this.longPeriod = longPeriod;
    this.symbol = symbol;
  }

  getName(): string {
    return 'Moving Average Crossover';
  }

  getDescription(): string {
    return `Buy when ${this.shortPeriod}-period MA crosses above ${this.longPeriod}-period MA, sell when opposite occurs`;
  }

  async execute(marketData: MarketData[], portfolio: Position[]): Promise<Trade[]> {
    const trades: Trade[] = [];
    
    // Simple implementation - in practice, you'd need historical data
    const currentData = marketData.find(d => d.symbol === this.symbol);
    if (!currentData) return trades;

    const currentPosition = portfolio.find(p => p.symbol === this.symbol);
    const hasPosition = currentPosition && currentPosition.amount > 0;

    // Mock signal generation (you'd implement actual MA calculation here)
    const signal = this.generateMockSignal();
    
    if (signal === 'buy' && !hasPosition) {
      trades.push({
        id: `trade_${Date.now()}`,
        symbol: this.symbol,
        side: 'buy',
        amount: 100, // Mock amount
        price: currentData.price,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });
    } else if (signal === 'sell' && hasPosition) {
      trades.push({
        id: `trade_${Date.now()}`,
        symbol: this.symbol,
        side: 'sell',
        amount: currentPosition.amount,
        price: currentData.price,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });
    }

    return trades;
  }

  private generateMockSignal(): 'buy' | 'sell' | 'hold' {
    const random = Math.random();
    if (random < 0.1) return 'buy';
    if (random < 0.2) return 'sell';
    return 'hold';
  }
}

// RSI Mean Reversion Strategy
class RSIMeanReversionStrategy extends BaseStrategy {
  private period: number;
  private overboughtLevel: number;
  private oversoldLevel: number;
  private symbol: string;

  constructor(
    period: number = 14, 
    overboughtLevel: number = 70, 
    oversoldLevel: number = 30,
    symbol: string = 'BTCUSDT'
  ) {
    super();
    this.period = period;
    this.overboughtLevel = overboughtLevel;
    this.oversoldLevel = oversoldLevel;
    this.symbol = symbol;
  }

  getName(): string {
    return 'RSI Mean Reversion';
  }

  getDescription(): string {
    return `Buy when RSI < ${this.oversoldLevel}, sell when RSI > ${this.overboughtLevel}`;
  }

  async execute(marketData: MarketData[], portfolio: Position[]): Promise<Trade[]> {
    const trades: Trade[] = [];
    
    const currentData = marketData.find(d => d.symbol === this.symbol);
    if (!currentData) return trades;

    const currentPosition = portfolio.find(p => p.symbol === this.symbol);
    const hasPosition = currentPosition && currentPosition.amount > 0;

    // Mock RSI calculation (you'd implement actual RSI calculation here)
    const rsi = this.calculateMockRSI();
    
    if (rsi < this.oversoldLevel && !hasPosition) {
      trades.push({
        id: `trade_${Date.now()}`,
        symbol: this.symbol,
        side: 'buy',
        amount: 50,
        price: currentData.price,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });
    } else if (rsi > this.overboughtLevel && hasPosition) {
      trades.push({
        id: `trade_${Date.now()}`,
        symbol: this.symbol,
        side: 'sell',
        amount: currentPosition.amount,
        price: currentData.price,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });
    }

    return trades;
  }

  private calculateMockRSI(): number {
    return Math.random() * 100;
  }
}

// Grid Trading Strategy
class GridTradingStrategy extends BaseStrategy {
  private gridSize: number;
  private gridLevels: number;
  private baseAmount: number;
  private symbol: string;
  private basePrice: number;

  constructor(
    gridSize: number = 0.01, 
    gridLevels: number = 10,
    baseAmount: number = 100,
    symbol: string = 'BTCUSDT',
    basePrice: number = 50000
  ) {
    super();
    this.gridSize = gridSize;
    this.gridLevels = gridLevels;
    this.baseAmount = baseAmount;
    this.symbol = symbol;
    this.basePrice = basePrice;
  }

  getName(): string {
    return 'Grid Trading';
  }

  getDescription(): string {
    return `Place buy/sell orders at regular intervals around current price`;
  }

  async execute(marketData: MarketData[], portfolio: Position[]): Promise<Trade[]> {
    const trades: Trade[] = [];
    
    const currentData = marketData.find(d => d.symbol === this.symbol);
    if (!currentData) return trades;

    // Generate grid orders
    for (let i = 1; i <= this.gridLevels; i++) {
      const buyPrice = currentData.price * (1 - this.gridSize * i);
      const sellPrice = currentData.price * (1 + this.gridSize * i);

      // Buy orders below current price
      trades.push({
        id: `grid_buy_${i}_${Date.now()}`,
        symbol: this.symbol,
        side: 'buy',
        amount: this.baseAmount,
        price: buyPrice,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });

      // Sell orders above current price
      trades.push({
        id: `grid_sell_${i}_${Date.now()}`,
        symbol: this.symbol,
        side: 'sell',
        amount: this.baseAmount,
        price: sellPrice,
        timestamp: Date.now(),
        status: 'pending',
        strategy: this.getName()
      });
    }

    return trades;
  }
}

// Strategy Manager
class StrategyManager {
  private strategies: Map<string, BaseStrategy> = new Map();
  private activeStrategies: Set<string> = new Set();

  constructor() {
    this.initializeStrategies();
  }

  private initializeStrategies() {
    this.registerStrategy('ma_crossover', new MovingAverageCrossoverStrategy());
    this.registerStrategy('rsi_mean_reversion', new RSIMeanReversionStrategy());
    this.registerStrategy('grid_trading', new GridTradingStrategy());
  }

  registerStrategy(id: string, strategy: BaseStrategy) {
    this.strategies.set(id, strategy);
  }

  activateStrategy(id: string) {
    if (this.strategies.has(id)) {
      this.activeStrategies.add(id);
      return true;
    }
    return false;
  }

  deactivateStrategy(id: string) {
    this.activeStrategies.delete(id);
  }

  async executeActiveStrategies(marketData: MarketData[], portfolio: Position[]): Promise<Trade[]> {
    const allTrades: Trade[] = [];

    for (const strategyId of this.activeStrategies) {
      const strategy = this.strategies.get(strategyId);
      if (strategy) {
        try {
          const trades = await strategy.execute(marketData, portfolio);
          allTrades.push(...trades);
        } catch (error) {
          console.error(`Error executing strategy ${strategyId}:`, error);
        }
      }
    }

    return allTrades;
  }

  getAvailableStrategies(): TradingStrategy[] {
    return Array.from(this.strategies.entries()).map(([id, strategy]) => ({
      id,
      name: strategy.getName(),
      description: strategy.getDescription(),
      parameters: [],
      isActive: this.activeStrategies.has(id),
      performance: {
        totalReturn: Math.random() * 20 - 10,
        sharpeRatio: Math.random() * 3,
        maxDrawdown: Math.random() * -15,
        winRate: Math.random() * 100,
        totalTrades: Math.floor(Math.random() * 1000)
      }
    }));
  }

  isStrategyActive(id: string): boolean {
    return this.activeStrategies.has(id);
  }
}

export const strategyManager = new StrategyManager();
