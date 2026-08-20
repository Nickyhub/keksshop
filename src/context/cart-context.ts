import { createContext } from 'react'
import type { CustomCookieSelection } from '../data/customizer'
import type { BoxSize } from '../data/giftBoxes'
import type { CustomBoxCounts } from '../data/customCookieBox'
import type { CookieId, WeightId } from '../data/cookies'

interface CartItemBase {
  id: string
  quantity: number
  unitPriceCents: number
}

export interface SingleCartItem extends CartItemBase {
  kind: 'single'
  cookieId: CookieId
  weight: WeightId
}

export interface BoxCartItem extends CartItemBase {
  kind: 'box'
  boxSize: BoxSize
  configIndex: number
  cookieIds: CookieId[]
  weight: WeightId
}

export interface Custom12CartItem extends CartItemBase {
  kind: 'custom12'
  counts: CustomBoxCounts
  weight: WeightId
}

export interface CustomCookieCartItem extends CartItemBase {
  kind: 'customCookie'
  selection: CustomCookieSelection
}

export type CartItem = SingleCartItem | BoxCartItem | Custom12CartItem | CustomCookieCartItem

// A plain `Omit<CartItem, 'id'>` collapses the discriminated union to its common keys;
// distributing over the union first preserves each variant's own fields.
type DistributiveOmit<T, K extends keyof T> = T extends unknown ? Omit<T, K> : never
export type NewCartItem = DistributiveOmit<CartItem, 'id'>

export interface CartContextValue {
  items: CartItem[]
  addItem: (item: NewCartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clear: () => void
  itemCount: number
  subtotalCents: number
}

export const CartContext = createContext<CartContextValue | null>(null)
