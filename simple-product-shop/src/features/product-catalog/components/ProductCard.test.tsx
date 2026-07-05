import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import type { Product } from '@/shared/types'

const product: Product = {
  id: '1',
  name: 'Wireless Mouse',
  price: 29.9,
  image: 'https://example.com/mouse.jpg',
  description: 'Ergonomic wireless mouse with USB receiver.',
}

const longDescriptionProduct: Product = {
  ...product,
  description:
    'This is a very long product description that goes well beyond the character limit we want to display on the card.',
}

function createDeferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

describe('ProductCard', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra el nombre del producto', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByText('Wireless Mouse')).toBeInTheDocument()
  })

  it('muestra la descripción completa cuando es corta', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByText(product.description)).toBeInTheDocument()
  })

  it('trunca la descripción cuando es muy larga', () => {
    render(
      <ProductCard product={longDescriptionProduct} onAddToCart={vi.fn()} />,
    )

    expect(
      screen.getByText(`${longDescriptionProduct.description.slice(0, 60)}...`),
    ).toBeInTheDocument()
  })

  it('muestra la imagen del producto con su nombre como alt', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    const img = screen.getByRole('img', { name: product.name })
    expect(img).toHaveAttribute('src', product.image)
  })

  it('muestra el precio formateado como $XX.XX', () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />)

    expect(screen.getByText('$29.90')).toBeInTheDocument()
  })

  it('llama a onAddToCart con el producto al hacer click en "Add to Cart"', async () => {
    const user = userEvent.setup()
    const onAddToCart = vi.fn()
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(onAddToCart).toHaveBeenCalledWith(product)
    expect(onAddToCart).toHaveBeenCalledTimes(1)
  })

  it('cambia a "Adding..." inmediatamente al hacer click (estado loading)', async () => {
    const deferred = createDeferred<void>()
    const onAddToCart = vi.fn().mockReturnValue(deferred.promise)
    const user = userEvent.setup()
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(screen.getByRole('button')).toHaveTextContent('Adding...')

    deferred.resolve()
  })

  it('muestra "Added!" cuando onAddToCart se resuelve exitosamente', async () => {
    const onAddToCart = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(await screen.findByText(/Added!/)).toBeInTheDocument()
  })

  it('muestra "Failed" cuando onAddToCart falla', async () => {
    const onAddToCart = vi.fn().mockRejectedValue(new Error('Network error'))
    const user = userEvent.setup()
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(await screen.findByText('Failed')).toBeInTheDocument()
  })

  it('vuelve a "Add to Cart" luego del tiempo de feedback tras un éxito', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const onAddToCart = vi.fn().mockResolvedValue(undefined)
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))
    expect(await screen.findByText(/Added!/)).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(
      screen.getByRole('button', { name: /add to cart/i }),
    ).toBeInTheDocument()
  })

  it('permite reintentar haciendo click de nuevo después de un error', async () => {
    const onAddToCart = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(undefined)
    const user = userEvent.setup()
    render(<ProductCard product={product} onAddToCart={onAddToCart} />)

    await user.click(screen.getByRole('button', { name: /add to cart/i }))
    expect(await screen.findByText('Failed')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /failed/i }))
    expect(await screen.findByText(/Added!/)).toBeInTheDocument()

    expect(onAddToCart).toHaveBeenCalledTimes(2)
  })
})
