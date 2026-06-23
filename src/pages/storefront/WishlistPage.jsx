import { Link } from 'react-router-dom'
import { Heart, ArrowLeft } from 'lucide-react'
import { useWishlistStore } from '@/store/useWishlistStore'
import ProductCard from '@/components/product/ProductCard'

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items)
  const clearWishlist = useWishlistStore((s) => s.clearWishlist)

  return (
    <div className="morry-container py-12 min-h-[60vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 flex items-center gap-3" style={{ color: 'var(--morry-on-surface)' }}>
            <Heart size={32} fill="#ef4444" strokeWidth={0} />
            My Wishlist
          </h1>
          <p className="text-sm font-medium" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {items.length} {items.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        
        {items.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-sm font-bold hover:underline"
            style={{ color: 'var(--morry-error)' }}
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center rounded-3xl border-2 border-dashed" style={{ borderColor: 'var(--morry-surface-container)' }}>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
            <Heart size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--morry-on-surface)' }}>Your wishlist is empty</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--morry-on-surface-variant)' }}>
            Save items you love to find them easily later.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-transform hover:scale-105 active:scale-95"
            style={{ background: 'var(--morry-primary)' }}
          >
            <ArrowLeft size={16} />
            Explore Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
