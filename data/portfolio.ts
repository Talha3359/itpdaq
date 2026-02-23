export interface PortfolioHolding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  totalGain: number
  totalGainPercent: string
  sector: string
}

export interface WatchlistItem {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: string
}

export interface Transaction {
  id: string
  type: 'buy' | 'sell'
  symbol: string
  name: string
  shares: number
  price: number
  total: number
  date: string
}

// Sample portfolio data
export const mockPortfolio: PortfolioHolding[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    avgCost: 165.0,
    currentPrice: 182.52,
    totalValue: 9126.0,
    totalGain: 876.0,
    totalGainPercent: '10.61',
    sector: 'Technology',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    shares: 25,
    avgCost: 380.0,
    currentPrice: 412.78,
    totalValue: 10319.5,
    totalGain: 819.5,
    totalGainPercent: '8.62',
    sector: 'Technology',
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 40,
    avgCost: 135.0,
    currentPrice: 147.23,
    totalValue: 5889.2,
    totalGain: 489.2,
    totalGainPercent: '9.07',
    sector: 'Technology',
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    shares: 15,
    avgCost: 220.0,
    currentPrice: 201.56,
    totalValue: 3023.4,
    totalGain: -276.6,
    totalGainPercent: '-8.38',
    sector: 'Automotive',
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    shares: 10,
    avgCost: 750.0,
    currentPrice: 878.34,
    totalValue: 8783.4,
    totalGain: 1283.4,
    totalGainPercent: '17.11',
    sector: 'Technology',
  },
]

export const mockWatchlist: WatchlistItem[] = [
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: 3.12, changePercent: '1.78' },
  { symbol: 'META', name: 'Meta Platforms', price: 496.73, change: 7.89, changePercent: '1.61' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 598.23, change: 8.45, changePercent: '1.43' },
  { symbol: 'DIS', name: 'Walt Disney Co.', price: 112.34, change: -1.23, changePercent: '-1.08' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 181.23, change: 4.56, changePercent: '2.58' },
]

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'buy',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    price: 165.0,
    total: 8250.0,
    date: '2024-01-15',
  },
  {
    id: '2',
    type: 'buy',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    shares: 25,
    price: 380.0,
    total: 9500.0,
    date: '2024-01-18',
  },
  {
    id: '3',
    type: 'buy',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 40,
    price: 135.0,
    total: 5400.0,
    date: '2024-01-22',
  },
  {
    id: '4',
    type: 'sell',
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    shares: 10,
    price: 195.0,
    total: 1950.0,
    date: '2024-01-25',
  },
  {
    id: '5',
    type: 'buy',
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    shares: 10,
    price: 750.0,
    total: 7500.0,
    date: '2024-01-28',
  },
  {
    id: '6',
    type: 'buy',
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    shares: 25,
    price: 230.0,
    total: 5750.0,
    date: '2024-02-01',
  },
]

// Portfolio summary calculations
export function getPortfolioSummary(holdings: PortfolioHolding[]) {
  const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0)
  const totalCost = holdings.reduce((sum, h) => sum + h.shares * h.avgCost, 0)
  const totalGain = totalValue - totalCost
  const totalGainPercent = ((totalGain / totalCost) * 100).toFixed(2)

  return {
    totalValue,
    totalCost,
    totalGain,
    totalGainPercent,
    dayChange: totalValue * 0.012, // Mock 1.2% day change
    dayChangePercent: '1.20',
  }
}
