import { Link } from 'react-router-dom'
import { Heart, Globe, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer
      className="border-t mt-24"
      style={{
        background: 'var(--color-surface-container-lowest)',
        borderColor: 'var(--color-outline-variant)',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <img 
                src="/logo.png" 
                alt="Morry Logo" 
                className="h-10 w-auto object-contain" 
              />
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              {t('footer.brandDesc', 'Thoughtfully curated games that spark imagination, build skills, and create memories — delivered to your door.')}
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="#"
                aria-label="Social"
                className="p-2 rounded-lg transition-colors hover:bg-[var(--morry-surface-container)]"
                style={{ color: 'var(--morry-on-surface-variant)' }}
              >
                <Globe size={18} />
              </a>
              <a
                href="#"
                aria-label="Message"
                className="p-2 rounded-lg transition-colors hover:bg-[var(--morry-surface-container)]"
                style={{ color: 'var(--morry-on-surface-variant)' }}
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3
              className="font-bold text-sm mb-4 uppercase tracking-widest"
              style={{ color: 'var(--color-on-surface)', letterSpacing: '0.08em' }}
            >
              {t('footer.shop', 'Shop')}
            </h3>
            <ul className="space-y-2">
              {[
                { label: t('footer.allGames', 'All Games'), to: '/shop' },
                { label: t('home.category.puzzle.label', 'Puzzles'), to: '/shop?category=puzzle' },
                { label: t('home.category.blocks.label', 'Building Blocks'), to: '/shop?category=blocks' },
                { label: t('home.category.memory.label', 'Memory Cards'), to: '/shop?category=memory' },
                { label: t('home.category.coloring.label', 'Coloring Kits'), to: '/shop?category=coloring' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-on-surface-variant)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="font-bold text-sm mb-4 uppercase tracking-widest"
              style={{ color: 'var(--color-on-surface)', letterSpacing: '0.08em' }}
            >
              {t('footer.info', 'Info')}
            </h3>
            <ul className="space-y-2">
              {[
                { label: t('footer.about', 'About Morry'), to: '/about' },
                { label: t('footer.shipping', 'Shipping Info'), to: '/shipping' },
                { label: t('footer.returns', 'Returns'), to: '/returns' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-on-surface-variant)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="border-t mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderColor: 'var(--color-outline-variant)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            © {new Date().getFullYear()} {t('footer.rights', 'Morry Store. All rights reserved.')}
          </p>
          <p
            className="text-xs flex items-center gap-1"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            {t('footer.madeWith', 'Made with')} <Heart size={12} className="text-[var(--color-primary)]" fill="currentColor" /> {t('footer.forExplorers', 'for little explorers')}
          </p>
        </div>
      </div>
    </footer>
  )
}
