import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { AdminSessionData } from '../login/route'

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
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      user: {
        id: session.userId,
        email: session.email,
        isAdmin: session.isAdmin,
      },
    })
  } catch (error) {
    console.error('Admin auth check error:', error)
    return NextResponse.json(
      { error: 'Authentication check failed' },
      { status: 500 }
    )
  }
}
