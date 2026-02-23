import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { AdminSessionData } from '../auth/login/route'
import { getAllPayments } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    const session = await getIronSession<AdminSessionData>(cookies(), {
      password: process.env.SESSION_SECRET!,
      cookieName: 'admin_session',
      cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
      },
    })

    if (!session.isLoggedIn || !session.isAdmin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payments = getAllPayments()

    return NextResponse.json({ payments })
  } catch (error) {
    console.error('Error fetching payments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }
}
