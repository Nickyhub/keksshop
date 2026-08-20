import type { OrderStatus, Prisma } from '@prisma/client'
import { prisma } from '../lib/prisma.js'
import type { NewCartItem } from '../data/cartItem.js'
import { weightGrams, type CookieId } from '../data/pricing/cookies.js'
import { boxDefs, type BoxSize } from '../data/pricing/giftBoxes.js'
import { batchWeightGrams, recipes } from '../data/recipes.js'
import {
  CHOCOLATE_ADDON_GRAMS,
  CHOCOLATE_INGREDIENT,
  FILLING_ADDON_GRAMS,
  FILLING_INGREDIENTS,
  NUT_ADDON_GRAMS,
  NUT_INGREDIENT,
  scaledBaseDough,
  TOPPING_ADDON_GRAMS,
  TOPPING_INGREDIENT,
} from '../data/customCookieIngredients.js'

interface Accumulator {
  ingredients: Record<string, number>
  eggs: number
}

function addGrams(acc: Accumulator, ingredient: string, grams: number) {
  acc.ingredients[ingredient] = (acc.ingredients[ingredient] ?? 0) + grams
}

function addRecipeContribution(acc: Accumulator, cookieId: CookieId, orderedGrams: number) {
  const recipe = recipes[cookieId]
  const scale = orderedGrams / batchWeightGrams(recipe)
  for (const [ingredient, perBatchGrams] of Object.entries(recipe.ingredientsGrams)) {
    addGrams(acc, ingredient, perBatchGrams * scale)
  }
  acc.eggs += recipe.eggsPerBatch * scale
}

type CustomCookieItem = Extract<NewCartItem, { kind: 'customCookie' }>

function addCustomCookieContribution(acc: Accumulator, payload: CustomCookieItem, quantity: number) {
  const orderedGrams = weightGrams(payload.selection.weight) * quantity
  const { ingredientsGrams, eggs } = scaledBaseDough(orderedGrams)
  for (const [ingredient, grams] of Object.entries(ingredientsGrams)) {
    addGrams(acc, ingredient, grams)
  }
  acc.eggs += eggs

  for (const chocolate of payload.selection.chocolates) {
    addGrams(acc, CHOCOLATE_INGREDIENT[chocolate], CHOCOLATE_ADDON_GRAMS * quantity)
  }
  for (const nut of payload.selection.nuts) {
    addGrams(acc, NUT_INGREDIENT[nut], NUT_ADDON_GRAMS * quantity)
  }
  if (payload.selection.filling) {
    for (const [ingredient, share] of FILLING_INGREDIENTS[payload.selection.filling]) {
      addGrams(acc, ingredient, FILLING_ADDON_GRAMS * share * quantity)
    }
  }
  if (payload.selection.topping) {
    addGrams(acc, TOPPING_INGREDIENT[payload.selection.topping], TOPPING_ADDON_GRAMS * quantity)
  }
}

export interface ShoppingListOptions {
  status?: OrderStatus
  from?: Date
  to?: Date
}

export async function buildShoppingList(options: ShoppingListOptions) {
  const where: Prisma.OrderWhereInput = { status: options.status ?? 'PAID' }
  if (options.from || options.to) {
    where.createdAt = {
      ...(options.from ? { gte: options.from } : {}),
      ...(options.to ? { lte: options.to } : {}),
    }
  }

  const orders = await prisma.order.findMany({ where, include: { items: true } })
  const acc: Accumulator = { ingredients: {}, eggs: 0 }

  for (const order of orders) {
    for (const item of order.items) {
      const payload = item.payload as unknown as NewCartItem

      switch (payload.kind) {
        case 'single':
          addRecipeContribution(acc, payload.cookieId, weightGrams(payload.weight) * item.quantity)
          break
        case 'box': {
          const config = boxDefs[payload.boxSize as BoxSize].configs[payload.configIndex]
          for (const cookieId of payload.cookieIds) {
            addRecipeContribution(acc, cookieId, weightGrams(payload.weight) * config.per * item.quantity)
          }
          break
        }
        case 'custom12':
          for (const [cookieId, count] of Object.entries(payload.counts)) {
            if (!count) continue
            addRecipeContribution(acc, cookieId as CookieId, weightGrams(payload.weight) * count * item.quantity)
          }
          break
        case 'customCookie':
          addCustomCookieContribution(acc, payload, item.quantity)
          break
      }
    }
  }

  const ingredients = Object.entries(acc.ingredients)
    .map(([name, grams]) => ({ name, grams: Math.round(grams) }))
    .sort((a, b) => b.grams - a.grams)

  return {
    orderCount: orders.length,
    ingredients,
    eggs: Math.ceil(acc.eggs),
  }
}
