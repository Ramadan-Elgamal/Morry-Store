import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import { Search, Filter } from 'lucide-react'

const STATUS_TABS = ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchOrders()
  }, [])

  async function fetchOrders() {
    setLoading(true)
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  const filtered = orders.filter((o) => {
    const matchTab = activeTab === 'all' || o.status === activeTab
    const matchSearch =
      !search ||
      o.order_number.includes(search) ||
      o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_phone.includes(search)
    return matchTab && matchSearch
  })

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Orders</h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
              activeTab === tab ? 'text-white' : 'hover:bg-[var(--morry-surface-container)]'
            }`}
            style={{
              background: activeTab === tab ? 'var(--morry-primary)' : 'var(--morry-surface-lowest)',
              color: activeTab === tab ? '#fff' : 'var(--morry-on-surface)',
              boxShadow: 'var(--morry-shadow-sm)',
            }}
          >
            {tab === 'all' ? 'All' : ORDER_STATUSES[tab]?.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--morry-on-surface-variant)' }} />
        <input
          type="text"
          placeholder="Search by order #, name, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none"
          style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--morry-surface-container)', borderBottom: '1px solid var(--morry-outline-variant)' }}>
                {['Order #', 'Customer', 'Date', 'Payment', 'Status', 'Total'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--morry-outline-variant)' }}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 rounded animate-pulse" style={{ width: '75%', background: 'var(--morry-surface-container)' }} />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((order) => (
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
                      <td className="px-6 py-4">
                        <p className="font-medium" style={{ color: 'var(--morry-on-surface)' }}>{order.customer_name}</p>
                        <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>{order.customer_phone}</p>
                      </td>
                      <td className="px-6 py-4 text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
                        {new Date(order.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
                        {order.payment_method === 'vodafone_cash' ? 'Vodafone Cash' : 'COD'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${ORDER_STATUSES[order.status]?.color || ''}`}>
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
