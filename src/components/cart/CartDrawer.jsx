import { Link } from 'react-router-dom'
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCartStore } from '@/store/useCartStore'
import { formatPrice } from '@/lib/utils'
import { getLocalizedProduct } from '@/hooks/useLocalizedProduct'

export default function CartDrawer({ open, onClose }) {
  const { t } = useTranslation()
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 z-50 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm z-50 flex flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'var(--morry-surface-lowest)',
          boxShadow: 'var(--morry-shadow-lg)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'var(--morry-outline-variant)' }}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} style={{ color: 'var(--morry-primary)' }} />
            <h2
              className="font-bold text-lg"
              style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {t('cart.title')}
            </h2>
            {items.length > 0 && (
              <span
                className="w-5 h-5 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                style={{ background: 'var(--morry-primary)' }}
              >
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            id="cart-drawer-close"
            onClick={onClose}
            className="p-2 rounded-xl transition-colors hover:bg-[var(--morry-surface-container)]"
            aria-label="Close cart"
          >
            <X size={20} style={{ color: 'var(--morry-on-surface)' }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'var(--morry-surface-container)' }}
              >
                <ShoppingBag size={28} style={{ color: 'var(--morry-on-surface-variant)' }} />
              </div>
              <p className="font-semibold mb-1" style={{ color: 'var(--morry-on-surface)' }}>
                {t('cart.empty')}
              </p>
              <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {t('cart.emptySubtitle', 'Add some games to get started!')}
              </p>
              <Link
                to="/shop"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-transform hover:scale-105"
                style={{ background: 'var(--morry-primary)' }}
              >
                {t('cart.explore')}
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={quantity}
                onUpdateQuantity={(qty) => updateQuantity(product.id, qty)}
                onRemove={() => removeItem(product.id)}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="border-t p-5 space-y-4"
            style={{ borderColor: 'var(--morry-outline-variant)' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                {t('cart.subtotal')}
              </span>
              <span
                className="text-xl font-extrabold"
                style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {formatPrice(subtotal)}
              </span>
            </div>
            <Link
              id="checkout-button"
              to="/checkout"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] btn-bounce"
              style={{ background: 'var(--morry-primary)' }}
            >
              {t('cart.checkout')} <ArrowRight size={16} />
            </Link>
            <Link
              to="/shop"
              onClick={onClose}
              className="block text-center text-sm font-semibold py-2.5 rounded-xl transition-colors hover:bg-[var(--morry-surface-container)]"
              style={{ color: 'var(--morry-on-surface)' }}
            >
              {t('cart.continueShopping', 'Continue Shopping')}
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}

function CartItem({ product: rawProduct, quantity, onUpdateQuantity, onRemove }) {
  const { i18n } = useTranslation()
  const product = getLocalizedProduct(rawProduct, i18n.language)
  const hasImage = product.images && product.images.length > 0

  return (
    <div
      className="flex gap-3 p-3 rounded-2xl"
      style={{ background: 'var(--morry-surface-container)' }}
    >
      {/* Image */}
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        {hasImage ? (
          <img
            src={product.images[0]}
            alt={product.localizedName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${
              { puzzle: 'from-orange-100 to-amber-200', blocks: 'from-teal-100 to-cyan-200', memory: 'from-purple-100 to-pink-200', coloring: 'from-yellow-100 to-lime-200' }[product.category] || 'from-orange-100 to-amber-200'
            }`}
          />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p
          className="font-semibold text-sm leading-tight truncate"
          style={{ color: 'var(--morry-on-surface)' }}
        >
          {product.localizedName}
        </p>
        <p
          className="text-sm font-bold mt-0.5"
          style={{ color: 'var(--morry-primary)' }}
        >
          {formatPrice(product.price)}
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => onUpdateQuantity(quantity - 1)}
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--morry-surface-high)]"
            style={{ background: 'var(--morry-surface-lowest)' }}
          >
            <Minus size={12} style={{ color: 'var(--morry-on-surface)' }} />
          </button>
          <span className="w-6 text-center text-sm font-bold" style={{ color: 'var(--morry-on-surface)' }}>
            {quantity}
          </span>
          <button
            onClick={() => onUpdateQuantity(quantity + 1)}
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--morry-surface-high)]"
            style={{ background: 'var(--morry-surface-lowest)' }}
          >
            <Plus size={12} style={{ color: 'var(--morry-on-surface)' }} />
          </button>

          <button
            onClick={onRemove}
            className="ml-auto p-1 rounded-lg transition-colors hover:bg-red-50"
          >
            <Trash2 size={13} style={{ color: '#ba1a1a' }} />
          </button>
        </div>
      </div>
    </div>
  )
}
