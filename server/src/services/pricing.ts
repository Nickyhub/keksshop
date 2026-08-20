import type { NewCartItem } from '../data/cartItem.js'
import { cookiePriceCents } from '../data/pricing/cookies.js'
import { boxPriceCents, type BoxSize } from '../data/pricing/giftBoxes.js'
import { custom12PriceCents } from '../data/pricing/customCookieBox.js'
import { calculatePriceCents } from '../data/pricing/customizer.js'

// Recomputes a trusted unit price for a cart item server-side — the price a
// client sends is never used directly, since it's attacker-controlled input.
export function unitPriceCentsFor(item: NewCartItem): number {
  switch (item.kind) {
    case 'single':
      return cookiePriceCents(item.cookieId, item.weight)
    case 'box':
      return boxPriceCents(item.boxSize as BoxSize, item.configIndex, item.cookieIds, item.weight)
    case 'custom12':
      return custom12PriceCents(item.counts, item.weight)
    case 'customCookie':
      return calculatePriceCents(item.selection)
  }
}
