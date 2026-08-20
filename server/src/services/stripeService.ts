import Stripe from 'stripe'
import { env, isStripeConfigured } from '../lib/env.js'

export { isStripeConfigured }

let client: Stripe | null = null

function getClient(): Stripe {
  if (!client) {
    client = new Stripe(env.STRIPE_SECRET_KEY!)
  }
  return client
}

export async function createPaymentIntent(orderId: string, amountCents: number, currency: string) {
  return getClient().paymentIntents.create({
    amount: amountCents,
    currency: currency.toLowerCase(),
    metadata: { orderId },
    automatic_payment_methods: { enabled: true },
  })
}

export function constructWebhookEvent(payload: Buffer, signature: string) {
  return getClient().webhooks.constructEvent(payload, signature, env.STRIPE_WEBHOOK_SECRET!)
}
