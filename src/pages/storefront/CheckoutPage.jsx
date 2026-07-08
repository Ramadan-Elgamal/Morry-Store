import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, CreditCard, Truck, CheckCircle2, User, Banknote, Smartphone, AlertCircle, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useUser } from '@clerk/clerk-react'
import { useCartStore } from '@/store/useCartStore'
import { useOrders } from '@/hooks/useOrders'
import { useProfile } from '@/hooks/useProfile'
import { formatPrice } from '@/lib/utils'
import { getLocalizedProduct } from '@/hooks/useLocalizedProduct'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const VODAFONE_NUMBER = import.meta.env.VITE_STORE_VODAFONE_CASH_NUMBER || '010XXXXXXXX'

export default function CheckoutPage() {
  const { t, i18n } = useTranslation()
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
  const [copied, setCopied] = useState(false)
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false)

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
        <p className="mb-4 text-base" style={{ color: 'var(--morry-on-surface-variant)' }}>{t('cart.empty', 'Your cart is currently empty.')}</p>
        <Link to="/shop">
          <Button variant="default" size="lg" className="font-semibold">
            {t('cart.backToShop', 'Explore Our Collection')}
          </Button>
        </Link>
      </div>
    )
  }

  function validate() {
    const e = {}
    if (!form.customerName.trim()) e.customerName = t('validation.nameRequired', 'Full name is required')
    if (!form.customerPhone.trim()) e.customerPhone = t('validation.phoneRequired', 'Phone number is required')
    else if (!/^01[0-9]{9}$/.test(form.customerPhone.trim()))
      e.customerPhone = t('validation.phoneInvalid', 'Enter a valid 11-digit Egyptian mobile number (e.g. 01012345678)')
    if (!form.shippingAddress.trim()) e.shippingAddress = t('validation.addressRequired', 'Shipping address is required')
    if (form.paymentMethod === 'vodafone_cash' && !form.vodafoneRef.trim())
      e.vodafoneRef = t('validation.refRequired', 'Please enter your Vodafone Cash transaction reference number')
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    if (submitError) setSubmitError(null)
  }

  function handleKeyDown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const copyNumber = () => {
    navigator.clipboard.writeText(VODAFONE_NUMBER)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    setSubmitError(null)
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
      setSubmitError(error?.message || t('validation.generalError', 'We couldn’t process your order. Please verify your payment details and internet connection, then try again.'))
      return
    }

    clearCart()
    navigate(`/order-confirmed/${order.id}`, { state: { order } })
  }

  return (
    <div className="morry-container py-10">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-sm font-semibold mb-8 hover:text-[var(--morry-primary)] transition-colors"
        style={{ color: 'var(--morry-on-surface-variant)' }}
      >
        <ArrowLeft size={16} className="rtl:rotate-180" /> {t('checkout.backToCart', 'Back to Cart')}
      </Link>

      <h1
        className="font-extrabold text-3xl mb-8"
        style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        {t('checkout.title', 'Checkout')}
      </h1>

      {/* ── Mobile Order Summary Accordion (< lg) ──────────────── */}
      <div className="lg:hidden mb-6">
        <div
          className="rounded-2xl border overflow-hidden transition-all shadow-sm"
          style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)' }}
        >
          <button
            type="button"
            onClick={() => setMobileSummaryOpen(!mobileSummaryOpen)}
            className="w-full flex items-center justify-between p-4 text-left font-bold text-sm"
            style={{ color: 'var(--morry-on-surface)' }}
          >
            <span className="flex items-center gap-2">
              <Truck size={16} style={{ color: 'var(--morry-secondary)' }} />
              {t('checkout.mobileSummaryTitle', 'Order Summary')} ({items.reduce((s, i) => s + i.quantity, 0)} {t('cart.items', 'items')})
            </span>
            <span className="flex items-center gap-1.5 font-extrabold" style={{ color: 'var(--morry-primary)' }}>
              {formatPrice(subtotal)}
              {mobileSummaryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </button>
          {mobileSummaryOpen && (
            <div className="p-4 border-t space-y-3 text-sm animate-fade-in" style={{ borderColor: 'var(--morry-outline-variant)', background: 'var(--morry-surface-container)' }}>
              {items.map(({ product: rawProduct, quantity }) => {
                const product = getLocalizedProduct(rawProduct, i18n.language)
                return (
                  <div key={product.id} className="flex justify-between">
                    <span style={{ color: 'var(--morry-on-surface-variant)' }}>
                      {product.localizedName} × {quantity}
                    </span>
                    <span className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ── Left: Form ─────────────────────────────────── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Delivery Info */}
            <section
              className="rounded-3xl p-6 border"
              style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                <h2
                  className="font-bold text-base flex items-center gap-2"
                  style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  <Truck size={18} style={{ color: 'var(--morry-secondary)' }} />
                  {t('checkout.deliveryInfo', 'Delivery Information')}
                </h2>
                {autoFilled && (
                  <Link
                    to="/profile"
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all hover:scale-[1.03]"
                    style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}
                  >
                    <User size={11} /> {t('checkout.autoFilled', 'Auto-filled from profile')}
                  </Link>
                )}
              </div>

              <div className="space-y-5">
                <Field
                  label={t('checkout.fullName', 'Full Name *')}
                  id="customerName"
                  name="customerName"
                  type="text"
                  placeholder={t('checkout.namePlaceholder', 'e.g. Ahmed Mohamed')}
                  value={form.customerName}
                  onChange={handleChange}
                  error={errors.customerName}
                />
                <Field
                  label={t('checkout.phone', 'Phone Number *')}
                  id="customerPhone"
                  name="customerPhone"
                  type="tel"
                  placeholder={t('checkout.phonePlaceholder', '01012345678')}
                  value={form.customerPhone}
                  onChange={handleChange}
                  error={errors.customerPhone}
                  hint={t('checkout.phoneHint', 'Egyptian mobile number starting with 010, 011, 012, or 015')}
                />
                <Field
                  label={t('checkout.address', 'Shipping Address *')}
                  id="shippingAddress"
                  name="shippingAddress"
                  isTextarea={true}
                  rows={3}
                  placeholder={t('checkout.addressPlaceholder', 'Building number, street address, apartment, neighborhood, and city/governorate')}
                  value={form.shippingAddress}
                  onChange={handleChange}
                  error={errors.shippingAddress}
                  hint={t('checkout.addressHint', 'Provide specific landmarks to ensure fast courier delivery')}
                />
              </div>
            </section>

            {/* Payment Method */}
            <section
              className="rounded-3xl p-6 border"
              style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <h2
                className="font-bold text-base mb-5 flex items-center gap-2"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                <CreditCard size={18} style={{ color: 'var(--morry-secondary)' }} />
                {t('checkout.paymentMethod', 'Payment Method')}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* COD tile */}
                <PaymentTile
                  id="payment-cod"
                  value="cod"
                  selected={form.paymentMethod === 'cod'}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: 'cod' }))}
                  icon={
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
                      style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}
                    >
                      <Banknote size={20} />
                    </div>
                  }
                  label={t('checkout.cod', 'Cash on Delivery')}
                  desc={t('checkout.codDesc', 'Pay courier in cash when order arrives')}
                />
                {/* Vodafone Cash tile */}
                <PaymentTile
                  id="payment-vc"
                  value="vodafone_cash"
                  selected={form.paymentMethod === 'vodafone_cash'}
                  onClick={() => setForm((f) => ({ ...f, paymentMethod: 'vodafone_cash' }))}
                  icon={<VodafoneIcon />}
                  label={t('checkout.vc', 'Vodafone Cash')}
                  desc={t('checkout.vcDesc', 'Instant wallet transfer before dispatch')}
                />
              </div>

              {/* Vodafone Cash instructions */}
              {form.paymentMethod === 'vodafone_cash' && (
                <div
                  className="mt-5 p-5 rounded-2xl space-y-4 animate-fade-in border"
                  style={{ background: 'var(--morry-surface-container)', borderColor: 'var(--morry-outline-variant)' }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold flex items-center gap-1.5" style={{ color: 'var(--morry-on-surface)' }}>
                      <Smartphone size={16} style={{ color: 'var(--morry-primary)' }} />
                      <span>{t('checkout.howToPay', 'Vodafone Cash Payment Guide:')}</span>
                    </p>
                  </div>

                  <ol className="text-sm space-y-2.5" style={{ color: 'var(--morry-on-surface-variant)' }}>
                    <li>{t('checkout.step1', '1. Open your Vodafone Cash app or dial')} <strong className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/5">*9#</strong></li>
                    <li>
                      <div className="flex items-center justify-between flex-wrap gap-2 mt-1 p-3 rounded-xl border" style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)' }}>
                        <div>
                          <span className="text-xs block" style={{ color: 'var(--morry-on-surface-variant)' }}>{t('checkout.sendToNumber', 'Transfer exact amount to:')}</span>
                          <p className="font-mono font-bold text-base select-all tracking-wider" style={{ color: 'var(--morry-secondary)' }}>
                            {VODAFONE_NUMBER}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={copyNumber}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 border"
                          style={{
                            background: copied ? 'var(--morry-primary)' : 'var(--morry-secondary-container)',
                            color: copied ? 'var(--morry-on-primary)' : 'var(--morry-on-secondary-container)',
                            borderColor: 'transparent',
                          }}
                        >
                          {copied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copied ? t('checkout.copied', 'Copied!') : t('checkout.copy', 'Copy Number')}</span>
                        </button>
                      </div>
                    </li>
                    <li>{t('checkout.step3', '3. After sending')} <strong style={{ color: 'var(--morry-primary)' }}>{formatPrice(subtotal)}</strong>, {t('checkout.step3b', 'enter your transaction reference below:')}</li>
                  </ol>

                  <Field
                    label={t('checkout.transactionRef', 'Transaction Reference Number *')}
                    id="vodafoneRef"
                    name="vodafoneRef"
                    type="text"
                    placeholder={t('checkout.refPlaceholder', 'e.g. 8-digit or 11-digit SMS confirmation code')}
                    value={form.vodafoneRef}
                    onChange={handleChange}
                    error={errors.vodafoneRef}
                    hint={t('checkout.refHint', 'We verify this code to dispatch your order immediately')}
                  />
                </div>
              )}
            </section>
          </div>

          {/* ── Right: Summary ─────────────────────────────── */}
          <div className="lg:col-span-2">
            <div
              className="rounded-3xl p-6 sticky top-20 border"
              style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)', boxShadow: 'var(--morry-shadow-md)' }}
            >
              <h2
                className="font-bold text-base mb-5"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {t('checkout.orderSummary', 'Order Summary')}
              </h2>

              <div className="space-y-3.5 mb-5 max-h-[300px] overflow-y-auto pr-1">
                {items.map(({ product: rawProduct, quantity }) => {
                  const product = getLocalizedProduct(rawProduct, i18n.language)
                  return (
                    <div key={product.id} className="flex justify-between text-sm items-start gap-3">
                      <span className="leading-snug" style={{ color: 'var(--morry-on-surface-variant)' }}>
                        {product.localizedName} <span className="text-xs font-semibold px-1.5 py-0.5 rounded ml-1" style={{ background: 'var(--morry-surface-container)' }}>×{quantity}</span>
                      </span>
                      <span className="font-semibold whitespace-nowrap" style={{ color: 'var(--morry-on-surface)' }}>
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  )
                })}
              </div>

              <div
                className="border-t pt-4 flex justify-between font-extrabold text-xl mb-6"
                style={{ borderColor: 'var(--morry-outline-variant)' }}
              >
                <span style={{ color: 'var(--morry-on-surface)' }}>{t('cart.total', 'Total')}</span>
                <span style={{ color: 'var(--morry-primary)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {formatPrice(subtotal)}
                </span>
              </div>

              {/* Relocated prominent submit error above Place Order button */}
              {submitError && (
                <div
                  className="mb-4 p-3.5 rounded-xl text-xs font-semibold flex items-start gap-2.5 animate-fade-in border"
                  style={{ background: 'var(--morry-error)' + '18', borderColor: 'var(--morry-error)', color: 'var(--morry-error)' }}
                >
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">{t('validation.errorTitle', 'Unable to place order')}</p>
                    <p className="font-normal leading-relaxed" style={{ color: 'var(--morry-on-surface)' }}>{submitError}</p>
                  </div>
                </div>
              )}

              <Button
                id="place-order-btn"
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full h-12 rounded-2xl font-bold text-base btn-bounce shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> {t('checkout.placingOrder', 'Placing Order...')}
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} /> {t('checkout.placeOrder', 'Place Order')}
                  </>
                )}
              </Button>

              <p className="text-xs text-center mt-3.5 leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {t('checkout.terms', 'By placing your order you agree to our terms of service and delivery guarantees.')}
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

function Field({ label, id, name, type, placeholder, value, onChange, onKeyDown, error, hint, isTextarea = false, rows = 3 }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>
        {label}
      </label>
      {isTextarea ? (
        <Textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          aria-invalid={!!error}
          className="w-full px-4 py-3 rounded-xl border text-sm resize-none transition-all"
          style={{
            background: 'var(--morry-surface-lowest, #ffffff)',
            borderColor: error ? 'var(--morry-error)' : 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
          }}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          aria-invalid={!!error}
          className="h-11 w-full px-4 py-2.5 rounded-xl border text-sm transition-all"
          style={{
            background: 'var(--morry-surface-lowest, #ffffff)',
            borderColor: error ? 'var(--morry-error)' : 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
          }}
        />
      )}
      {hint && !error && (
        <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>{hint}</p>
      )}
      {error && (
        <p className="text-xs font-medium flex items-center gap-1.5 animate-fade-in" style={{ color: 'var(--morry-error)' }}>
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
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
      className="w-full flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl border-2 text-center transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 min-h-[125px]"
      style={{
        borderColor: selected ? 'var(--morry-primary)' : 'var(--morry-outline-variant)',
        background: selected ? 'color-mix(in srgb, var(--morry-primary-container) 18%, var(--morry-surface-lowest, #ffffff))' : 'var(--morry-surface-lowest, #ffffff)',
        boxShadow: selected ? 'var(--morry-shadow-sm)' : 'none',
      }}
    >
      <div className="flex items-center justify-center h-10">
        {icon}
      </div>
      <div>
        <p className="font-bold text-sm" style={{ color: 'var(--morry-on-surface)' }}>{label}</p>
        <p className="text-xs mt-0.5 leading-snug" style={{ color: 'var(--morry-on-surface-variant)' }}>{desc}</p>
      </div>
      {selected && (
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center mt-1 animate-scale-in shadow-sm"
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
      className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold shadow-sm border"
      style={{ background: 'var(--morry-primary)', color: 'var(--morry-on-primary)', borderColor: 'transparent' }}
      title="Vodafone Cash"
    >
      <div className="flex items-center gap-1 font-mono text-xs tracking-tight">
        <Smartphone size={16} />
        <span>VC</span>
      </div>
    </div>
  )
}

