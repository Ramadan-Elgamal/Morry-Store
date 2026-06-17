import { Link } from 'react-router-dom'
import { Heart, Globe, MessageCircle } from 'lucide-react'

export default function Footer() {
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
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold"
                style={{ background: 'var(--color-primary)' }}
              >
                M
              </div>
              <span
                className="font-extrabold text-lg"
                style={{ color: 'var(--color-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Morry
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              Thoughtfully curated games that spark imagination, build skills,
              and create memories — delivered to your door.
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
              Shop
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'All Games', to: '/shop' },
                { label: 'Puzzles', to: '/shop?category=puzzle' },
                { label: 'Building Blocks', to: '/shop?category=blocks' },
                { label: 'Memory Cards', to: '/shop?category=memory' },
                { label: 'Coloring Kits', to: '/shop?category=coloring' },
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
              Info
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'About Morry', to: '/#about' },
                { label: 'Shipping Info', to: '/#shipping' },
                { label: 'Returns', to: '/#returns' },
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
            © {new Date().getFullYear()} Morry Store. All rights reserved.
          </p>
          <p
            className="text-xs flex items-center gap-1"
            style={{ color: 'var(--color-on-surface-variant)' }}
          >
            Made with <Heart size={12} className="text-[var(--color-primary)]" fill="currentColor" /> for little explorers
          </p>
        </div>
      </div>
    </footer>
  )
}
