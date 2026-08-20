import { apiFetch } from './client'
import type { CartItem } from '../context/cart-context'

export type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'FAILED' | 'FULFILLED' | 'CANCELLED'

export interface OrderItemDto {
  id: string
  kind: CartItem['kind']
  quantity: number
  unitPriceCents: number
  lineTotalCents: number
  payload: Record<string, unknown>
}

export interface OrderDto {
  id: string
  status: OrderStatus
  subtotalCents: number
  totalCents: number
  currency: string
  shipStreet: string
  shipPostalCode: string
  shipCity: string
  shipCountry: string
  isFavorite: boolean
  createdAt: string
  items: OrderItemDto[]
}

export interface ShippingInput {
  addressId?: string
  street: string
  postalCode: string
  city: string
  country: string
}

export function fetchOrders() {
  return apiFetch<{ orders: OrderDto[] }>('/orders')
}

export function createOrder(items: CartItem[], shipping: ShippingInput) {
  return apiFetch<{ order: OrderDto }>('/orders', { method: 'POST', body: JSON.stringify({ items, shipping }) })
}

export function setOrderFavorite(orderId: string, favorite: boolean) {
  return apiFetch<{ order: OrderDto }>(`/orders/${orderId}/favorite`, {
    method: 'PUT',
    body: JSON.stringify({ favorite }),
  })
}
