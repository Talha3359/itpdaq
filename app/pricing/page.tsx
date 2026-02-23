'use client'

import { Check, X } from 'lucide-react'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function CanceledMessageHandler({ onShow }: { onShow: (show: boolean) => void }) {
  const searchParams = useSearchParams()
  
  useEffect(() => {
    if (searchParams.get('canceled') === 'true') {
      onShow(true)
      setTimeout(() => onShow(false), 5000)
    }
  }, [searchParams, onShow])
  
  return null
}

export default function PricingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [showCanceledMessage, setShowCanceledMessage] = useState(false)

  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for getting started',
      features: [
        'Market data access',
        'Basic charts and analytics',
        'Portfolio tracking',
        'Watchlist up to 10 stocks',
        'Educational resources',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$9.99/mo',
      description: 'For serious traders',
      features: [
        'Everything in Basic',
        'Real-time market data',
        'Advanced charting tools',
        'Unlimited watchlists',
        'Priority support',
        'Technical indicators',
        'Market alerts',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '$49.99/mo',
      description: 'For institutions and teams',
      features: [
        'Everything in Pro',
        'Custom integrations',
        'Dedicated support',
        'Team collaboration',
        'API access',
        'White-label options',
        'Custom analytics',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
  ]

  const handleCheckout = async (planName: string) => {
    setLoading(planName)
    
    try {
      // For Basic (free) plan, redirect to signup
      if (planName === 'Basic') {
        router.push('/signup')
        return
      }

      // Create Stripe checkout session
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planName }),
      })

      const data = await response.json()

      if (data.error) {
        alert('Error: ' + data.error)
        setLoading(null)
        return
      }

      // Redirect to Stripe checkout
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('An error occurred. Please try again.')
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-fintech-darker py-12">
      <Suspense fallback={null}>
        <CanceledMessageHandler onShow={setShowCanceledMessage} />
      </Suspense>
      <div className="container mx-auto px-4">
        {/* Canceled Payment Message */}
        {showCanceledMessage && (
          <div className="max-w-3xl mx-auto mb-8 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 flex items-center gap-3">
            <X className="w-5 h-5 text-yellow-600 flex-shrink-0" />
            <p className="text-yellow-800 dark:text-yellow-300">
              Payment was canceled. You can try again anytime by selecting a plan below.
            </p>
            <button
              onClick={() => setShowCanceledMessage(false)}
              className="ml-auto text-yellow-600 hover:text-yellow-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose the plan that fits your trading style. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-xl scale-105'
                  : 'bg-white dark:bg-fintech-card border border-gray-200 dark:border-fintech-border'
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-4">
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold mb-2">{plan.price}</div>
              <p className={`mb-6 ${plan.highlighted ? 'text-primary-100' : 'text-gray-600 dark:text-gray-400'}`}>
                {plan.description}
              </p>

              <button
                onClick={() => handleCheckout(plan.name)}
                disabled={loading === plan.name}
                className={`w-full py-3 rounded-lg font-semibold mb-8 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-gray-100'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {loading === plan.name ? 'Processing...' : plan.cta}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? 'text-white' : 'text-success-light'
                      }`}
                    />
                    <span className={plan.highlighted ? '' : 'text-gray-700 dark:text-gray-300'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <FAQItem
              question="Can I cancel anytime?"
              answer="Yes, you can cancel your subscription at any time. There are no long-term commitments or cancellation fees."
            />
            <FAQItem
              question="What payment methods do you accept?"
              answer="We accept all major credit cards, debit cards, and PayPal for your convenience."
            />
            <FAQItem
              question="Is there a free trial?"
              answer="Yes, Pro plan users get a 14-day free trial. No credit card required to start your trial."
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-white dark:bg-fintech-card rounded-xl p-6 border border-gray-200 dark:border-fintech-border">
      <h3 className="font-bold text-lg mb-2">{question}</h3>
      <p className="text-gray-600 dark:text-gray-400">{answer}</p>
    </div>
  )
}
