export interface TradeData {
  id: string
  symbol: string
  type: 'BUY' | 'SELL'
  amount: number
  price: number
  profit: number
  status: 'COMPLETED' | 'PENDING' | 'FAILED'
  timestamp: string
}

export interface AutopilotStats {
  totalTrades: number
  successRate: number
  totalProfit: number
  activeStrategies: number
  uptime: number
}

export const mockTradeData: TradeData[] = [
  {
    id: '1',
    symbol: 'BTC/USDT',
    type: 'BUY',
    amount: 0.1,
    price: 43250,
    profit: 127.50,
    status: 'COMPLETED',
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    symbol: 'ETH/USDT',
    type: 'SELL',
    amount: 2.5,
    price: 2650,
    profit: 89.25,
    status: 'COMPLETED',
    timestamp: '2024-01-15T09:45:00Z'
  },
  {
    id: '3',
    symbol: 'SOL/USDT',
    type: 'BUY',
    amount: 10,
    price: 98.5,
    profit: -15.30,
    status: 'FAILED',
    timestamp: '2024-01-15T08:20:00Z'
  },
  {
    id: '4',
    symbol: 'ADA/USDT',
    type: 'BUY',
    amount: 100,
    price: 0.485,
    profit: 0,
    status: 'PENDING',
    timestamp: '2024-01-15T11:15:00Z'
  },
  {
    id: '5',
    symbol: 'DOT/USDT',
    type: 'SELL',
    amount: 5,
    price: 7.25,
    profit: 23.15,
    status: 'COMPLETED',
    timestamp: '2024-01-14T16:30:00Z'
  }
]

export const mockAutopilotStats: AutopilotStats = {
  totalTrades: 127,
  successRate: 73.2,
  totalProfit: 1847.65,
  activeStrategies: 3,
  uptime: 99.8
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

export const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString))
}

export const getStatusColor = (status: TradeData['status']): string => {
  switch (status) {
    case 'COMPLETED':
      return 'var(--color-success)'
    case 'PENDING':
      return 'var(--color-warning)'
    case 'FAILED':
      return 'var(--color-danger)'
    default:
      return 'var(--text-secondary)'
  }
}

export const getProfitColor = (profit: number): string => {
  if (profit > 0) return 'var(--color-success)'
  if (profit < 0) return 'var(--color-danger)'
  return 'var(--text-secondary)'
}
