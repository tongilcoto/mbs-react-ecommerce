import { useState } from 'react'
import { formatPrice } from '@/shared/utils'
import { UI_TEXT } from '@/shared/constants/ui'
import type { Product } from '@/shared/types'

const DESCRIPTION_MAX_LENGTH = 60
const FEEDBACK_DURATION_MS = 2000

type AddToCartStatus = 'idle' | 'loading' | 'success' | 'error'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void | Promise<void>
}

interface StatusConfig {
  label: string
  className: string
}

const STATUS_CONFIG: Record<AddToCartStatus, StatusConfig> = {
  idle: {
    label: UI_TEXT.addToCart,
    className:
      'rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700',
  },
  loading: {
    label: 'Adding...',
    className: 'rounded bg-gray-400 px-4 py-2 text-white cursor-wait',
  },
  success: {
    label: '✓ Added!',
    className: 'rounded bg-green-800 px-4 py-2 text-white transition-colors',
  },
  error: {
    label: 'Failed',
    className:
      'rounded bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700',
  },
}

function truncateDescription(description: string): string {
  if (description.length <= DESCRIPTION_MAX_LENGTH) return description
  return `${description.slice(0, DESCRIPTION_MAX_LENGTH)}...`
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [status, setStatus] = useState<AddToCartStatus>('idle')

  async function handleAddToCart() {
    setStatus('loading')
    try {
      await onAddToCart(product)
      setStatus('success')
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), FEEDBACK_DURATION_MS)
  }

  const { label, className } = STATUS_CONFIG[status]

  return (
    <div
      data-testid="product-card"
      className="rounded-lg border border-gray-200 p-4 shadow-md"
    >
      <img
        src={product.image}
        alt={product.name}
        className="mb-2 h-40 w-full rounded object-cover"
      />
      <h3>{product.name}</h3>
      <p className="text-sm text-gray-600">
        {truncateDescription(product.description)}
      </p>
      <p>{formatPrice(product.price)}</p>
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={status === 'loading'}
        className={className}
      >
        {status === 'loading' && (
          <span className="mr-2 inline-block h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent align-[-2px]" />
        )}
        {label}
      </button>
    </div>
  )
}
