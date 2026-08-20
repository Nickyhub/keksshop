import { Router } from 'express'
import { z } from 'zod'
import { asyncHandler } from '../../lib/asyncHandler.js'
import { requireAuth } from '../../middleware/auth.js'
import { validateBody } from '../../middleware/validate.js'
import * as paypalService from '../../services/paypalService.js'
import { attachPaymentIntent, getOwnedPendingOrder, markOrderFailed, markOrderPaid } from '../../services/orderService.js'

export const paypalRouter = Router()
paypalRouter.use(requireAuth)

const createOrderSchema = z.object({ orderId: z.string() })
const captureSchema = z.object({ orderId: z.string(), paypalOrderId: z.string() })

paypalRouter.post(
  '/create-order',
  validateBody(createOrderSchema),
  asyncHandler(async (req, res) => {
    if (!paypalService.isPaypalConfigured) {
      res.json({ configured: false })
      return
    }

    const { orderId } = req.body as z.infer<typeof createOrderSchema>
    const order = await getOwnedPendingOrder(req.userId!, orderId)
    const paypalOrder = await paypalService.createOrder(order.id, order.totalCents, order.currency)
    await attachPaymentIntent(order.id, 'PAYPAL', paypalOrder.id)

    res.json({ configured: true, paypalOrderId: paypalOrder.id })
  }),
)

paypalRouter.post(
  '/capture',
  validateBody(captureSchema),
  asyncHandler(async (req, res) => {
    if (!paypalService.isPaypalConfigured) {
      res.json({ configured: false })
      return
    }

    const { orderId, paypalOrderId } = req.body as z.infer<typeof captureSchema>
    const order = await getOwnedPendingOrder(req.userId!, orderId)
    const capture = await paypalService.captureOrder(paypalOrderId)

    if (capture.status === 'COMPLETED') {
      await markOrderPaid(order.id, capture.id, capture.status)
    } else {
      await markOrderFailed(order.id, capture.id, capture.status)
    }

    res.json({ configured: true, status: capture.status })
  }),
)
