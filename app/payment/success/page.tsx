'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Loader2 } from 'lucide-react'

function PaymentVerifier({ onVerify }: { onVerify: (sessionId: string | null) => void }) {
  const searchParams = useSearchParams()
  
  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    onVerify(sessionId)
  }, [searchParams, onVerify])
  
  return null
}

export default function PaymentSuccessPage() {
  const router = useRouter()
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleVerify = (id: string | null) => {
    if (!verified) {
      setSessionId(id)
      setVerified(true)
      if (id) {
        setTimeout(() => {
          setLoading(false)
          setSuccess(true)
        }, 1500)
      } else {
        setLoading(false)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center">
        <Suspense fallback={null}>
          <PaymentVerifier onVerify={handleVerify} />
        </Suspense>
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Confirming your payment...</p>
        </div>
      </div>
    )
  }

  if (!success || !sessionId) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center px-4">
        <Suspense fallback={null}>
          <PaymentVerifier onVerify={handleVerify} />
        </Suspense>
        <div className="max-w-md w-full bg-white dark:bg-fintech-card rounded-2xl p-8 border border-gray-200 dark:border-fintech-border text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h1 className="text-2xl font-bold mb-4">Payment Not Completed</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn&apos;t verify your payment. Please try again or contact support.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
          >
            Return to Pricing
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker flex items-center justify-center px-4">
      <Suspense fallback={null}>
        <PaymentVerifier onVerify={handleVerify} />
      </Suspense>
      <div className="max-w-md w-full bg-white dark:bg-fintech-card rounded-2xl p-8 border border-gray-200 dark:border-fintech-border text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Thank you for subscribing to ITPDAQ. Your account has been upgraded and you now have access to all premium features.
        </p>

        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="block w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/profile"
            className="block w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-fintech-darker dark:hover:bg-gray-700 rounded-lg font-semibold transition-colors"
          >
            View Profile
          </Link>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-500 mt-6">
          A confirmation email has been sent to your registered email address.
        </p>
      </div>
    </div>
  )
}
