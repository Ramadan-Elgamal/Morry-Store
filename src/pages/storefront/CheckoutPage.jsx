import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, CreditCard, Truck, CheckCircle2, User } from 'lucide-react'
import { useUser } from '@clerk/clerk-react'
import { useCartStore } from '@/store/useCartStore'
import { useOrders } from '@/hooks/useOrders'
import { useProfile } from '@/hooks/useProfile'
import { formatPrice } from '@/lib/utils'

const VODAFONE_NUMBER = import.meta.env.VITE_STORE_VODAFONE_CASH_NUMBER || '010XXXXXXXX'

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const navigate = useNavigate()
  const { placeOrder, loading } = useOrders()
  const { profile, isSignedIn } = useProfile()
  const { user } = useUser()

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    shippingAddress: '',
    paymentMethod: 'cod',
    vodafoneRef: '',
  })
  const [autoFilled, setAutoFilled] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)

  // Auto-fill form from saved profile
  useEffect(() => {
    if (
      isSignedIn &&
      (profile.customerName || profile.customerPhone || profile.shippingAddress)
    ) {
      setForm((f) => ({
        ...f,
        customerName: profile.customerName || f.customerName,
        customerPhone: profile.customerPhone || f.customerPhone,
        shippingAddress: profile.shippingAddress || f.shippingAddress,
      }))
      setAutoFilled(true)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.customerName, profile.customerPhone, profile.shippingAddress, isSignedIn])

  if (items.length === 0) {
    return (
      <div className="morry-container py-24 text-center">
        <p className="mb-4" style={{ color: 'var(--morry-on-surface-variant)' }}>Your cart is empty.</p>
        <Link to="/shop" className="text-sm font-semibold" style={{ color: 'var(--morry-primary)' }}>
          Go back to shop
        </Link>
      </div>
    )
  }

  function validate() {
    const e = {}
    if (!form.customerName.trim()) e.customerName = 'Full name is required'
    if (!form.customerPhone.trim()) e.customerPhone = 'Phone number is required'
    else if (!/^01[0-9]{9}$/.test(form.customerPhone.trim()))
      e.customerPhone = 'Enter a valid Egyptian phone number (e.g. 01012345678)'
    if (!form.shippingAddress.trim()) e.shippingAddress = 'Shipping address is required'
    if (form.paymentMethod === 'vodafone_cash' && !form.vodafoneRef.trim())
      e.vodafoneRef = 'Please enter your Vodafone Cash transaction reference'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    const orderItems = items.map((i) => ({
      product_id: i.product.id,
      name: i.product.name,
      price: i.product.price,
      qty: i.quantity,
    }))

    const { order, error } = await placeOrder({
      customer_name: form.customerName.trim(),
      customer_phone: form.customerPhone.trim(),
      shipping_address: form.shippingAddress.trim(),
      payment_method: form.paymentMethod,
      vodafone_ref: form.paymentMethod === 'vodafone_cash' ? form.vodafoneRef.trim() : null,
      items: orderItems,
      subtotal,
      clerk_user_id: user?.id ?? null,
    })

    if (error) {
      setSubmitError('Something went wrong. Please try again.')
      return
    }

    clearCart()
    navigate(`/order-confirmed/${order.id}`, { state: { order } })
  }

  return (
    <div className="morry-container py-10">
      <Link
        to="/cart"
        className="flex items-center gap-2 text-sm font-semibold mb-8 hover:text-[var(--morry-primary)] transition-colors"
        style={{ color: 'var(--morry-on-surface-variant)' }}
      >
        <ArrowLeft size={14} /> Back to Cart
      </Link>

      <h1
        className="font-extrabold text-3xl mb-8"
        style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        Checkout
      </h1>

      {submitError && (
        <div
          className="mb-6 px-4 py-3 rounded-xl text-sm font-semibold"
          style={{ background: 'var(--morry-error-container)', color: 'var(--morry-on-error-container)' }}
        >
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ── Left: Form ─────────────────────────────────── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Delivery Info */}
            <section
              className="rounded-3xl p-6"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                <h2
                  className="font-bold text-base flex items-center gap-2"
                  style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  <Truck size={18} style={{ color: 'var(--morry-secondary)' }} />
                  Delivery Information
                </h2>
                {autoFilled && (
                  <Link
                    to="/profile"
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all hover:scale-[1.03]"
                    style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}
                  >
                    <User size={11} /> Auto-filled from profile
                  </Link>
                )}
              </div>

              <div className="space-y-5">
                <Field
                  label="Full Name *"
                  id="customerName"
                  name="customerName"
                  type="text"
                  placeholder="e.g. Ahmed Mohamed"
                  value={form.customerName}
                  onChange={handleChange}
                  error={errors.customerName}
                />
                <Field
                  label="Phone Number *"
                  id="customerPhone"
                  name="customerPhone"
                  type="tel"
                  placeholder="01012345678"
                  value={form.customerPhone}
                  onChange={handleChange}
                  error={errors.customerPhone}
                  hint="Egyptian mobile number starting with 010, 011, 012, or 015"
                />
                <div>
                  <label
                    htmlFor="shippingAddress"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: 'var(--morry-on-surface)' }}
                  >
                    Shipping Address *
                  </label>
                  <textarea
                    id="shippingAddress"
                    name="shippingAddress"
                    rows={3}
                    placeholder="Street address, building, apartment, city, governorate"
                    value={form.shippingAddress}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2"
                    style={{
                      background: 'var(--morry-surface-lowest)',
                      borderColor: errors.shippingAddress ? 'var(--morry-error)' : 'var(--morry-outline-variant)',
                      color: 'var(--morry-on-surface)',
                    }}
                  />
                  {errors.shippingAddress && (
                    <p className="text-xs mt-1" style={{ color: 'var(--morry-error)' }}>{errors.shippingAddress}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section
              className="rounded-3xl p-6"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <h2
                className="font-bold text-base mb-5 flex items-center gap-2"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                <CreditCard size={18} style={{ color: 'var(--morry-secondary)' }} />
                Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* COD tile */}
                <PaymentTile
                  id="payment-cod"
                  value="cod"
                  selected={form.paymentMethod === 'cod'}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: 'cod' }))}
                  icon="💵"
                  label="Cash on Delivery"
                  desc="Pay when your order arrives"
                />
                {/* Vodafone Cash tile */}
                <PaymentTile
                  id="payment-vc"
                  value="vodafone_cash"
                  selected={form.paymentMethod === 'vodafone_cash'}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: 'vodafone_cash' }))}
                  icon={<VodafoneIcon />}
                  label="Vodafone Cash"
                  desc="Send payment before delivery"
                />
              </div>

              {/* Vodafone Cash instructions */}
              {form.paymentMethod === 'vodafone_cash' && (
                <div
                  className="mt-5 p-4 rounded-2xl space-y-3 animate-fade-in"
                  style={{ background: 'var(--morry-surface-container)' }}
                >
                  <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                    📱 How to pay with Vodafone Cash:
                  </p>
                  <ol className="text-sm space-y-1.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                    <li>1. Open your Vodafone Cash app or dial <strong>*9#</strong></li>
                    <li>
                      2. Send <strong style={{ color: 'var(--morry-primary)' }}>{formatPrice(subtotal)}</strong> to:{' '}
                      <strong
                        className="font-mono text-base"
                        style={{ color: 'var(--morry-secondary)' }}
                      >
                        {VODAFONE_NUMBER}
                      </strong>
                    </li>
                    <li>3. Enter the transaction reference number below</li>
                  </ol>

                  <Field
                    label="Transaction Reference Number *"
                    id="vodafoneRef"
                    name="vodafoneRef"
                    type="text"
                    placeholder="e.g. 123456789"
                    value={form.vodafoneRef}
                    onChange={handleChange}
                    error={errors.vodafoneRef}
                  />
                </div>
              )}
            </section>
          </div>

          {/* ── Right: Summary ─────────────────────────────── */}
          <div className="lg:col-span-2">
            <div
              className="rounded-3xl p-6 sticky top-20"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-md)' }}
            >
              <h2
                className="font-bold text-base mb-5"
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
                className="border-t pt-4 flex justify-between font-extrabold text-xl mb-6"
                style={{ borderColor: 'var(--morry-outline-variant)' }}
              >
                <span style={{ color: 'var(--morry-on-surface)' }}>Total</span>
                <span style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
                id="place-order-btn"
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-white font-bold text-base transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 btn-bounce"
                style={{ background: 'var(--morry-primary)' }}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Placing Order...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} /> Place Order
                  </>
                )}
              </button>

              <p className="text-xs text-center mt-3" style={{ color: 'var(--morry-on-surface-variant)' }}>
                By placing your order you agree to our terms of service.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

function Field({ label, id, name, type, placeholder, value, onChange, error, hint }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--morry-on-surface)' }}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
        style={{
          background: 'var(--morry-surface-lowest)',
          borderColor: error ? 'var(--morry-error)' : 'var(--morry-outline-variant)',
          color: 'var(--morry-on-surface)',
        }}
      />
      {hint && !error && (
        <p className="text-xs mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>{hint}</p>
      )}
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--morry-error)' }}>{error}</p>
      )}
    </div>
  )
}

function PaymentTile({ id, value, selected, onClick, icon, label, desc }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className="w-full flex flex-col items-center gap-2 p-5 rounded-2xl border-2 text-center transition-all hover:scale-[1.02]"
      style={{
        borderColor: selected ? 'var(--morry-primary)' : 'var(--morry-outline-variant)',
        background: selected ? 'var(--morry-primary-container)' + '10' : 'var(--morry-surface-lowest)',
      }}
    >
      <span className="text-3xl">{typeof icon === 'string' ? icon : ''}</span>
      {typeof icon !== 'string' && icon}
      <p className="font-bold text-sm" style={{ color: 'var(--morry-on-surface)' }}>{label}</p>
      <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>{desc}</p>
      {selected && (
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center mt-1"
          style={{ background: 'var(--morry-primary)' }}
        >
          <CheckCircle2 size={12} color="white" />
        </div>
      )}
    </button>
  )
}

function VodafoneIcon() {
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-extrabold"
      style={{ background: '#e60000' }}
    >
      V
    </div>
  )
}
