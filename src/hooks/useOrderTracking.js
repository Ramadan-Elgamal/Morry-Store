import { useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'

/**
 * Hook to track a customer's order by order_number + customer_phone.
 * No authentication required.
 */
export function useOrderTracking() {
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  /**
   * Look up an order by number and phone.
   * @param {string} orderNumber  e.g. "MRY-12345"
   * @param {string} phone        e.g. "01012345678"
   */
  const trackOrder = useCallback(async (orderNumber, phone) => {
    setLoading(true)
    setError(null)
    setOrder(null)

    try {
      const { data, error: supaErr } = await supabase
        .from('orders')
        .select('*')
        .ilike('order_number', orderNumber.trim())
        .eq('customer_phone', phone.trim())
        .single()

      if (supaErr) {
        if (supaErr.code === 'PGRST116') {
          // No rows found
          setError('No order found with that number and phone. Please check and try again.')
        } else {
          throw supaErr
        }
        return
      }

      setOrder(data)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setOrder(null)
    setError(null)
  }, [])

  return { order, loading, error, trackOrder, reset }
}
