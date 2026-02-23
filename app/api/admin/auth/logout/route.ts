import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { AdminSessionData } from '../login/route'

export async function POST(req: NextRequest) {
  try {
    const session = await getIronSession<AdminSessionData>(cookies(), {
      password: process.env.SESSION_SECRET!,
      cookieName: 'admin_session',
      cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
      },
    })

    session.destroy()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Admin logout error:', error)
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    )
  }
}
