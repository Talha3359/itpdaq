'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminPage() {
  const router = useRouter()

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth/me')
      if (res.ok) {
        // User is already logged in as admin, redirect to dashboard
        router.push('/admin/dashboard')
      } else {
        // User is not logged in, redirect to login
        router.push('/admin/login')
      }
    } catch (error) {
      // On error, redirect to login
      router.push('/admin/login')
    }
  }, [router])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting...</p>
      </div>
    </div>
  )
}
