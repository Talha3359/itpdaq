export interface ETF {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: string
  volume: number
  assets: string
  expenseRatio: string
  category: string
  description?: string
}

export const popularETFs: ETF[] = [
  {
    symbol: 'SPY',
    name: 'SPDR S&P 500 ETF',
    price: 512.34,
    change: 4.56,
    changePercent: '0.90',
    volume: 78900000,
    assets: '$492B',
    expenseRatio: '0.09%',
    category: 'Large Cap',
    description: 'Seeks to provide investment results that correspond to the S&P 500 Index.',
  },
  {
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust',
    price: 445.67,
    change: 5.23,
    changePercent: '1.19',
    volume: 45670000,
    assets: '$245B',
    expenseRatio: '0.20%',
    category: 'Technology',
    description: 'Seeks to track the Nasdaq-100 Index.',
  },
  {
    symbol: 'VTI',
    name: 'Vanguard Total Stock',
    price: 243.45,
    change: 2.12,
    changePercent: '0.88',
    volume: 3450000,
    assets: '$1.5T',
    expenseRatio: '0.03%',
    category: 'Total Market',
    description: 'Seeks to track the CRSP US Total Market Index.',
  },
  {
    symbol: 'IWM',
    name: 'iShares Russell 2000',
    price: 198.23,
    change: 1.45,
    changePercent: '0.74',
    volume: 23450000,
    assets: '$65B',
    expenseRatio: '0.19%',
    category: 'Small Cap',
    description: 'Seeks to track the Russell 2000 Index.',
  },
  {
    symbol: 'EEM',
    name: 'iShares MSCI Emerging',
    price: 41.23,
    change: 0.34,
    changePercent: '0.83',
    volume: 34560000,
    assets: '$24B',
    expenseRatio: '0.68%',
    category: 'Emerging Markets',
    description: 'Seeks to track the MSCI Emerging Markets Index.',
  },
  {
    symbol: 'GLD',
    name: 'SPDR Gold Shares',
    price: 187.65,
    change: -0.56,
    changePercent: '-0.30',
    volume: 8900000,
    assets: '$58B',
    expenseRatio: '0.40%',
    category: 'Commodities',
    description: 'Seeks to reflect the performance of the price of gold bullion.',
  },
  {
    symbol: 'VNQ',
    name: 'Vanguard Real Estate',
    price: 87.45,
    change: 0.89,
    changePercent: '1.03',
    volume: 4560000,
    assets: '$31B',
    expenseRatio: '0.12%',
    category: 'Real Estate',
    description: 'Seeks to track the MSCI US Investable Market Real Estate 25/50 Index.',
  },
  {
    symbol: 'AGG',
    name: 'iShares Core Aggregate',
    price: 101.23,
    change: 0.23,
    changePercent: '0.23',
    volume: 5670000,
    assets: '$94B',
    expenseRatio: '0.03%',
    category: 'Bond',
    description: 'Seeks to track the Bloomberg U.S. Aggregate Bond Index.',
  },
]

export const etfCategories = [
  'All',
  'Large Cap',
  'Small Cap',
  'Technology',
  'Bond',
  'Real Estate',
  'Commodities',
  'International',
  'Emerging Markets',
]
