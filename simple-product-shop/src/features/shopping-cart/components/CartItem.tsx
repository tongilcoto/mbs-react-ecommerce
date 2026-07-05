import { formatPrice, calculateSubtotal } from '@/shared/utils'
import { QUANTITY } from '@/shared/constants/businessRules'
import { UI_TEXT } from '@/shared/constants/ui'
import type { CartItem as CartItemModel } from '@/shared/types'

interface CartItemProps {
  item: CartItemModel
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item
  const subtotal = calculateSubtotal([item])

  return (
    <div
      data-testid="cart-item"
      className="flex items-center gap-4 rounded-lg border border-gray-200 p-4"
    >
      <img
        src={product.image}
        alt={product.name}
        className="h-16 w-16 flex-shrink-0 rounded object-cover"
      />

      <div className="flex-1">
        <h3>{product.name}</h3>
        <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.name}`}
          disabled={quantity <= QUANTITY.MIN}
          onClick={() => onUpdateQuantity(quantity - 1)}
          className="rounded border border-gray-300 px-2 py-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          -
        </button>
        <span data-testid="cart-item-quantity">{quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${product.name}`}
          disabled={quantity >= QUANTITY.MAX}
          onClick={() => onUpdateQuantity(quantity + 1)}
          className="rounded border border-gray-300 px-2 py-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          +
        </button>
      </div>

      <p className="w-20 text-right font-medium">{formatPrice(subtotal)}</p>

      <button
        type="button"
        aria-label={`${UI_TEXT.removeFromCart}: ${product.name}`}
        onClick={onRemove}
        className="text-red-600 hover:text-red-800"
      >
        ✕
      </button>
    </div>
  )
}
