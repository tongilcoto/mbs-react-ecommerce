import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CartItem } from './CartItem'
import { QUANTITY } from '@/shared/constants/businessRules'
import { UI_TEXT } from '@/shared/constants/ui'
import type { CartItem as CartItemModel } from '@/shared/types'

const cartItem: CartItemModel = {
  product: {
    id: '1',
    name: 'Wireless Mouse',
    price: 29.9,
    image: 'https://picsum.photos/seed/mouse/200',
    description: 'Ergonomic wireless mouse with USB receiver.',
  },
  quantity: 2,
}

describe('CartItem', () => {
  it('muestra el nombre y precio unitario del producto', () => {
    render(
      <CartItem item={cartItem} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />,
    )

    expect(screen.getByText('Wireless Mouse')).toBeInTheDocument()
    expect(screen.getByText('$29.90')).toBeInTheDocument()
  })

  it('muestra la cantidad actual', () => {
    render(
      <CartItem item={cartItem} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />,
    )

    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('muestra el subtotal calculado (precio × cantidad)', () => {
    render(
      <CartItem item={cartItem} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />,
    )

    expect(screen.getByText('$59.80')).toBeInTheDocument()
  })

  it('click en "+" llama a onUpdateQuantity con la cantidad incrementada', async () => {
    const user = userEvent.setup()
    const onUpdateQuantity = vi.fn()
    render(
      <CartItem
        item={cartItem}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: /increase quantity/i }))

    expect(onUpdateQuantity).toHaveBeenCalledWith(3)
    expect(onUpdateQuantity).toHaveBeenCalledTimes(1)
  })

  it('click en "-" llama a onUpdateQuantity con la cantidad decrementada', async () => {
    const user = userEvent.setup()
    const onUpdateQuantity = vi.fn()
    render(
      <CartItem
        item={cartItem}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: /decrease quantity/i }))

    expect(onUpdateQuantity).toHaveBeenCalledWith(1)
    expect(onUpdateQuantity).toHaveBeenCalledTimes(1)
  })

  it('el botón "-" está deshabilitado cuando quantity es 1', () => {
    const singleUnitItem: CartItemModel = { ...cartItem, quantity: 1 }
    render(
      <CartItem
        item={singleUnitItem}
        onUpdateQuantity={vi.fn()}
        onRemove={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('button', { name: /decrease quantity/i }),
    ).toBeDisabled()
  })

  it('el botón "+" está deshabilitado cuando quantity alcanza el máximo', () => {
    const maxUnitItem: CartItemModel = { ...cartItem, quantity: QUANTITY.MAX }
    render(
      <CartItem
        item={maxUnitItem}
        onUpdateQuantity={vi.fn()}
        onRemove={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('button', { name: /increase quantity/i }),
    ).toBeDisabled()
  })

  it('click en el botón de eliminar llama a onRemove', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(
      <CartItem item={cartItem} onUpdateQuantity={vi.fn()} onRemove={onRemove} />,
    )

    await user.click(
      screen.getByRole('button', {
        name: `${UI_TEXT.removeFromCart}: ${cartItem.product.name}`,
      }),
    )

    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})
