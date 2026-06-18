import { Link } from 'react-router-dom'
import { SignInButton } from '@clerk/clerk-react'
import { useMyOrders } from '@/hooks/useMyOrders'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import {
  Package,
  ShoppingBag,
  Lock,
  RefreshCw,
  ArrowRight,
  Clock,
  CheckCircle2,
  Truck,
  Home,
  XCircle,
  ChevronRight,
} from 'lucide-react'

const STATUS_ICON = {
  pending:   { icon: Clock,         color: 'var(--morry-accent)' },
  confirmed: { icon: CheckCircle2,  color: 'var(--morry-secondary)' },
  shipped:   { icon: Truck,         color: 'var(--morry-tertiary)' },
  delivered: { icon: Home,          color: 'var(--morry-primary)' },
  cancelled: { icon: XCircle,       color: 'var(--morry-error)' },
}

export default function MyOrdersPage() {
  const { orders, loading, error, refetch, isSignedIn } = useMyOrders()

  if (!isSignedIn) {
    return <GuestPrompt />
  }

  return (
    <div className="morry-container py-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1
            className="font-extrabold text-3xl mb-1"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            My Orders
          </h1>
          <p style={{ color: 'var(--morry-on-surface-variant)' }}>
            {loading ? 'Loading your orders…' : `${orders.length} order${orders.length !== 1 ? 's' : ''} found`}
          </p>
        </div>
        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all hover:scale-[1.02] disabled:opacity-50"
          style={{
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            background: 'var(--morry-surface-lowest)',
          }}
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div
          className="mb-6 px-4 py-3 rounded-2xl text-sm font-semibold"
          style={{ background: 'var(--morry-error-container)', color: 'var(--morry-on-error-container)' }}
        >
          {error}
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-3xl p-6 animate-pulse"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-5 w-32 rounded" style={{ background: 'var(--morry-surface-container)' }} />
                <div className="h-6 w-20 rounded-full" style={{ background: 'var(--morry-surface-container)' }} />
              </div>
              <div className="h-4 w-48 rounded mb-2" style={{ background: 'var(--morry-surface-highest)' }} />
              <div className="h-4 w-28 rounded" style={{ background: 'var(--morry-surface-highest)' }} />
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && orders.length === 0 && !error && (
        <div
          className="rounded-3xl p-12 text-center"
          style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: 'var(--morry-surface-container)' }}
          >
            <ShoppingBag size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
          </div>
          <h2
            className="font-extrabold text-xl mb-2"
            style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            No orders yet
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--morry-on-surface-variant)' }}>
            You haven't placed any orders. Start shopping and your orders will appear here!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-bold text-sm transition-all hover:scale-[1.03]"
            style={{ background: 'var(--morry-primary)' }}
          >
            <ShoppingBag size={15} /> Browse the Shop
          </Link>
        </div>
      )}

      {/* Order list */}
      {!loading && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <OrderCard key={order.id} order={order} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}

// ── Order Card ───────────────────────────────────────────────

function OrderCard({ order, index }) {
  const status = order.status || 'pending'
  const statusInfo = STATUS_ICON[status] || STATUS_ICON.pending
  const StatusIcon = statusInfo.icon
  const statusLabel = ORDER_STATUSES[status]?.label || status
  const items = Array.isArray(order.items) ? order.items : []
  const itemCount = items.reduce((sum, i) => sum + (i.qty || 1), 0)

  const trackUrl = `/track-order?order=${encodeURIComponent(order.order_number)}&phone=${encodeURIComponent(order.customer_phone)}`

  return (
    <div
      className="rounded-3xl overflow-hidden transition-all hover:scale-[1.005] animate-fade-in-up"
      style={{
        background: 'var(--morry-surface-lowest)',
        boxShadow: 'var(--morry-shadow-sm)',
        animationDelay: `${index * 0.06}s`,
        animationFillMode: 'both',
      }}
    >
      {/* Card top bar */}
      <div
        className="h-1 w-full"
        style={{ background: statusInfo.color }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
          <div>
            <p
              className="font-extrabold text-lg font-mono"
              style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {order.order_number}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
              Placed on{' '}
              {new Date(order.created_at).toLocaleDateString('en-EG', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <StatusPill icon={StatusIcon} label={statusLabel} color={statusInfo.color} />
        </div>

        {/* Items summary */}
        <div
          className="rounded-2xl px-4 py-3 mb-4 flex items-center justify-between"
          style={{ background: 'var(--morry-surface-container)' }}
        >
          <div className="flex items-center gap-2">
            <Package size={14} style={{ color: 'var(--morry-on-surface-variant)' }} />
            <span className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>
              {items.length > 0
                ? items.slice(0, 2).map((i) => i.name).join(', ') +
                  (items.length > 2 ? ` +${items.length - 2} more` : '')
                : 'No items'}
            </span>
          </div>
          <span className="text-xs font-semibold" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {itemCount} item{itemCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
              {order.payment_method === 'vodafone_cash' ? '📱 Vodafone Cash' : '💵 Cash on Delivery'}
            </p>
            <p
              className="font-extrabold text-xl"
              style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {formatPrice(order.subtotal)}
            </p>
          </div>

          <Link
            to={trackUrl}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-[1.04] group"
            style={{
              background: 'var(--morry-surface-highest)',
              color: 'var(--morry-on-surface)',
            }}
          >
            Track Order
            <ChevronRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
              style={{ color: statusInfo.color }}
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

function StatusPill({ icon: Icon, label, color }) {
  return (
    <div
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
      style={{ background: `${color}18`, color }}
    >
      <Icon size={12} />
      {label}
    </div>
  )
}

// ── Guest Prompt ─────────────────────────────────────────────

function GuestPrompt() {
  return (
    <div className="morry-container py-24 text-center max-w-lg mx-auto">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{ background: 'var(--morry-surface-container)' }}
      >
        <Lock size={32} style={{ color: 'var(--morry-on-surface-variant)' }} />
      </div>
      <h1
        className="font-extrabold text-2xl mb-2"
        style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        Sign in to view your orders
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--morry-on-surface-variant)' }}>
        Your order history is saved to your account. Sign in to see all your past orders.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <SignInButton mode="modal">
          <button
            className="px-6 py-3 rounded-2xl text-white font-bold text-sm transition-all hover:scale-[1.03]"
            style={{ background: 'var(--morry-primary)' }}
          >
            Sign In
          </button>
        </SignInButton>
        <Link
          to="/track-order"
          className="px-6 py-3 rounded-2xl font-semibold text-sm border transition-all hover:scale-[1.03]"
          style={{
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            background: 'var(--morry-surface-lowest)',
          }}
        >
          Track an Order Instead
        </Link>
      </div>
    </div>
  )
}
