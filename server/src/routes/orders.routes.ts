import { Router } from 'express'
import { z } from 'zod'
import { asyncHandler } from '../lib/asyncHandler.js'
import { requireAuth } from '../middleware/auth.js'
import { validateBody } from '../middleware/validate.js'
import { newCartItemSchema } from '../data/cartItem.js'
import { createOrder, getOrderForUser, listOrdersForUser, setOrderFavorite } from '../services/orderService.js'

export const ordersRouter = Router()
ordersRouter.use(requireAuth)

const createOrderSchema = z.object({
  items: z.array(newCartItemSchema).min(1),
  shipping: z.object({
    addressId: z.string().optional(),
    street: z.string().min(1),
    postalCode: z.string().min(1),
    city: z.string().min(1),
    country: z.string().min(2),
  }),
})

ordersRouter.post(
  '/',
  validateBody(createOrderSchema),
  asyncHandler(async (req, res) => {
    const { items, shipping } = req.body as z.infer<typeof createOrderSchema>
    const order = await createOrder(req.userId!, items, shipping)
    res.status(201).json({ order })
  }),
)

ordersRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const orders = await listOrdersForUser(req.userId!)
    res.json({ orders })
  }),
)

ordersRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const order = await getOrderForUser(req.userId!, req.params.id)
    res.json({ order })
  }),
)

const favoriteSchema = z.object({ favorite: z.boolean() })

ordersRouter.put(
  '/:id/favorite',
  validateBody(favoriteSchema),
  asyncHandler(async (req, res) => {
    const { favorite } = req.body as z.infer<typeof favoriteSchema>
    const order = await setOrderFavorite(req.userId!, req.params.id, favorite)
    res.json({ order })
  }),
)
