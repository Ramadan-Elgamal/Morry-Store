import { useEffect } from 'react'
import { useProductStore } from '@/store/useProductStore'

/**
 * Hook to fetch and subscribe to the filtered product list.
 * Automatically fetches on mount if products are not yet loaded.
 */
export function useProducts() {
  const {
    products,
    loading,
    error,
    filters,
    filteredProducts,
    fetchProducts,
    setFilter,
    clearFilters,
  } = useProductStore()

  useEffect(() => {
    if (products.length === 0 && !loading) {
      fetchProducts()
    }
  }, [])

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
  const { products, loading, fetchProducts } = useProductStore()

  useEffect(() => {
    if (products.length === 0 && !loading) {
      fetchProducts()
    }
  }, [])

  const product = products.find((p) => p.slug === slug) || null

  return { product, loading }
}
