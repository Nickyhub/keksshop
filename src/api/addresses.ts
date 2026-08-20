import { apiFetch } from './client'

export interface Address {
  id: string
  label: string
  street: string
  postalCode: string
  city: string
  country: string
  isDefault: boolean
}

export type NewAddress = Omit<Address, 'id'>

export function fetchAddresses() {
  return apiFetch<{ addresses: Address[] }>('/addresses')
}

export function createAddress(input: NewAddress) {
  return apiFetch<{ address: Address }>('/addresses', { method: 'POST', body: JSON.stringify(input) })
}

export function deleteAddress(id: string) {
  return apiFetch<void>(`/addresses/${id}`, { method: 'DELETE' })
}
