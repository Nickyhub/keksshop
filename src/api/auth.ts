import { apiFetch } from './client'

export interface User {
  id: string
  email: string
  name: string
  avatarUrl: string | null
}

export function fetchMe() {
  return apiFetch<{ user: User }>('/auth/me')
}

export function register(input: { email: string; password: string; name: string }) {
  return apiFetch<{ user: User }>('/auth/register', { method: 'POST', body: JSON.stringify(input) })
}

export function login(input: { email: string; password: string }) {
  return apiFetch<{ user: User }>('/auth/login', { method: 'POST', body: JSON.stringify(input) })
}

export function logout() {
  return apiFetch<void>('/auth/logout', { method: 'POST' })
}

export function changePassword(input: { currentPassword: string; newPassword: string }) {
  return apiFetch<{ ok: true }>('/auth/password', { method: 'PUT', body: JSON.stringify(input) })
}

export function uploadAvatar(file: File) {
  const formData = new FormData()
  formData.append('avatar', file)
  return apiFetch<{ user: User }>('/auth/avatar', { method: 'POST', body: formData })
}
