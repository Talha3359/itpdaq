'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  DollarSign,
  LogOut,
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react'

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [admin, setAdmin] = useState<any>(null)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPayments: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth/me')
      if (!res.ok) {
        router.push('/admin/login')
        return
      }
      const data = await res.json()
      setAdmin(data.user)
      setLoading(false)
    } catch (error) {
      router.push('/admin/login')
    }
  }, [router])

  const fetchStats = useCallback(async () => {
    try {
      const [usersRes, paymentsRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/payments'),
      ])

      if (usersRes.ok && paymentsRes.ok) {
        const usersData = await usersRes.json()
        const paymentsData = await paymentsRes.json()

        const revenue = paymentsData.payments
          .filter((p: any) => p.status === 'completed' || p.status === 'succeeded')
          .reduce((sum: number, p: any) => sum + p.amount, 0)

        const activeSubsCount = usersData.users.filter(
          (u: any) => u.subscription_status === 'active' && u.subscription_plan !== 'Basic'
        ).length

        setStats({
          totalUsers: usersData.users.length,
          totalPayments: paymentsData.payments.length,
          totalRevenue: revenue,
          activeSubscriptions: activeSubsCount,
        })
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }, [])

  useEffect(() => {
    checkAuth()
    fetchStats()
  }, [checkAuth, fetchStats])

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
      router.push('/admin/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-gray-800 text-white rounded-lg"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white transition-transform duration-300 z-40 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center justify-center mb-8">
            <Image
              src="/adminpanel.png"
              alt="ITPDAQ Admin"
              width={180}
              height={45}
              className="h-10 w-auto"
            />
          </div>

          <nav className="space-y-2">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Users className="w-5 h-5" />
              User Accounts
            </Link>
            <Link
              href="/admin/payments"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <CreditCard className="w-5 h-5" />
              Payment Records
            </Link>
          </nav>

          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="px-4 mb-4">
              <div className="text-sm text-gray-400">Logged in as</div>
              <div className="font-semibold">{admin?.email}</div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors text-red-400 hover:text-red-300"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Dashboard Overview</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back, administrator</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Users className="w-8 h-8" />}
            label="Total Users"
            value={stats.totalUsers.toString()}
            color="blue"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8" />}
            label="Active Subscriptions"
            value={stats.activeSubscriptions.toString()}
            color="green"
          />
          <StatCard
            icon={<CreditCard className="w-8 h-8" />}
            label="Total Payments"
            value={stats.totalPayments.toString()}
            color="purple"
          />
          <StatCard
            icon={<DollarSign className="w-8 h-8" />}
            label="Total Revenue"
            value={`$${(stats.totalRevenue / 100).toFixed(2)}`}
            color="red"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/admin/users"
              className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">Manage Users</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">View and manage user accounts</div>
                </div>
              </div>
            </Link>
            <Link
              href="/admin/payments"
              className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400" />
                <div>
                  <div className="font-semibold text-gray-800 dark:text-white">View Payments</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Review payment records</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400',
    red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400',
  }

  return (
    <div className={`p-6 rounded-xl border ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center justify-between mb-4">
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-800 dark:text-white mb-1">{value}</div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  )
}
