export interface Crypto {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: string
  marketCap: string
  volume24h: string
  circulating: string
  description?: string
}

export const topCrypto: Crypto[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67234.56,
    change: 1234.56,
    changePercent: '1.87',
    marketCap: '$1.32T',
    volume24h: '$34.5B',
    circulating: '19.6M BTC',
    description: 'The first decentralized cryptocurrency, created in 2009.',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3456.78,
    change: 89.12,
    changePercent: '2.65',
    marketCap: '$415B',
    volume24h: '$18.3B',
    circulating: '120M ETH',
    description: 'A decentralized platform for smart contracts and DApps.',
  },
  {
    symbol: 'BNB',
    name: 'Binance Coin',
    price: 587.23,
    change: 12.45,
    changePercent: '2.17',
    marketCap: '$88B',
    volume24h: '$2.1B',
    circulating: '150M BNB',
    description: 'The native cryptocurrency of the Binance platform.',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 142.34,
    change: 5.67,
    changePercent: '4.15',
    marketCap: '$63B',
    volume24h: '$3.2B',
    circulating: '444M SOL',
    description: 'A high-performance blockchain supporting builders around the world.',
  },
  {
    symbol: 'XRP',
    name: 'Ripple',
    price: 0.5234,
    change: 0.0123,
    changePercent: '2.41',
    marketCap: '$28B',
    volume24h: '$1.5B',
    circulating: '54B XRP',
    description: 'A digital payment protocol for fast, low-cost international transactions.',
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.6123,
    change: -0.0234,
    changePercent: '-3.68',
    marketCap: '$21B',
    volume24h: '$890M',
    circulating: '35B ADA',
    description: 'A proof-of-stake blockchain platform focused on sustainability.',
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    price: 37.89,
    change: 1.23,
    changePercent: '3.36',
    marketCap: '$14B',
    volume24h: '$670M',
    circulating: '370M AVAX',
    description: 'A layer-1 blockchain that functions as a platform for DApps.',
  },
  {
    symbol: 'DOT',
    name: 'Polkadot',
    price: 7.45,
    change: 0.23,
    changePercent: '3.19',
    marketCap: '$10B',
    volume24h: '$340M',
    circulating: '1.3B DOT',
    description: 'A multi-chain platform connecting and securing specialized blockchains.',
  },
]
