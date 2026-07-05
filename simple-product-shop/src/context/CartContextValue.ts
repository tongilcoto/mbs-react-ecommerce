import { createContext } from 'react'
import type { CartItem, Product } from '@/shared/types'
import type { DiscountBreakdownEntry } from '@/shared/strategies/DiscountCalculator'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  discount: number
  total: number
  discountBreakdown: DiscountBreakdownEntry[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
)
