import { formatPrice } from '@/shared/utils'
import { ORDER_DISCOUNT } from '@/shared/constants/businessRules'
import { UI_TEXT } from '@/shared/constants/ui'
import type { DiscountBreakdownEntry } from '@/shared/strategies/DiscountCalculator'

interface CartSummaryProps {
  subtotal: number
  discount: number
  total: number
  itemCount: number
  discountBreakdown: DiscountBreakdownEntry[]
}

export function CartSummary({
  subtotal,
  total,
  itemCount,
  discountBreakdown,
}: CartSummaryProps) {
  const amountToNextDiscount = ORDER_DISCOUNT.MIN_SUBTOTAL - subtotal

  return (
    <div className="rounded-lg bg-gray-100 p-4">
      <div className="flex justify-between border-b border-gray-300 pb-2 text-sm text-gray-600">
        <span>Subtotal ({itemCount} items)</span>
        <span data-testid="cart-summary-subtotal">
          {formatPrice(subtotal)}
        </span>
      </div>

      {discountBreakdown.map((entry) => (
        <div
          key={entry.name}
          className="flex justify-between border-b border-gray-300 py-2 text-sm text-red-600"
        >
          <span>{entry.name}</span>
          <span>-{formatPrice(entry.amount)}</span>
        </div>
      ))}

      <div className="flex justify-between pt-2 text-lg font-bold">
        <span>Total</span>
        <span data-testid="cart-summary-total">{formatPrice(total)}</span>
      </div>

      {amountToNextDiscount > 0 && (
        <p className="mt-3 text-sm font-medium text-purple-600">
          Add {formatPrice(amountToNextDiscount)} more for{' '}
          {ORDER_DISCOUNT.RATE * 100}% off!
        </p>
      )}

      <button
        type="button"
        className="mt-4 w-full rounded bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
      >
        {UI_TEXT.checkout}
      </button>
    </div>
  )
}
