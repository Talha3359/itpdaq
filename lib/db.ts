import Database from 'better-sqlite3'
import { hashSync, compareSync } from 'bcryptjs'
import path from 'path'

const dbPath = path.join(process.cwd(), 'itpdaq.db')
const db = new Database(dbPath)

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT,
    is_admin BOOLEAN DEFAULT 0,
    subscription_plan TEXT DEFAULT 'Basic',
    subscription_status TEXT DEFAULT 'active',
    stripe_customer_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

db.exec(`
  CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    stripe_session_id TEXT,
    stripe_subscription_id TEXT,
    amount REAL NOT NULL,
    currency TEXT DEFAULT 'usd',
    plan_name TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )
`)

// Create admin user if it doesn't exist
const adminEmail = 'admin@itpdaq.com'
const adminPassword = '@Abc123456'
const checkAdmin = db.prepare('SELECT * FROM users WHERE email = ?').get(adminEmail)

if (!checkAdmin) {
  const hashedAdminPassword = hashSync(adminPassword, 10)
  db.prepare('INSERT INTO users (email, password, name, is_admin) VALUES (?, ?, ?, ?)').run(
    adminEmail,
    hashedAdminPassword,
    'Admin User',
    1
  )
  console.log('Admin user created successfully')
}

export interface User {
  id: number
  email: string
  name: string | null
  created_at: string
}

export interface UserWithPassword extends User {
  password: string
}

export function createUser(email: string, password: string, name?: string): User | null {
  try {
    const hashedPassword = hashSync(password, 10)
    const stmt = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)')
    const result = stmt.run(email, hashedPassword, name || null)
    
    return getUserById(Number(result.lastInsertRowid))
  } catch (error) {
    console.error('Error creating user:', error)
    return null
  }
}

export function getUserByEmail(email: string): UserWithPassword | null {
  try {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?')
    return stmt.get(email) as UserWithPassword | null
  } catch (error) {
    console.error('Error getting user by email:', error)
    return null
  }
}

export function getUserById(id: number): User | null {
  try {
    const stmt = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?')
    return stmt.get(id) as User | null
  } catch (error) {
    console.error('Error getting user by ID:', error)
    return null
  }
}

export function verifyPassword(password: string, hashedPassword: string): boolean {
  return compareSync(password, hashedPassword)
}

// Admin functions
export function getAllUsers(): any[] {
  try {
    const stmt = db.prepare('SELECT id, email, name, subscription_plan, subscription_status, created_at FROM users WHERE is_admin = 0 ORDER BY created_at DESC')
    return stmt.all()
  } catch (error) {
    console.error('Error getting all users:', error)
    return []
  }
}

export function getAllPayments(): any[] {
  try {
    const stmt = db.prepare(`
      SELECT 
        p.id,
        p.amount,
        p.currency,
        p.plan_name,
        p.status,
        p.created_at,
        u.email as user_email,
        u.name as user_name
      FROM payments p
      LEFT JOIN users u ON p.user_id = u.id
      ORDER BY p.created_at DESC
    `)
    return stmt.all()
  } catch (error) {
    console.error('Error getting all payments:', error)
    return []
  }
}

export function createPayment(data: {
  user_id: number
  stripe_session_id?: string
  stripe_subscription_id?: string
  amount: number
  currency: string
  plan_name: string
  status: string
}): number | null {
  try {
    const stmt = db.prepare(`
      INSERT INTO payments (user_id, stripe_session_id, stripe_subscription_id, amount, currency, plan_name, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    const result = stmt.run(
      data.user_id,
      data.stripe_session_id || null,
      data.stripe_subscription_id || null,
      data.amount,
      data.currency,
      data.plan_name,
      data.status
    )
    return Number(result.lastInsertRowid)
  } catch (error) {
    console.error('Error creating payment:', error)
    return null
  }
}

export function updateUserSubscription(userId: number, plan: string, status: string = 'active'): boolean {
  try {
    const stmt = db.prepare('UPDATE users SET subscription_plan = ?, subscription_status = ? WHERE id = ?')
    stmt.run(plan, status, userId)
    return true
  } catch (error) {
    console.error('Error updating user subscription:', error)
    return false
  }
}

export { db }
