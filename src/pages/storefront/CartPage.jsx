import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, Minus, Plus, Trash2, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { formatPrice } from '@/lib/utils'

const CATEGORY_GRADIENTS = {
  puzzle: 'from-orange-100 to-amber-200',
  blocks: 'from-teal-100 to-cyan-200',
  memory: 'from-purple-100 to-pink-200',
  coloring: 'from-yellow-100 to-lime-200',
}

export default function CartPage() {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="morry-container py-24 text-center">
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6"
          style={{ background: 'var(--morry-surface-container)' }}
        >
          <ShoppingBag size={40} style={{ color: 'var(--morry-on-surface-variant)' }} />
        </div>
        <h1
          className="font-extrabold text-2xl mb-3"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          Your cart is empty
        </h1>
        <p className="mb-8" style={{ color: 'var(--morry-on-surface-variant)' }}>
          Looks like you haven&apos;t added any games yet.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all hover:scale-105"
          style={{ background: 'var(--morry-primary)' }}
        >
          Browse Shop <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div className="morry-container py-10">
      <div className="flex items-center justify-between mb-8">
        <h1
          className="font-extrabold text-3xl"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          Shopping Cart
          <span
            className="ml-3 text-base font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: 'var(--morry-surface-container)', color: 'var(--morry-on-surface-variant)' }}
          >
            {items.reduce((s, i) => s + i.quantity, 0)} items
          </span>
        </h1>
        <button
          onClick={clearCart}
          className="text-sm font-semibold transition-colors hover:text-[var(--morry-error)]"
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 p-4 rounded-3xl transition-shadow hover:morry-shadow-md"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              {/* Image */}
              <Link to={`/shop/${product.slug}`} className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                {product.images && product.images.length > 0 ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENTS[product.category] || 'from-orange-100 to-amber-200'} flex items-center justify-center text-3xl`}>
                    🎮
                  </div>
                )}
              </Link>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <Link
                  to={`/shop/${product.slug}`}
                  className="font-bold text-base leading-tight hover:text-[var(--morry-primary)] transition-colors"
                  style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {product.name}
                </Link>
                <p
                  className="font-bold text-lg mt-1"
                  style={{ color: 'var(--morry-primary)' }}
                >
                  {formatPrice(product.price)}
                </p>

                {/* Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <div
                    className="flex items-center gap-2 rounded-xl px-3 py-1.5"
                    style={{ background: 'var(--morry-surface-container)' }}
                  >
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-[var(--morry-surface-high)]"
                    >
                      <Minus size={12} style={{ color: 'var(--morry-on-surface)' }} />
                    </button>
                    <span className="w-6 text-center font-bold text-sm" style={{ color: 'var(--morry-on-surface)' }}>{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-[var(--morry-surface-high)]"
                    >
                      <Plus size={12} style={{ color: 'var(--morry-on-surface)' }} />
                    </button>
                  </div>

                  <span className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface-variant)' }}>
                    = {formatPrice(product.price * quantity)}
                  </span>

                  <button
                    onClick={() => removeItem(product.id)}
                    className="ml-auto p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={15} style={{ color: '#ba1a1a' }} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-2 text-sm font-semibold transition-colors hover:text-[var(--morry-primary)]"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            <ArrowLeft size={14} /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div
          className="rounded-3xl p-6 h-fit sticky top-20"
          style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-md)' }}
        >
          <h2
            className="font-bold text-lg mb-5"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Order Summary
          </h2>

          <div className="space-y-3 mb-5">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm">
                <span style={{ color: 'var(--morry-on-surface-variant)' }}>
                  {product.name} × {quantity}
                </span>
                <span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div
            className="border-t pt-4 flex justify-between font-bold text-lg mb-6"
            style={{ borderColor: 'var(--morry-outline-variant)' }}
          >
            <span style={{ color: 'var(--morry-on-surface)' }}>Total</span>
            <span style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {formatPrice(subtotal)}
            </span>
          </div>

          <Link
            id="proceed-to-checkout"
            to="/checkout"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-white font-bold transition-all hover:scale-[1.02] active:scale-[0.98] btn-bounce"
            style={{ background: 'var(--morry-primary)' }}
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
