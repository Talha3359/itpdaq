import Link from 'next/link'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Stock } from '@/data/stocks'

interface StockCardProps {
  stock: Stock
}

export default function StockCard({ stock }: StockCardProps) {
  const isPositive = stock.change >= 0

  return (
    <Link
      href={`/stocks/${stock.symbol.toLowerCase()}`}
      className="card-hover block bg-white dark:bg-fintech-card rounded-xl p-5 border border-gray-200 dark:border-fintech-border"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-lg">{stock.symbol}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{stock.name}</p>
        </div>
        <div className={`p-2 rounded-lg ${
          isPositive 
            ? 'bg-success-light/10 text-success-light' 
            : 'bg-danger-light/10 text-danger-light'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-5 h-5" />
          ) : (
            <TrendingDown className="w-5 h-5" />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-2xl font-bold">
          ${stock.price.toFixed(2)}
        </div>
        
        <div className="flex items-center gap-3">
          <span className={`font-semibold ${
            isPositive ? 'text-success-light' : 'text-danger-light'
          }`}>
            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
          </span>
          <span className={`text-sm font-semibold ${
            isPositive ? 'text-success-light' : 'text-danger-light'
          }`}>
            ({isPositive ? '+' : ''}{stock.changePercent}%)
          </span>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-500">
          Vol: {(stock.volume / 1000000).toFixed(2)}M
        </div>
      </div>
    </Link>
  )
}
