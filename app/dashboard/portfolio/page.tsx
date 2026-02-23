'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { mockPortfolio, getPortfolioSummary } from '@/data/portfolio'
import { TrendingUp, TrendingDown, PieChart } from 'lucide-react'
import Link from 'next/link'

export default function PortfolioPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.user) {
          router.push('/login')
        } else {
          setLoading(false)
        }
      })
      .catch(() => router.push('/login'))
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const summary = getPortfolioSummary(mockPortfolio)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Portfolio</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your investments</p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Value</div>
            <div className="text-2xl font-bold">${summary.totalValue.toLocaleString()}</div>
            <div className="text-sm text-success-light mt-1">+{summary.dayChangePercent}% today</div>
          </div>
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Gain/Loss</div>
            <div className={`text-2xl font-bold ${summary.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'}`}>
              ${Math.abs(summary.totalGain).toLocaleString()}
            </div>
            <div className={`text-sm mt-1 ${summary.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'}`}>
              {summary.totalGainPercent}% all time
            </div>
          </div>
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Cost</div>
            <div className="text-2xl font-bold">${summary.totalCost.toLocaleString()}</div>
          </div>
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Holdings</div>
            <div className="text-2xl font-bold">{mockPortfolio.length}</div>
            <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">Active positions</div>
          </div>
        </div>

        {/* Holdings Table */}
        <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-fintech-border flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Holdings
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-fintech-darker border-b border-gray-200 dark:border-fintech-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Symbol</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Name</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Shares</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Avg Cost</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Current Price</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Total Value</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Gain/Loss</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-fintech-border">
                {mockPortfolio.map((holding) => (
                  <tr key={holding.symbol} className="hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/stocks/${holding.symbol.toLowerCase()}`} className="font-bold text-primary-600 hover:text-primary-700">
                        {holding.symbol}
                      </Link>
                    </td>
                    <td className="px-6 py-4">{holding.name}</td>
                    <td className="px-6 py-4 text-right">{holding.shares}</td>
                    <td className="px-6 py-4 text-right">${holding.avgCost.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-semibold">${holding.currentPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-bold">${holding.totalValue.toLocaleString()}</td>
                    <td className={`px-6 py-4 text-right font-semibold ${
                      holding.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'
                    }`}>
                      <div className="flex items-center justify-end gap-1">
                        {holding.totalGain >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        ${Math.abs(holding.totalGain).toFixed(2)}
                      </div>
                    </td>
                    <td className={`px-6 py-4 text-right font-semibold ${
                      holding.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'
                    }`}>
                      {holding.totalGainPercent}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
