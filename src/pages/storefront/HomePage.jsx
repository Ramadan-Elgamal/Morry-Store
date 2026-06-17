import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Star, Sparkles } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import ProductCard from '@/components/product/ProductCard'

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
  const { products, loading } = useProducts()
  const featured = products.filter((p) => p.is_featured).slice(0, 4)

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, var(--morry-primary-container), transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, var(--morry-secondary-container), transparent 70%)' }}
          />
          {/* Floating emojis */}
          {['🧩', '🎨', '🧱', '🃏', '⭐', '🌈'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-3xl select-none animate-bounce"
              style={{
                top: `${15 + i * 13}%`,
                right: `${5 + (i % 3) * 8}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: '3s',
                opacity: 0.6,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <div className="morry-container relative z-10 py-20">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in"
              style={{
                background: 'var(--morry-secondary-container)',
                color: 'var(--morry-on-secondary-container)',
              }}
            >
              <Sparkles size={14} />
              Premium kids' games, delivered to your home
            </div>

            <h1
              className="font-extrabold leading-tight mb-6 animate-fade-in-up"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                color: 'var(--morry-on-surface)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                letterSpacing: '-0.02em',
                animationDelay: '0.1s',
              }}
            >
              Games that make<br />
              <span style={{ color: 'var(--morry-primary)' }}>little minds</span> grow.
            </h1>

            <p
              className="text-lg leading-relaxed mb-8 max-w-xl animate-fade-in-up"
              style={{
                color: 'var(--morry-on-surface-variant)',
                animationDelay: '0.2s',
              }}
            >
              Thoughtfully curated puzzles, building blocks, and creative kits
              for kids aged 1–10. Because the best toy is one that teaches while it plays.
            </p>

            <div
              className="flex flex-wrap gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Link
                id="hero-shop-btn"
                to="/shop"
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-bold text-base transition-all hover:scale-105 active:scale-95 btn-bounce morry-shadow-md"
                style={{ background: 'var(--morry-primary)' }}
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <a
                href="#categories"
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-base transition-all hover:scale-105 border"
                style={{
                  color: 'var(--morry-secondary)',
                  borderColor: 'var(--morry-outline-variant)',
                  background: 'var(--morry-surface-lowest)',
                }}
              >
                Browse Categories
              </a>
            </div>
          </div>
        </div>
      </section>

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
            What do they love?
          </h2>
          <p style={{ color: 'var(--morry-on-surface-variant)' }}>
            Find the perfect game for every kind of young explorer.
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
                  {label}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: 'var(--morry-on-surface-variant)' }}
                >
                  {desc}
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
                ⭐ Featured Picks
              </h2>
              <p className="mt-2" style={{ color: 'var(--morry-on-surface-variant)' }}>
                Hand-picked by our team for maximum fun and learning.
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--morry-primary)]"
              style={{ color: 'var(--morry-on-surface-variant)' }}
            >
              View all <ArrowRight size={14} />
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
              View all products <ArrowRight size={14} />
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
            Why Morry?
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            We believe that play is the most powerful tool for childhood development.
            Every product we carry is chosen with care.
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
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <section
        className="py-20"
        style={{
          background: `linear-gradient(135deg, var(--morry-primary) 0%, var(--morry-secondary) 100%)`,
        }}
      >
        <div className="morry-container text-center">
          <h2
            className="font-extrabold text-white mb-4"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            Ready to make their day? 🎉
          </h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">
            Browse our full collection and find the perfect gift for your little one.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all hover:scale-105 active:scale-95"
            style={{ background: 'var(--morry-surface-lowest)', color: 'var(--morry-primary)' }}
          >
            Shop All Games <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
