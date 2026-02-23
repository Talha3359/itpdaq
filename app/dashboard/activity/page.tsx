'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { mockTransactions } from '@/data/portfolio'
import { Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import Link from 'next/link'

export default function ActivityPage() {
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Activity</h1>
            <p className="text-gray-600 dark:text-gray-400">Your transaction history</p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="bg-white dark:bg-fintech-card rounded-xl border border-gray-200 dark:border-fintech-border overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-fintech-border flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Recent Transactions
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {mockTransactions.length} transactions
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-fintech-darker border-b border-gray-200 dark:border-fintech-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Symbol</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase">Name</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Shares</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Price</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-fintech-border">
                {mockTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.type === 'buy'
                          ? 'bg-success-light/10 text-success-light'
                          : 'bg-danger-light/10 text-danger-light'
                      }`}>
                        {transaction.type === 'buy' ? (
                          <ArrowDownRight className="w-3 h-3" />
                        ) : (
                          <ArrowUpRight className="w-3 h-3" />
                        )}
                        {transaction.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        href={`/stocks/${transaction.symbol.toLowerCase()}`}
                        className="font-bold text-primary-600 hover:text-primary-700"
                      >
                        {transaction.symbol}
                      </Link>
                    </td>
                    <td className="px-6 py-4">{transaction.name}</td>
                    <td className="px-6 py-4 text-right font-semibold">{transaction.shares}</td>
                    <td className="px-6 py-4 text-right">${transaction.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-bold">
                      ${transaction.total.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {mockTransactions.length === 0 && (
          <div className="bg-white dark:bg-fintech-card rounded-xl p-12 text-center border border-gray-200 dark:border-fintech-border">
            <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No transactions yet</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your transaction history will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
