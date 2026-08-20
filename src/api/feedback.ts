import { apiFetch } from './client'
import type { CookieId } from '../data/cookies'

export interface FeedbackInput {
  name: string
  message?: string
  cookieIds: CookieId[]
  overallRating: number
  deliveryRating?: number
  tasteRating?: number
  softnessRating?: number
  freshnessRating?: number
  sweetnessRating?: number
  aromaRating?: number
  presentationRating?: number
  portionRating?: number
}

export function submitFeedback(input: FeedbackInput) {
  return apiFetch<{ feedback: { id: string } }>('/feedback', { method: 'POST', body: JSON.stringify(input) })
}
