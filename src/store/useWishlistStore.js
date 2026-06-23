import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

export const useWishlistStore = create((set, get) => ({
  items: [],
  loading: false,
  initializedUserId: null,

  fetchWishlist: async (clerkUserId, allProducts) => {
    if (!clerkUserId) {
      set({ items: [], initializedUserId: null })
      return
    }
    if (get().initializedUserId === clerkUserId) return // Already fetched

    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('user_wishlists')
        .select('product_id')
        .eq('clerk_user_id', clerkUserId)

      if (error) throw error

      if (data) {
        const wishlistedProductIds = new Set(data.map((d) => d.product_id))
        const wishlistedProducts = allProducts.filter((p) => wishlistedProductIds.has(p.id))
        set({ items: wishlistedProducts, initializedUserId: clerkUserId, loading: false })
      }
    } catch (err) {
      console.error('Error fetching wishlist:', err)
      set({ loading: false })
    }
  },

  toggleItem: async (product, clerkUserId) => {
    if (!clerkUserId) return false // Cannot toggle if not logged in

    const state = get()
    const isWished = state.items.some((i) => i.id === product.id)

    // Optimistic UI update
    if (isWished) {
      set({ items: state.items.filter((i) => i.id !== product.id) })
      await supabase
        .from('user_wishlists')
        .delete()
        .match({ clerk_user_id: clerkUserId, product_id: product.id })
    } else {
      set({ items: [...state.items, product] })
      await supabase
        .from('user_wishlists')
        .insert({ clerk_user_id: clerkUserId, product_id: product.id })
    }
    return true
  },

  clearWishlist: async (clerkUserId) => {
    if (!clerkUserId) {
      set({ items: [], initializedUserId: null })
      return
    }
    set({ items: [] })
    await supabase.from('user_wishlists').delete().eq('clerk_user_id', clerkUserId)
  },

  isInWishlist: (productId) => {
    return get().items.some((i) => i.id === productId)
  },
}))
