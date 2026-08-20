// Mirrors src/data/giftBoxes.ts on the frontend.

import { cookiePriceCents, type CookieId, type WeightId } from './cookies.js'

export type BoxSize = 6 | 12 | 24

export interface BoxConfig {
  kinds: number
  per: number
}

export interface BoxDef {
  discountUnits: number
  configs: BoxConfig[]
}

export const boxSizes: BoxSize[] = [6, 12, 24]

export const boxDefs: Record<BoxSize, BoxDef> = {
  6: {
    discountUnits: 1,
    configs: [
      { kinds: 3, per: 2 },
      { kinds: 2, per: 3 },
    ],
  },
  12: {
    discountUnits: 2,
    configs: [
      { kinds: 4, per: 3 },
      { kinds: 3, per: 4 },
      { kinds: 2, per: 6 },
    ],
  },
  24: {
    discountUnits: 3,
    configs: [
      { kinds: 6, per: 4 },
      { kinds: 4, per: 6 },
      { kinds: 3, per: 8 },
      { kinds: 2, per: 12 },
    ],
  },
}

export function boxPriceCents(size: BoxSize, configIndex: number, cookieIds: CookieId[], weight: WeightId): number {
  if (cookieIds.length === 0) return 0
  const def = boxDefs[size]
  const config = def.configs[configIndex]
  const prices = cookieIds.map((id) => cookiePriceCents(id, weight))
  const sum = prices.reduce((total, price) => total + price * config.per, 0)
  const cheapest = Math.min(...prices)
  return Math.max(0, sum - def.discountUnits * cheapest)
}
