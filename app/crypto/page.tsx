import { topCrypto } from '@/data/crypto'
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react'

export const metadata = {
  title: 'Crypto - ITPDAQ',
  description: 'Cryptocurrency market overview and top coins.',
}

export default function CryptoPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cryptocurrency</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Top cryptocurrencies by market capitalization
          </p>
        </div>

        {/* Crypto Table */}
        <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-fintech-darker border-b border-gray-200 dark:border-fintech-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">24h Change</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Market Cap</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Volume (24h)</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Circulating Supply</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-fintech-border">
                {topCrypto.map((crypto, index) => {
                  const isPositive = crypto.change >= 0
                  return (
                    <tr key={crypto.symbol} className="hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap font-semibold">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="font-bold">{crypto.symbol}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{crypto.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-semibold">
                        ${crypto.price.toLocaleString()}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-right font-semibold ${
                        isPositive ? 'text-success-light' : 'text-danger-light'
                      }`}>
                        <div className="flex items-center justify-end gap-2">
                          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          {isPositive ? '+' : ''}{crypto.changePercent}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        {crypto.marketCap}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        {crypto.volume24h}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        {crypto.circulating}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
