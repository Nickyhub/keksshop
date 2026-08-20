import { apiFetch } from './client'
import type { OrderDto } from './orders'

export function adminLogin(email: string, password: string) {
  return apiFetch<{ ok: true }>('/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export function adminLogout() {
  return apiFetch<void>('/admin/logout', { method: 'POST' })
}

export function adminMe() {
  return apiFetch<{ ok: true }>('/admin/me')
}

export interface AdminOrderDto extends OrderDto {
  user: { email: string; name: string }
}

export function fetchAdminOrders() {
  return apiFetch<{ orders: AdminOrderDto[] }>('/admin/orders')
}

export interface ShoppingListIngredient {
  name: string
  grams: number
}

export interface ShoppingListDto {
  orderCount: number
  ingredients: ShoppingListIngredient[]
  eggs: number
}

export interface ShoppingListParams {
  status?: string
  from?: string
  to?: string
}

export function fetchShoppingList(params: ShoppingListParams = {}) {
  const query = new URLSearchParams()
  if (params.status) query.set('status', params.status)
  if (params.from) query.set('from', params.from)
  if (params.to) query.set('to', params.to)
  const qs = query.toString()
  return apiFetch<ShoppingListDto>(`/admin/shopping-list${qs ? `?${qs}` : ''}`)
}
