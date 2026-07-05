import { BULK_DISCOUNT } from '@/shared/constants/businessRules'
import type { CartItem } from '@/shared/types'

export function calculateBulkDiscount(items: CartItem[]): number {
  return items.reduce((discount, item) => {
    if (item.quantity < BULK_DISCOUNT.MIN_QUANTITY) return discount

    const itemSubtotal = item.product.price * item.quantity
    return discount + itemSubtotal * BULK_DISCOUNT.RATE
  }, 0)
}
