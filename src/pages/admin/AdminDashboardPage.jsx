import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import { Package, ShoppingBag, DollarSign, Clock, ArrowRight } from 'lucide-react'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ total: 0, pending: 0, revenue: 0, products: 0 })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const [ordersRes, productsRes] = await Promise.all([
          supabase.from('orders').select('id, status, subtotal, customer_name, order_number, created_at, payment_method'),
          supabase.from('products').select('id', { count: 'exact', head: true }),
        ])

        const orders = ordersRes.data || []
        const revenue = orders
          .filter((o) => o.status !== 'cancelled')
          .reduce((sum, o) => sum + Number(o.subtotal), 0)
        const pending = orders.filter((o) => o.status === 'pending').length

        setStats({
          total: orders.length,
          pending,
          revenue,
          products: productsRes.count || 0,
        })
        setRecentOrders(orders.slice(0, 8))
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const kpis = [
    { label: 'Total Orders', value: stats.total, icon: ShoppingBag, color: 'var(--morry-secondary)' },
    { label: 'Pending Orders', value: stats.pending, icon: Clock, color: '#e8b059' },
    { label: 'Total Revenue', value: formatPrice(stats.revenue), icon: DollarSign, color: 'var(--morry-tertiary)' },
    { label: 'Active Products', value: stats.products, icon: Package, color: 'var(--morry-primary)' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Dashboard</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--morry-on-surface-variant)' }}>Welcome back! Here&apos;s what&apos;s happening in your store.</p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl p-5"
            style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{label}</p>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}20` }}>
                <Icon size={18} style={{ color }} strokeWidth={2} />
              </div>
            </div>
            {loading ? (
              <div className="h-7 w-20 rounded-lg animate-pulse" style={{ background: 'var(--morry-surface-container)' }} />
            ) : (
              <p className="text-2xl font-extrabold" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{value}</p>
            )}
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--morry-outline-variant)' }}>
          <h2 className="font-bold text-base" style={{ color: 'var(--morry-on-surface)' }}>Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-xs font-semibold flex items-center gap-1 hover:underline"
            style={{ color: 'var(--morry-primary)' }}
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--morry-outline-variant)', background: 'var(--morry-surface-container)' }}>
                {['Order #', 'Customer', 'Payment', 'Status', 'Amount'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--morry-outline-variant)' }}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 rounded animate-pulse" style={{ width: '70%', background: 'var(--morry-surface-container)' }} />
                        </td>
                      ))}
                    </tr>
                  ))
                : recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-[var(--morry-surface-container)]"
                      style={{ borderBottom: '1px solid var(--morry-outline-variant)' }}
                    >
                      <td className="px-6 py-4">
                        <Link
                          to={`/admin/orders/${order.id}`}
                          className="font-mono text-xs font-semibold hover:underline"
                          style={{ color: 'var(--morry-primary)' }}
                        >
                          {order.order_number}
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-medium" style={{ color: 'var(--morry-on-surface)' }}>{order.customer_name}</td>
                      <td className="px-6 py-4 text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
                        {order.payment_method === 'vodafone_cash' ? 'Vodafone Cash' : 'Cash on Delivery'}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            ORDER_STATUSES[order.status]?.color || ''
                          }`}
                        >
                          {ORDER_STATUSES[order.status]?.label || order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold" style={{ color: 'var(--morry-primary)' }}>
                        {formatPrice(order.subtotal)}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
