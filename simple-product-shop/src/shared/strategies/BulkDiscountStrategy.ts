import type { DiscountStrategy } from './DiscountStrategy'
import { calculateBulkDiscount } from '@/shared/utils'
import { BULK_DISCOUNT } from '@/shared/constants/businessRules'
import type { CartItem } from '@/shared/types'

export class BulkDiscountStrategy implements DiscountStrategy {
  name = 'Bulk Discount'
  description = `Get ${BULK_DISCOUNT.RATE * 100}% off items with ${BULK_DISCOUNT.MIN_QUANTITY}+ units`

  isApplicable(items: CartItem[], _subtotal: number): boolean {
    return items.some((item) => item.quantity >= BULK_DISCOUNT.MIN_QUANTITY)
  }

  calculate(items: CartItem[], _subtotal: number): number {
    return calculateBulkDiscount(items)
  }
}
