import { Router } from 'express'
import bcrypt from 'bcryptjs'
import fs from 'node:fs'
import path from 'node:path'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { validateBody } from '../middleware/validate.js'
import { requireAuth } from '../middleware/auth.js'
import { HttpError } from '../middleware/errorHandler.js'
import { SESSION_COOKIE, sessionCookieOptions, signSessionToken } from '../lib/jwt.js'
import { AVATARS_DIR, avatarUpload } from '../lib/uploads.js'

export const authRouter = Router()

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8),
})

function publicUser(user: { id: string; email: string; name: string; avatarUrl: string | null }) {
  return { id: user.id, email: user.email, name: user.name, avatarUrl: user.avatarUrl }
}

authRouter.post(
  '/register',
  validateBody(registerSchema),
  asyncHandler(async (req, res) => {
    const { email, password, name } = req.body as z.infer<typeof registerSchema>

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      throw new HttpError(409, 'An account with this email already exists')
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { email, passwordHash, name } })

    const token = signSessionToken(user.id)
    res.cookie(SESSION_COOKIE, token, sessionCookieOptions)
    res.status(201).json({ user: publicUser(user) })
  }),
)

authRouter.post(
  '/login',
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body as z.infer<typeof loginSchema>

    const user = await prisma.user.findUnique({ where: { email } })
    const valid = user ? await bcrypt.compare(password, user.passwordHash) : false

    if (!user || !valid) {
      throw new HttpError(401, 'Invalid email or password')
    }

    const token = signSessionToken(user.id)
    res.cookie(SESSION_COOKIE, token, sessionCookieOptions)
    res.json({ user: publicUser(user) })
  }),
)

authRouter.post('/logout', (_req, res) => {
  res.clearCookie(SESSION_COOKIE, { path: '/' })
  res.status(204).end()
})

authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.userId } })
    if (!user) {
      throw new HttpError(401, 'Not authenticated')
    }
    res.json({ user: publicUser(user) })
  }),
)

authRouter.put(
  '/password',
  requireAuth,
  validateBody(changePasswordSchema),
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body as z.infer<typeof changePasswordSchema>
    const user = await prisma.user.findUnique({ where: { id: req.userId } })
    if (!user) {
      throw new HttpError(401, 'Not authenticated')
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash)
    if (!valid) {
      throw new HttpError(401, 'Current password is incorrect')
    }

    const passwordHash = await bcrypt.hash(newPassword, 10)
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash } })
    res.json({ ok: true })
  }),
)

authRouter.post(
  '/avatar',
  requireAuth,
  avatarUpload.single('avatar'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new HttpError(400, 'No image file provided')
    }

    const previous = await prisma.user.findUnique({ where: { id: req.userId }, select: { avatarUrl: true } })
    const avatarUrl = `/uploads/avatars/${req.file.filename}`
    const user = await prisma.user.update({ where: { id: req.userId }, data: { avatarUrl } })

    if (previous?.avatarUrl) {
      const previousPath = path.join(AVATARS_DIR, path.basename(previous.avatarUrl))
      fs.unlink(previousPath, () => {})
    }

    res.json({ user: publicUser(user) })
  }),
)
