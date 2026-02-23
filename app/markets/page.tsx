import { marketIndices, topGainers, topLosers, mostActive } from '@/data/stocks'
import { TrendingUp, TrendingDown } from 'lucide-react'
import MarketTicker from '@/components/MarketTicker'
import Link from 'next/link'

export const metadata = {
  title: 'Markets - ITPDAQ',
  description: 'Real-time market overview with indices, top gainers, losers, and most active stocks.',
}

export default function MarketsPage() {
  return (
    <>
      <MarketTicker />
      
      <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Market Overview</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Live market data and trending stocks
            </p>
          </div>

          {/* Market Indices */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Market Indices</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketIndices.map((index) => (
                <div
                  key={index.symbol}
                  className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm">
                        {index.symbol}
                      </h3>
                      <p className="text-2xl font-bold mt-1">{index.value.toLocaleString()}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${
                      index.change >= 0
                        ? 'bg-success-light/10 text-success-light'
                        : 'bg-danger-light/10 text-danger-light'
                    }`}>
                      {index.change >= 0 ? (
                        <TrendingUp className="w-5 h-5" />
                      ) : (
                        <TrendingDown className="w-5 h-5" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${
                      index.change >= 0 ? 'text-success-light' : 'text-danger-light'
                    }`}>
                      {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
                    </span>
                    <span className={`font-semibold ${
                      index.change >= 0 ? 'text-success-light' : 'text-danger-light'
                    }`}>
                      ({index.changePercent}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top Gainers */}
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Top Gainers</h2>
              <Link href="/stocks" className="text-primary-600 hover:text-primary-700 font-semibold">
                View All Stocks →
              </Link>
            </div>
            <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
              <MarketTable stocks={topGainers.slice(0, 5)} />
            </div>
          </section>

          {/* Top Losers */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Top Losers</h2>
            <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
              <MarketTable stocks={topLosers.slice(0, 5)} />
            </div>
          </section>

          {/* Most Active */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Most Active</h2>
            <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
              <MarketTable stocks={mostActive.slice(0, 5)} />
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

function MarketTable({ stocks }: { stocks: any[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 dark:bg-fintech-darker border-b border-gray-200 dark:border-fintech-border">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Symbol</th>
            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Price</th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Change</th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">% Change</th>
            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Volume</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-fintech-border">
          {stocks.map((stock) => (
            <tr 
              key={stock.symbol} 
              className="hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <Link href={`/stocks/${stock.symbol.toLowerCase()}`} className="font-bold text-primary-600 hover:text-primary-700">
                  {stock.symbol}
                </Link>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm">{stock.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right font-semibold">
                ${stock.price.toFixed(2)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-right font-semibold ${
                stock.change >= 0 ? 'text-success-light' : 'text-danger-light'
              }`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-right font-semibold ${
                stock.change >= 0 ? 'text-success-light' : 'text-danger-light'
              }`}>
                {stock.changePercent}%
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                {(stock.volume / 1000000).toFixed(2)}M
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
