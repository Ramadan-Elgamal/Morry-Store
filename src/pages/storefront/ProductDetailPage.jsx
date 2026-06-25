import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingBag, ArrowLeft, Minus, Plus, Star, Package, MessageCircle, Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUser } from '@clerk/clerk-react'
import { useProduct, useProducts } from '@/hooks/useProducts'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'
import { useReviews } from '@/hooks/useReviews'
import { formatPrice, CATEGORY_LABELS } from '@/lib/utils'
import ProductCard from '@/components/product/ProductCard'
import { useLocalizedProduct } from '@/hooks/useLocalizedProduct'
import ProductReviews from '@/components/product/ProductReviews'

const CATEGORY_GRADIENTS = {
  puzzle: 'from-orange-100 to-amber-200',
  blocks: 'from-teal-100 to-cyan-200',
  memory: 'from-purple-100 to-pink-200',
  coloring: 'from-yellow-100 to-lime-200',
}

const CATEGORY_EMOJI = {
  puzzle: '🧩', blocks: '🧱', memory: '🃏', coloring: '🎨',
}

export default function ProductDetailPage() {
  const { t } = useTranslation()
  const { user, isSignedIn } = useUser()
  const { slug } = useParams()
  const { product: rawProduct, loading } = useProduct(slug)
  const product = useLocalizedProduct(rawProduct)
  const { allProducts } = useProducts()
  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product?.id))
  
  const { reviews, loading: reviewsLoading, error: reviewsError, averageRating, totalReviews, submitReview } = useReviews(product?.id)

  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setActiveImage(0)
    setQuantity(1)
  }, [slug])

  async function handleAddToCart() {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="morry-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square rounded-3xl" style={{ background: 'var(--morry-surface-container)' }} />
          <div className="space-y-4">
            {[80, 60, 40, 90, 50].map((w, i) => (
              <div key={i} className="h-5 rounded-xl" style={{ width: `${w}%`, background: 'var(--morry-surface-container)' }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="morry-container py-24 text-center">
        <Package size={56} className="mx-auto mb-5" style={{ color: 'var(--morry-on-surface-variant)' }} />
        <h1 className="font-bold text-2xl mb-3" style={{ color: 'var(--morry-on-surface)' }}>{t('product.notFound', 'Product not found')}</h1>
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--morry-primary)' }}>
          <ArrowLeft size={14} className="rtl:rotate-180" /> {t('product.backToShop', 'Back to shop')}
        </Link>
      </div>
    )
  }

  const hasImages = product.images && product.images.length > 0

  const relatedProducts = allProducts
    ?.filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4)

  return (
    <div className="morry-container py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-sm">
        <Link to="/shop" className="font-semibold hover:text-[var(--morry-primary)] transition-colors flex items-center gap-1" style={{ color: 'var(--morry-on-surface-variant)' }}>
          <ArrowLeft size={14} className="rtl:rotate-180" /> {t('navbar.shop')}
        </Link>
        <span style={{ color: 'var(--morry-outline)' }}>/</span>
        <span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{product.localizedName}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-3">
          <div
            className="aspect-square rounded-3xl overflow-hidden"
            style={{ background: 'var(--morry-surface-container)', boxShadow: 'var(--morry-shadow-md)' }}
          >
            {hasImages ? (
              <img
                src={product.images[activeImage]}
                alt={product.localizedName}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENTS[product.category] || 'from-orange-100 to-amber-200'} flex items-center justify-center text-8xl`}>
                {CATEGORY_EMOJI[product.category] || '🎮'}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {hasImages && product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'scale-105' : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{ borderColor: activeImage === i ? 'var(--morry-primary)' : 'transparent' }}
                >
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}
            >
              {product.localizedCategory}
            </span>
            {product.localizedAgeRange && (
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: 'var(--morry-surface-container)', color: 'var(--morry-on-surface)' }}
              >
                {product.localizedAgeRange} {t('common.years', 'years')}
              </span>
            )}
            {product.is_featured && (
              <span
                className="px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{ background: 'var(--morry-accent)' }}
              >
                {t('common.featured', '⭐ Featured')}
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className="font-extrabold mb-3 leading-tight"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {product.localizedName}
          </h1>

          {/* Stars */}
          <div className="flex items-center gap-1.5 mb-4">
            <Star size={16} fill="#e8b059" strokeWidth={0} style={{ color: '#e8b059' }} />
            <span className="text-sm font-bold ml-1" style={{ color: 'var(--morry-on-surface)' }}>
              {totalReviews > 0 ? averageRating : t('product.new', 'New')}
            </span>
            <span className="text-sm ml-1" style={{ color: 'var(--morry-on-surface-variant)' }}>
              ({totalReviews} {totalReviews === 1 ? t('product.review', 'review') : t('product.reviews', 'reviews')})
            </span>
          </div>

          {/* Price */}
          <p
            className="font-extrabold text-3xl mb-6"
            style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            {product.localizedDescription}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-5">
            <span className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{t('product.quantity', 'Quantity')}</span>
            <div
              className="flex items-center gap-3 rounded-xl px-4 py-2"
              style={{ background: 'var(--morry-surface-container)' }}
            >
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--morry-surface-high)]"
                style={{ background: 'var(--morry-surface-lowest)' }}
              >
                <Minus size={14} style={{ color: 'var(--morry-on-surface)' }} />
              </button>
              <span className="w-6 text-center font-bold" style={{ color: 'var(--morry-on-surface)' }}>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock_quantity, q + 1))}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--morry-surface-high)]"
                style={{ background: 'var(--morry-surface-lowest)' }}
              >
                <Plus size={14} style={{ color: 'var(--morry-on-surface)' }} />
              </button>
            </div>
            <span className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
              {product.stock_quantity} {t('product.inStock', 'in stock')}
            </span>
          </div>

          {/* Add to cart */}
          <div className="flex flex-col gap-3">
            <button
              id={`add-to-cart-detail-${product.slug}`}
              onClick={handleAddToCart}
              disabled={product.stock_quantity === 0}
              className={`flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold text-base transition-all hover:scale-[1.02] active:scale-[0.98] btn-bounce disabled:opacity-50 disabled:cursor-not-allowed ${added ? 'scale-[0.98]' : ''}`}
              style={{ background: added ? 'var(--morry-tertiary)' : 'var(--morry-primary)' }}
            >
              <ShoppingBag size={20} />
              {product.stock_quantity === 0
                ? t('common.outOfStock', 'Out of Stock')
                : added
                ? t('common.added', '✓ Added to Cart!')
                : t('common.addToCart', 'Add to Cart')}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/201013577276?text=${encodeURIComponent(`Hi Morry Store! I have a question about this product:\n\n*${product.localizedName}*\nURL: ${window.location.href}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] btn-bounce"
                style={{ 
                  background: 'var(--morry-surface-container)', 
                  color: '#25D366', 
                  border: '1px solid #25D366'
                }}
              >
                <MessageCircle size={18} />
                {t('product.inquire', 'Inquire')}
              </a>

              <button
                onClick={(e) => { 
                  e.preventDefault(); 
                  if (!isSignedIn) {
                    alert(t('common.loginRequiredWishlist', 'Please log in to add items to your wishlist.'));
                    return;
                  }
                  toggleWishlist(product, user.id); 
                }}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] btn-bounce"
                style={{ 
                  background: 'var(--morry-surface-container)', 
                  color: isInWishlist ? '#ef4444' : 'var(--morry-on-surface)',
                  border: `1px solid ${isInWishlist ? '#ef4444' : 'var(--morry-outline-variant)'}`
                }}
              >
                <Heart size={18} fill={isInWishlist ? '#ef4444' : 'transparent'} strokeWidth={1.5} />
                {t('product.wishlist', 'Wishlist')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <ProductReviews 
        reviews={reviews} 
        loading={reviewsLoading} 
        error={reviewsError} 
        averageRating={averageRating} 
        totalReviews={totalReviews} 
        submitReview={submitReview} 
      />

      {/* Related Products Section */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-24 mb-10">
          <h2 
            className="text-2xl font-extrabold mb-8 text-center"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {t('product.related', 'You May Also Like')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
