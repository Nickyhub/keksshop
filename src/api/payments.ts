import { apiFetch } from './client'

export function stripeCreateIntent(orderId: string) {
  return apiFetch<{ configured: boolean; clientSecret?: string }>('/payments/stripe/create-intent', {
    method: 'POST',
    body: JSON.stringify({ orderId }),
  })
}

export function paypalCreateOrder(orderId: string) {
  return apiFetch<{ configured: boolean; paypalOrderId?: string }>('/payments/paypal/create-order', {
    method: 'POST',
    body: JSON.stringify({ orderId }),
  })
}

export function paypalCapture(orderId: string, paypalOrderId: string) {
  return apiFetch<{ configured: boolean; status?: string }>('/payments/paypal/capture', {
    method: 'POST',
    body: JSON.stringify({ orderId, paypalOrderId }),
  })
}

export function klarnaCreateSession(orderId: string) {
  return apiFetch<{ configured: boolean; clientToken?: string }>('/payments/klarna/create-session', {
    method: 'POST',
    body: JSON.stringify({ orderId }),
  })
}

export function klarnaConfirm(orderId: string, authorizationToken: string) {
  return apiFetch<{ configured: boolean; fraudStatus?: string }>('/payments/klarna/confirm', {
    method: 'POST',
    body: JSON.stringify({ orderId, authorizationToken }),
  })
}
