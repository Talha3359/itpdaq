'use client'

import { marketIndices } from '@/data/stocks'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function MarketTicker() {
  return (
    <div className="bg-fintech-card dark:bg-fintech-darker border-b border-fintech-border overflow-hidden">
      <div className="flex animate-ticker">
        {/* Duplicate for seamless loop */}
        {[...marketIndices, ...marketIndices].map((index, i) => (
          <div
            key={`${index.symbol}-${i}`}
            className="flex items-center gap-3 px-6 py-3 whitespace-nowrap"
          >
            <span className="font-semibold text-gray-200">{index.symbol}</span>
            <span className="text-gray-400">{index.value.toLocaleString()}</span>
            <span className={`flex items-center gap-1 font-semibold ${
              index.change >= 0 ? 'text-success-light' : 'text-danger-light'
            }`}>
              {index.change >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {index.changePercent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
