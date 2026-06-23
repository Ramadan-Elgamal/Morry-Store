import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useOrderTracking } from '@/hooks/useOrderTracking'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import { useTranslation } from 'react-i18next'
import {
  Search,
  Package,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Truck,
  Home,
  XCircle,
  Phone,
  MapPin,
  ShoppingBag,
  MessageSquare,
} from 'lucide-react'

// Order status progression (cancelled is a special case)
const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'delivered']

const STATUS_META = {
  pending: {
    icon: Clock,
    label: 'Order Placed',
    desc: 'We have received your order and are reviewing it.',
    color: 'var(--morry-accent)',
  },
  confirmed: {
    icon: CheckCircle2,
    label: 'Confirmed',
    desc: 'Your order has been confirmed and is being prepared.',
    color: 'var(--morry-secondary)',
  },
  shipped: {
    icon: Truck,
    label: 'On the Way',
    desc: 'Your order is out for delivery!',
    color: 'var(--morry-tertiary)',
  },
  delivered: {
    icon: Home,
    label: 'Delivered',
    desc: 'Your order has been delivered. Enjoy!',
    color: 'var(--morry-primary)',
  },
  cancelled: {
    icon: XCircle,
    label: 'Cancelled',
    desc: 'This order has been cancelled.',
    color: 'var(--morry-error)',
  },
}

export default function OrderTrackingPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const { order, loading, error, trackOrder, reset } = useOrderTracking()

  const [form, setForm] = useState({
    orderNumber: searchParams.get('order') || '',
    phone: searchParams.get('phone') || '',
  })
  const [formErrors, setFormErrors] = useState({})

  // Auto-track if URL params are present
  useEffect(() => {
    const orderParam = searchParams.get('order')
    const phoneParam = searchParams.get('phone')
    if (orderParam && phoneParam) {
      trackOrder(orderParam, phoneParam)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function validate() {
    const e = {}
    if (!form.orderNumber.trim()) e.orderNumber = t('track.orderRequired', 'Order number is required')
    if (!form.phone.trim()) e.phone = t('validation.phoneRequired', 'Phone number is required')
    else if (!/^01[0-9]{9}$/.test(form.phone.trim()))
      e.phone = t('validation.phoneInvalid', 'Enter a valid Egyptian phone number')
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setFormErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setFormErrors(errs)
      return
    }
    reset()
    await trackOrder(form.orderNumber, form.phone)
  }

  return (
    <div className="morry-container py-10 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1
          className="font-extrabold text-3xl mb-1"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          {t('track.title', 'Track Your Order')}
        </h1>
        <p style={{ color: 'var(--morry-on-surface-variant)' }}>
          {t('track.subtitle', 'Enter your order number and phone number to see the latest status.')}
        </p>
      </div>

      {/* Search form */}
      <div
        className="rounded-3xl p-6 mb-6"
        style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TrackField
              label={t('track.orderNumber', 'Order Number')}
              id="orderNumber"
              name="orderNumber"
              type="text"
              placeholder="e.g. MRY-12345"
              value={form.orderNumber}
              onChange={handleChange}
              error={formErrors.orderNumber}
              icon={<Package size={15} />}
            />
            <TrackField
              label={t('checkout.phone', 'Phone Number *').replace(' *', '')}
              id="phone"
              name="phone"
              type="tel"
              placeholder="01012345678"
              value={form.phone}
              onChange={handleChange}
              error={formErrors.phone}
              icon={<Phone size={15} />}
            />
          </div>

          <button
            id="track-order-btn"
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            style={{ background: 'var(--morry-primary)' }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {t('track.searching', 'Searching...')}
              </>
            ) : (
              <>
                <Search size={16} />
                {t('track.trackOrderBtn', 'Track Order')}
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error */}
      {error && (
        <div
          className="flex items-start gap-3 rounded-3xl p-5 mb-6 animate-fade-in"
          style={{ background: 'var(--morry-error-container)', boxShadow: 'var(--morry-shadow-sm)' }}
        >
          <AlertCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--morry-error)' }} />
          <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-error-container)' }}>
            {error}
          </p>
        </div>
      )}

      {/* Order result */}
      {order && <OrderResult order={order} />}

      {/* Empty state (no search yet) */}
      {!order && !error && !loading && (
        <div className="text-center py-12">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'var(--morry-surface-container)' }}
          >
            <ShoppingBag size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
          </div>
          <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('track.emptyState', 'Your order details will appear here once you search.')}
          </p>
        </div>
      )}
    </div>
  )
}

// ── Order Result ─────────────────────────────────────────────

function OrderResult({ order }) {
  const { t } = useTranslation()
  const isCancelled = order.status === 'cancelled'
  const items = Array.isArray(order.items) ? order.items : []
  const currentStepIndex = STATUS_STEPS.indexOf(order.status)

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Order header */}
      <div
        className="rounded-3xl p-6"
        style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <h2
            className="font-extrabold text-xl"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {t('track.orderHash', 'Order #')}{order.order_number}
          </h2>
          <StatusBadge status={order.status} />
        </div>
        <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
          {t('track.placedOn', 'Placed on')} {new Date(order.created_at).toLocaleDateString('en-EG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* Timeline */}
      {!isCancelled ? (
        <div
          className="rounded-3xl p-6"
          style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
        >
          <h3
            className="font-bold text-sm mb-5"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {t('track.orderProgress', 'Order Progress')}
          </h3>
          <div className="relative">
            {/* Progress bar track */}
            <div
              className="absolute top-5 left-5 right-5 h-0.5 hidden sm:block"
              style={{ background: 'var(--morry-outline-variant)' }}
            >
              <div
                className="h-full transition-all duration-700"
                style={{
                  background: 'var(--morry-primary)',
                  width: currentStepIndex < 0 ? '0%' : `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATUS_STEPS.map((step, index) => {
                const meta = STATUS_META[step]
                const Icon = meta.icon
                const isCompleted = currentStepIndex >= index
                const isCurrent = currentStepIndex === index

                return (
                  <div key={step} className="flex flex-col items-center text-center gap-2 relative">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all duration-300"
                      style={{
                        background: isCompleted ? meta.color : 'var(--morry-surface-container)',
                        boxShadow: isCurrent ? `0 0 0 4px ${meta.color}30` : 'none',
                      }}
                    >
                      <Icon
                        size={18}
                        color={isCompleted ? 'white' : 'var(--morry-on-surface-variant)'}
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs font-bold leading-tight"
                        style={{
                          color: isCompleted ? 'var(--morry-on-surface)' : 'var(--morry-on-surface-variant)',
                        }}
                      >
                        {t(`track.status.${step}.label`, meta.label)}
                      </p>
                      {isCurrent && (
                        <p className="text-xs mt-1 leading-snug" style={{ color: 'var(--morry-on-surface-variant)' }}>
                          {t(`track.status.${step}.desc`, meta.desc)}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="rounded-3xl p-5 flex items-center gap-3"
          style={{ background: 'var(--morry-error-container)' }}
        >
          <XCircle size={20} style={{ color: 'var(--morry-error)' }} />
          <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-error-container)' }}>
            This order has been cancelled. Please contact us if you have any questions.
          </p>
        </div>
      )}

      {/* Admin Notes */}
      {order.notes && (
        <div
          className="rounded-3xl p-6"
          style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)', border: '1px solid var(--morry-primary)' }}
        >
          <div className="flex items-start gap-3">
            <MessageSquare size={20} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--morry-primary)' }} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--morry-primary)' }}>
                Message from Morry Store
              </p>
              <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--morry-on-surface)' }}>
                {order.notes}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delivery info */}
      <div
        className="rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-5"
        style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
      >
        <div>
          <p
            className="text-xs font-bold uppercase tracking-wider mb-1"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            Delivering to
          </p>
          <div className="flex items-start gap-2">
            <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--morry-secondary)' }} />
            <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
              {order.shipping_address}
            </p>
          </div>
        </div>
        <div>
          <p
            className="text-xs font-bold uppercase tracking-wider mb-1"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            Payment
          </p>
          <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
            {order.payment_method === 'vodafone_cash' ? '📱 Vodafone Cash' : '💵 Cash on Delivery'}
          </p>
        </div>
      </div>

      {/* Items */}
      {items.length > 0 && (
        <div
          className="rounded-3xl p-6"
          style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
        >
          <h3
            className="font-bold text-sm mb-4 flex items-center gap-2"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            <Package size={15} style={{ color: 'var(--morry-secondary)' }} />
            Items Ordered
          </h3>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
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
                {formatPrice(order.subtotal)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm text-white transition-all hover:scale-[1.02]"
          style={{ background: 'var(--morry-primary)' }}
        >
          <Home size={15} /> {t('track.backToHome', 'Back to Home')}
        </Link>
        <Link
          to="/shop"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm border transition-all hover:scale-[1.02]"
          style={{
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            background: 'var(--morry-surface-lowest)',
          }}
        >
          <ShoppingBag size={15} /> {t('track.shopMore', 'Shop More')}
        </Link>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const { t } = useTranslation()
  const meta = ORDER_STATUSES[status]
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${meta?.color || ''}`}
    >
      {t(`track.status.${status}.label`, meta?.label || status)}
    </span>
  )
}

function TrackField({ label, id, name, type, placeholder, value, onChange, error, icon }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold mb-1.5"
        style={{ color: 'var(--morry-on-surface)' }}
      >
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            {icon}
          </span>
        )}
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full pl-9 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
          style={{
            background: 'var(--morry-surface-lowest)',
            borderColor: error ? 'var(--morry-error)' : 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
          }}
        />
      </div>
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--morry-error)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
