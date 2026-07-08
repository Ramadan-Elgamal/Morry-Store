import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Star, Sparkles, CheckCircle2, Send } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useProducts } from '@/hooks/useProducts'
import ProductCard from '@/components/product/ProductCard'
import HeroCarousel from '@/components/storefront/HeroCarousel'
import FAQSection from '@/components/storefront/FAQSection'
import { Button } from '@/components/ui/button'

const CATEGORIES = [
  {
    slug: 'puzzle',
    label: 'Puzzles',
    emoji: '🧩',
    bgStyle: {
      background: 'color-mix(in srgb, var(--morry-primary-container) 24%, var(--morry-surface-lowest, #ffffff))',
      color: 'var(--morry-on-surface)',
    },
    desc: 'Build focus & spatial thinking',
  },
  {
    slug: 'blocks',
    label: 'Building Blocks',
    emoji: '🧱',
    bgStyle: {
      background: 'var(--morry-secondary-container)',
      color: 'var(--morry-on-secondary-container)',
    },
    desc: 'STEM play & creativity',
  },
  {
    slug: 'memory',
    label: 'Memory Cards',
    emoji: '🃏',
    bgStyle: {
      background: 'color-mix(in srgb, var(--morry-tertiary-container) 35%, var(--morry-surface-lowest, #ffffff))',
      color: 'var(--morry-on-surface)',
    },
    desc: 'Boost concentration & recall',
  },
  {
    slug: 'coloring',
    label: 'Coloring Kits',
    emoji: '🎨',
    bgStyle: {
      background: 'var(--morry-surface-container-high)',
      color: 'var(--morry-on-surface)',
    },
    desc: 'Spark artistic expression',
  },
]

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Safe & Certified',
    desc: 'All products meet CE and EN71 safety standards for children.',
  },
  {
    icon: Truck,
    title: 'Home Delivery',
    desc: 'We ship directly to your door across Egypt.',
  },
  {
    icon: Star,
    title: 'Expertly Curated',
    desc: 'Each game is hand-picked for its educational and play value.',
  },
]

export default function HomePage() {
  const { t } = useTranslation()
  const { products, loading } = useProducts()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  // Sort by sales_count descending to get best sellers, fallback to is_featured or id
  const bestSellers = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
      .slice(0, 5)
  }, [products])

  const featured = useMemo(() => {
    return products.filter((p) => p.is_featured).slice(0, 4)
  }, [products])

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
  }

  return (
    <div className="space-y-16 md:space-y-24 pb-12 animate-fade-in">
      {/* ── Hero Carousel ─────────────────────────────────────────────── */}
      <HeroCarousel products={bestSellers} loading={loading} />

      {/* ── Categories ────────────────────────────────────────── */}
      <section id="categories" className="morry-container">
        <div className="text-center mb-10">
          <h2
            className="font-extrabold mb-3 tracking-tight"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {t('home.categoriesTitle', 'What do they love?')}
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('home.categoriesSubtitle', 'Find the perfect game for every kind of young explorer.')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map(({ slug, label, emoji, bgStyle, desc }) => (
            <Link
              key={slug}
              id={`category-${slug}`}
              to={`/shop?category=${slug}`}
              className="group rounded-3xl overflow-hidden border card-lift transition-all duration-300 flex flex-col"
              style={{
                background: 'var(--morry-surface-lowest, #ffffff)',
                borderColor: 'var(--morry-outline-variant)',
                boxShadow: 'var(--morry-shadow-sm)',
              }}
            >
              <div
                className="h-32 sm:h-36 flex items-center justify-center text-5xl sm:text-6xl transition-transform duration-500 group-hover:scale-110"
                style={bgStyle}
              >
                <span role="img" aria-label={label}>{emoji}</span>
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p
                    className="font-bold text-base sm:text-lg tracking-tight group-hover:text-[var(--morry-primary)] transition-colors"
                    style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {t(`home.category.${slug}.label`, label)}
                  </p>
                  <p
                    className="text-xs sm:text-sm mt-1 leading-relaxed"
                    style={{ color: 'var(--morry-on-surface-variant)' }}
                  >
                    {t(`home.category.${slug}.desc`, desc)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────── */}
      <section
        className="py-16 sm:py-20 rounded-3xl mx-2 sm:mx-6 border"
        style={{
          background: 'var(--morry-surface-container)',
          borderColor: 'var(--morry-outline-variant)',
        }}
      >
        <div className="morry-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-2.5" style={{ background: 'var(--morry-surface-lowest, #ffffff)', color: 'var(--morry-primary)', border: '1px solid var(--morry-outline-variant)' }}>
                <Sparkles size={13} />
                <span>Hand-Picked Favorites</span>
              </div>
              <h2
                className="font-extrabold tracking-tight"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  color: 'var(--morry-on-surface)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {t('home.featuredTitle', 'Featured Picks')}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {t('home.featuredSubtitle', 'Curated for maximum educational value and engaging childhood play.')}
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-bold transition-all hover:text-[var(--morry-primary)] hover:translate-x-1"
              style={{ color: 'var(--morry-on-surface-variant)' }}
            >
              <span>{t('home.viewAll', 'Explore Full Catalog')}</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-3xl animate-pulse overflow-hidden border p-4"
                    style={{ background: 'var(--morry-surface-lowest, #ffffff)', borderColor: 'var(--morry-outline-variant)' }}
                  >
                    <div className="aspect-square rounded-2xl mb-4" style={{ background: 'var(--morry-surface-container-high)' }} />
                    <div className="space-y-2.5">
                      <div className="h-4 rounded-md" style={{ width: '80%', background: 'var(--morry-surface-container-high)' }} />
                      <div className="h-3 rounded-md" style={{ width: '55%', background: 'var(--morry-surface-container-high)' }} />
                      <div className="h-6 rounded-md mt-4" style={{ width: '40%', background: 'var(--morry-surface-container-high)' }} />
                    </div>
                  </div>
                ))
              : featured.map((product, i) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 75}ms`, animationFillMode: 'both' }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Button
              asChild
              variant="outline"
              className="w-full h-12 rounded-2xl font-bold text-sm shadow-sm"
            >
              <Link to="/shop" className="inline-flex items-center justify-center gap-2">
                <span>{t('home.viewAllProducts', 'View all products')}</span>
                <ArrowRight size={15} className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Morry ─────────────────────────────────────────── */}
      <section id="about" className="morry-container">
        <div className="text-center mb-12">
          <h2
            className="font-extrabold mb-3 tracking-tight"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {t('home.whyTitle', 'Why Morry Store?')}
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('home.whySubtitle', 'We believe that play is the most powerful tool for childhood development. Every product we carry is chosen with meticulous care.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TRUST_POINTS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="rounded-3xl p-8 text-center border card-lift transition-all duration-300 animate-fade-in-up"
              style={{
                background: 'var(--morry-surface-lowest, #ffffff)',
                borderColor: 'var(--morry-outline-variant)',
                boxShadow: 'var(--morry-shadow-sm)',
                animationDelay: `${i * 90}ms`,
                animationFillMode: 'both',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{
                  background: 'color-mix(in srgb, var(--morry-primary-container) 30%, var(--morry-surface-lowest, #ffffff))',
                  color: 'var(--morry-primary)',
                }}
              >
                <Icon size={26} />
              </div>
              <h3
                className="font-bold text-lg mb-2 tracking-tight"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {t(`home.trust.${i}.title`, title)}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {t(`home.trust.${i}.desc`, desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ Section ───────────────────────────────────────── */}
      <FAQSection />

      {/* ── CTA Sanctuary Banner ──────────────────────────────── */}
      <section className="morry-container">
        <div
          className="rounded-3xl p-8 sm:p-12 lg:p-16 border overflow-hidden relative shadow-lg transition-all"
          style={{
            background: 'var(--morry-secondary-container)',
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-secondary-container)',
          }}
        >
          {/* Decorative floating emojis masked for accessibility & mobile clipping protection */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            <span className="absolute text-6xl sm:text-7xl opacity-20 -rotate-12 -left-3 top-6 sm:left-6">🧸</span>
            <span className="absolute text-7xl sm:text-8xl opacity-20 rotate-12 right-4 -top-6 sm:right-12">🎨</span>
            <span className="absolute text-6xl sm:text-7xl opacity-20 rotate-45 left-1/3 -bottom-6">🧩</span>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <h2
              className="font-extrabold tracking-tight leading-tight"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                color: 'var(--morry-on-secondary-container)',
              }}
            >
              {t('home.ctaTitle', 'Ready to make their day?')}
            </h2>
            <p
              className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed opacity-90"
              style={{ color: 'var(--morry-on-secondary-container)' }}
            >
              {t('home.ctaSubtitle', 'Browse our curated catalog or join our parent newsletter for early updates, educational tips, and exclusive drops.')}
            </p>

            {subscribed ? (
              <div
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base animate-scale-in shadow-sm border"
                style={{
                  background: 'var(--morry-surface-lowest, #ffffff)',
                  color: 'var(--morry-primary)',
                  borderColor: 'var(--morry-outline-variant)',
                }}
              >
                <CheckCircle2 size={18} className="shrink-0" />
                <span>{t('home.ctaSubscribed', '🎉 Thank you for subscribing! Check your inbox soon.')}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  {t('home.ctaPlaceholder', 'Your email address')}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('home.ctaPlaceholder', 'Enter your email address...')}
                  className="w-full h-12 px-5 rounded-2xl text-sm sm:text-base border transition-all focus:outline-none focus:ring-3 focus:ring-[var(--morry-primary)]/40"
                  style={{
                    background: 'var(--morry-surface-lowest, #ffffff)',
                    borderColor: 'var(--morry-outline-variant)',
                    color: 'var(--morry-on-surface)',
                  }}
                />
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 rounded-2xl font-bold text-sm sm:text-base shrink-0 btn-bounce shadow-md"
                >
                  <span>{t('home.ctaButton', 'Subscribe')}</span>
                  <Send size={15} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
