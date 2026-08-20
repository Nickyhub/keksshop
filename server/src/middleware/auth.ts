import type { NextFunction, Request, Response } from 'express'
import { SESSION_COOKIE, verifySessionToken } from '../lib/jwt.js'

declare global {
  namespace Express {
    interface Request {
      userId?: string
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[SESSION_COOKIE]
  const payload = token ? verifySessionToken(token) : null

  if (!payload) {
    res.status(401).json({ error: 'Not authenticated' })
    return
  }

  req.userId = payload.sub
  next()
}

// Like requireAuth, but never rejects — used by routes that work for both
// logged-in and anonymous visitors (e.g. feedback submission).
export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const token = req.cookies?.[SESSION_COOKIE]
  const payload = token ? verifySessionToken(token) : null
  if (payload) {
    req.userId = payload.sub
  }
  next()
}
