import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Page Not Found</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Sorry, we couldn&apos;t find the page you&apos;re looking for.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <Link
            href="/markets"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-fintech-card hover:bg-gray-50 dark:hover:bg-fintech-darker border border-gray-300 dark:border-fintech-border rounded-lg font-semibold transition-colors"
          >
            <Search className="w-5 h-5" />
            Browse Markets
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/stocks" className="p-4 bg-white dark:bg-fintech-card rounded-lg hover:shadow-lg transition-shadow border border-gray-200 dark:border-fintech-border">
            <h3 className="font-semibold mb-1">Stocks</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Browse stocks</p>
          </Link>
          <Link href="/etfs" className="p-4 bg-white dark:bg-fintech-card rounded-lg hover:shadow-lg transition-shadow border border-gray-200 dark:border-fintech-border">
            <h3 className="font-semibold mb-1">ETFs</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">View ETFs</p>
          </Link>
          <Link href="/crypto" className="p-4 bg-white dark:bg-fintech-card rounded-lg hover:shadow-lg transition-shadow border border-gray-200 dark:border-fintech-border">
            <h3 className="font-semibold mb-1">Crypto</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Explore crypto</p>
          </Link>
          <Link href="/learn" className="p-4 bg-white dark:bg-fintech-card rounded-lg hover:shadow-lg transition-shadow border border-gray-200 dark:border-fintech-border">
            <h3 className="font-semibold mb-1">Learn</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Get educated</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
