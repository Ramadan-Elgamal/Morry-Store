import { RefreshCcw, ShieldCheck, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ReturnsPage() {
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
            Returns & Exchanges 🔄
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            We want you to be completely happy with your purchase. Here is our straightforward return policy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          <div className="rounded-3xl p-8" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'var(--morry-surface-container)' }}>
              <RefreshCcw size={24} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <h3 className="font-bold text-xl mb-3" style={{ color: 'var(--morry-on-surface)' }}>14-Day Return Policy</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
              You have 14 days after receiving your item to request a return. To be eligible, the item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging.
            </p>
          </div>
          <div className="rounded-3xl p-8" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'var(--morry-surface-container)' }}>
              <ShieldCheck size={24} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <h3 className="font-bold text-xl mb-3" style={{ color: 'var(--morry-on-surface)' }}>Damaged Items</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
              Please inspect your order upon reception and contact us immediately if the item is defective, damaged, or if you receive the wrong item, so that we can evaluate the issue and make it right immediately.
            </p>
          </div>
        </div>

        <div className="rounded-3xl p-8 md:p-12 animate-fade-in-up" style={{ background: 'var(--morry-surface-lowest)', animationDelay: '200ms', animationFillMode: 'both' }}>
          <div className="flex items-start gap-4 mb-8">
            <div className="mt-1">
              <HelpCircle size={28} style={{ color: 'var(--morry-primary)' }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--morry-on-surface)' }}>How to start a return</h2>
              <p className="text-base" style={{ color: 'var(--morry-on-surface-variant)' }}>Follow these simple steps to process your return or exchange.</p>
            </div>
          </div>
          
          <div className="space-y-6 ml-4 md:ml-12 border-l-2 pl-6" style={{ borderColor: 'var(--morry-primary-container)' }}>
            <div className="relative">
              <div className="absolute -left-[35px] top-0 w-4 h-4 rounded-full" style={{ background: 'var(--morry-primary)' }}></div>
              <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--morry-on-surface)' }}>Step 1: Contact Us</h4>
              <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Message us via our social media or contact form with your order number and reason for return.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[35px] top-0 w-4 h-4 rounded-full" style={{ background: 'var(--morry-primary)' }}></div>
              <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--morry-on-surface)' }}>Step 2: Prepare the package</h4>
              <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Pack the items securely in the original packaging. Make sure all parts and manuals are included.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[35px] top-0 w-4 h-4 rounded-full" style={{ background: 'var(--morry-primary)' }}></div>
              <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--morry-on-surface)' }}>Step 3: Courier Pickup</h4>
              <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Our courier will contact you to pick up the item. A return shipping fee may apply unless the item is defective.</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[35px] top-0 w-4 h-4 rounded-full" style={{ background: 'var(--morry-primary)' }}></div>
              <h4 className="font-bold text-lg mb-1" style={{ color: 'var(--morry-on-surface)' }}>Step 4: Refund Processed</h4>
              <p className="text-sm" style={{ color: 'var(--morry-on-surface-variant)' }}>Once we receive and inspect the item, we'll process your refund or exchange within 3-5 business days.</p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t text-center" style={{ borderColor: 'var(--morry-surface-high)' }}>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-bold text-base transition-transform hover:scale-105"
              style={{ background: 'var(--morry-primary)', color: 'white' }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
