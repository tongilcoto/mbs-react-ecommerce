import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { CartProvider } from './CartContext'
import { useCart } from './useCart'
import { QUANTITY } from '@/shared/constants/businessRules'
import type { Product } from '@/shared/types'

const product1: Product = {
  id: '1',
  name: 'Wireless Mouse',
  price: 10,
  image: 'https://picsum.photos/seed/mouse/200',
  description: 'Ergonomic wireless mouse.',
}

const product2: Product = {
  id: '2',
  name: 'Mechanical Keyboard',
  price: 20,
  image: 'https://picsum.photos/seed/keyboard/200',
  description: 'Compact mechanical keyboard.',
}

function renderCartHook() {
  return renderHook(() => useCart(), { wrapper: CartProvider })
}

beforeEach(() => {
  localStorage.clear()
})

describe('CartContext', () => {
  it('inicia con el carrito vacío', () => {
    const { result } = renderCartHook()

    expect(result.current.items).toEqual([])
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
  })

  it('addItem agrega un producto nuevo con quantity 1', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))

    expect(result.current.items).toEqual([
      { product: product1, quantity: 1 },
    ])
  })

  it('addItem incrementa quantity si el producto ya existe', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product1))

    expect(result.current.items).toEqual([
      { product: product1, quantity: 2 },
    ])
  })

  it('updateQuantity cambia la cantidad de un item', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.updateQuantity(product1.id, 5))

    expect(result.current.items).toEqual([
      { product: product1, quantity: 5 },
    ])
  })

  it('updateQuantity con 0 elimina el item', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.updateQuantity(product1.id, 0))

    expect(result.current.items).toEqual([])
  })

  it('updateQuantity no supera la cantidad máxima permitida', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.updateQuantity(product1.id, QUANTITY.MAX + 50))

    expect(result.current.items).toEqual([
      { product: product1, quantity: QUANTITY.MAX },
    ])
  })

  it('addItem no incrementa la cantidad más allá del máximo permitido', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.updateQuantity(product1.id, QUANTITY.MAX))
    act(() => result.current.addItem(product1))

    expect(result.current.items).toEqual([
      { product: product1, quantity: QUANTITY.MAX },
    ])
  })

  it('removeItem elimina un item del carrito', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product2))
    act(() => result.current.removeItem(product1.id))

    expect(result.current.items).toEqual([
      { product: product2, quantity: 1 },
    ])
  })

  it('clearCart vacía todo el carrito', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product2))
    act(() => result.current.clearCart())

    expect(result.current.items).toEqual([])
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
  })

  it('itemCount suma todas las cantidades', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product2))

    expect(result.current.itemCount).toBe(3)
  })

  it('subtotal calcula correctamente (precio × cantidad de cada item)', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product1))
    act(() => result.current.addItem(product2))

    expect(result.current.subtotal).toBe(40)
  })

  it('discount es 0 y total = subtotal cuando no aplica ningún descuento', () => {
    const { result } = renderCartHook()

    act(() => result.current.addItem(product1))

    expect(result.current.discount).toBe(0)
    expect(result.current.total).toBe(result.current.subtotal)
  })

  it('calcula el descuento combinado (bulk + order) y el total correctamente', () => {
    const { result } = renderCartHook()
    const bulkProduct: Product = {
      id: '3',
      name: 'Bulk Item',
      price: 25,
      image: 'https://picsum.photos/seed/bulk/200',
      description: 'Item bought in bulk.',
    }

    act(() => {
      for (let i = 0; i < 5; i++) {
        result.current.addItem(bulkProduct)
      }
    })

    // subtotal $125 → bulk 10% = $12.50 → restante $112.50 → order 15% = $16.875
    expect(result.current.subtotal).toBe(125)
    expect(result.current.discount).toBeCloseTo(29.375, 5)
    expect(result.current.total).toBeCloseTo(125 - 29.375, 5)
  })

  it('discountBreakdown contiene el nombre y monto de cada descuento aplicado', () => {
    const { result } = renderCartHook()
    const bulkProduct: Product = {
      id: '3',
      name: 'Bulk Item',
      price: 25,
      image: 'https://picsum.photos/seed/bulk/200',
      description: 'Item bought in bulk.',
    }

    act(() => {
      for (let i = 0; i < 5; i++) {
        result.current.addItem(bulkProduct)
      }
    })

    expect(result.current.discountBreakdown).toHaveLength(2)
    expect(result.current.discountBreakdown[0].name).toBe('Bulk Discount')
    expect(result.current.discountBreakdown[0].amount).toBeCloseTo(12.5, 5)
    expect(result.current.discountBreakdown[1].name).toBe('Order Discount')
    expect(result.current.discountBreakdown[1].amount).toBeCloseTo(16.875, 5)
  })
})
