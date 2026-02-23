import { notFound } from 'next/navigation'
import { allStocks } from '@/data/stocks'
import { TrendingUp, TrendingDown, BarChart3, DollarSign, Activity } from 'lucide-react'
import Link from 'next/link'
import StockChart from '@/components/StockChart'

export async function generateStaticParams() {
  return allStocks.map((stock) => ({
    symbol: stock.symbol.toLowerCase(),
  }))
}

export default function StockDetailPage({ params }: { params: { symbol: string } }) {
  const stock = allStocks.find((s) => s.symbol.toLowerCase() === params.symbol.toLowerCase())

  if (!stock) {
    notFound()
  }

  const isPositive = stock.change >= 0

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/stocks" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
            ← Back to Stocks
          </Link>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">{stock.symbol}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">{stock.name}</p>
            </div>
            <div className="text-left md:text-right">
              <div className="text-4xl font-bold mb-2">${stock.price.toFixed(2)}</div>
              <div className={`text-xl font-semibold flex items-center gap-2 ${
                isPositive ? 'text-success-light' : 'text-danger-light'
              }`}>
                {isPositive ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent}%)
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<DollarSign />} label="Market Cap" value={stock.marketCap || 'N/A'} />
          <StatCard icon={<Activity />} label="Volume" value={`${(stock.volume / 1000000).toFixed(2)}M`} />
          <StatCard icon={<BarChart3 />} label="Sector" value={stock.sector || 'N/A'} />
          <StatCard 
            icon={isPositive ? <TrendingUp /> : <TrendingDown />} 
            label="Day Change" 
            value={`${isPositive ? '+' : ''}${stock.changePercent}%`}
            valueColor={isPositive ? 'text-success-light' : 'text-danger-light'}
          />
        </div>

        {/* Chart */}
        <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border mb-8">
          <h2 className="text-2xl font-bold mb-6">Price Chart</h2>
          <StockChart symbol={stock.symbol} />
        </div>

        {/* About */}
        {stock.description && (
          <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <h2 className="text-2xl font-bold mb-4">About {stock.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {stock.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  valueColor = '' 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  valueColor?: string
}) {
  return (
    <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <div className="flex items-center gap-3 mb-2">
        <div className="text-primary-600 dark:text-primary-400">
          {icon}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
      </div>
      <div className={`text-2xl font-bold ${valueColor}`}>{value}</div>
    </div>
  )
}
