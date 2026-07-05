import { describe, it, expect } from 'vitest'
import { BulkDiscountStrategy } from './BulkDiscountStrategy'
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

describe('BulkDiscountStrategy', () => {
  it('tiene el nombre "Bulk Discount"', () => {
    const strategy = new BulkDiscountStrategy()

    expect(strategy.name).toBe('Bulk Discount')
  })

  it('NO es aplicable si ningún item tiene la cantidad mínima', () => {
    const strategy = new BulkDiscountStrategy()
    const items = [makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY - 1)]
    const subtotal = 10 * (BULK_DISCOUNT.MIN_QUANTITY - 1)

    expect(strategy.isApplicable(items, subtotal)).toBe(false)
  })

  it('ES aplicable si algún item tiene la cantidad mínima o más', () => {
    const strategy = new BulkDiscountStrategy()
    const items = [makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY)]
    const subtotal = 10 * BULK_DISCOUNT.MIN_QUANTITY

    expect(strategy.isApplicable(items, subtotal)).toBe(true)
  })

  it('calcula el 10% del subtotal de los items que califican', () => {
    const strategy = new BulkDiscountStrategy()
    const items = [makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY)]
    const subtotal = 10 * BULK_DISCOUNT.MIN_QUANTITY
    const expectedDiscount = subtotal * BULK_DISCOUNT.RATE

    expect(strategy.calculate(items, subtotal)).toBe(expectedDiscount)
  })

  it('solo descuenta los items que califican cuando hay varios', () => {
    const strategy = new BulkDiscountStrategy()
    const qualifyingItem = makeCartItem(10, BULK_DISCOUNT.MIN_QUANTITY)
    const nonQualifyingItem = makeCartItem(20, BULK_DISCOUNT.MIN_QUANTITY - 1)
    const items = [qualifyingItem, nonQualifyingItem]
    const subtotal =
      qualifyingItem.product.price * qualifyingItem.quantity +
      nonQualifyingItem.product.price * nonQualifyingItem.quantity
    const expectedDiscount =
      qualifyingItem.product.price *
      qualifyingItem.quantity *
      BULK_DISCOUNT.RATE

    expect(strategy.calculate(items, subtotal)).toBe(expectedDiscount)
  })
})
