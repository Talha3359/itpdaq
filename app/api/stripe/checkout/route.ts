import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-01-28.clover',
})

export async function POST(req: NextRequest) {
  try {
    const { priceId, planName } = await req.json()

    // Define price IDs for each plan (you can create these in Stripe Dashboard)
    const prices: Record<string, { amount: number, currency: string }> = {
      'Basic': { amount: 0, currency: 'usd' },
      'Pro': { amount: 999, currency: 'usd' }, // $9.99 in cents
      'Enterprise': { amount: 4999, currency: 'usd' }, // $49.99 in cents
    }

    const priceInfo = prices[planName]
    
    if (!priceInfo) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    // For free plan, redirect to signup
    if (priceInfo.amount === 0) {
      return NextResponse.json({ url: '/signup' })
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: priceInfo.currency,
            product_data: {
              name: `ITPDAQ ${planName} Plan`,
              description: `Monthly subscription to ITPDAQ ${planName} plan`,
            },
            recurring: {
              interval: 'month',
            },
            unit_amount: priceInfo.amount,
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${req.headers.get('origin')}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/pricing?canceled=true`,
      metadata: {
        planName,
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: error.message || 'Error creating checkout session' },
      { status: 500 }
    )
  }
}
