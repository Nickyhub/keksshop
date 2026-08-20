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

export function cookiePriceCents(id: CookieId, weight: WeightId): number {
  const cookie = cookies.find((c) => c.id === id)
  if (!cookie) return 0
  return weight === '200g' ? cookie.priceCents200g : cookie.priceCents100g
}
