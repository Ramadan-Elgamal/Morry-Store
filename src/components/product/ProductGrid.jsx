import ProductCard from './ProductCard'
import { Package } from 'lucide-react'

export default function ProductGrid({ products, loading, columns = 4 }) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  }

  if (loading) {
    return (
      <div className={`grid ${gridCols[columns] || gridCols[4]} gap-5`}>
        {Array.from({ length: columns * 2 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl overflow-hidden animate-pulse"
            style={{ background: 'var(--morry-surface-container)' }}
          >
            <div className="aspect-square" />
            <div className="p-4 space-y-2">
              <div className="h-4 rounded" style={{ width: '80%', background: 'var(--morry-surface-high)' }} />
              <div className="h-3 rounded" style={{ width: '60%', background: 'var(--morry-surface-high)' }} />
              <div className="h-5 rounded mt-3" style={{ width: '40%', background: 'var(--morry-surface-high)' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
          style={{ background: 'var(--morry-surface-container)' }}
        >
          <Package size={36} style={{ color: 'var(--morry-on-surface-variant)' }} />
        </div>
        <h3
          className="font-bold text-xl mb-2"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          No products found
        </h3>
        <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
          Try adjusting your filters or search term.
        </p>
      </div>
    )
  }

  return (
    <div className={`grid ${gridCols[columns] || gridCols[4]} gap-5`}>
      {products.map((product, i) => (
        <div
          key={product.id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  )
}
