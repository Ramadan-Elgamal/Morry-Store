import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ArrowLeft, CheckSquare, Square, ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUser, SignInButton } from '@clerk/clerk-react'
import { useWishlistStore } from '@/store/useWishlistStore'
import { useCartStore } from '@/store/useCartStore'
import ProductCard from '@/components/product/ProductCard'

export default function WishlistPage() {
  const { t } = useTranslation()
  const { user, isSignedIn } = useUser()
  const items = useWishlistStore((s) => s.items)
  const clearWishlist = useWishlistStore((s) => s.clearWishlist)
  const addItem = useCartStore((s) => s.addItem)
  
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [adding, setAdding] = useState(false)

  const toggleSelect = (id) => {
    const newSet = new Set(selectedIds)
    if (newSet.has(id)) newSet.delete(id)
    else newSet.add(id)
    setSelectedIds(newSet)
  }

  const selectAll = () => {
    if (selectedIds.size === items.length) setSelectedIds(new Set())
    else setSelectedIds(new Set(items.map(i => i.id)))
  }

  const handleAddSelectedToCart = async () => {
    if (selectedIds.size === 0) return
    setAdding(true)
    const selectedProducts = items.filter(i => selectedIds.has(i.id))
    selectedProducts.forEach(p => addItem(p, 1))
    
    await new Promise(r => setTimeout(r, 600))
    setSelectedIds(new Set())
    setAdding(false)
  }

  return (
    <div className="morry-container py-12 min-h-[60vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 flex items-center gap-3" style={{ color: 'var(--morry-on-surface)' }}>
            <Heart size={32} fill="#ef4444" strokeWidth={0} />
            {t('wishlist.title', 'My Wishlist')}
          </h1>
          <p className="text-sm font-medium" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('wishlist.itemsSaved', { count: items.length, defaultValue: '{{count}} items saved' })}
          </p>
        </div>
        
        {items.length > 0 && (
          <div className="flex items-center gap-4">
            <button
              onClick={selectAll}
              className="text-sm font-bold flex items-center gap-1.5 transition-colors hover:opacity-80"
              style={{ color: 'var(--morry-on-surface)' }}
            >
              {selectedIds.size === items.length ? <CheckSquare size={16} /> : <Square size={16} />}
              {t('wishlist.selectAll', 'Select All')}
            </button>
            <button
              onClick={() => clearWishlist(user.id)}
              className="text-sm font-bold hover:underline"
              style={{ color: 'var(--morry-error)' }}
            >
              {t('wishlist.clearWishlist', 'Clear Wishlist')}
            </button>
          </div>
        )}
      </div>

      {items.length > 0 && selectedIds.size > 0 && (
        <div className="mb-8 p-4 rounded-2xl flex items-center justify-between animate-fade-in" style={{ background: 'var(--morry-surface-container)' }}>
          <span className="font-bold text-sm" style={{ color: 'var(--morry-on-surface)' }}>
            {t('wishlist.itemsSelected', { count: selectedIds.size, defaultValue: '{{count}} items selected' })}
          </span>
          <button
            onClick={handleAddSelectedToCart}
            disabled={adding}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 btn-bounce ${adding ? 'scale-95' : ''}`}
            style={{ background: 'var(--morry-primary)' }}
          >
            <ShoppingBag size={16} />
            {adding ? t('common.added', 'Added!') : t('common.addToCart', 'Add to Cart')}
          </button>
        </div>
      )}

      {!isSignedIn ? (
        <div className="py-24 text-center rounded-3xl border-2 border-dashed" style={{ borderColor: 'var(--morry-surface-container)' }}>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
            <Heart size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--morry-on-surface)' }}>{t('wishlist.loginToView', 'Log in to view your wishlist')}</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('wishlist.loginSubtitle', 'Save items you love and access them from any device.')}
          </p>
          <SignInButton mode="modal">
            <button
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-transform hover:scale-105 active:scale-95"
              style={{ background: 'var(--morry-primary)' }}
            >
              {t('navbar.login', 'Log In')}
            </button>
          </SignInButton>
        </div>
      ) : items.length === 0 ? (
        <div className="py-24 text-center rounded-3xl border-2 border-dashed" style={{ borderColor: 'var(--morry-surface-container)' }}>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
            <Heart size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--morry-on-surface)' }}>{t('wishlist.empty', 'Your wishlist is empty')}</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('wishlist.emptySubtitle', 'Save items you love to find them easily later.')}
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-transform hover:scale-105 active:scale-95"
            style={{ background: 'var(--morry-primary)' }}
          >
            <ArrowLeft size={16} className="rtl:rotate-180" />
            {t('cart.explore', 'Explore Shop')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              selectable={true}
              selected={selectedIds.has(product.id)}
              onSelect={toggleSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}
