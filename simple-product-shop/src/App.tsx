import { useRef, useState } from 'react'
import { ProductCatalog } from '@/features/product-catalog/ProductCatalog'
import { ShoppingCart } from '@/features/shopping-cart/ShoppingCart'
import { LoginDemo } from '@/features/auth/LoginDemo'
import { Toast } from '@/shared/components/Toast'
import { useCart } from '@/context/useCart'
import type { Product } from '@/shared/types'

interface ToastState {
  id: number
  message: string
  variant: 'success' | 'error'
}

function CartIconWithBadge() {
  const { itemCount } = useCart()

  return (
    <div
      role="img"
      className="relative"
      aria-label={`Shopping cart with ${itemCount} item${itemCount === 1 ? '' : 's'}`}
    >
      <svg
        className="h-6 w-6"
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
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
          {itemCount}
        </span>
      )}
    </div>
  )
}

function App() {
  const { addItem } = useCart()
  const [toast, setToast] = useState<ToastState | null>(null)
  const nextToastId = useRef(0)

  function handleAddToCart(product: Product) {
    addItem(product)
    nextToastId.current += 1
    setToast({
      id: nextToastId.current,
      message: `${product.name} added to cart!`,
      variant: 'success',
    })
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {toast && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center">
          <div className="pointer-events-auto">
            <Toast
              key={toast.id}
              message={toast.message}
              variant={toast.variant}
              onClose={() => setToast(null)}
            />
          </div>
        </div>
      )}

      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-semibold">Simple Product Shop</h1>
          <div className="flex items-center gap-4">
            {import.meta.env.DEV && (
              <button
                type="button"
                onClick={() => {
                  throw new Error('Test error from React')
                }}
                className="rounded bg-red-700 px-2 py-1 text-sm text-white"
              >
                Test Error
              </button>
            )}
            <CartIconWithBadge />
          </div>
        </div>
      </header>

      <section aria-label="Login demo" className="mx-auto max-w-6xl px-4 pt-6">
        <details className="rounded-lg border border-gray-200 bg-white p-4">
          <summary className="cursor-pointer font-medium">
            Login Demo (auth flow preview)
          </summary>
          <div className="mt-4">
            <LoginDemo />
          </div>
        </details>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <ProductCatalog onAddToCart={handleAddToCart} />
          </div>
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <ShoppingCart />
          </aside>
        </div>
      </main>
    </div>
  )
}

export default App
