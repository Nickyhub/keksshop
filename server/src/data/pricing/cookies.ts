// Mirrors src/data/cookies.ts on the frontend. Kept in sync by hand — see
// server/src/data/pricing/README in the plan notes: this duplication exists
// so the server never trusts client-sent prices, and so it isn't coupled to
// the separate frontend TS project's build.

export type WeightId = '100g' | '200g'

export type CookieId = 'classic' | 'redVelvet' | 'macadamia' | 'hazelnut' | 'rafaello' | 'darkNoir' | 'cinnamon'

export interface Cookie {
  id: CookieId
  priceCents100g: number
  priceCents200g: number
}

export const cookies: Cookie[] = [
  { id: 'classic', priceCents100g: 300, priceCents200g: 500 },
  { id: 'redVelvet', priceCents100g: 320, priceCents200g: 540 },
  { id: 'macadamia', priceCents100g: 400, priceCents200g: 620 },
  { id: 'hazelnut', priceCents100g: 400, priceCents200g: 620 },
  { id: 'rafaello', priceCents100g: 420, priceCents200g: 640 },
  { id: 'darkNoir', priceCents100g: 350, priceCents200g: 550 },
  { id: 'cinnamon', priceCents100g: 330, priceCents200g: 530 },
]

export const cookieIds: CookieId[] = cookies.map((c) => c.id)

export function cookiePriceCents(id: CookieId, weight: WeightId): number {
  const cookie = cookies.find((c) => c.id === id)
  if (!cookie) return 0
  return weight === '200g' ? cookie.priceCents200g : cookie.priceCents100g
}

export function weightGrams(weight: WeightId): number {
  return weight === '200g' ? 200 : 100
}
