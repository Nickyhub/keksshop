import type { TFunction } from 'i18next'
import type { CartItem } from '../context/cart-context'
import type { OrderItemDto } from '../api/orders'
import { cartImageSlot, cartLineDetail, type CartLineDisplay } from './cartLineDetail'

// The server stores an OrderItem's kind-specific fields in `payload` (see
// server/src/data/cartItem.ts) and its price/quantity in dedicated columns.
// Recombining them gives back a full CartItem, so order history can reuse
// cartLineDetail/cartImageSlot instead of re-deriving display logic.
function toCartItem(item: OrderItemDto): CartItem {
  return { ...item.payload, id: item.id, quantity: item.quantity, unitPriceCents: item.unitPriceCents } as CartItem
}

export function orderItemLineDetail(item: OrderItemDto, t: TFunction): CartLineDisplay {
  return cartLineDetail(toCartItem(item), t)
}

export function orderItemImageSlot(item: OrderItemDto): string {
  return cartImageSlot(toCartItem(item))
}
