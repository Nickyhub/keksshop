import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { requireAuth } from '../middleware/auth.js'
import { validateBody } from '../middleware/validate.js'
import { HttpError } from '../middleware/errorHandler.js'

export const addressesRouter = Router()
addressesRouter.use(requireAuth)

const addressSchema = z.object({
  label: z.string().min(1),
  street: z.string().min(1),
  postalCode: z.string().min(1),
  city: z.string().min(1),
  country: z.string().min(2).default('DE'),
  isDefault: z.boolean().default(false),
})

addressesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const addresses = await prisma.address.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'asc' },
    })
    res.json({ addresses })
  }),
)

addressesRouter.post(
  '/',
  validateBody(addressSchema),
  asyncHandler(async (req, res) => {
    const data = req.body as z.infer<typeof addressSchema>
    const address = await prisma.address.create({ data: { ...data, userId: req.userId! } })
    res.status(201).json({ address })
  }),
)

addressesRouter.put(
  '/:id',
  validateBody(addressSchema),
  asyncHandler(async (req, res) => {
    const existing = await prisma.address.findFirst({ where: { id: req.params.id, userId: req.userId } })
    if (!existing) {
      throw new HttpError(404, 'Address not found')
    }
    const data = req.body as z.infer<typeof addressSchema>
    const address = await prisma.address.update({ where: { id: existing.id }, data })
    res.json({ address })
  }),
)

addressesRouter.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const existing = await prisma.address.findFirst({ where: { id: req.params.id, userId: req.userId } })
    if (!existing) {
      throw new HttpError(404, 'Address not found')
    }
    await prisma.address.delete({ where: { id: existing.id } })
    res.status(204).end()
  }),
)
