import jwt from 'jsonwebtoken'
import { env } from './env.js'

export const SESSION_COOKIE = 'session'
export const ADMIN_SESSION_COOKIE = 'admin_session'

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7 // 7 days

interface SessionPayload {
  sub: string
}

interface AdminSessionPayload {
  admin: true
}

export function signSessionToken(userId: string): string {
  return jwt.sign({ sub: userId } satisfies SessionPayload, env.JWT_SECRET, {
    expiresIn: SESSION_MAX_AGE_SECONDS,
  })
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, env.JWT_SECRET) as SessionPayload
  } catch {
    return null
  }
}

export function signAdminSessionToken(): string {
  return jwt.sign({ admin: true } satisfies AdminSessionPayload, env.ADMIN_JWT_SECRET, {
    expiresIn: SESSION_MAX_AGE_SECONDS,
  })
}

export function verifyAdminSessionToken(token: string): AdminSessionPayload | null {
  try {
    const payload = jwt.verify(token, env.ADMIN_JWT_SECRET) as AdminSessionPayload
    return payload.admin ? payload : null
  } catch {
    return null
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  maxAge: SESSION_MAX_AGE_SECONDS * 1000,
  path: '/',
}
