import { describe, it, expect } from 'vitest'
import { DiscountCalculator } from './DiscountCalculator'
import { BulkDiscountStrategy } from './BulkDiscountStrategy'
import { OrderDiscountStrategy } from './OrderDiscountStrategy'
import { calculateSubtotal } from '@/shared/utils'
import type { CartItem } from '@/shared/types'

function makeCartItem(price: number, quantity: number): CartItem {
  return {
    product: {
      id: '1',
      name: 'Test Product',
      price,
      image: 'https://picsum.photos/seed/test/200',
      description: 'Test description.',
    },
    quantity,
  }
}

function makeCalculator() {
  return new DiscountCalculator([
    new BulkDiscountStrategy(),
    new OrderDiscountStrategy(),
  ])
}

describe('DiscountCalculator', () => {
  it('retorna 0 para carrito vacío', () => {
    const calculator = makeCalculator()

    expect(calculator.calculate([], 0)).toBe(0)
  })

  it('aplica solo bulk cuando corresponde (subtotal < $100)', () => {
    const calculator = makeCalculator()
    // qty 5 califica para bulk, subtotal (75) queda bajo el mínimo de order ($100)
    const items = [makeCartItem(15, 5)]
    const subtotal = calculateSubtotal(items)
    const expectedDiscount = subtotal * 0.1

    expect(calculator.calculate(items, subtotal)).toBe(expectedDiscount)
  })

  it('aplica solo order cuando corresponde (items con qty < 5)', () => {
    const calculator = makeCalculator()
    // qty 3 no califica para bulk, subtotal (150) sí califica para order
    const items = [makeCartItem(50, 3)]
    const subtotal = calculateSubtotal(items)
    const expectedDiscount = subtotal * 0.15

    expect(calculator.calculate(items, subtotal)).toBe(expectedDiscount)
  })

  it('aplica ambos secuencialmente cuando ambos aplican', () => {
    const calculator = makeCalculator()
    // subtotal $125, qty 5 califica para bulk
    const items = [makeCartItem(25, 5)]
    const subtotal = calculateSubtotal(items)

    const bulkDiscount = subtotal * 0.1 // 12.5
    const remainingAfterBulk = subtotal - bulkDiscount // 112.5
    const orderDiscount = remainingAfterBulk * 0.15 // 16.875
    const expectedTotalDiscount = bulkDiscount + orderDiscount // 29.375

    expect(calculator.calculate(items, subtotal)).toBeCloseTo(
      expectedTotalDiscount,
      5,
    )
  })

  it('getBreakdown retorna el nombre y monto de cada descuento aplicado', () => {
    const calculator = makeCalculator()
    const items = [makeCartItem(25, 5)]
    const subtotal = calculateSubtotal(items)

    const bulkDiscount = subtotal * 0.1
    const remainingAfterBulk = subtotal - bulkDiscount
    const orderDiscount = remainingAfterBulk * 0.15

    const breakdown = calculator.getBreakdown(items, subtotal)

    expect(breakdown).toHaveLength(2)
    expect(breakdown[0].name).toBe('Bulk Discount')
    expect(breakdown[0].amount).toBeCloseTo(bulkDiscount, 5)
    expect(breakdown[1].name).toBe('Order Discount')
    expect(breakdown[1].amount).toBeCloseTo(orderDiscount, 5)
  })
})
