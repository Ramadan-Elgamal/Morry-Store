import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { formatPrice, CATEGORY_LABELS } from '@/lib/utils'
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Search } from 'lucide-react'

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  async function toggleActive(product) {
    await supabase.from('products').update({ is_active: !product.is_active }).eq('id', product.id)
    setProducts((prev) => prev.map((p) => p.id === product.id ? { ...p, is_active: !p.is_active } : p))
  }

  async function deleteProduct(id) {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    const productToDelete = products.find((p) => p.id === id)
    if (productToDelete?.images?.length) {
      try {
        const fileNames = productToDelete.images
          .filter((url) => url && url.includes('/product-images/'))
          .map((url) => decodeURIComponent(url.split('/product-images/')[1]?.split('?')[0] || ''))
          .filter(Boolean)
        if (fileNames.length > 0) {
          await supabase.storage.from('product-images').remove(fileNames)
        }
      } catch (err) {
        console.warn('Failed to clean up product images from storage:', err)
      }
    }
    await supabase.from('products').delete().eq('id', id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const filtered = products.filter(
    (p) =>
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Products</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--morry-on-surface-variant)' }}>{products.length} total products</p>
        </div>
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-transform hover:scale-105 active:scale-95"
          style={{ background: 'var(--morry-primary)' }}
        >
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--morry-on-surface-variant)' }} />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2"
          style={{
            background: 'var(--morry-surface-lowest)',
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
            focusRingColor: 'var(--morry-primary-container)',
          }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--morry-surface-lowest)', boxShadow: 'var(--morry-shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--morry-surface-container)', borderBottom: '1px solid var(--morry-outline-variant)' }}>
                {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--morry-outline-variant)' }}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-6 py-4">
                          <div className="h-4 rounded animate-pulse" style={{ width: '80%', background: 'var(--morry-surface-container)' }} />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((product) => (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-[var(--morry-surface-container)]"
                      style={{ borderBottom: '1px solid var(--morry-outline-variant)' }}
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{product.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--morry-on-surface-variant)' }}>{product.slug}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className="px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{ background: 'var(--morry-secondary-container)', color: 'var(--morry-on-secondary-container)' }}
                        >
                          {CATEGORY_LABELS[product.category] || product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold" style={{ color: 'var(--morry-primary)' }}>
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-6 py-4" style={{ color: product.stock_quantity < 5 ? '#ba1a1a' : 'var(--morry-on-surface)' }}>
                        {product.stock_quantity}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            product.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {product.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/products/${product.id}`}
                            className="p-1.5 rounded-lg transition-colors hover:bg-[var(--morry-surface-container)]"
                            title="Edit"
                          >
                            <Pencil size={15} style={{ color: 'var(--morry-on-surface-variant)' }} />
                          </Link>
                          <button
                            onClick={() => toggleActive(product)}
                            className="p-1.5 rounded-lg transition-colors hover:bg-[var(--morry-surface-container)]"
                            title={product.is_active ? 'Deactivate' : 'Activate'}
                          >
                            {product.is_active
                              ? <ToggleRight size={15} style={{ color: 'var(--morry-secondary)' }} />
                              : <ToggleLeft size={15} style={{ color: 'var(--morry-on-surface-variant)' }} />}
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-1.5 rounded-lg transition-colors hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 size={15} style={{ color: '#ba1a1a' }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
