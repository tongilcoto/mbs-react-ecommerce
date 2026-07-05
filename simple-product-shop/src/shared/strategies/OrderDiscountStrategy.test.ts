import { describe, it, expect } from 'vitest'
import { OrderDiscountStrategy } from './OrderDiscountStrategy'
import { ORDER_DISCOUNT } from '@/shared/constants/businessRules'
import type { CartItem } from '@/shared/types'

const items: CartItem[] = []

describe('OrderDiscountStrategy', () => {
  it('tiene el nombre "Order Discount"', () => {
    const strategy = new OrderDiscountStrategy()

    expect(strategy.name).toBe('Order Discount')
  })

  it('NO es aplicable si el subtotal es menor a $100', () => {
    const strategy = new OrderDiscountStrategy()
    const subtotal = ORDER_DISCOUNT.MIN_SUBTOTAL - 1

    expect(strategy.isApplicable(items, subtotal)).toBe(false)
  })

  it('ES aplicable si el subtotal es $100 o más', () => {
    const strategy = new OrderDiscountStrategy()
    const subtotal = ORDER_DISCOUNT.MIN_SUBTOTAL

    expect(strategy.isApplicable(items, subtotal)).toBe(true)
  })

  it('calcula el 15% del subtotal correctamente', () => {
    const strategy = new OrderDiscountStrategy()
    const subtotal = 200
    const expectedDiscount = subtotal * ORDER_DISCOUNT.RATE

    expect(strategy.calculate(items, subtotal)).toBe(expectedDiscount)
  })
})
