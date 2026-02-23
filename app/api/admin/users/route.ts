import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { AdminSessionData } from '../auth/login/route'
import { getAllUsers } from '@/lib/db'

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

    const users = getAllUsers()

    return NextResponse.json({ users })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
