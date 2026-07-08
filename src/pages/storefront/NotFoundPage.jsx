import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Home, Search, Sparkles, MessageCircle, HelpCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

const QUICK_CATEGORIES = [
  { slug: 'puzzle', label: 'Puzzles', emoji: '🧩', desc: 'Spatial reasoning & focus' },
  { slug: 'blocks', label: 'Building Blocks', emoji: '🧱', desc: 'Creative STEM exploration' },
  { slug: 'memory', label: 'Memory Cards', emoji: '🃏', desc: 'Concentration & recall' },
  { slug: 'coloring', label: 'Coloring Kits', emoji: '🎨', desc: 'Artistic expression' },
]

export default function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="morry-container py-16 sm:py-24 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        
        {/* ── Main Sanctuary Card ──────────────────────────────── */}
        <div
          className="rounded-3xl p-8 sm:p-14 lg:p-16 border text-center relative overflow-hidden shadow-sm"
          style={{
            background: 'var(--morry-surface-lowest, #ffffff)',
            borderColor: 'var(--morry-outline-variant)',
          }}
        >
          {/* Decorative ambient background motifs (accessible & non-cluttering) */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none opacity-40 blur-2xl" style={{ background: 'var(--morry-primary-container)' }} aria-hidden="true" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full pointer-events-none opacity-40 blur-2xl" style={{ background: 'var(--morry-secondary-container)' }} aria-hidden="true" />

          {/* ── Visual Centerpiece: The Missing Piece ── */}
          <div className="relative inline-block mb-8">
            <div
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl flex items-center justify-center mx-auto shadow-md border card-lift"
              style={{
                background: 'color-mix(in srgb, var(--morry-primary-container) 35%, var(--morry-surface-lowest, #ffffff))',
                borderColor: 'var(--morry-outline-variant)',
              }}
            >
              <span className="text-6xl sm:text-7xl select-none animate-pulse" role="img" aria-label="Missing puzzle piece">
                🧩
              </span>
            </div>
            
            {/* 404 Floating Badge */}
            <span
              className="absolute -bottom-3 -right-3 px-3.5 py-1 rounded-full text-xs font-mono font-black tracking-widest uppercase border shadow-sm"
              style={{
                background: 'var(--morry-secondary)',
                color: 'var(--morry-on-secondary)',
                borderColor: 'var(--morry-outline-variant)',
              }}
            >
              404 Error
            </span>
          </div>

          {/* ── Copy & Messaging ── */}
          <div className="max-w-xl mx-auto space-y-3 mb-10">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
              style={{
                color: 'var(--morry-on-surface)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}
            >
              {t('notfound.title', 'Lost in the Toybox?')}
            </h1>
            <p
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--morry-on-surface-variant)' }}
            >
              {t(
                'notfound.subtitle',
                "It looks like this piece is missing from our puzzle. The page you are looking for might have been moved, renamed, or temporarily discontinued."
              )}
            </p>
          </div>

          {/* ── Primary & Secondary Actions ── */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-12 px-7 rounded-2xl font-bold text-sm sm:text-base btn-bounce shadow-md"
            >
              <Link to="/shop" className="inline-flex items-center justify-center gap-2">
                <span>{t('notfound.exploreShop', 'Explore Curated Catalog')}</span>
                <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-12 px-6 rounded-2xl font-bold text-sm sm:text-base"
            >
              <Link to="/" className="inline-flex items-center justify-center gap-2">
                <Home size={16} />
                <span>{t('notfound.goHome', 'Return to Homepage')}</span>
              </Link>
            </Button>
          </div>

          {/* ── Quick Jump Section ── */}
          <div className="pt-10 border-t text-left" style={{ borderColor: 'var(--morry-outline-variant)' }}>
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--morry-on-surface-variant)' }}
              >
                <Sparkles size={14} style={{ color: 'var(--morry-primary)' }} />
                <span>{t('notfound.popularCategories', 'Or Jump Directly to Our Favorites')}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {QUICK_CATEGORIES.map(({ slug, label, emoji, desc }) => (
                <Link
                  key={slug}
                  to={`/shop?category=${slug}`}
                  className="group p-4 rounded-2xl border transition-all duration-200 hover:border-[var(--morry-primary)] flex items-center gap-3.5"
                  style={{
                    background: 'var(--morry-surface-container)',
                    borderColor: 'var(--morry-outline-variant)',
                  }}
                >
                  <span className="text-3xl shrink-0 group-hover:scale-110 transition-transform">{emoji}</span>
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate group-hover:text-[var(--morry-primary)] transition-colors" style={{ color: 'var(--morry-on-surface)' }}>
                      {t(`home.category.${slug}.label`, label)}
                    </p>
                    <p className="text-xs truncate" style={{ color: 'var(--morry-on-surface-variant)' }}>
                      {desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ── Help / Back Navigation Footer ── */}
          <div className="mt-8 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold border-t" style={{ borderColor: 'var(--morry-outline-variant)', color: 'var(--morry-on-surface-variant)' }}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 hover:text-[var(--morry-primary)] transition-colors"
            >
              <ArrowLeft size={14} className="rtl:rotate-180" />
              <span>{t('notfound.goBack', 'Go back to previous page')}</span>
            </button>

            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 hover:text-[var(--morry-secondary)] transition-colors"
            >
              <HelpCircle size={14} />
              <span>{t('notfound.needHelp', 'Need assistance? Contact our team')}</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
