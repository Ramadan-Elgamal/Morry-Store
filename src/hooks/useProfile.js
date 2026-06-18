import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/clerk-react'
import { supabase } from '@/lib/supabase'

/**
 * Hook to read and persist a customer's shipping profile from Supabase.
 * Keyed by Clerk user ID so data syncs across devices.
 */
export function useProfile() {
  const { isSignedIn, user } = useUser()
  const userId = user?.id ?? null

  const [profile, setProfile] = useState({
    customerName: '',
    customerPhone: '',
    shippingAddress: '',
  })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)

  // Fetch profile from Supabase when user is known
  const fetchProfile = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    setError(null)
    try {
      const { data, error: supaErr } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('clerk_user_id', userId)
        .single()

      if (supaErr && supaErr.code !== 'PGRST116') {
        // PGRST116 = no rows found — not an error, just a new user
        throw supaErr
      }

      if (data) {
        setProfile({
          customerName: data.customer_name || '',
          customerPhone: data.customer_phone || '',
          shippingAddress: data.shipping_address || '',
        })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    if (isSignedIn && userId) {
      fetchProfile()
    } else {
      // Reset profile when signed out
      setProfile({ customerName: '', customerPhone: '', shippingAddress: '' })
    }
  }, [isSignedIn, userId, fetchProfile])

  /**
   * Save / upsert the profile to Supabase.
   * @param {{ customerName: string, customerPhone: string, shippingAddress: string }} data
   */
  const saveProfile = useCallback(
    async (data) => {
      if (!userId) return { error: 'Not signed in' }
      setSaving(true)
      setSaved(false)
      setError(null)
      try {
        const { error: supaErr } = await supabase
          .from('customer_profiles')
          .upsert(
            {
              clerk_user_id: userId,
              customer_name: data.customerName.trim(),
              customer_phone: data.customerPhone.trim(),
              shipping_address: data.shippingAddress.trim(),
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'clerk_user_id' }
          )

        if (supaErr) throw supaErr

        setProfile(data)
        setSaved(true)
        // Clear saved flag after 3 seconds
        setTimeout(() => setSaved(false), 3000)
        return { error: null }
      } catch (err) {
        setError(err.message)
        return { error: err.message }
      } finally {
        setSaving(false)
      }
    },
    [userId]
  )

  return {
    profile,
    loading,
    saving,
    saved,
    error,
    isSignedIn: !!isSignedIn,
    saveProfile,
  }
}
