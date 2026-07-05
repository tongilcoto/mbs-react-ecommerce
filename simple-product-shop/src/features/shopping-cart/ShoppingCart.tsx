import { useCart } from '@/context/useCart'
import { UI_TEXT } from '@/shared/constants/ui'
import { CartItem, CartSummary } from './components'

export function ShoppingCart() {
  const {
    items,
    itemCount,
    subtotal,
    discount,
    total,
    discountBreakdown,
    updateQuantity,
    removeItem,
  } = useCart()

  return (
    <section>
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold">Shopping Cart</h2>
        <span className="rounded-full bg-gray-200 px-2 py-0.5 text-sm font-medium text-gray-700">
          {itemCount}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-gray-600">
          <svg
            className="h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.914-4.706 2.353-7.191.075-.425-.276-.809-.707-.809H5.106M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
          <p>{UI_TEXT.emptyCart}</p>
        </div>
      ) : (
        <>
          <div className="mt-4 space-y-4">
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onUpdateQuantity={(quantity) =>
                  updateQuantity(item.product.id, quantity)
                }
                onRemove={() => removeItem(item.product.id)}
              />
            ))}
          </div>

          <div className="mt-4">
            <CartSummary
              subtotal={subtotal}
              discount={discount}
              total={total}
              itemCount={itemCount}
              discountBreakdown={discountBreakdown}
            />
          </div>
        </>
      )}
    </section>
  )
}
