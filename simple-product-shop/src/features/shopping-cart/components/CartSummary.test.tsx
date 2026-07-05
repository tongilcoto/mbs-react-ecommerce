import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CartSummary } from './CartSummary'
import { formatPrice } from '@/shared/utils'
import { ORDER_DISCOUNT } from '@/shared/constants/businessRules'
import type { DiscountBreakdownEntry } from '@/shared/strategies/DiscountCalculator'

const BULK_DISCOUNT_NAME = 'Bulk Discount'
const ORDER_DISCOUNT_NAME = 'Order Discount'

describe('CartSummary', () => {
  it('renderiza el subtotal formateado', () => {
    render(
      <CartSummary
        subtotal={50}
        discount={0}
        total={50}
        itemCount={2}
        discountBreakdown={[]}
      />,
    )

    // subtotal y total coinciden cuando discount es 0, así que se busca
    // el valor específicamente por su testid para evitar ambigüedad
    expect(screen.getByTestId('cart-summary-subtotal')).toHaveTextContent(
      formatPrice(50),
    )
  })

  it('renderiza cada descuento del breakdown en su propia línea con signo negativo', () => {
    const discountBreakdown: DiscountBreakdownEntry[] = [
      { name: BULK_DISCOUNT_NAME, amount: 12.5 },
    ]

    render(
      <CartSummary
        subtotal={125}
        discount={12.5}
        total={112.5}
        itemCount={5}
        discountBreakdown={discountBreakdown}
      />,
    )

    expect(screen.getByText(BULK_DISCOUNT_NAME)).toBeInTheDocument()
    expect(screen.getByText(`-${formatPrice(12.5)}`)).toBeInTheDocument()
  })

  it('renderiza múltiples descuentos, uno por línea', () => {
    const discountBreakdown: DiscountBreakdownEntry[] = [
      { name: BULK_DISCOUNT_NAME, amount: 12.5 },
      { name: ORDER_DISCOUNT_NAME, amount: 16.875 },
    ]

    render(
      <CartSummary
        subtotal={125}
        discount={29.375}
        total={95.625}
        itemCount={5}
        discountBreakdown={discountBreakdown}
      />,
    )

    expect(screen.getByText(BULK_DISCOUNT_NAME)).toBeInTheDocument()
    expect(screen.getByText(`-${formatPrice(12.5)}`)).toBeInTheDocument()
    expect(screen.getByText(ORDER_DISCOUNT_NAME)).toBeInTheDocument()
    expect(screen.getByText(`-${formatPrice(16.875)}`)).toBeInTheDocument()
  })

  it('NO renderiza ninguna línea de descuento cuando el breakdown está vacío', () => {
    render(
      <CartSummary
        subtotal={50}
        discount={0}
        total={50}
        itemCount={2}
        discountBreakdown={[]}
      />,
    )

    expect(
      screen.queryByText(/bulk discount|order discount/i),
    ).not.toBeInTheDocument()
  })

  it('renderiza el total formateado', () => {
    const discountBreakdown: DiscountBreakdownEntry[] = [
      { name: BULK_DISCOUNT_NAME, amount: 22.5 },
    ]

    render(
      <CartSummary
        subtotal={150}
        discount={22.5}
        total={127.5}
        itemCount={5}
        discountBreakdown={discountBreakdown}
      />,
    )

    expect(screen.getByText(formatPrice(127.5))).toBeInTheDocument()
  })

  it('muestra el mensaje promocional cuando el subtotal es menor a $100', () => {
    const subtotal = 60
    const remaining = ORDER_DISCOUNT.MIN_SUBTOTAL - subtotal

    render(
      <CartSummary
        subtotal={subtotal}
        discount={0}
        total={subtotal}
        itemCount={3}
        discountBreakdown={[]}
      />,
    )

    expect(
      screen.getByText(
        `Add ${formatPrice(remaining)} more for ${ORDER_DISCOUNT.RATE * 100}% off!`,
      ),
    ).toBeInTheDocument()
  })

  it('actualiza el mensaje promocional dinámicamente según lo que falte', () => {
    const subtotal = 85
    const remaining = ORDER_DISCOUNT.MIN_SUBTOTAL - subtotal

    render(
      <CartSummary
        subtotal={subtotal}
        discount={0}
        total={subtotal}
        itemCount={1}
        discountBreakdown={[]}
      />,
    )

    expect(
      screen.getByText(
        `Add ${formatPrice(remaining)} more for ${ORDER_DISCOUNT.RATE * 100}% off!`,
      ),
    ).toBeInTheDocument()
  })

  it('NO muestra el mensaje promocional cuando el subtotal es $100 o más', () => {
    const discountBreakdown: DiscountBreakdownEntry[] = [
      { name: ORDER_DISCOUNT_NAME, amount: 15 },
    ]

    render(
      <CartSummary
        subtotal={ORDER_DISCOUNT.MIN_SUBTOTAL}
        discount={15}
        total={85}
        itemCount={4}
        discountBreakdown={discountBreakdown}
      />,
    )

    expect(screen.queryByText(/more for/i)).not.toBeInTheDocument()
  })

  it('renderiza el botón de Checkout', () => {
    render(
      <CartSummary
        subtotal={50}
        discount={0}
        total={50}
        itemCount={2}
        discountBreakdown={[]}
      />,
    )

    expect(
      screen.getByRole('button', { name: /checkout/i }),
    ).toBeInTheDocument()
  })
})
