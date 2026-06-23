import { Truck, Clock, MapPin } from 'lucide-react'

export default function ShippingPage() {
  return (
    <div className="py-20" style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--morry-surface-container)' }}>
      <div className="morry-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1
            className="font-extrabold mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            Shipping Info 🚚
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            Everything you need to know about how we deliver joy right to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <div className="rounded-3xl p-8 text-center" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: 'var(--morry-primary-container)' + '20' }}>
              <Truck size={28} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--morry-on-surface)' }}>Nationwide Delivery</h3>
            <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>We ship to all governorates across Egypt directly to your home.</p>
          </div>
          <div className="rounded-3xl p-8 text-center" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: 'var(--morry-primary-container)' + '20' }}>
              <Clock size={28} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--morry-on-surface)' }}>Fast Processing</h3>
            <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Orders are usually processed and dispatched within 24 hours.</p>
          </div>
          <div className="rounded-3xl p-8 text-center" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: 'var(--morry-primary-container)' + '20' }}>
              <MapPin size={28} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--morry-on-surface)' }}>Order Tracking</h3>
            <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Track your package step-by-step from our warehouse to you.</p>
          </div>
        </div>

        <div className="rounded-3xl p-8 md:p-12 animate-fade-in-up" style={{ background: 'var(--morry-surface-lowest)', animationDelay: '200ms', animationFillMode: 'both' }}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--morry-on-surface)' }}>Shipping Rates & Times</h2>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--morry-surface-high)' }}>
              <div>
                <h4 className="font-bold text-lg" style={{ color: 'var(--morry-on-surface)' }}>Standard Shipping (Cairo & Giza)</h4>
                <p className="text-sm mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>Delivery within 2-3 business days.</p>
              </div>
              <div className="mt-2 md:mt-0 font-extrabold text-xl" style={{ color: 'var(--morry-primary)' }}>50 EGP</div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--morry-surface-high)' }}>
              <div>
                <h4 className="font-bold text-lg" style={{ color: 'var(--morry-on-surface)' }}>Alexandria & Delta Governorates</h4>
                <p className="text-sm mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>Delivery within 3-4 business days.</p>
              </div>
              <div className="mt-2 md:mt-0 font-extrabold text-xl" style={{ color: 'var(--morry-primary)' }}>65 EGP</div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h4 className="font-bold text-lg" style={{ color: 'var(--morry-on-surface)' }}>Upper Egypt & Remote Areas</h4>
                <p className="text-sm mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>Delivery within 4-6 business days.</p>
              </div>
              <div className="mt-2 md:mt-0 font-extrabold text-xl" style={{ color: 'var(--morry-primary)' }}>80 EGP</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
