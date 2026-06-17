import { useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { generateOrderNumber } from '@/lib/utils'

/**
 * Hook for submitting an order and fetching admin order data.
 */
export function useOrders() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  /**
   * Place a new order.
   * @param {object} orderData
   * @returns {Promise<{ order: object | null, error: string | null }>}
   */
  const placeOrder = useCallback(async (orderData) => {
    setLoading(true)
    setError(null)
    try {
      const orderNumber = generateOrderNumber()
      const { data, error: supaErr } = await supabase
        .from('orders')
        .insert([{ ...orderData, order_number: orderNumber }])
        .select()
        .single()

      if (supaErr) throw supaErr
      setLoading(false)
      return { order: data, error: null }
    } catch (err) {
      setLoading(false)
      setError(err.message)
      return { order: null, error: err.message }
    }
  }, [])

  return { placeOrder, loading, error }
}

/**
 * Admin hook: fetch all orders with optional status filter.
 */
export function useAdminOrders(statusFilter = '') {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      let query = supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      if (statusFilter) {
        query = query.eq('status', statusFilter)
      }

      const { data, error: supaErr } = await query
      if (supaErr) throw supaErr
      setOrders(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [statusFilter])

  const updateOrderStatus = useCallback(async (orderId, status, notes = '') => {
    try {
      const { error: supaErr } = await supabase
        .from('orders')
        .update({ status, ...(notes ? { notes } : {}) })
        .eq('id', orderId)
      if (supaErr) throw supaErr
      // Refresh local state
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status, notes: notes || o.notes } : o))
      )
      return { error: null }
    } catch (err) {
      return { error: err.message }
    }
  }, [])

  return { orders, loading, error, fetchOrders, updateOrderStatus }
}
