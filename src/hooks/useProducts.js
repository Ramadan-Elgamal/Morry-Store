import { useEffect } from 'react'
import { useProductStore } from '@/store/useProductStore'

/**
 * Hook to fetch and subscribe to the filtered product list.
 * Automatically fetches on mount if products are not yet loaded.
 *
 * FIX: filteredProducts is computed here as a reactive selector,
 * NOT stored as a JS getter inside Zustand (those get stripped by Object.assign).
 */
export function useProducts() {
  const products = useProductStore((s) => s.products)
  const loading = useProductStore((s) => s.loading)
  const error = useProductStore((s) => s.error)
  const filters = useProductStore((s) => s.filters)
  const fetchProducts = useProductStore((s) => s.fetchProducts)
  const setFilter = useProductStore((s) => s.setFilter)
  const clearFilters = useProductStore((s) => s.clearFilters)

  useEffect(() => {
    if (products.length === 0 && !loading) {
      fetchProducts()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Compute filtered list reactively here in the hook (not in the store)
  const filteredProducts = products.filter((p) => {
    const matchCategory = !filters.category || p.category === filters.category
    const matchAge = !filters.ageRange || p.age_range === filters.ageRange
    const matchSearch =
      !filters.search ||
      p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.description?.toLowerCase().includes(filters.search.toLowerCase())
    return matchCategory && matchAge && matchSearch
  })

  return {
    products: filteredProducts,
    allProducts: products,
    loading,
    error,
    filters,
    setFilter,
    clearFilters,
    refetch: fetchProducts,
  }
}

/**
 * Hook to fetch a single product by slug.
 */
export function useProduct(slug) {
  const products = useProductStore((s) => s.products)
  const loading = useProductStore((s) => s.loading)
  const fetchProducts = useProductStore((s) => s.fetchProducts)

  useEffect(() => {
    if (products.length === 0 && !loading) {
      fetchProducts()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const product = products.find((p) => p.slug === slug) || null

  return { product, loading }
}
