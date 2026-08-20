import type { PaymentProvider } from '@prisma/client'
import { prisma } from '../lib/prisma.js'
import { HttpError } from '../middleware/errorHandler.js'
import type { NewCartItem } from '../data/cartItem.js'
import { unitPriceCentsFor } from './pricing.js'

export interface ShippingAddressInput {
  addressId?: string
  street: string
  postalCode: string
  city: string
  country: string
}

export async function createOrder(userId: string, items: NewCartItem[], shipping: ShippingAddressInput) {
  if (items.length === 0) {
    throw new HttpError(400, 'Cart is empty')
  }

  if (shipping.addressId) {
    const address = await prisma.address.findFirst({ where: { id: shipping.addressId, userId } })
    if (!address) {
      throw new HttpError(404, 'Address not found')
    }
  }

  const priced = items.map((item) => {
    const unitPriceCents = unitPriceCentsFor(item)
    return {
      kind: item.kind,
      quantity: item.quantity,
      unitPriceCents,
      lineTotalCents: unitPriceCents * item.quantity,
      payload: item,
    }
  })

  const subtotalCents = priced.reduce((sum, item) => sum + item.lineTotalCents, 0)

  const order = await prisma.order.create({
    data: {
      userId,
      addressId: shipping.addressId ?? null,
      shipStreet: shipping.street,
      shipPostalCode: shipping.postalCode,
      shipCity: shipping.city,
      shipCountry: shipping.country,
      subtotalCents,
      totalCents: subtotalCents,
      items: { create: priced },
    },
    include: { items: true },
  })

  return order
}

export async function listOrdersForUser(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getOrderForUser(userId: string, orderId: string) {
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId },
    include: { items: true },
  })
  if (!order) {
    throw new HttpError(404, 'Order not found')
  }
  return order
}

// Payment routes call this before starting a gateway flow, to make sure the
// order belongs to the caller and hasn't already been paid/cancelled.
export async function getOwnedPendingOrder(userId: string, orderId: string) {
  const order = await prisma.order.findFirst({ where: { id: orderId, userId } })
  if (!order) {
    throw new HttpError(404, 'Order not found')
  }
  if (order.status !== 'PENDING_PAYMENT') {
    throw new HttpError(409, 'Order is not awaiting payment')
  }
  return order
}

export async function attachPaymentIntent(orderId: string, provider: PaymentProvider, paymentRef: string) {
  await prisma.order.update({ where: { id: orderId }, data: { paymentProvider: provider, paymentRef } })
}

export async function markOrderPaid(orderId: string, paymentRef: string, paymentStatus: string) {
  await prisma.order.update({ where: { id: orderId }, data: { status: 'PAID', paymentRef, paymentStatus } })
}

export async function markOrderFailed(orderId: string, paymentRef: string, paymentStatus: string) {
  await prisma.order.update({ where: { id: orderId }, data: { status: 'FAILED', paymentRef, paymentStatus } })
}

export async function setOrderFavorite(userId: string, orderId: string, favorite: boolean) {
  const existing = await prisma.order.findFirst({ where: { id: orderId, userId } })
  if (!existing) {
    throw new HttpError(404, 'Order not found')
  }
  return prisma.order.update({
    where: { id: orderId },
    data: { isFavorite: favorite },
    include: { items: true },
  })
}
