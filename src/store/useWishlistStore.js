import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      // ── Actions ─────────────────────────────────────────────
      addItem: (product) => {
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id)
          if (existing) return state
          return { items: [...state.items, product] }
        })
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }))
      },

      toggleItem: (product) => {
        const state = get()
        const existing = state.items.find((i) => i.id === product.id)
        if (existing) {
          state.removeItem(product.id)
        } else {
          state.addItem(product)
        }
      },

      clearWishlist: () => set({ items: [] }),

      isInWishlist: (productId) => {
        return get().items.some((i) => i.id === productId)
      },
    }),
    {
      name: 'morry-wishlist',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
