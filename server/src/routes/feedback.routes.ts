import { Router } from 'express'
import { z } from 'zod'
import { asyncHandler } from '../lib/asyncHandler.js'
import { optionalAuth } from '../middleware/auth.js'
import { validateBody } from '../middleware/validate.js'
import { prisma } from '../lib/prisma.js'
import { cookieIds, type CookieId } from '../data/pricing/cookies.js'

export const feedbackRouter = Router()

const rating = z.number().int().min(1).max(5)

const feedbackSchema = z.object({
  name: z.string().min(1).max(80),
  message: z.string().max(2000).optional(),
  cookieIds: z.array(z.enum(cookieIds as [CookieId, ...CookieId[]])).default([]),
  overallRating: rating,
  deliveryRating: rating.optional(),
  tasteRating: rating.optional(),
  softnessRating: rating.optional(),
  freshnessRating: rating.optional(),
  sweetnessRating: rating.optional(),
  aromaRating: rating.optional(),
  presentationRating: rating.optional(),
  portionRating: rating.optional(),
})

feedbackRouter.post(
  '/',
  optionalAuth,
  validateBody(feedbackSchema),
  asyncHandler(async (req, res) => {
    const data = req.body as z.infer<typeof feedbackSchema>

    const feedback = await prisma.feedback.create({
      data: {
        userId: req.userId ?? null,
        name: data.name,
        message: data.message,
        cookieIds: data.cookieIds,
        overallRating: data.overallRating,
        deliveryRating: data.deliveryRating,
        tasteRating: data.tasteRating,
        softnessRating: data.softnessRating,
        freshnessRating: data.freshnessRating,
        sweetnessRating: data.sweetnessRating,
        aromaRating: data.aromaRating,
        presentationRating: data.presentationRating,
        portionRating: data.portionRating,
      },
    })

    res.status(201).json({ feedback })
  }),
)
