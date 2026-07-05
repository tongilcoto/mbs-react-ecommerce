import { describe, it, expect } from 'vitest'
import { calculateSubtotal } from './calculateSubtotal'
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

describe('calculateSubtotal', () => {
  it('retorna 0 para un array vacío', () => {
    expect(calculateSubtotal([])).toBe(0)
  })

  it('calcula el subtotal de un solo item', () => {
    const items: CartItem[] = [makeCartItem(10, 3)]

    expect(calculateSubtotal(items)).toBe(30)
  })

  it('calcula el subtotal de múltiples items', () => {
    const items: CartItem[] = [
      makeCartItem(10, 2),
      makeCartItem(5.5, 4),
      makeCartItem(20, 1),
    ]

    expect(calculateSubtotal(items)).toBe(62)
  })
})
