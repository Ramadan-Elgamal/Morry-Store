import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

export const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  filters: {
    category: '',
    ageRange: '',
    search: '',
  },

  // ── Actions ───────────────────────────────────────────────
  fetchProducts: async () => {
    set({ loading: true, error: null })
    try {
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      const { data, error } = await query
      if (error) throw error
      set({ products: data || [], loading: false })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },

  fetchAllProducts: async () => {
    // Admin version — fetches all products regardless of is_active
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      set({ products: data || [], loading: false })
    } catch (err) {
      set({ error: err.message, loading: false })
    }
  },

  setFilter: (key, value) => {
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    }))
  },

  clearFilters: () => {
    set({ filters: { category: '', ageRange: '', search: '' } })
  },

  // ── Derived ──────────────────────────────────────────────
  get filteredProducts() {
    const { products, filters } = get()
    return products.filter((p) => {
      const matchCategory = !filters.category || p.category === filters.category
      const matchAge = !filters.ageRange || p.age_range === filters.ageRange
      const matchSearch =
        !filters.search ||
        p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description?.toLowerCase().includes(filters.search.toLowerCase())
      return matchCategory && matchAge && matchSearch
    })
  },
}))
