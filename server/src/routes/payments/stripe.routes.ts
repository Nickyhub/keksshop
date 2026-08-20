import { Router } from 'express'
import express from 'express'
import { z } from 'zod'
import type Stripe from 'stripe'
import { asyncHandler } from '../../lib/asyncHandler.js'
import { requireAuth } from '../../middleware/auth.js'
import { validateBody } from '../../middleware/validate.js'
import { HttpError } from '../../middleware/errorHandler.js'
import * as stripeService from '../../services/stripeService.js'
import { attachPaymentIntent, getOwnedPendingOrder, markOrderFailed, markOrderPaid } from '../../services/orderService.js'

export const stripeRouter = Router()
stripeRouter.use(requireAuth)

const createIntentSchema = z.object({ orderId: z.string() })

stripeRouter.post(
  '/create-intent',
  validateBody(createIntentSchema),
  asyncHandler(async (req, res) => {
    if (!stripeService.isStripeConfigured) {
      res.json({ configured: false })
      return
    }

    const { orderId } = req.body as z.infer<typeof createIntentSchema>
    const order = await getOwnedPendingOrder(req.userId!, orderId)
    const intent = await stripeService.createPaymentIntent(order.id, order.totalCents, order.currency)
    await attachPaymentIntent(order.id, 'STRIPE', intent.id)

    res.json({ configured: true, clientSecret: intent.client_secret })
  }),
)

// Mounted separately in app.ts (before the global express.json() body parser)
// because Stripe's signature verification needs the raw, unparsed body.
export const stripeWebhookRouter = Router()

stripeWebhookRouter.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  asyncHandler(async (req, res) => {
    if (!stripeService.isStripeConfigured) {
      res.status(200).end()
      return
    }

    const signature = req.headers['stripe-signature']
    if (typeof signature !== 'string') {
      throw new HttpError(400, 'Missing Stripe-Signature header')
    }

    let event: Stripe.Event
    try {
      event = stripeService.constructWebhookEvent(req.body, signature)
    } catch {
      throw new HttpError(400, 'Invalid Stripe webhook signature')
    }

    if (event.type === 'payment_intent.succeeded' || event.type === 'payment_intent.payment_failed') {
      const intent = event.data.object as Stripe.PaymentIntent
      const orderId = intent.metadata.orderId
      if (orderId) {
        if (event.type === 'payment_intent.succeeded') {
          await markOrderPaid(orderId, intent.id, intent.status)
        } else {
          await markOrderFailed(orderId, intent.id, intent.status)
        }
      }
    }

    res.json({ received: true })
  }),
)
