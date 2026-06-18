import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/clerk-react'
import { supabase } from '@/lib/supabase'

/**
 * Hook to fetch all orders belonging to the signed-in user.
 * Orders are linked via clerk_user_id stored at checkout time.
 */
export function useMyOrders() {
  const { isSignedIn, user } = useUser()
  const userId = user?.id ?? null

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchOrders = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    setError(null)
    try {
      const { data, error: supaErr } = await supabase
        .from('orders')
        .select('*')
        .eq('clerk_user_id', userId)
        .order('created_at', { ascending: false })

      if (supaErr) throw supaErr
      setOrders(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    if (isSignedIn && userId) {
      fetchOrders()
    } else {
      setOrders([])
    }
  }, [isSignedIn, userId, fetchOrders])

  return { orders, loading, error, refetch: fetchOrders, isSignedIn: !!isSignedIn }
}
