import { RiskSettings, Trade, Portfolio, Position } from '../types';

class RiskManager {
  private settings: RiskSettings;

  constructor(settings: RiskSettings) {
    this.settings = settings;
  }

  updateSettings(newSettings: Partial<RiskSettings>) {
    this.settings = { ...this.settings, ...newSettings };
  }

  getSettings(): RiskSettings {
    return { ...this.settings };
  }

  // Validate if a trade passes risk management rules
  validateTrade(trade: Trade, portfolio: Portfolio): {
    isValid: boolean;
    reason?: string;
    adjustedAmount?: number;
  } {
    if (!this.settings.enableRiskManagement) {
      return { isValid: true };
    }

    // Check daily loss limit
    const dayLossCheck = this.checkDailyLossLimit(portfolio);
    if (!dayLossCheck.isValid) {
      return dayLossCheck;
    }

    // Check position size limits
    const positionSizeCheck = this.checkPositionSize(trade, portfolio);
    if (!positionSizeCheck.isValid) {
      return positionSizeCheck;
    }

    // Check portfolio risk
    const portfolioRiskCheck = this.checkPortfolioRisk(trade, portfolio);
    if (!portfolioRiskCheck.isValid) {
      return portfolioRiskCheck;
    }

    return { isValid: true };
  }

  private checkDailyLossLimit(portfolio: Portfolio): {
    isValid: boolean;
    reason?: string;
  } {
    const dailyLoss = this.calculateDailyLoss(portfolio);
    const lossLimit = portfolio.totalValue * (this.settings.dailyLossLimit / 100);

    if (Math.abs(dailyLoss) >= lossLimit) {
      return {
        isValid: false,
        reason: `Daily loss limit exceeded. Current: ${dailyLoss.toFixed(2)}, Limit: ${lossLimit.toFixed(2)}`
      };
    }

    return { isValid: true };
  }

  private checkPositionSize(trade: Trade, portfolio: Portfolio): {
    isValid: boolean;
    reason?: string;
    adjustedAmount?: number;
  } {
    const positionValue = trade.amount * trade.price;
    const maxPositionValue = portfolio.totalValue * (this.settings.maxPositionSize / 100);

    if (positionValue > maxPositionValue) {
      const adjustedAmount = maxPositionValue / trade.price;
      
      if (adjustedAmount < trade.amount * 0.1) { // If adjusted amount is too small
        return {
          isValid: false,
          reason: `Position size too large. Max: ${maxPositionValue.toFixed(2)}, Requested: ${positionValue.toFixed(2)}`
        };
      }

      return {
        isValid: true,
        adjustedAmount,
        reason: `Position size adjusted from ${trade.amount} to ${adjustedAmount.toFixed(6)}`
      };
    }

    return { isValid: true };
  }

  private checkPortfolioRisk(trade: Trade, portfolio: Portfolio): {
    isValid: boolean;
    reason?: string;
  } {
    // Calculate portfolio risk after potential trade
    const currentRisk = this.calculatePortfolioRisk(portfolio);
    const tradeRisk = this.calculateTradeRisk(trade, portfolio);
    const newRisk = currentRisk + tradeRisk;

    if (newRisk > this.settings.maxPortfolioRisk) {
      return {
        isValid: false,
        reason: `Portfolio risk would exceed limit. New risk: ${newRisk.toFixed(2)}%, Limit: ${this.settings.maxPortfolioRisk}%`
      };
    }

    return { isValid: true };
  }

  // Calculate current portfolio risk as percentage of total value
  private calculatePortfolioRisk(portfolio: Portfolio): number {
    let totalRisk = 0;

    for (const position of portfolio.positions) {
      const positionValue = Math.abs(position.amount * position.averagePrice);
      const positionRisk = (positionValue / portfolio.totalValue) * 100;
      totalRisk += positionRisk;
    }

    return Math.min(totalRisk, 100);
  }

  // Calculate risk contribution of a potential trade
  private calculateTradeRisk(trade: Trade, portfolio: Portfolio): number {
    const tradeValue = trade.amount * trade.price;
    return (tradeValue / portfolio.totalValue) * 100;
  }

  // Calculate daily P&L
  private calculateDailyLoss(portfolio: Portfolio): number {
    return portfolio.performance.dayReturn;
  }

  // Generate stop-loss and take-profit levels for a trade
  generateStopLossAndTakeProfit(trade: Trade): {
    stopLoss: number;
    takeProfit: number;
  } {
    const stopLossMultiplier = trade.side === 'buy' ? 
      (1 - this.settings.stopLossPercent / 100) : 
      (1 + this.settings.stopLossPercent / 100);

    const takeProfitMultiplier = trade.side === 'buy' ? 
      (1 + this.settings.takeProfitPercent / 100) : 
      (1 - this.settings.takeProfitPercent / 100);

    return {
      stopLoss: trade.price * stopLossMultiplier,
      takeProfit: trade.price * takeProfitMultiplier
    };
  }

  // Monitor existing positions for stop-loss/take-profit
  monitorPositions(portfolio: Portfolio, marketData: { [symbol: string]: number }): Trade[] {
    const trades: Trade[] = [];

    for (const position of portfolio.positions) {
      const currentPrice = marketData[position.symbol];
      if (!currentPrice) continue;

      const pnlPercent = ((currentPrice - position.averagePrice) / position.averagePrice) * 100;
      
      // Check for stop-loss
      if (Math.abs(pnlPercent) >= this.settings.stopLossPercent) {
        if ((position.amount > 0 && pnlPercent < 0) || (position.amount < 0 && pnlPercent > 0)) {
          trades.push({
            id: `stop_loss_${position.symbol}_${Date.now()}`,
            symbol: position.symbol,
            side: position.amount > 0 ? 'sell' : 'buy',
            amount: Math.abs(position.amount),
            price: currentPrice,
            timestamp: Date.now(),
            status: 'pending',
            strategy: 'risk_management'
          });
        }
      }

      // Check for take-profit
      if (pnlPercent >= this.settings.takeProfitPercent) {
        if ((position.amount > 0 && pnlPercent > 0) || (position.amount < 0 && pnlPercent < 0)) {
          trades.push({
            id: `take_profit_${position.symbol}_${Date.now()}`,
            symbol: position.symbol,
            side: position.amount > 0 ? 'sell' : 'buy',
            amount: Math.abs(position.amount),
            price: currentPrice,
            timestamp: Date.now(),
            status: 'pending',
            strategy: 'risk_management'
          });
        }
      }
    }

    return trades;
  }

  // Calculate maximum safe trading amount for a symbol
  calculateMaxTradeAmount(symbol: string, price: number, portfolio: Portfolio): number {
    const maxPositionValue = portfolio.totalValue * (this.settings.maxPositionSize / 100);
    const maxAmount = maxPositionValue / price;
    
    // Consider existing position
    const existingPosition = portfolio.positions.find(p => p.symbol === symbol);
    if (existingPosition) {
      const remainingCapacity = maxAmount - Math.abs(existingPosition.amount);
      return Math.max(0, remainingCapacity);
    }

    return maxAmount;
  }

  // Generate risk report
  generateRiskReport(portfolio: Portfolio): {
    totalRisk: number;
    largestPosition: string;
    diversification: number;
    riskBreakdown: { [symbol: string]: number };
  } {
    const riskBreakdown: { [symbol: string]: number } = {};
    let largestPositionSize = 0;
    let largestPosition = '';

    for (const position of portfolio.positions) {
      const positionValue = Math.abs(position.amount * position.averagePrice);
      const positionRisk = (positionValue / portfolio.totalValue) * 100;
      
      riskBreakdown[position.symbol] = positionRisk;
      
      if (positionRisk > largestPositionSize) {
        largestPositionSize = positionRisk;
        largestPosition = position.symbol;
      }
    }

    const totalRisk = Object.values(riskBreakdown).reduce((sum, risk) => sum + risk, 0);
    const diversification = portfolio.positions.length > 0 ? 
      portfolio.positions.length / Math.sqrt(totalRisk) : 0;

    return {
      totalRisk,
      largestPosition,
      diversification,
      riskBreakdown
    };
  }
}

// Default risk settings
export const defaultRiskSettings: RiskSettings = {
  maxPortfolioRisk: 80,
  maxPositionSize: 20,
  stopLossPercent: 5,
  takeProfitPercent: 10,
  dailyLossLimit: 5,
  enableRiskManagement: true
};

export { RiskManager };
