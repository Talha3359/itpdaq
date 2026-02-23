'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search as SearchIcon } from 'lucide-react'
import { allStocks } from '@/data/stocks'
import { popularETFs } from '@/data/etfs'
import { topCrypto } from '@/data/crypto'
import Link from 'next/link'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const searchResults = query.length > 0 ? {
    stocks: allStocks.filter(s => 
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5),
    etfs: popularETFs.filter(e => 
      e.symbol.toLowerCase().includes(query.toLowerCase()) ||
      e.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
    crypto: topCrypto.filter(c => 
      c.symbol.toLowerCase().includes(query.toLowerCase()) ||
      c.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
  } : { stocks: [], etfs: [], crypto: [] }

  const totalResults = searchResults.stocks.length + searchResults.etfs.length + searchResults.crypto.length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Search</h1>

        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stocks, ETFs, crypto..."
            className="w-full pl-14 pr-4 py-4 text-lg rounded-xl border-2 border-gray-300 dark:border-fintech-border bg-white dark:bg-fintech-card focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            autoFocus
          />
        </div>

        {query.length > 0 && (
          <div className="mb-4 text-gray-600 dark:text-gray-400">
            {totalResults} result{totalResults !== 1 ? 's' : ''} for &quot;{query}&quot;
          </div>
        )}

        {query.length === 0 && (
          <div className="text-center py-12">
            <SearchIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Start typing to search for stocks, ETFs, and crypto
            </p>
          </div>
        )}

        {query.length > 0 && totalResults === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No results found for &quot;{query}&quot;
            </p>
          </div>
        )}

        <div className="space-y-8">
          {searchResults.stocks.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Stocks</h2>
              <div className="space-y-3">
                {searchResults.stocks.map((stock) => (
                  <Link
                    key={stock.symbol}
                    href={`/stocks/${stock.symbol.toLowerCase()}`}
                    className="block bg-white dark:bg-fintech-card rounded-lg p-4 border border-gray-200 dark:border-fintech-border hover:shadow-lg transition-shadow"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg">{stock.symbol}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{stock.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${stock.price.toFixed(2)}</div>
                        <div className={stock.change >= 0 ? 'text-success-light' : 'text-danger-light'}>
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {searchResults.etfs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">ETFs</h2>
              <div className="space-y-3">
                {searchResults.etfs.map((etf) => (
                  <div
                    key={etf.symbol}
                    className="bg-white dark:bg-fintech-card rounded-lg p-4 border border-gray-200 dark:border-fintech-border"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg">{etf.symbol}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{etf.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${etf.price.toFixed(2)}</div>
                        <div className={etf.change >= 0 ? 'text-success-light' : 'text-danger-light'}>
                          {etf.change >= 0 ? '+' : ''}{etf.changePercent}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {searchResults.crypto.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-4">Cryptocurrency</h2>
              <div className="space-y-3">
                {searchResults.crypto.map((crypto) => (
                  <div
                    key={crypto.symbol}
                    className="bg-white dark:bg-fintech-card rounded-lg p-4 border border-gray-200 dark:border-fintech-border"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg">{crypto.symbol}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{crypto.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${crypto.price.toLocaleString()}</div>
                        <div className={crypto.change >= 0 ? 'text-success-light' : 'text-danger-light'}>
                          {crypto.change >= 0 ? '+' : ''}{crypto.changePercent}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
