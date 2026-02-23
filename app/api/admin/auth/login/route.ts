import { NextRequest, NextResponse } from 'next/server'
import { getUserByEmail, verifyPassword } from '@/lib/db'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'

export interface AdminSessionData {
  userId: number
  email: string
  isAdmin: boolean
  isLoggedIn: boolean
}

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const user = getUserByEmail(email)

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check if user is admin
    const userWithAdmin = user as any
    if (!userWithAdmin.is_admin) {
      return NextResponse.json(
        { error: 'Access denied. Admin privileges required.' },
        { status: 403 }
      )
    }

    const validPassword = verifyPassword(password, user.password)

    if (!validPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create admin session
    const session = await getIronSession<AdminSessionData>(cookies(), {
      password: process.env.SESSION_SECRET!,
      cookieName: 'admin_session',
      cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 60 * 60 * 24, // 24 hours
      },
    })

    session.userId = user.id
    session.email = user.email
    session.isAdmin = true
    session.isLoggedIn = true

    await session.save()

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    })
  } catch (error: any) {
    console.error('Admin login error:', error)
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    )
  }
}
