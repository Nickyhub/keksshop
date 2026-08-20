import type { WeightId } from './cookies'

export type ChocolateId = 'dark' | 'semi' | 'milk' | 'white'
export type NutId = 'macadamia' | 'hazelnut' | 'pecan' | 'peanut' | 'walnut'
export type FillingId = 'hazelnut' | 'nutella' | 'rafaello' | 'peanut'
export type ToppingId = 'coconut' | 'brittle' | 'smarties'

export const chocolateIds: ChocolateId[] = ['dark', 'semi', 'milk', 'white']
export const nutIds: NutId[] = ['macadamia', 'hazelnut', 'pecan', 'peanut', 'walnut']
export const fillingIds: FillingId[] = ['hazelnut', 'nutella', 'rafaello', 'peanut']
export const toppingIds: ToppingId[] = ['coconut', 'brittle', 'smarties']

export const MAX_CHOCOLATES = 3
export const MAX_NUTS = 2

const CHOC_PRICE_CENTS = 40
const FILLING_PRICE_CENTS = 50
const TOPPING_PRICE_CENTS = 80

const NUT_PRICE_CENTS: Record<NutId, number> = {
  macadamia: 90,
  hazelnut: 50,
  pecan: 60,
  peanut: 40,
  walnut: 50,
}

const BASE_PRICE_CENTS: Record<WeightId, number> = {
  '100g': 300,
  '200g': 500,
}

// Dominant-chocolate dough fill color, used by the cookie diagram.
export const doughBase: Record<ChocolateId, string> = {
  dark: '#5C3A21',
  semi: '#6B4226',
  milk: '#A9772F',
  white: '#EFE1C6',
}
export const DEFAULT_DOUGH_COLOR = '#C68642'

export interface CustomCookieSelection {
  chocolates: ChocolateId[]
  nuts: NutId[]
  filling: FillingId | null
  topping: ToppingId | null
  weight: WeightId
}

export function calculatePriceCents(selection: CustomCookieSelection): number {
  const nutCost = selection.nuts.reduce((sum, id) => sum + NUT_PRICE_CENTS[id], 0)
  return (
    BASE_PRICE_CENTS[selection.weight] +
    selection.chocolates.length * CHOC_PRICE_CENTS +
    nutCost +
    (selection.filling ? FILLING_PRICE_CENTS : 0) +
    (selection.topping ? TOPPING_PRICE_CENTS : 0)
  )
}
