import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCatalog } from './ProductCatalog'
import type { Product } from '@/shared/types'

const { mockProducts } = vi.hoisted(() => {
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Test Headphones',
      price: 49.99,
      image: 'https://picsum.photos/seed/test-headphones/200',
      description: 'Test headphones description.',
    },
    {
      id: '2',
      name: 'Test Keyboard',
      price: 59.99,
      image: 'https://picsum.photos/seed/test-keyboard/200',
      description: 'Test keyboard description.',
    },
  ]
  return { mockProducts }
})

vi.mock('@/shared/data/products', () => ({
  products: mockProducts,
}))

describe('ProductCatalog', () => {
  it('muestra el heading "Products"', () => {
    render(<ProductCatalog onAddToCart={vi.fn()} />)

    expect(
      screen.getByRole('heading', { name: 'Products' }),
    ).toBeInTheDocument()
  })

  it('renderiza un ProductCard por cada producto', () => {
    render(<ProductCatalog onAddToCart={vi.fn()} />)

    expect(screen.getByText('Test Headphones')).toBeInTheDocument()
    expect(screen.getByText('Test Keyboard')).toBeInTheDocument()
  })

  it('pasa onAddToCart a cada ProductCard con el producto correspondiente', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()
    render(<ProductCatalog onAddToCart={onAddToCart} />)

    const addToCartButtons = screen.getAllByRole('button', {
      name: /add to cart/i,
    })
    expect(addToCartButtons).toHaveLength(2)

    await user.click(addToCartButtons[1])

    expect(onAddToCart).toHaveBeenCalledWith(mockProducts[1])
    expect(onAddToCart).toHaveBeenCalledTimes(1)
  })
})
