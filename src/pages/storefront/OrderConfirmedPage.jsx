import { useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { CheckCircle2, Package, Home, Package2 } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

const VODAFONE_NUMBER = import.meta.env.VITE_STORE_VODAFONE_CASH_NUMBER || '010XXXXXXXX'

export default function OrderConfirmedPage() {
  const { id } = useParams()
  const { state } = useLocation()
  const order = state?.order

  // Confetti effect on mount
  useEffect(() => {
    // Launch a lightweight CSS confetti using DOM animations
    const colors = ['#d97b54', '#406467', '#e8b059', '#006a64', '#ffb598']
    const container = document.getElementById('confetti-container')
    if (!container) return
    for (let i = 0; i < 60; i++) {
      const el = document.createElement('div')
      const color = colors[Math.floor(Math.random() * colors.length)]
      const size = Math.random() * 8 + 4
      el.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${Math.random() * 100}%;
        top: -${size}px;
        opacity: ${Math.random() * 0.8 + 0.2};
        animation: confettiFall ${Math.random() * 2 + 1.5}s ${Math.random() * 1}s ease-in forwards;
      `
      container.appendChild(el)
    }

    const style = document.createElement('style')
    style.textContent = `
      @keyframes confettiFall {
        to { top: 110%; transform: rotate(${Math.random() * 720}deg); opacity: 0; }
      }
    `
    document.head.appendChild(style)
    return () => {
      document.head.removeChild(style)
    }
  }, [])

  const isVodafoneCash = order?.payment_method === 'vodafone_cash'
  const items = Array.isArray(order?.items) ? order.items : []

  return (
    <div className="morry-container py-16 max-w-2xl mx-auto">
      {/* Confetti */}
      <div id="confetti-container" className="fixed inset-0 pointer-events-none overflow-hidden z-0" />

      {/* Success card */}
      <div
        className="relative z-10 rounded-3xl p-8 text-center animate-scale-in"
        style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-lg)' }}
      >
        {/* Icon */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 animate-bounce"
          style={{ background: 'var(--morry-tertiary-container)' }}
        >
          <CheckCircle2 size={40} style={{ color: 'var(--morry-on-tertiary-container)' }} />
        </div>

        <h1
          className="font-extrabold text-3xl mb-2"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          Order Placed! 🎉
        </h1>
        <p style={{ color: 'var(--morry-on-surface-variant)' }}>
          Thank you,{' '}
          <strong style={{ color: 'var(--morry-on-surface)' }}>{order?.customer_name || 'valued customer'}</strong>!
          Your order is confirmed.
        </p>

        {/* Order number */}
        {order?.order_number && (
          <div
            className="inline-block mt-4 px-5 py-2 rounded-full text-sm font-bold font-mono"
            style={{ background: 'var(--morry-surface-container)', color: 'var(--morry-on-surface)' }}
          >
            Order #{order.order_number}
          </div>
        )}
      </div>

      {/* Vodafone Cash reminder */}
      {isVodafoneCash && (
        <div
          className="mt-5 rounded-3xl p-6 animate-fade-in-up"
          style={{
            background: '#e6000015',
            border: '1px solid #e6000030',
            animationDelay: '0.2s',
            animationFillMode: 'both',
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-extrabold text-sm"
              style={{ background: '#e60000' }}
            >
              V
            </div>
            <h2 className="font-bold" style={{ color: 'var(--morry-on-surface)' }}>
              Vodafone Cash Reminder
            </h2>
          </div>
          {order?.vodafone_ref ? (
            <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
              ✅ We received your reference number:{' '}
              <strong className="font-mono" style={{ color: 'var(--morry-secondary)' }}>{order.vodafone_ref}</strong>.
              We will verify your payment and confirm your order shortly.
            </p>
          ) : (
            <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
              ⚠️ Please send{' '}
              <strong style={{ color: 'var(--morry-primary)' }}>{formatPrice(order?.subtotal || 0)}</strong>{' '}
              to <strong className="font-mono text-base" style={{ color: '#e60000' }}>{VODAFONE_NUMBER}</strong>{' '}
              and contact us with your transaction reference to confirm your order.
            </p>
          )}
        </div>
      )}

      {/* COD info */}
      {!isVodafoneCash && (
        <div
          className="mt-5 rounded-3xl p-5 text-sm animate-fade-in-up"
          style={{
            background: 'var(--morry-surface-container)',
            animationDelay: '0.2s',
            animationFillMode: 'both',
          }}
        >
          <p style={{ color: 'var(--morry-on-surface-variant)' }}>
            💵 <strong>Cash on Delivery</strong> — You will pay when your order arrives. We will contact you on{' '}
            <strong style={{ color: 'var(--morry-on-surface)' }}>{order?.customer_phone}</strong> to schedule delivery.
          </p>
        </div>
      )}

      {/* Order items */}
      {items.length > 0 && (
        <div
          className="mt-5 rounded-3xl p-6 animate-fade-in-up"
          style={{
            background: 'var(--morry-surface-lowest)',
            boxShadow: 'var(--morry-shadow-sm)',
            animationDelay: '0.3s',
            animationFillMode: 'both',
          }}
        >
          <h2
            className="font-bold mb-4 flex items-center gap-2"
            style={{ color: 'var(--morry-on-surface)' }}
          >
            <Package size={16} style={{ color: 'var(--morry-secondary)' }} />
            Your Items
          </h2>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span style={{ color: 'var(--morry-on-surface-variant)' }}>
                  {item.name} × {item.qty}
                </span>
                <span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            ))}
            <div
              className="pt-3 border-t flex justify-between font-extrabold"
              style={{ borderColor: 'var(--morry-outline-variant)' }}
            >
              <span style={{ color: 'var(--morry-on-surface)' }}>Total</span>
              <span style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {formatPrice(order?.subtotal || 0)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div
        className="flex flex-col sm:flex-row gap-3 mt-6 animate-fade-in-up"
        style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
      >
        <Link
          to="/"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all hover:scale-[1.02] text-white"
          style={{ background: 'var(--morry-primary)' }}
        >
          <Home size={16} /> Back to Home
        </Link>
        {order?.order_number && order?.customer_phone && (
          <Link
            to={`/track-order?order=${encodeURIComponent(order.order_number)}&phone=${encodeURIComponent(order.customer_phone)}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all hover:scale-[1.02] border"
            style={{
              borderColor: 'var(--morry-secondary)',
              color: 'var(--morry-secondary)',
              background: 'var(--morry-surface-lowest)',
            }}
          >
            <Package2 size={16} /> Track Order
          </Link>
        )}
        <Link
          to="/shop"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all hover:scale-[1.02] border"
          style={{
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            background: 'var(--morry-surface-lowest)',
          }}
        >
          Shop More 🛒
        </Link>
      </div>
    </div>
  )
}
