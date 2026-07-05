import type { DiscountStrategy } from './DiscountStrategy'
import { ORDER_DISCOUNT } from '@/shared/constants/businessRules'
import type { CartItem } from '@/shared/types'

export class OrderDiscountStrategy implements DiscountStrategy {
  name = 'Order Discount'
  description = `Get ${ORDER_DISCOUNT.RATE * 100}% off orders of $${ORDER_DISCOUNT.MIN_SUBTOTAL}+`

  isApplicable(_items: CartItem[], subtotal: number): boolean {
    return subtotal >= ORDER_DISCOUNT.MIN_SUBTOTAL
  }

  calculate(_items: CartItem[], subtotal: number): number {
    return subtotal * ORDER_DISCOUNT.RATE
  }
}
