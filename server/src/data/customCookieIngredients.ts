// The fully-custom cookie builder (src/data/customizer.ts on the frontend)
// isn't one of the 7 fixed recipes in recipes.ts — there's no real recipe
// behind an arbitrary chocolate+nuts+filling+topping combination. Everything
// here is a deliberate estimate, not a measured recipe: a generic base dough
// (Classic's dough minus its chocolate/nut mix-ins) scaled to the ordered
// weight, plus a flat gram estimate per selected add-on. This is surfaced as
// an approximation in the admin shopping-list UI, not blended in as if it
// were as precise as the 7 real recipes.

import type { ChocolateId, FillingId, NutId, ToppingId } from './pricing/customizer.js'
import { EGG_GRAMS_ESTIMATE } from './recipes.js'

// Classic's dough-only ingredients (i.e. minus its 250g chocolate + 200g nuts).
export const BASE_DOUGH_GRAMS: Record<string, number> = {
  Mehl: 320,
  Backpulver: 8,
  Natron: 5,
  'Brauner Zucker': 200,
  'Weißer Zucker': 50,
  'Bourbon-Vanillezucker': 16,
  Butter: 225,
  Salz: 5,
}
export const BASE_DOUGH_EGGS = 2

const BASE_DOUGH_TOTAL_GRAMS =
  Object.values(BASE_DOUGH_GRAMS).reduce((sum, grams) => sum + grams, 0) + BASE_DOUGH_EGGS * EGG_GRAMS_ESTIMATE

export function scaledBaseDough(orderedGrams: number): { ingredientsGrams: Record<string, number>; eggs: number } {
  const factor = orderedGrams / BASE_DOUGH_TOTAL_GRAMS
  const ingredientsGrams: Record<string, number> = {}
  for (const [ingredient, grams] of Object.entries(BASE_DOUGH_GRAMS)) {
    ingredientsGrams[ingredient] = grams * factor
  }
  return { ingredientsGrams, eggs: BASE_DOUGH_EGGS * factor }
}

// Flat per-selection estimates, mirroring the flat per-add-on pricing model
// in pricing/customizer.ts (an add-on costs the same regardless of the
// cookie's weight, so its ingredient draw is estimated the same way).
export const CHOCOLATE_ADDON_GRAMS = 15
export const NUT_ADDON_GRAMS = 20
export const FILLING_ADDON_GRAMS = 15
export const TOPPING_ADDON_GRAMS = 10

export const CHOCOLATE_INGREDIENT: Record<ChocolateId, string> = {
  dark: 'Schokolade',
  semi: 'Schokolade',
  milk: 'Schokolade',
  white: 'Weiße Schokolade',
}

export const NUT_INGREDIENT: Record<NutId, string> = {
  macadamia: 'Macadamianüsse',
  hazelnut: 'Haselnüsse',
  pecan: 'Nüsse',
  peanut: 'Nüsse',
  walnut: 'Nüsse',
}

// A filling can be split across more than one purchasable ingredient; shares
// of FILLING_ADDON_GRAMS must sum to 1.
export const FILLING_INGREDIENTS: Record<FillingId, [ingredient: string, share: number][]> = {
  hazelnut: [['Haselnussaufstrich', 1]],
  nutella: [['Haselnussaufstrich', 1]],
  rafaello: [
    ['Weiße Schokolade', 0.5],
    ['Kokosraspeln', 0.5],
  ],
  peanut: [['Erdnussbutter', 1]],
}

export const TOPPING_INGREDIENT: Record<ToppingId, string> = {
  coconut: 'Kokosraspeln',
  brittle: 'Krokant',
  smarties: 'Smarties',
}
