'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { mockPortfolio, mockWatchlist, getPortfolioSummary } from '@/data/portfolio'
import { TrendingUp, TrendingDown, Eye, Briefcase, Activity, DollarSign } from 'lucide-react'
import StockChart from '@/components/StockChart'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.user) {
          router.push('/login')
        } else {
          setUser(data.user)
          setLoading(false)
        }
      })
      .catch(() => {
        router.push('/login')
      })
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const summary = getPortfolioSummary(mockPortfolio)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back, {user?.name || user?.email}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here&apos;s your portfolio overview
          </p>
        </div>

        {/* Portfolio Summary Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            icon={<DollarSign className="w-6 h-6" />}
            label="Total Value"
            value={`$${summary.totalValue.toLocaleString()}`}
            change={`+${summary.dayChangePercent}%`}
            isPositive={true}
          />
          <SummaryCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Total Gain"
            value={`$${summary.totalGain.toLocaleString()}`}
            change={`${summary.totalGainPercent}%`}
            isPositive={summary.totalGain >= 0}
          />
          <SummaryCard
            icon={<Briefcase className="w-6 h-6" />}
            label="Holdings"
            value={mockPortfolio.length.toString()}
            subtext="Active positions"
          />
          <SummaryCard
            icon={<Eye className="w-6 h-6" />}
            label="Watchlist"
            value={mockWatchlist.length.toString()}
            subtext="Tracked stocks"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Portfolio Performance Chart */}
          <div className="lg:col-span-2 bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <h2 className="text-2xl font-bold mb-6">Portfolio Performance</h2>
            <StockChart symbol="PORTFOLIO" />
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/dashboard/portfolio"
                className="flex items-center gap-3 p-4 rounded-lg bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
              >
                <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <div>
                  <div className="font-semibold">View Portfolio</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">All holdings</div>
                </div>
              </Link>
              <Link
                href="/dashboard/watchlist"
                className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-fintech-darker hover:bg-gray-100 dark:hover:bg-fintech-border transition-colors"
              >
                <Eye className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <div className="font-semibold">Watchlist</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Track stocks</div>
                </div>
              </Link>
              <Link
                href="/dashboard/activity"
                className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-fintech-darker hover:bg-gray-100 dark:hover:bg-fintech-border transition-colors"
              >
                <Activity className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <div className="font-semibold">Activity</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Transaction history</div>
                </div>
              </Link>
              <Link
                href="/stocks"
                className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-fintech-darker hover:bg-gray-100 dark:hover:bg-fintech-border transition-colors"
              >
                <TrendingUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <div className="font-semibold">Browse Stocks</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Discover opportunities</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Top Holdings */}
        <div className="mt-6 bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Top Holdings</h2>
            <Link href="/dashboard/portfolio" className="text-primary-600 hover:text-primary-700 font-semibold">
              View All →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPortfolio.slice(0, 3).map((holding) => (
              <div key={holding.symbol} className="p-4 rounded-lg border border-gray-200 dark:border-fintech-border">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">{holding.symbol}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{holding.shares} shares</p>
                  </div>
                  <div className={`text-sm font-semibold ${
                    holding.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'
                  }`}>
                    {holding.totalGain >= 0 ? '+' : ''}{holding.totalGainPercent}%
                  </div>
                </div>
                <div className="text-lg font-bold">${holding.totalValue.toLocaleString()}</div>
                <div className={`text-sm ${
                  holding.totalGain >= 0 ? 'text-success-light' : 'text-danger-light'
                }`}>
                  {holding.totalGain >= 0 ? '+' : ''}${Math.abs(holding.totalGain).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Watchlist Preview */}
        <div className="mt-6 bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Watchlist</h2>
            <Link href="/dashboard/watchlist" className="text-primary-600 hover:text-primary-700 font-semibold">
              Manage →
            </Link>
          </div>
          <div className="space-y-3">
            {mockWatchlist.slice(0, 5).map((stock) => (
              <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-bold">{stock.symbol}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stock.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">${stock.price.toFixed(2)}</div>
                  <div className={`text-sm font-semibold ${
                    stock.change >= 0 ? 'text-success-light' : 'text-danger-light'
                  }`}>
                    {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ 
  icon, 
  label, 
  value, 
  change, 
  isPositive, 
  subtext 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  change?: string
  isPositive?: boolean
  subtext?: string
}) {
  return (
    <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <div className="flex items-center justify-between mb-3">
        <div className="text-gray-600 dark:text-gray-400">{label}</div>
        <div className="text-primary-600 dark:text-primary-400">{icon}</div>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      {change && (
        <div className={`text-sm font-semibold ${
          isPositive ? 'text-success-light' : 'text-danger-light'
        }`}>
          {change}
        </div>
      )}
      {subtext && (
        <div className="text-sm text-gray-500 dark:text-gray-500">{subtext}</div>
      )}
    </div>
  )
}
