import { describe, it, expect } from 'vitest'
import { calculateBulkDiscount } from './calculateBulkDiscount'
import { BULK_DISCOUNT } from '@/shared/constants/businessRules'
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

describe('calculateBulkDiscount', () => {
  it('retorna 0 cuando el item tiene menos unidades que el mínimo', () => {
    const items = [makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY - 1)]

    expect(calculateBulkDiscount(items)).toBe(0)
  })

  it('aplica el descuento cuando el item tiene exactamente la cantidad mínima', () => {
    const items = [makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY)]
    const expectedSubtotal = 10 * BULK_DISCOUNT.MIN_QUANTITY

    expect(calculateBulkDiscount(items)).toBe(
      expectedSubtotal * BULK_DISCOUNT.RATE,
    )
  })

  it('aplica el descuento cuando el item supera la cantidad mínima', () => {
    const quantity = BULK_DISCOUNT.MIN_QUANTITY + 3
    const items = [makeCartItem(10, quantity)]
    const expectedSubtotal = 10 * quantity

    expect(calculateBulkDiscount(items)).toBe(
      expectedSubtotal * BULK_DISCOUNT.RATE,
    )
  })

  it('solo descuenta los items que califican cuando hay varios', () => {
    const qualifyingItem = makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY)
    const nonQualifyingItem = makeCartItem(20, BULK_DISCOUNT.MIN_QUANTITY - 1)
    const items = [qualifyingItem, nonQualifyingItem]
    const expectedDiscount =
      qualifyingItem.product.price *
      qualifyingItem.quantity *
      BULK_DISCOUNT.RATE

    expect(calculateBulkDiscount(items)).toBe(expectedDiscount)
  })
})
