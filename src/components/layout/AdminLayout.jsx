import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useClerk, useUser } from '@clerk/clerk-react'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  Store,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingBag },
]

export default function AdminLayout() {
  const { signOut } = useClerk()
  const { user } = useUser()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--morry-surface)' }}>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-40 flex flex-col transition-transform duration-300
          ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0 md:static md:h-screen`}
        style={{
          background: 'var(--morry-surface-lowest)',
          borderRight: '1px solid var(--morry-outline-variant)',
        }}
      >
        {/* Logo */}
        <div
          className="h-16 flex items-center gap-3 px-6 border-b"
          style={{ borderColor: 'var(--morry-outline-variant)' }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold"
            style={{ background: 'var(--morry-primary)' }}
          >
            M
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Morry Admin</p>
            <p className="text-xs" style={{ color: 'var(--morry-on-surface-variant)' }}>Store Manager</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'hover:bg-[var(--morry-surface-container)]'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'var(--morry-primary)' : 'transparent',
                color: isActive ? '#fff' : 'var(--morry-on-surface)',
              })}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User + Sign Out */}
        <div
          className="p-4 border-t"
          style={{ borderColor: 'var(--morry-outline-variant)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ background: 'var(--morry-secondary)' }}
            >
              {user?.firstName?.[0] || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate" style={{ color: 'var(--morry-on-surface)' }}>
                {user?.fullName || 'Admin'}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--morry-on-surface-variant)' }}>
                {user?.primaryEmailAddress?.emailAddress}
              </p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors hover:bg-red-50 hover:text-red-600"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="h-16 flex items-center gap-4 px-6 border-b sticky top-0 z-20"
          style={{
            background: 'var(--morry-surface-lowest)',
            borderColor: 'var(--morry-outline-variant)',
          }}
        >
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--morry-surface-container)]"
            onClick={() => setSidebarOpen((o) => !o)}
          >
            <Menu size={20} style={{ color: 'var(--morry-on-surface)' }} />
          </button>
          <NavLink
            to="/"
            className="ml-auto flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-[var(--morry-primary)]"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            <Store size={14} />
            View Store
            <ChevronRight size={13} />
          </NavLink>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
