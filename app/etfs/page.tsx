'use client'

import { useState } from 'react'
import { popularETFs, etfCategories } from '@/data/etfs'
import { Search, TrendingUp, TrendingDown } from 'lucide-react'
import Link from 'next/link'

export default function ETFsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredETFs = popularETFs.filter((etf) => {
    const matchesSearch =
      etf.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      etf.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || etf.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ETFs</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Exchange-Traded Funds for diversified investments
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search ETFs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-fintech-border bg-white dark:bg-fintech-card focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {etfCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-fintech-card border border-gray-300 dark:border-fintech-border hover:bg-gray-50 dark:hover:bg-fintech-darker'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 text-gray-600 dark:text-gray-400">
          Showing {filteredETFs.length} ETFs
        </div>

        {/* ETF Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredETFs.map((etf) => (
            <ETFCard key={etf.symbol} etf={etf} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ETFCard({ etf }: { etf: any }) {
  const isPositive = etf.change >= 0

  return (
    <div className="card-hover bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-xl">{etf.symbol}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{etf.name}</p>
        </div>
        <div className={`p-2 rounded-lg ${
          isPositive ? 'bg-success-light/10 text-success-light' : 'bg-danger-light/10 text-danger-light'
        }`}>
          {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="text-3xl font-bold">${etf.price.toFixed(2)}</div>
        <div className={`font-semibold ${isPositive ? 'text-success-light' : 'text-danger-light'}`}>
          {isPositive ? '+' : ''}{etf.change.toFixed(2)} ({etf.changePercent}%)
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200 dark:border-fintech-border">
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-500">Assets</div>
          <div className="font-semibold">{etf.assets}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-500">Expense Ratio</div>
          <div className="font-semibold">{etf.expenseRatio}</div>
        </div>
        <div className="col-span-2">
          <div className="text-xs text-gray-500 dark:text-gray-500">Category</div>
          <div className="font-semibold">{etf.category}</div>
        </div>
      </div>
    </div>
  )
}
