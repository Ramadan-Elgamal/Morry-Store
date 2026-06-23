import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Star, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useProducts } from '@/hooks/useProducts'
import ProductCard from '@/components/product/ProductCard'
import HeroCarousel from '@/components/storefront/HeroCarousel'
import FAQSection from '@/components/storefront/FAQSection'

const CATEGORIES = [
  {
    slug: 'puzzle',
    label: 'Puzzles',
    emoji: '🧩',
    gradient: 'from-orange-100 to-amber-200',
    desc: 'Build focus & spatial thinking',
  },
  {
    slug: 'blocks',
    label: 'Building Blocks',
    emoji: '🧱',
    gradient: 'from-teal-100 to-cyan-200',
    desc: 'STEM play & creativity',
  },
  {
    slug: 'memory',
    label: 'Memory Cards',
    emoji: '🃏',
    gradient: 'from-purple-100 to-pink-200',
    desc: 'Boost concentration & recall',
  },
  {
    slug: 'coloring',
    label: 'Coloring Kits',
    emoji: '🎨',
    gradient: 'from-yellow-100 to-lime-200',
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
  // Sort by sales_count descending to get best sellers, fallback to is_featured or id
  const bestSellers = [...products]
    .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
    .slice(0, 5)
  const featured = products.filter((p) => p.is_featured).slice(0, 4)

  return (
    <div>
      {/* ── Hero Carousel ─────────────────────────────────────────────── */}
      <HeroCarousel products={bestSellers} loading={loading} />

      {/* ── Categories ────────────────────────────────────────── */}
      <section id="categories" className="morry-container pb-20">
        <div className="text-center mb-10">
          <h2
            className="font-extrabold mb-3"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {t('home.categoriesTitle', 'What do they love?')}
          </h2>
          <p style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('home.categoriesSubtitle', 'Find the perfect game for every kind of young explorer.')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(({ slug, label, emoji, gradient, desc }) => (
            <Link
              key={slug}
              id={`category-${slug}`}
              to={`/shop?category=${slug}`}
              className="group rounded-3xl overflow-hidden card-lift"
              style={{
                background: 'var(--morry-surface-lowest)',
                boxShadow: 'var(--morry-shadow-sm)',
              }}
            >
              <div
                className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110`}
              >
                {emoji}
              </div>
              <div className="p-4">
                <p
                  className="font-bold text-base"
                  style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {t(`home.category.${slug}.label`, label)}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: 'var(--morry-on-surface-variant)' }}
                >
                  {t(`home.category.${slug}.desc`, desc)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────── */}
      <section
        className="py-20"
        style={{ background: 'var(--morry-surface-container)' }}
      >
        <div className="morry-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2
                className="font-extrabold"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  color: 'var(--morry-on-surface)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {t('home.featuredTitle', '⭐ Featured Picks')}
              </h2>
              <p className="mt-2" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {t('home.featuredSubtitle', 'Hand-picked by our team for maximum fun and learning.')}
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--morry-primary)]"
              style={{ color: 'var(--morry-on-surface-variant)' }}
            >
              {t('home.viewAll', 'View all')} <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-3xl animate-pulse overflow-hidden"
                    style={{ background: 'var(--morry-surface-high)' }}
                  >
                    <div className="aspect-square" />
                    <div className="p-4 space-y-2">
                      <div className="h-4 rounded" style={{ width: '80%', background: 'var(--morry-surface-highest)' }} />
                      <div className="h-3 rounded" style={{ width: '55%', background: 'var(--morry-surface-highest)' }} />
                    </div>
                  </div>
                ))
              : featured.map((product, i) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              style={{
                background: 'var(--morry-surface-lowest)',
                color: 'var(--morry-on-surface)',
                boxShadow: 'var(--morry-shadow-sm)',
              }}
            >
              {t('home.viewAllProducts', 'View all products')} <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Morry ─────────────────────────────────────────── */}
      <section id="about" className="morry-container py-24">
        <div className="text-center mb-12">
          <h2
            className="font-extrabold mb-3"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {t('home.whyTitle', 'Why Morry?')}
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('home.whySubtitle', 'We believe that play is the most powerful tool for childhood development. Every product we carry is chosen with care.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_POINTS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="rounded-3xl p-8 text-center animate-fade-in-up"
              style={{
                background: 'var(--morry-surface-lowest)',
                boxShadow: 'var(--morry-shadow-sm)',
                animationDelay: `${i * 100}ms`,
                animationFillMode: 'both',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: 'var(--morry-primary-container)' + '20' }}
              >
                <Icon size={28} style={{ color: 'var(--morry-primary)' }} />
              </div>
              <h3
                className="font-bold text-lg mb-2"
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

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <section
        className="py-20"
        style={{
          background: 'var(--morry-surface-highest)', // Dark background from design system
          color: 'var(--morry-on-surface)',
        }}
      >
        <div className="morry-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-5xl mx-auto">
            
            {/* Left: Visual Graphic */}
            <div className="flex-1 w-full flex justify-center items-center relative">
              <div 
                className="w-64 h-64 md:w-80 md:h-80 relative flex items-center justify-center rounded-full"
                style={{ background: 'var(--morry-surface-high)' }}
              >
                {/* Abstract graphic using emojis to mimic the fun vibe */}
                <span className="absolute text-7xl transform -rotate-12 -translate-x-8 -translate-y-8 drop-shadow-2xl">🧸</span>
                <span className="absolute text-8xl transform rotate-12 translate-x-10 translate-y-6 drop-shadow-2xl z-10">🎨</span>
                <span className="absolute text-6xl transform rotate-45 -translate-x-12 translate-y-12 drop-shadow-2xl">🧩</span>
                <span className="absolute text-5xl transform -rotate-12 translate-x-16 -translate-y-10 drop-shadow-2xl">🪁</span>
              </div>
            </div>

            {/* Right: Content & Form */}
            <div className="flex-1 w-full flex flex-col items-start text-left">
              <h2
                className="font-extrabold mb-4 leading-tight"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  color: 'var(--morry-on-surface)'
                }}
              >
                {t('home.ctaTitle', 'Ready to make their day? 🎉')}
              </h2>
              <p 
                className="mb-8 text-lg"
                style={{ color: 'var(--morry-on-surface-variant)' }}
              >
                {t('home.ctaSubtitle', 'Browse our full collection and find the perfect gift for your little one. Join our newsletter for updates!')}
              </p>
              
              {/* Inline Input + Button mimicking the structure */}
              <div 
                className="flex w-full max-w-md items-center p-1.5 rounded-full shadow-lg"
                style={{ background: 'var(--morry-surface-container)' }}
              >
                <input 
                  type="email" 
                  placeholder={t('home.ctaPlaceholder', 'Your email')}
                  className="flex-1 bg-transparent border-none outline-none px-5 text-sm md:text-base"
                  style={{ color: 'var(--morry-on-surface)' }}
                />
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-base transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
                  style={{ background: 'var(--morry-primary)', color: 'white' }}
                >
                  {t('home.ctaButton', 'Subscribe')}
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
