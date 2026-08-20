// Mirrors the shape of src/context/cart-context.ts's CartItem union on the
// frontend — this is what the client POSTs as an order's line items.

import { z } from 'zod'
import { cookieIds, type CookieId } from './pricing/cookies.js'
import {
  chocolateIds,
  fillingIds,
  nutIds,
  toppingIds,
  type ChocolateId,
  type FillingId,
  type NutId,
  type ToppingId,
} from './pricing/customizer.js'

const weightSchema = z.enum(['100g', '200g'])
const cookieIdSchema = z.enum(cookieIds as [CookieId, ...CookieId[]])

const singleItemSchema = z.object({
  kind: z.literal('single'),
  quantity: z.number().int().positive(),
  cookieId: cookieIdSchema,
  weight: weightSchema,
})

const boxItemSchema = z.object({
  kind: z.literal('box'),
  quantity: z.number().int().positive(),
  boxSize: z.union([z.literal(6), z.literal(12), z.literal(24)]),
  configIndex: z.number().int().nonnegative(),
  cookieIds: z.array(cookieIdSchema).min(1),
  weight: weightSchema,
})

const custom12ItemSchema = z.object({
  kind: z.literal('custom12'),
  quantity: z.number().int().positive(),
  counts: z.record(cookieIdSchema, z.number().int().nonnegative()),
  weight: weightSchema,
})

const customCookieSelectionSchema = z.object({
  chocolates: z.array(z.enum(chocolateIds as [ChocolateId, ...ChocolateId[]])),
  nuts: z.array(z.enum(nutIds as [NutId, ...NutId[]])),
  filling: z.enum(fillingIds as [FillingId, ...FillingId[]]).nullable(),
  topping: z.enum(toppingIds as [ToppingId, ...ToppingId[]]).nullable(),
  weight: weightSchema,
})

const customCookieItemSchema = z.object({
  kind: z.literal('customCookie'),
  quantity: z.number().int().positive(),
  selection: customCookieSelectionSchema,
})

export const newCartItemSchema = z.discriminatedUnion('kind', [
  singleItemSchema,
  boxItemSchema,
  custom12ItemSchema,
  customCookieItemSchema,
])

export type NewCartItem = z.infer<typeof newCartItemSchema>
