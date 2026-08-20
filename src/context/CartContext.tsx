import { useEffect, useState, type ReactNode } from 'react'
import { CartContext, type CartItem, type NewCartItem } from './cart-context'

const STORAGE_KEY = 'keksshop-cart'

function getInitialItems(): CartItem[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as CartItem[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(getInitialItems)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (item: NewCartItem) => {
    setItems((current) => [...current, { ...item, id: crypto.randomUUID() } as CartItem])
  }

  const removeItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)),
    )
  }

  const clear = () => {
    setItems([])
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotalCents = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clear, itemCount, subtotalCents }}>
      {children}
    </CartContext.Provider>
  )
}
