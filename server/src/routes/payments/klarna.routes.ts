import { Router } from 'express'
import { z } from 'zod'
import { asyncHandler } from '../../lib/asyncHandler.js'
import { requireAuth } from '../../middleware/auth.js'
import { validateBody } from '../../middleware/validate.js'
import * as klarnaService from '../../services/klarnaService.js'
import { attachPaymentIntent, getOwnedPendingOrder, markOrderFailed, markOrderPaid } from '../../services/orderService.js'

export const klarnaRouter = Router()
klarnaRouter.use(requireAuth)

const createSessionSchema = z.object({ orderId: z.string() })
const confirmSchema = z.object({ orderId: z.string(), authorizationToken: z.string() })

klarnaRouter.post(
  '/create-session',
  validateBody(createSessionSchema),
  asyncHandler(async (req, res) => {
    if (!klarnaService.isKlarnaConfigured) {
      res.json({ configured: false })
      return
    }

    const { orderId } = req.body as z.infer<typeof createSessionSchema>
    const order = await getOwnedPendingOrder(req.userId!, orderId)
    const session = await klarnaService.createSession(order.id, order.totalCents, order.currency)
    await attachPaymentIntent(order.id, 'KLARNA', session.session_id)

    res.json({ configured: true, clientToken: session.client_token })
  }),
)

klarnaRouter.post(
  '/confirm',
  validateBody(confirmSchema),
  asyncHandler(async (req, res) => {
    if (!klarnaService.isKlarnaConfigured) {
      res.json({ configured: false })
      return
    }

    const { orderId, authorizationToken } = req.body as z.infer<typeof confirmSchema>
    const order = await getOwnedPendingOrder(req.userId!, orderId)
    const result = await klarnaService.placeOrder(authorizationToken, order.id, order.totalCents, order.currency)

    if (result.fraud_status === 'ACCEPTED') {
      await markOrderPaid(order.id, result.order_id, result.fraud_status)
    } else {
      await markOrderFailed(order.id, result.order_id, result.fraud_status)
    }

    res.json({ configured: true, fraudStatus: result.fraud_status })
  }),
)
