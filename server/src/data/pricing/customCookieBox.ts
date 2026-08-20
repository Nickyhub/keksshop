// Mirrors src/data/customCookieBox.ts on the frontend.

import { cookiePriceCents, type CookieId, type WeightId } from './cookies.js'

export type CustomBoxCounts = Partial<Record<CookieId, number>>

export const CUSTOM_BOX_SIZE = 12

export function custom12Total(counts: CustomBoxCounts): number {
  return Object.values(counts).reduce<number>((sum, qty) => sum + (qty ?? 0), 0)
}

export function custom12PriceCents(counts: CustomBoxCounts, weight: WeightId): number {
  const entries = (Object.entries(counts) as [CookieId, number | undefined][]).filter(
    (entry): entry is [CookieId, number] => (entry[1] ?? 0) > 0,
  )
  if (entries.length === 0) return 0
  const sum = entries.reduce((total, [id, qty]) => total + cookiePriceCents(id, weight) * qty, 0)
  const mostExpensive = Math.max(...entries.map(([id]) => cookiePriceCents(id, weight)))
  return Math.max(0, Math.round(sum - 1.5 * mostExpensive))
}
