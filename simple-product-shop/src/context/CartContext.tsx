import { useReducer, useEffect, useRef, type ReactNode } from 'react'
import * as Sentry from '@sentry/react'
import { CartContext } from './CartContextValue'
import { calculateSubtotal, formatPrice } from '@/shared/utils'
import { DiscountCalculator } from '@/shared/strategies/DiscountCalculator'
import { BulkDiscountStrategy } from '@/shared/strategies/BulkDiscountStrategy'
import { OrderDiscountStrategy } from '@/shared/strategies/OrderDiscountStrategy'
import { QUANTITY } from '@/shared/constants/businessRules'
import type { CartItem, Product } from '@/shared/types'

const STORAGE_KEY = 'cart'

const discountCalculator = new DiscountCalculator([
  new BulkDiscountStrategy(),
  new OrderDiscountStrategy(),
])

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = items.find(
        (item) => item.product.id === action.product.id,
      )
      if (existingItem) {
        return items.map((item) =>
          item.product.id === action.product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, QUANTITY.MAX) }
            : item,
        )
      }
      return [...items, { product: action.product, quantity: QUANTITY.MIN }]
    }
    case 'REMOVE_ITEM':
      return items.filter((item) => item.product.id !== action.productId)
    case 'UPDATE_QUANTITY': {
      if (action.quantity < QUANTITY.MIN) {
        return items.filter((item) => item.product.id !== action.productId)
      }
      const quantity = Math.min(action.quantity, QUANTITY.MAX)
      return items.map((item) =>
        item.product.id === action.productId ? { ...item, quantity } : item,
      )
    }
    case 'CLEAR_CART':
      return []
    default:
      return items
  }
}

function loadInitialItems(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as CartItem[]) : []
  } catch {
    return []
  }
}

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialItems)
  const isInitialMount = useRef(true)

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const itemCount = items.reduce((count, item) => count + item.quantity, 0)
  const subtotal = calculateSubtotal(items)
  const discountBreakdown = discountCalculator.getBreakdown(items, subtotal)
  const discount = discountBreakdown.reduce(
    (total, entry) => total + entry.amount,
    0,
  )
  const total = subtotal - discount

  const addItem = (product: Product) => {
    dispatch({ type: 'ADD_ITEM', product })
    Sentry.addBreadcrumb({
      category: 'cart',
      message: `Added ${product.name} to cart`,
      level: 'info',
      data: { productId: product.id, productName: product.name },
    })
  }

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', productId })
    Sentry.addBreadcrumb({
      category: 'cart',
      message: `Removed item ${productId} from cart`,
      level: 'info',
    })
  }

  const updateQuantity = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', productId, quantity })

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
    Sentry.addBreadcrumb({
      category: 'cart',
      message: 'Cleared cart',
      level: 'info',
    })
  }

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        total,
        discountBreakdown,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
      <div role="status" aria-live="polite" className="sr-only">
        Cart updated: {itemCount} item{itemCount === 1 ? '' : 's'}, total{' '}
        {formatPrice(total)}
      </div>
    </CartContext.Provider>
  )
}
