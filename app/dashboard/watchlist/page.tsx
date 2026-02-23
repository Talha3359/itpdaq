'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { mockWatchlist } from '@/data/portfolio'
import { Eye, Trash2, Plus, TrendingUp, TrendingDown } from 'lucide-react'
import Link from 'next/link'

export default function WatchlistPage() {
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Watchlist</h1>
            <p className="text-gray-600 dark:text-gray-400">Track your favorite stocks</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/stocks"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Stock
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
            >
              ← Back
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-fintech-border flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Tracked Stocks
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {mockWatchlist.length} stocks
            </div>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-fintech-border">
            {mockWatchlist.map((stock) => (
              <div
                key={stock.symbol}
                className="p-6 hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex-1">
                      <Link
                        href={`/stocks/${stock.symbol.toLowerCase()}`}
                        className="font-bold text-lg hover:text-primary-600 transition-colors"
                      >
                        {stock.symbol}
                      </Link>
                      <p className="text-gray-600 dark:text-gray-400">{stock.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-2xl font-bold">${stock.price.toFixed(2)}</div>
                      <div className={`flex items-center gap-2 justify-end font-semibold ${
                        stock.change >= 0 ? 'text-success-light' : 'text-danger-light'
                      }`}>
                        {stock.change >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                      </div>
                    </div>

                    <button
                      onClick={() => alert('Stock removed from watchlist')}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors"
                      aria-label="Remove from watchlist"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {mockWatchlist.length === 0 && (
            <div className="p-12 text-center">
              <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">No stocks in your watchlist</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start tracking stocks to monitor their performance
              </p>
              <Link
                href="/stocks"
                className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
              >
                Browse Stocks
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
