import { ProductCard } from './components/ProductCard'
import { products } from '@/shared/data/products'
import type { Product } from '@/shared/types'

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void
}

export function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  return (
    <section>
      <h2>Products</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}
