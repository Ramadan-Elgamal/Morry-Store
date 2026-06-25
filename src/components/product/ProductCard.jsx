import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Star, Eye, Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUser } from '@clerk/clerk-react'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'
import { formatPrice, truncate } from '@/lib/utils'
import { useLocalizedProduct } from '@/hooks/useLocalizedProduct'

const CATEGORY_GRADIENTS = {
  puzzle: 'from-orange-100 to-amber-200',
  blocks: 'from-teal-100 to-cyan-200',
  memory: 'from-purple-100 to-pink-200',
  coloring: 'from-yellow-100 to-lime-200',
}

const CATEGORY_EMOJI = {
  puzzle: '🧩',
  blocks: '🧱',
  memory: '🃏',
  coloring: '🎨',
}

export default function ProductCard({ product: rawProduct, selectable = false, selected = false, onSelect = null }) {
  const { t } = useTranslation()
  const product = useLocalizedProduct(rawProduct)
  const { user, isSignedIn } = useUser()
  const [adding, setAdding] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id))
  const hasImage = product.images && product.images.length > 0

  async function handleAddToCart(e) {
    e.preventDefault()
    setAdding(true)
    addItem(product, 1)
    await new Promise((r) => setTimeout(r, 600))
    setAdding(false)
  }

  const handleWishlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isSignedIn) {
      alert(t('common.loginRequiredWishlist', 'Please log in to add items to your wishlist.'))
      return
    }
    toggleWishlist(product, user.id)
  }

  return (
    <Link
      to={`/shop/${product.slug}`}
      id={`product-card-${product.slug}`}
      className="group block rounded-3xl overflow-hidden card-lift"
      style={{
        background: 'var(--morry-surface-lowest)',
        boxShadow: 'var(--morry-shadow-sm)',
        border: '1px solid transparent',
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = 'var(--morry-outline-variant)')
      }
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square">
        {hasImage ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENTS[product.category] || 'from-orange-100 to-amber-200'} flex items-center justify-center text-5xl transition-transform duration-500 group-hover:scale-105`}
          >
            {CATEGORY_EMOJI[product.category] || '🎮'}
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full z-10 transition-all hover:scale-110 active:scale-95"
          style={{ 
            background: 'var(--morry-surface)',
            boxShadow: 'var(--morry-shadow-sm)',
            color: isInWishlist ? '#ef4444' : 'var(--morry-on-surface-variant)'
          }}
        >
          <Heart size={16} fill={isInWishlist ? '#ef4444' : 'transparent'} strokeWidth={1.5} />
        </button>

        {/* Badges or Selection Checkbox */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {selectable ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onSelect) onSelect(product.id);
              }}
              className="w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors shadow-sm"
              style={{
                borderColor: selected ? 'var(--morry-primary)' : 'var(--morry-outline)',
                backgroundColor: selected ? 'var(--morry-primary)' : 'white',
              }}
            >
              {selected && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
            </button>
          ) : (
            <>
              {product.is_featured && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white animate-fade-in"
                  style={{ background: 'var(--morry-accent)' }}
                >
                  {t('common.featured', '⭐ Featured')}
                </span>
              )}
              {product.localizedAgeRange && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    background: 'var(--morry-secondary-container)',
                    color: 'var(--morry-on-secondary-container)',
                  }}
                >
                  {product.localizedAgeRange} {t('common.yrs', 'yrs')}
                </span>
              )}
            </>
          )}
        </div>

        {/* Quick add — appears on hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            id={`add-to-cart-${product.slug}`}
            onClick={handleAddToCart}
            className={`w-full py-2.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 btn-bounce ${
              adding ? 'scale-95' : ''
            }`}
            style={{ background: 'var(--morry-primary)' }}
          >
            <ShoppingBag size={15} />
            {adding ? t('common.added', 'Added! ✓') : t('common.addToCart', 'Add to Cart')}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p
          className="font-bold text-base leading-snug mb-1"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          {product.localizedName}
        </p>
        <p
          className="text-xs leading-relaxed mb-3"
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          {truncate(product.localizedDescription, 70)}
        </p>

        {/* Price row */}
        <div className="flex items-center justify-between">
          <span
            className="font-extrabold text-lg"
            style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={12}
                fill="#e8b059"
                strokeWidth={0}
                style={{ color: '#e8b059' }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
