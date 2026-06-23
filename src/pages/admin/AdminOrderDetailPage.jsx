import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import { ArrowLeft, Loader2, Save, MessageCircle } from 'lucide-react'

const ALL_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function AdminOrderDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (data) {
          setOrder(data)
          setStatus(data.status)
          setNotes(data.notes || '')
        }
        setLoading(false)
      })
  }, [id])

  async function handleSave() {
    setSaving(true)
    const { error } = await supabase.from('orders').update({ status, notes }).eq('id', id)
    setSaving(false)
    if (error) {
      alert(`Failed to save: ${error.message}`)
      return
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--morry-primary)' }} />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-20">
        <p style={{ color: 'var(--morry-on-surface-variant)' }}>Order not found.</p>
      </div>
    )
  }

  const items = Array.isArray(order.items) ? order.items : []

  const formattedPhone = order.customer_phone.startsWith('01') 
    ? '2' + order.customer_phone 
    : order.customer_phone.replace('+', '')
  
  const waText = encodeURIComponent(`Hello ${order.customer_name}, regarding your Morry Store order #${order.order_number}...`)
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${waText}`

  return (
    <div className="max-w-2xl">
      <button
        onClick={() => navigate('/admin/orders')}
        className="flex items-center gap-2 text-sm font-semibold mb-6 hover:text-[var(--morry-primary)] transition-colors"
        style={{ color: 'var(--morry-on-surface-variant)' }}
      >
        <ArrowLeft size={16} /> Back to Orders
      </button>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {order.order_number}
          </h1>
          <p className="text-xs mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>
            Placed on {new Date(order.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${ORDER_STATUSES[order.status]?.color || ''}`}>
          {ORDER_STATUSES[order.status]?.label}
        </span>
      </div>

      <div className="space-y-5">
        {/* Customer Info */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
          <h2 className="font-bold text-sm mb-4 uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>Customer</h2>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>Name:</span> <span style={{ color: 'var(--morry-on-surface-variant)' }}>{order.customer_name}</span></p>
            <p><span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>Phone:</span> <span style={{ color: 'var(--morry-on-surface-variant)' }}>{order.customer_phone}</span></p>
            <p><span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>Address:</span> <span style={{ color: 'var(--morry-on-surface-variant)' }}>{order.shipping_address}</span></p>
            <p><span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>Payment:</span> <span style={{ color: 'var(--morry-on-surface-variant)' }}>{order.payment_method === 'vodafone_cash' ? 'Vodafone Cash' : 'Cash on Delivery'}</span></p>
            {order.vodafone_ref && (
              <p><span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>VC Ref:</span> <span className="font-mono" style={{ color: 'var(--morry-secondary)' }}>{order.vodafone_ref}</span></p>
            )}
          </div>
          <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--morry-outline-variant)' }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all hover:scale-105 active:scale-95"
              style={{ background: '#25D366' }}
            >
              <MessageCircle size={15} />
              Message on WhatsApp
            </a>
          </div>
        </div>

        {/* Items */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
          <h2 className="font-bold text-sm mb-4 uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>Order Items</h2>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{item.name}</p>
                  <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>Qty: {item.qty} × {formatPrice(item.price)}</p>
                </div>
                <p className="font-bold" style={{ color: 'var(--morry-primary)' }}>{formatPrice(item.price * item.qty)}</p>
              </div>
            ))}
            <div className="pt-3 border-t flex justify-between font-bold" style={{ borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}>
              <span>Total</span>
              <span style={{ color: 'var(--morry-primary)' }}>{formatPrice(order.subtotal)}</span>
            </div>
          </div>
        </div>

        {/* Status Update */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
          <h2 className="font-bold text-sm mb-4 uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>Update Status</h2>
          <div className="space-y-4">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            >
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>{ORDER_STATUSES[s]?.label}</option>
              ))}
            </select>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notes for customer (visible on their tracking page)..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border text-sm resize-none focus:outline-none"
              style={{ background: 'var(--morry-surface-lowest)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
            />
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:scale-105 active:scale-95"
              style={{ background: saved ? 'var(--morry-tertiary)' : 'var(--morry-primary)' }}
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
