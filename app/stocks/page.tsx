'use client'

import { useState } from 'react'
import { allStocks } from '@/data/stocks'
import StockCard from '@/components/StockCard'
import { Search } from 'lucide-react'

export default function StocksPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSector, setSelectedSector] = useState('All')

  const sectors = ['All', 'Technology', 'Financial', 'Automotive', 'Entertainment', 'Retail', 'Aerospace']

  const filteredStocks = allStocks.filter((stock) => {
    const matchesSearch =
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSector = selectedSector === 'All' || stock.sector === selectedSector
    return matchesSearch && matchesSector
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Stocks</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Browse and discover stocks across different sectors
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-fintech-border bg-white dark:bg-fintech-card focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Sector Filter */}
          <div className="flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedSector === sector
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-fintech-card border border-gray-300 dark:border-fintech-border hover:bg-gray-50 dark:hover:bg-fintech-darker'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 text-gray-600 dark:text-gray-400">
          Showing {filteredStocks.length} stocks
        </div>

        {/* Stock Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredStocks.map((stock) => (
            <StockCard key={stock.symbol} stock={stock} />
          ))}
        </div>

        {filteredStocks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500 dark:text-gray-400">
              No stocks found matching your criteria
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
