import type { CookieId } from './pricing/cookies.js'

export interface Recipe {
  // Grams of each raw ingredient needed for one batch (~10-12 cookies).
  // Ingredient names are used verbatim as shopping-list line items, so the
  // same ingredient must use the exact same key across every recipe below.
  ingredientsGrams: Record<string, number>
  eggsPerBatch: number
}

// Average whole egg without shell — used only to fold eggs into a batch's
// total weight so grams-ordered can be scaled proportionally. The final
// shopping list still reports eggs as a whole-egg count, never grams.
export const EGG_GRAMS_ESTIMATE = 55

export const recipes: Record<CookieId, Recipe> = {
  classic: {
    ingredientsGrams: {
      Mehl: 320,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 200,
      'Weißer Zucker': 50,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      Schokolade: 250,
      Nüsse: 200,
    },
    eggsPerBatch: 2,
  },
  macadamia: {
    ingredientsGrams: {
      Mehl: 320,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 180,
      'Weißer Zucker': 70,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      'Weiße Schokolade': 300,
      Macadamianüsse: 200,
    },
    eggsPerBatch: 2,
  },
  redVelvet: {
    ingredientsGrams: {
      Mehl: 290,
      Kakaopulver: 30,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 190,
      'Weißer Zucker': 60,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      'Weiße Schokolade': 250,
      'Rote Gel-Lebensmittelfarbe': 5,
    },
    eggsPerBatch: 2,
  },
  darkNoir: {
    // "Double Chocolate" in the recipe collection.
    ingredientsGrams: {
      Mehl: 270,
      Kakaopulver: 50,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 190,
      'Weißer Zucker': 60,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      Schokolade: 300,
    },
    eggsPerBatch: 2,
  },
  rafaello: {
    // Dough + cream-center + coconut topping are all baked into one batch,
    // so their ingredient grams are summed together per ingredient below.
    ingredientsGrams: {
      Mehl: 310,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 190,
      'Weißer Zucker': 60,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      'Weiße Schokolade': 350, // 250 dough + 100 cream center
      Kokosraspeln: 160, // 100 dough + 40 cream center + ~20 topping
      Mandeln: 125, // 100 dough + 25 cream center
      Sahne: 50,
    },
    eggsPerBatch: 2,
  },
  hazelnut: {
    // "Hazelnut & Nougat" in the recipe collection.
    ingredientsGrams: {
      Mehl: 300,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 190,
      'Weißer Zucker': 60,
      'Bourbon-Vanillezucker': 16,
      Butter: 225,
      Salz: 5,
      Haselnüsse: 200,
      'Nougat-Schokolade': 250,
      Haselnussaufstrich: 135, // midpoint of the recipe's 120-150g range
    },
    eggsPerBatch: 2,
  },
  cinnamon: {
    // Dough + cinnamon-sugar topping + vanilla frosting, summed per ingredient.
    ingredientsGrams: {
      Mehl: 320,
      Backpulver: 8,
      Natron: 5,
      'Brauner Zucker': 190,
      'Weißer Zucker': 100, // 60 dough + 40 cinnamon-sugar topping
      'Bourbon-Vanillezucker': 18, // 16 dough + ~2 in the frosting
      Butter: 225,
      Salz: 5,
      Zimt: 10, // ~2.75 tsp dough + 1.5 tsp topping
      'Weiße Schokolade': 150,
      Puderzucker: 60,
      Sahne: 12, // frosting milk/cream
    },
    eggsPerBatch: 2,
  },
}

export function batchWeightGrams(recipe: Recipe): number {
  const ingredientsTotal = Object.values(recipe.ingredientsGrams).reduce((sum, grams) => sum + grams, 0)
  return ingredientsTotal + recipe.eggsPerBatch * EGG_GRAMS_ESTIMATE
}
