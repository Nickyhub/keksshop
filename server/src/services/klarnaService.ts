import { env, isKlarnaConfigured } from '../lib/env.js'

export { isKlarnaConfigured }

const BASE_URL = env.KLARNA_ENV === 'production' ? 'https://api.klarna.com' : 'https://api.playground.klarna.com'

function authHeader(): string {
  const credentials = Buffer.from(`${env.KLARNA_USERNAME}:${env.KLARNA_PASSWORD}`).toString('base64')
  return `Basic ${credentials}`
}

function orderLines(orderId: string, amountCents: number) {
  return [{ name: `Keksshop order ${orderId}`, quantity: 1, unit_price: amountCents, total_amount: amountCents }]
}

export async function createSession(orderId: string, amountCents: number, currency: string) {
  const res = await fetch(`${BASE_URL}/payments/v1/sessions`, {
    method: 'POST',
    headers: { Authorization: authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      purchase_country: 'DE',
      purchase_currency: currency,
      locale: 'de-DE',
      order_amount: amountCents,
      order_lines: orderLines(orderId, amountCents),
    }),
  })

  if (!res.ok) {
    throw new Error(`Klarna session creation failed: ${await res.text()}`)
  }

  return res.json() as Promise<{ session_id: string; client_token: string }>
}

export async function placeOrder(authorizationToken: string, orderId: string, amountCents: number, currency: string) {
  const res = await fetch(`${BASE_URL}/payments/v1/authorizations/${authorizationToken}/order`, {
    method: 'POST',
    headers: { Authorization: authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      purchase_country: 'DE',
      purchase_currency: currency,
      locale: 'de-DE',
      order_amount: amountCents,
      order_lines: orderLines(orderId, amountCents),
    }),
  })

  if (!res.ok) {
    throw new Error(`Klarna order placement failed: ${await res.text()}`)
  }

  return res.json() as Promise<{ order_id: string; fraud_status: string }>
}
