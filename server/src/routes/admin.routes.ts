import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { asyncHandler } from '../lib/asyncHandler.js'
import { validateBody } from '../middleware/validate.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { HttpError } from '../middleware/errorHandler.js'
import { env } from '../lib/env.js'
import { ADMIN_SESSION_COOKIE, sessionCookieOptions, signAdminSessionToken } from '../lib/jwt.js'
import { prisma } from '../lib/prisma.js'
import { buildShoppingList } from '../services/recipeService.js'

export const adminRouter = Router()

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) })

adminRouter.post(
  '/login',
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body as z.infer<typeof loginSchema>
    const valid = email === env.ADMIN_EMAIL && (await bcrypt.compare(password, env.ADMIN_PASSWORD_HASH))
    if (!valid) {
      throw new HttpError(401, 'Invalid admin credentials')
    }

    const token = signAdminSessionToken()
    res.cookie(ADMIN_SESSION_COOKIE, token, sessionCookieOptions)
    res.json({ ok: true })
  }),
)

adminRouter.post('/logout', (_req, res) => {
  res.clearCookie(ADMIN_SESSION_COOKIE, { path: '/' })
  res.status(204).end()
})

adminRouter.use(requireAdmin)

adminRouter.get('/me', (_req, res) => {
  res.json({ ok: true })
})

adminRouter.get(
  '/orders',
  asyncHandler(async (_req, res) => {
    const orders = await prisma.order.findMany({
      include: { items: true, user: { select: { email: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    })
    res.json({ orders })
  }),
)

const shoppingListQuerySchema = z.object({
  status: z.enum(['PENDING_PAYMENT', 'PAID', 'FAILED', 'FULFILLED', 'CANCELLED']).optional(),
  from: z.string().optional(),
  to: z.string().optional(),
})

adminRouter.get(
  '/shopping-list',
  asyncHandler(async (req, res) => {
    const parsed = shoppingListQuerySchema.safeParse(req.query)
    if (!parsed.success) {
      throw new HttpError(400, 'Invalid query parameters')
    }
    const { status, from, to } = parsed.data
    const list = await buildShoppingList({
      status,
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    })
    res.json(list)
  }),
)
