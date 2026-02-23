export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: string
  volume: number
  marketCap?: string
  sector?: string
  description?: string
}

export interface MarketIndex {
  symbol: string
  name: string
  value: number
  change: number
  changePercent: string
}

// Market Indices
export const marketIndices: MarketIndex[] = [
  { symbol: 'S&P 500', name: 'S&P 500', value: 5127.79, change: 45.32, changePercent: '0.89' },
  { symbol: 'NASDAQ', name: 'NASDAQ', value: 16274.94, change: 123.45, changePercent: '0.76' },
  { symbol: 'DOW', name: 'Dow Jones', value: 39281.04, change: -23.12, changePercent: '-0.06' },
  { symbol: 'FTSE', name: 'FTSE 100', value: 7952.62, change: 12.45, changePercent: '0.16' },
  { symbol: 'DAX', name: 'DAX', value: 17567.23, change: 89.12, changePercent: '0.51' },
  { symbol: 'NIKKEI', name: 'Nikkei 225', value: 39835.95, change: -156.23, changePercent: '-0.39' },
]

// Top Stocks
export const topStocks: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 182.52,
    change: 2.34,
    changePercent: '1.30',
    volume: 52340000,
    marketCap: '$2.84T',
    sector: 'Technology',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 412.78,
    change: 5.67,
    changePercent: '1.39',
    volume: 23450000,
    marketCap: '$3.07T',
    sector: 'Technology',
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.',
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 147.23,
    change: 1.89,
    changePercent: '1.30',
    volume: 19870000,
    marketCap: '$1.85T',
    sector: 'Technology',
    description: 'Alphabet Inc. provides various products and platforms in the United States, Europe, the Middle East, Africa, the Asia-Pacific, Canada, and Latin America.',
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 178.25,
    change: 3.12,
    changePercent: '1.78',
    volume: 34560000,
    marketCap: '$1.85T',
    sector: 'Consumer Cyclical',
    description: 'Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally.',
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 878.34,
    change: 15.67,
    changePercent: '1.82',
    volume: 41230000,
    marketCap: '$2.17T',
    sector: 'Technology',
    description: 'NVIDIA Corporation provides graphics, and compute and networking solutions in the United States, Taiwan, China, and internationally.',
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 201.56,
    change: -3.45,
    changePercent: '-1.68',
    volume: 89450000,
    marketCap: '$641B',
    sector: 'Automotive',
    description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems.',
  },
  {
    symbol: 'META',
    name: 'Meta Platforms',
    price: 496.73,
    change: 7.89,
    changePercent: '1.61',
    volume: 15670000,
    marketCap: '$1.26T',
    sector: 'Technology',
    description: 'Meta Platforms, Inc. engages in the development of products that enable people to connect and share with friends and family through mobile devices.',
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase',
    price: 198.45,
    change: 1.23,
    changePercent: '0.62',
    volume: 8920000,
    marketCap: '$579B',
    sector: 'Financial',
    description: 'JPMorgan Chase & Co. operates as a financial services company worldwide.',
  },
  {
    symbol: 'V',
    name: 'Visa Inc.',
    price: 278.92,
    change: 2.45,
    changePercent: '0.89',
    volume: 6340000,
    marketCap: '$589B',
    sector: 'Financial',
    description: 'Visa Inc. operates as a payments technology company worldwide.',
  },
  {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    price: 59.87,
    change: 0.67,
    changePercent: '1.13',
    volume: 12340000,
    marketCap: '$482B',
    sector: 'Retail',
    description: 'Walmart Inc. engages in the operation of retail, wholesale, and other units worldwide.',
  },
  {
    symbol: 'DIS',
    name: 'Walt Disney Co.',
    price: 112.34,
    change: -1.23,
    changePercent: '-1.08',
    volume: 10230000,
    marketCap: '$205B',
    sector: 'Entertainment',
    description: 'The Walt Disney Company operates as an entertainment company worldwide.',
  },
  {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 598.23,
    change: 8.45,
    changePercent: '1.43',
    volume: 5670000,
    marketCap: '$257B',
    sector: 'Entertainment',
    description: 'Netflix, Inc. provides entertainment services.',
  },
]

// Additional stocks for listing pages
export const allStocks: Stock[] = [
  ...topStocks,
  { symbol: 'BA', name: 'Boeing Co.', price: 187.45, change: -2.34, changePercent: '-1.23', volume: 7890000, sector: 'Aerospace' },
  { symbol: 'BAC', name: 'Bank of America', price: 34.56, change: 0.45, changePercent: '1.32', volume: 45670000, sector: 'Financial' },
  { symbol: 'INTC', name: 'Intel Corp.', price: 43.21, change: 0.89, changePercent: '2.10', volume: 34560000, sector: 'Technology' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 181.23, change: 4.56, changePercent: '2.58', volume: 56780000, sector: 'Technology' },
  { symbol: 'ADBE', name: 'Adobe Inc.', price: 562.34, change: 6.78, changePercent: '1.22', volume: 2340000, sector: 'Technology' },
  { symbol: 'CRM', name: 'Salesforce Inc.', price: 298.45, change: 3.21, changePercent: '1.09', volume: 5670000, sector: 'Technology' },
  { symbol: 'PYPL', name: 'PayPal Holdings', price: 62.34, change: -0.89, changePercent: '-1.41', volume: 12340000, sector: 'Financial' },
  { symbol: 'CSCO', name: 'Cisco Systems', price: 49.78, change: 0.56, changePercent: '1.14', volume: 18900000, sector: 'Technology' },
]

// Trending stocks
export const trendingStocks = topStocks.slice(0, 5)

// Top gainers
export const topGainers = [...allStocks].sort((a, b) => b.change - a.change).slice(0, 10)

// Top losers
export const topLosers = [...allStocks].sort((a, b) => a.change - b.change).slice(0, 10)

// Most active (by volume)
export const mostActive = [...allStocks].sort((a, b) => b.volume - a.volume).slice(0, 10)
