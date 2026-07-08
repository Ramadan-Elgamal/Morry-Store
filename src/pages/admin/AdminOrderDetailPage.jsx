import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatPrice, ORDER_STATUSES } from '@/lib/utils'
import { ArrowLeft, Loader2, Save, MessageCircle, AlertCircle, CheckCircle2, Copy, Check, Package, User, Clock, FileText, Phone, MapPin, CreditCard, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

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
  const [saveError, setSaveError] = useState(null)
  const [copied, setCopied] = useState(false)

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

  const isDirty = order && (status !== order.status || notes !== (order.notes || ''))

  async function handleSave() {
    if (!order) return
    setSaving(true)
    setSaveError(null)
    const { error } = await supabase
      .from('orders')
      .update({ status, notes: notes.trim() || null })
      .eq('id', id)
    
    setSaving(false)
    if (error) {
      setSaveError(`Failed to save changes: ${error.message}`)
      return
    }
    setOrder({ ...order, status, notes: notes.trim() || null })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const copyOrderNum = () => {
    if (!order?.order_number) return
    navigator.clipboard.writeText(order.order_number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] gap-3">
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--morry-primary)' }} />
        <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface-variant)' }}>Loading order details...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-24 rounded-3xl border" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)' }}>
        <AlertCircle size={40} className="mx-auto mb-3" style={{ color: 'var(--morry-on-surface-variant)' }} />
        <h2 className="text-lg font-bold mb-1" style={{ color: 'var(--morry-on-surface)' }}>Order Not Found</h2>
        <p className="text-sm mb-6" style={{ color: 'var(--morry-on-surface-variant)' }}>This order ID does not exist or has been removed.</p>
        <Button variant="outline" onClick={() => navigate('/admin/orders')}>
          Back to Orders List
        </Button>
      </div>
    )
  }

  const items = Array.isArray(order.items) ? order.items : []
  const phoneStr = (order.customer_phone || '').trim()
  const formattedPhone = phoneStr.startsWith('01') 
    ? '2' + phoneStr 
    : phoneStr.replace('+', '')
  
  const waText = encodeURIComponent(`Hello ${order.customer_name}, regarding your Morry Store order #${order.order_number}...`)
  const whatsappUrl = formattedPhone ? `https://wa.me/${formattedPhone}?text=${waText}` : null

  return (
    <div className="max-w-6xl mx-auto py-6 animate-fade-in">
      <button
        type="button"
        onClick={() => navigate('/admin/orders')}
        className="inline-flex items-center gap-2 text-sm font-semibold mb-6 hover:text-[var(--morry-primary)] transition-colors"
        style={{ color: 'var(--morry-on-surface-variant)' }}
      >
        <ArrowLeft size={16} /> Back to Orders
      </button>

      {/* ── Header Banner ────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b" style={{ borderColor: 'var(--morry-outline-variant)' }}>
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {order.order_number}
            </h1>
            <button
              type="button"
              onClick={copyOrderNum}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all active:scale-95"
              style={{
                background: copied ? 'var(--morry-primary)' : 'var(--morry-surface-container)',
                color: copied ? 'var(--morry-on-primary)' : 'var(--morry-on-surface)',
                borderColor: 'var(--morry-outline-variant)',
              }}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy ID'}</span>
            </button>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${ORDER_STATUSES[order.status]?.color || 'bg-gray-100 text-gray-800'}`}>
              {ORDER_STATUSES[order.status]?.label || order.status}
            </span>
          </div>
          <p className="text-xs mt-1.5 flex items-center gap-1.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
            <Clock size={13} />
            <span>Placed on {new Date(order.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
          </p>
        </div>

        {isDirty && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold animate-pulse" style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}>
            <AlertCircle size={13} />
            <span>Unsaved Changes</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Left Column: Customer Details & Order Items (lg:col-span-2) ── */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Customer Info Card */}
          <section className="rounded-3xl p-6 border" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <h2 className="font-bold text-base mb-5 flex items-center gap-2" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <User size={18} style={{ color: 'var(--morry-secondary)' }} />
              Customer Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-2xl" style={{ background: 'var(--morry-surface-container)' }}>
                <span className="text-xs font-semibold block mb-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>Customer Name</span>
                <p className="font-bold text-base" style={{ color: 'var(--morry-on-surface)' }}>{order.customer_name || 'N/A'}</p>
              </div>

              <div className="p-3.5 rounded-2xl" style={{ background: 'var(--morry-surface-container)' }}>
                <span className="text-xs font-semibold flex items-center gap-1 mb-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  <Phone size={12} /> Contact Number
                </span>
                <p className="font-bold text-base font-mono" style={{ color: 'var(--morry-on-surface)' }}>{phoneStr || 'N/A'}</p>
              </div>

              <div className="sm:col-span-2 p-3.5 rounded-2xl" style={{ background: 'var(--morry-surface-container)' }}>
                <span className="text-xs font-semibold flex items-center gap-1 mb-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  <MapPin size={12} /> Shipping Address
                </span>
                <p className="font-medium leading-relaxed" style={{ color: 'var(--morry-on-surface)' }}>{order.shipping_address || 'No address provided'}</p>
              </div>

              <div className="p-3.5 rounded-2xl" style={{ background: 'var(--morry-surface-container)' }}>
                <span className="text-xs font-semibold flex items-center gap-1 mb-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  <CreditCard size={12} /> Payment Method
                </span>
                <p className="font-bold" style={{ color: 'var(--morry-on-surface)' }}>
                  {order.payment_method === 'vodafone_cash' ? 'Vodafone Cash' : 'Cash on Delivery'}
                </p>
              </div>

              {order.vodafone_ref && (
                <div className="p-3.5 rounded-2xl border" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)' }}>
                  <span className="text-xs font-semibold flex items-center gap-1 mb-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                    <ShieldCheck size={12} style={{ color: 'var(--morry-primary)' }} /> Vodafone Cash Reference
                  </span>
                  <p className="font-mono font-extrabold text-base tracking-wider select-all" style={{ color: 'var(--morry-secondary)' }}>
                    {order.vodafone_ref}
                  </p>
                </div>
              )}
            </div>

            {whatsappUrl && (
              <div className="mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--morry-outline-variant)' }}>
                <span className="text-xs font-semibold" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  Direct Customer Support & Tracking Notice
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition-all hover:scale-105 active:scale-95"
                  style={{ background: 'var(--morry-secondary)' }}
                >
                  <MessageCircle size={16} />
                  Message on WhatsApp
                </a>
              </div>
            )}
          </section>

          {/* Order Items Card */}
          <section className="rounded-3xl p-6 border" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <h2 className="font-bold text-base mb-5 flex items-center gap-2" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <Package size={18} style={{ color: 'var(--morry-secondary)' }} />
              Order Items ({items.reduce((s, i) => s + (i.qty || 1), 0)})
            </h2>

            {items.length === 0 ? (
              <p className="text-sm py-4 text-center" style={{ color: 'var(--morry-on-surface-variant)' }}>No items recorded for this order.</p>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--morry-outline-variant)' }}>
                {items.map((item, i) => (
                  <div key={i} className="py-3.5 flex items-center justify-between gap-4 text-sm first:pt-0 last:pb-0">
                    <div className="space-y-0.5">
                      <p className="font-bold" style={{ color: 'var(--morry-on-surface)' }}>{item.name || 'Untitled Item'}</p>
                      <p className="text-xs font-medium" style={{ color: 'var(--morry-on-surface-variant)' }}>
                        Quantity: <span className="font-bold px-1.5 py-0.5 rounded" style={{ background: 'var(--morry-surface-container)', color: 'var(--morry-on-surface)' }}>×{item.qty || 1}</span> ({formatPrice(item.price || 0)} each)
                      </p>
                    </div>
                    <p className="font-extrabold text-base font-mono whitespace-nowrap" style={{ color: 'var(--morry-primary)' }}>
                      {formatPrice((item.price || 0) * (item.qty || 1))}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 pt-4 border-t flex justify-between items-center font-extrabold text-lg" style={{ borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}>
              <span>Total Amount</span>
              <span className="text-xl font-mono" style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {formatPrice(order.subtotal || 0)}
              </span>
            </div>
          </section>
        </div>

        {/* ── Right Column: Sticky Status & Notes (lg:col-span-1) ── */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl p-6 border sticky top-24 space-y-5" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-md)' }}>
            <h2 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              <FileText size={18} style={{ color: 'var(--morry-secondary)' }} />
              Status & Fulfillment
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="order-status-select" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  Fulfillment Status
                </label>
                <select
                  id="order-status-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border text-sm font-semibold transition-all focus:outline-none focus:ring-3 focus:ring-[var(--morry-primary)]/40"
                  style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>{ORDER_STATUSES[s]?.label || s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="order-notes-input" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  Customer Tracking Notes
                </label>
                <Textarea
                  id="order-notes-input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes or courier tracking updates (visible to customer on their order status page)..."
                  rows={4}
                  className="w-full rounded-xl border text-sm resize-none transition-all"
                  style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface)' }}
                />
              </div>

              {saveError && (
                <div className="p-3 rounded-xl text-xs font-semibold flex items-start gap-2 animate-fade-in" style={{ background: 'var(--morry-error)' + '18', color: 'var(--morry-error)', border: '1px solid var(--morry-error)' }}>
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>{saveError}</span>
                </div>
              )}

              <Button
                type="button"
                onClick={handleSave}
                disabled={saving || !isDirty}
                size="lg"
                className="w-full h-11 rounded-xl text-sm font-bold transition-all btn-bounce shadow-sm"
              >
                {saving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Saving Changes...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle2 size={16} /> Saved Successfully!
                  </>
                ) : (
                  <>
                    <Save size={16} /> Save Changes
                  </>
                )}
              </Button>

              {!isDirty && !saved && (
                <p className="text-center text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  All changes are up to date.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
