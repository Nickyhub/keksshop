import express from 'express'
import cookieParser from 'cookie-parser'
import { authRouter } from './routes/auth.routes.js'
import { addressesRouter } from './routes/addresses.routes.js'
import { ordersRouter } from './routes/orders.routes.js'
import { stripeRouter, stripeWebhookRouter } from './routes/payments/stripe.routes.js'
import { paypalRouter } from './routes/payments/paypal.routes.js'
import { klarnaRouter } from './routes/payments/klarna.routes.js'
import { adminRouter } from './routes/admin.routes.js'
import { feedbackRouter } from './routes/feedback.routes.js'
import { errorHandler } from './middleware/errorHandler.js'
import { UPLOADS_DIR } from './lib/uploads.js'

export const app = express()

app.use(cookieParser())

// Stripe webhook signature verification needs the raw request body, so it's
// mounted ahead of the global express.json() parser below.
app.use('/api/payments/stripe', stripeWebhookRouter)

app.use(express.json())
app.use('/uploads', express.static(UPLOADS_DIR))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.use('/api/auth', authRouter)
app.use('/api/addresses', addressesRouter)
app.use('/api/orders', ordersRouter)
app.use('/api/payments/stripe', stripeRouter)
app.use('/api/payments/paypal', paypalRouter)
app.use('/api/payments/klarna', klarnaRouter)
app.use('/api/admin', adminRouter)
app.use('/api/feedback', feedbackRouter)

app.use(errorHandler)
