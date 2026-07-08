import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'

// Layouts
import StorefrontLayout from '@/components/layout/StorefrontLayout'
import AdminLayout from '@/components/layout/AdminLayout'

// Storefront pages
import HomePage from '@/pages/storefront/HomePage'
import ShopPage from '@/pages/storefront/ShopPage'
import ProductDetailPage from '@/pages/storefront/ProductDetailPage'
import CartPage from '@/pages/storefront/CartPage'
import CheckoutPage from '@/pages/storefront/CheckoutPage'
import OrderConfirmedPage from '@/pages/storefront/OrderConfirmedPage'
import ProfilePage from '@/pages/storefront/ProfilePage'
import OrderTrackingPage from '@/pages/storefront/OrderTrackingPage'
import MyOrdersPage from '@/pages/storefront/MyOrdersPage'
import AboutPage from '@/pages/storefront/AboutPage'
import ShippingPage from '@/pages/storefront/ShippingPage'
import ReturnsPage from '@/pages/storefront/ReturnsPage'
import WishlistPage from '@/pages/storefront/WishlistPage'
import NotFoundPage from '@/pages/storefront/NotFoundPage'

// Admin pages
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import AdminProductsPage from '@/pages/admin/AdminProductsPage'
import AdminProductFormPage from '@/pages/admin/AdminProductFormPage'
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage'
import AdminOrderDetailPage from '@/pages/admin/AdminOrderDetailPage'

const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

function AdminRoute({ children }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}

export default function App() {
  return (
    <ClerkProvider publishableKey={clerkKey}>
      <BrowserRouter>
        <Routes>
          {/* ── Storefront ─────────────────────────────────── */}
          <Route element={<StorefrontLayout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="shop/:slug" element={<ProductDetailPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order-confirmed/:id" element={<OrderConfirmedPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="track-order" element={<OrderTrackingPage />} />
            <Route path="my-orders" element={<MyOrdersPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="shipping" element={<ShippingPage />} />
            <Route path="returns" element={<ReturnsPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            
            {/* ── Storefront 404 Fallback ──────────────────── */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ── Admin ──────────────────────────────────────── */}
          <Route
            path="admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="products/new" element={<AdminProductFormPage />} />
            <Route path="products/:id" element={<AdminProductFormPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="orders/:id" element={<AdminOrderDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ClerkProvider>
  )
}
