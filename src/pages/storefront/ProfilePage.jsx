import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SignInButton } from '@clerk/clerk-react'
import { useProfile } from '@/hooks/useProfile'
import {
  User,
  Phone,
  MapPin,
  Save,
  CheckCircle2,
  Loader2,
  Lock,
  Package,
  ListOrdered,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

export default function ProfilePage() {
  const { profile, loading, saving, saved, error, isSignedIn, saveProfile } = useProfile()

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    shippingAddress: '',
  })
  const [errors, setErrors] = useState({})

  // Sync form with loaded profile data
  useEffect(() => {
    if (!loading) {
      setForm({
        customerName: profile.customerName,
        customerPhone: profile.customerPhone,
        shippingAddress: profile.shippingAddress,
      })
    }
  }, [profile, loading])

  if (!isSignedIn) {
    return <GuestPrompt />
  }

  function validate() {
    const e = {}
    if (!form.customerName.trim()) e.customerName = 'Full name is required'
    if (form.customerPhone && !/^01[0-9]{9}$/.test(form.customerPhone.trim()))
      e.customerPhone = 'Enter a valid Egyptian phone number (e.g. 01012345678)'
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
    await saveProfile(form)
  }

  const hasData =
    profile.customerName || profile.customerPhone || profile.shippingAddress

  return (
    <div className="morry-container py-10 max-w-5xl mx-auto">
      {/* Page header */}
      <div className="mb-8">
        <h1
          className="font-extrabold text-3xl mb-1"
          style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          My Profile
        </h1>
        <p style={{ color: 'var(--morry-on-surface-variant)' }}>
          Save your shipping details so checkout is faster next time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* ── Left: Form ──────────────────────────────────── */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit}>
            <div
              className="rounded-3xl p-6 space-y-5"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <h2
                className="font-bold text-base flex items-center gap-2"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                <User size={18} style={{ color: 'var(--morry-secondary)' }} />
                Shipping Information
              </h2>

              {error && (
                <div
                  className="px-4 py-3 rounded-xl text-sm font-semibold"
                  style={{ background: 'var(--morry-error-container)', color: 'var(--morry-on-error-container)' }}
                >
                  {error}
                </div>
              )}

              {/* Loading skeleton */}
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  {[1, 2, 3].map((i) => (
                    <div key={i}>
                      <div
                        className="h-4 w-24 rounded mb-2"
                        style={{ background: 'var(--morry-surface-highest)' }}
                      />
                      <div
                        className="h-11 rounded-xl"
                        style={{ background: 'var(--morry-surface-container)' }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <ProfileField
                    label="Full Name"
                    id="customerName"
                    name="customerName"
                    type="text"
                    placeholder="e.g. Ahmed Mohamed"
                    value={form.customerName}
                    onChange={handleChange}
                    error={errors.customerName}
                    icon={<User size={15} />}
                  />
                  <ProfileField
                    label="Phone Number"
                    id="customerPhone"
                    name="customerPhone"
                    type="tel"
                    placeholder="01012345678"
                    value={form.customerPhone}
                    onChange={handleChange}
                    error={errors.customerPhone}
                    hint="Egyptian mobile number starting with 010, 011, 012, or 015"
                    icon={<Phone size={15} />}
                  />

                  {/* Shipping address textarea */}
                  <div>
                    <label
                      htmlFor="shippingAddress"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: 'var(--morry-on-surface)' }}
                    >
                      Default Shipping Address
                    </label>
                    <div className="relative">
                      <MapPin
                        size={15}
                        className="absolute left-3 top-3.5 pointer-events-none"
                        style={{ color: 'var(--morry-on-surface-variant)' }}
                      />
                      <textarea
                        id="shippingAddress"
                        name="shippingAddress"
                        rows={3}
                        placeholder="Street, building, apartment, city, governorate"
                        value={form.shippingAddress}
                        onChange={handleChange}
                        className="w-full pl-9 pr-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2"
                        style={{
                          background: 'var(--morry-surface-lowest)',
                          borderColor: 'var(--morry-outline-variant)',
                          color: 'var(--morry-on-surface)',
                        }}
                      />
                    </div>
                  </div>

                  <button
                    id="save-profile-btn"
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                    style={{ background: saved ? 'var(--morry-tertiary)' : 'var(--morry-primary)' }}
                  >
                    {saving ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Saving...
                      </>
                    ) : saved ? (
                      <>
                        <CheckCircle2 size={16} />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Save Profile
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

        {/* ── Right: Info cards ────────────────────────── */}
        <div className="lg:col-span-2 space-y-4">
          {/* Auto-fill info */}
          <div
            className="rounded-3xl p-5 animate-fade-in"
            style={{ background: 'var(--morry-primary-container)', boxShadow: 'var(--morry-shadow-sm)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--morry-primary)' }}
              >
                <ShieldCheck size={18} color="white" />
              </div>
              <h3
                className="font-bold text-sm"
                style={{ color: 'var(--morry-on-primary-container)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Faster Checkout
              </h3>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--morry-on-primary-container)' }}
            >
              Save your info here and your name, phone, and address will be
              automatically filled in every time you check out — no re-typing!
            </p>
          </div>

          {/* Profile status */}
          {!loading && (
            <div
              className="rounded-3xl p-5"
              style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}
            >
              <h3
                className="font-bold text-sm mb-3"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Profile Status
              </h3>
              <div className="space-y-2">
                <StatusRow
                  label="Name"
                  value={profile.customerName}
                  filled={!!profile.customerName}
                />
                <StatusRow
                  label="Phone"
                  value={profile.customerPhone}
                  filled={!!profile.customerPhone}
                />
                <StatusRow
                  label="Address"
                  value={profile.shippingAddress ? 'Saved' : ''}
                  filled={!!profile.shippingAddress}
                />
              </div>
            </div>
          )}

          {/* My Orders link */}
          <Link
            to="/my-orders"
            className="flex items-center justify-between rounded-3xl p-5 group transition-all hover:scale-[1.02]"
            style={{
              background: 'var(--morry-primary-container)',
              boxShadow: 'var(--morry-shadow-sm)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--morry-primary)' }}
              >
                <ListOrdered size={18} color="white" />
              </div>
              <div>
                <p
                  className="font-bold text-sm"
                  style={{ color: 'var(--morry-on-primary-container)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  My Orders
                </p>
                <p className="text-xs" style={{ color: 'var(--morry-on-primary-container)' }}>
                  View your order history
                </p>
              </div>
            </div>
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
              style={{ color: 'var(--morry-primary)' }}
            />
          </Link>

          {/* Track orders link */}
          <Link
            to="/track-order"
            className="flex items-center justify-between rounded-3xl p-5 group transition-all hover:scale-[1.02]"
            style={{
              background: 'var(--morry-secondary-container)',
              boxShadow: 'var(--morry-shadow-sm)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--morry-secondary)' }}
              >
                <Package size={18} color="white" />
              </div>
              <div>
                <p
                  className="font-bold text-sm"
                  style={{ color: 'var(--morry-on-secondary-container)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  Track an Order
                </p>
                <p className="text-xs" style={{ color: 'var(--morry-on-secondary-container)' }}>
                  Check your order status
                </p>
              </div>
            </div>
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
              style={{ color: 'var(--morry-secondary)' }}
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

// ── Sub-components ───────────────────────────────────────────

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
        Sign in to view your profile
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--morry-on-surface-variant)' }}>
        Create an account or sign in to save your shipping details and enjoy faster checkout.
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
          to="/shop"
          className="px-6 py-3 rounded-2xl font-semibold text-sm border transition-all hover:scale-[1.03]"
          style={{
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            background: 'var(--morry-surface-lowest)',
          }}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

function ProfileField({ label, id, name, type, placeholder, value, onChange, error, hint, icon }) {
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
      {hint && !error && (
        <p className="text-xs mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>
          {hint}
        </p>
      )}
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--morry-error)' }}>
          {error}
        </p>
      )}
    </div>
  )
}

function StatusRow({ label, value, filled }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span style={{ color: 'var(--morry-on-surface-variant)' }}>{label}</span>
      <span
        className="flex items-center gap-1.5 font-semibold"
        style={{ color: filled ? 'var(--morry-tertiary)' : 'var(--morry-on-surface-variant)' }}
      >
        {filled ? (
          <>
            <CheckCircle2 size={13} />
            {value || 'Saved'}
          </>
        ) : (
          'Not set'
        )}
      </span>
    </div>
  )
}
