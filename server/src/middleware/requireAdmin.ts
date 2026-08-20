import type { NextFunction, Request, Response } from 'express'
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from '../lib/jwt.js'

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[ADMIN_SESSION_COOKIE]
  const payload = token ? verifyAdminSessionToken(token) : null

  if (!payload) {
    res.status(401).json({ error: 'Not authenticated as admin' })
    return
  }

  next()
}
