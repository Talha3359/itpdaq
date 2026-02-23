'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Mail, Calendar, Shield } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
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
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold">Profile</h1>
          <Link
            href="/dashboard"
            className="px-4 py-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1 bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {user?.name ? user.name.charAt(0).toUpperCase() : user?.email.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold mb-1">{user?.name || 'User'}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{user?.email}</p>
              <div className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold">
                Active Account
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
              <h3 className="text-xl font-bold mb-6">Account Information</h3>
              <div className="space-y-4">
                <InfoRow
                  icon={<User className="w-5 h-5" />}
                  label="Name"
                  value={user?.name || 'Not set'}
                />
                <InfoRow
                  icon={<Mail className="w-5 h-5" />}
                  label="Email"
                  value={user?.email}
                />
                <InfoRow
                  icon={<Calendar className="w-5 h-5" />}
                  label="Member Since"
                  value={new Date(user?.created_at || Date.now()).toLocaleDateString()}
                />
                <InfoRow
                  icon={<Shield className="w-5 h-5" />}
                  label="Account Type"
                  value="Standard Account"
                />
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-3">
                <QuickLink href="/dashboard" label="Dashboard" />
                <QuickLink href="/dashboard/portfolio" label="Portfolio" />
                <QuickLink href="/dashboard/watchlist" label="Watchlist" />
                <QuickLink href="/dashboard/activity" label="Activity" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-fintech-darker">
      <div className="text-primary-600 dark:text-primary-400">{icon}</div>
      <div className="flex-1">
        <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  )
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-fintech-darker transition-colors font-medium"
    >
      {label} →
    </Link>
  )
}
