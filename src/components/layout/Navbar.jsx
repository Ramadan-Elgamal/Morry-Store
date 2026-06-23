import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBag, Menu, X, User, Package, Heart, Globe } from 'lucide-react'
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/clerk-react'
import { useTranslation } from 'react-i18next'
import { useCartStore } from '@/store/useCartStore'
import { useWishlistStore } from '@/store/useWishlistStore'
import { useProducts } from '@/hooks/useProducts'
import CartDrawer from '@/components/cart/CartDrawer'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  const items = useCartStore((s) => s.items)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  
  const wishlistItems = useWishlistStore((s) => s.items)
  const wishlistCount = wishlistItems.length

  const { user, isLoaded, isSignedIn } = useUser()
  const isAdmin = user?.publicMetadata?.role === 'admin'
  const fetchWishlist = useWishlistStore((s) => s.fetchWishlist)
  const clearWishlistLocal = useWishlistStore((s) => s.clearWishlist)
  const { allProducts } = useProducts()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isLoaded && isSignedIn && user?.id && allProducts.length > 0) {
      fetchWishlist(user.id, allProducts)
    } else if (isLoaded && !isSignedIn) {
      clearWishlistLocal(null)
    }
  }, [isLoaded, isSignedIn, user?.id, allProducts.length, fetchWishlist, clearWishlistLocal])

  const navLinks = [
    { label: t('navbar.shop'), to: '/shop' },
    ...(!isAdmin ? [
      { label: t('navbar.puzzles'), to: '/shop?category=puzzle' },
      { label: t('navbar.trackOrder'), to: '/track-order' }
    ] : [
      { label: t('navbar.adminDashboard'), to: '/admin' }
    ]),
    { label: t('navbar.about'), to: '/about' },
  ]

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img 
              src="/logo.png" 
              alt="Morry Logo" 
              className="h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--color-on-surface)] hover:text-[var(--color-primary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              aria-label={t('navbar.language')}
              className="relative p-2 rounded-xl transition-all duration-200 hover:bg-[var(--color-surface-container)] hover:scale-110 active:scale-95 flex items-center gap-1 text-sm font-bold uppercase"
              style={{ color: 'var(--color-on-surface)' }}
            >
              <Globe size={20} strokeWidth={2} />
              <span className="hidden sm:inline">{i18n.language === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <SignedOut>
              <div className="hidden md:flex items-center gap-2 mr-2">
                <SignInButton mode="modal">
                  <button className="text-sm font-semibold transition-colors px-3 py-2" style={{ color: 'var(--color-on-surface)' }}>
                    {t('navbar.login')}
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button 
                    className="text-sm font-semibold text-white px-4 py-2 rounded-xl transition-transform hover:scale-105"
                    style={{ background: 'var(--color-primary)' }}
                  >
                    {t('navbar.register')}
                  </button>
                </SignUpButton>
              </div>
            </SignedOut>
            <SignedIn>
              <div className="hidden md:flex items-center gap-2 mr-2">
                {!isAdmin && (
                  <NavLink
                    to="/my-orders"
                    className={({ isActive }) =>
                      `flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 px-3 py-2 rounded-xl ${
                        isActive
                          ? 'text-[var(--color-primary)] bg-[var(--morry-surface-container)]'
                          : 'text-[var(--color-on-surface)] hover:text-[var(--color-primary)] hover:bg-[var(--morry-surface-container)]'
                      }`
                    }
                  >
                    <Package size={15} /> {t('navbar.myOrders')}
                  </NavLink>
                )}
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 px-3 py-2 rounded-xl ${
                      isActive
                        ? 'text-[var(--color-primary)] bg-[var(--morry-surface-container)]'
                        : 'text-[var(--color-on-surface)] hover:text-[var(--color-primary)] hover:bg-[var(--morry-surface-container)]'
                    }`
                  }
                >
                  <User size={15} /> {t('navbar.myProfile')}
                </NavLink>
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>

            <Link
              to="/wishlist"
              id="wishlist-button"
              aria-label="View wishlist"
              className="relative p-2 rounded-xl transition-all duration-200 hover:bg-[var(--color-surface-container)] hover:scale-110 active:scale-95"
            >
              <Heart
                size={22}
                strokeWidth={2}
                style={{ color: 'var(--color-on-surface)' }}
              />
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-bounce"
                  style={{ background: '#ef4444' }}
                >
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            <button
              id="cart-button"
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping cart"
              className="relative p-2 rounded-xl transition-all duration-200 hover:bg-[var(--color-surface-container)] hover:scale-110 active:scale-95"
            >
              <ShoppingBag
                size={22}
                strokeWidth={2}
                style={{ color: 'var(--color-on-surface)' }}
              />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-bounce"
                  style={{ background: 'var(--color-primary)' }}
                >
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              id="mobile-menu-button"
              className="md:hidden p-2 rounded-xl transition-colors hover:bg-[var(--color-surface-container)]"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle mobile menu"
            >
              {menuOpen ? (
                <X size={22} style={{ color: 'var(--color-on-surface)' }} />
              ) : (
                <Menu size={22} style={{ color: 'var(--color-on-surface)' }} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="md:hidden border-t px-4 py-4 flex flex-col gap-4"
            style={{
              background: 'var(--color-surface-container-lowest)',
              borderColor: 'var(--color-outline-variant)',
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold py-1 transition-colors hover:text-[var(--color-primary)]"
                style={{ color: 'var(--color-on-surface)' }}
              >
                {link.label}
              </NavLink>
            ))}

            <SignedOut>
              <div className="flex flex-col gap-2 mt-2 pt-4 border-t" style={{ borderColor: 'var(--color-outline-variant)' }}>
                <SignInButton mode="modal">
                  <button className="text-sm font-semibold text-left py-1 transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-on-surface)' }}>
                    {t('navbar.login')}
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="text-sm font-semibold text-left py-1 transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-on-surface)' }}>
                    {t('navbar.register')}
                  </button>
                </SignUpButton>
              </div>
            </SignedOut>
            <SignedIn>
              <div className="flex flex-col gap-2 mt-2 pt-4 border-t" style={{ borderColor: 'var(--color-outline-variant)' }}>
                {!isAdmin && (
                  <NavLink
                    to="/my-orders"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-sm font-semibold py-1 transition-colors hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-on-surface)' }}
                  >
                    <Package size={14} /> {t('navbar.myOrders')}
                  </NavLink>
                )}
                <NavLink
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-semibold py-1 transition-colors hover:text-[var(--color-primary)]"
                  style={{ color: 'var(--color-on-surface)' }}
                >
                  <User size={14} /> {t('navbar.myProfile')}
                </NavLink>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-on-surface)' }}>{t('navbar.myAccount')}</span>
                  <UserButton afterSignOutUrl="/" />
                </div>
              </div>
            </SignedIn>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
