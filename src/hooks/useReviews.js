import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export function useReviews(productId) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReviews = async () => {
    if (!productId) return
    setLoading(true)
    setError(null)
    
    try {
      const { data, error: sbError } = await supabase
        .from('product_reviews')
        .select('*')
        .eq('product_id', productId)
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
      
      if (sbError) throw sbError
      setReviews(data || [])
    } catch (err) {
      console.error('Error fetching reviews:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId])

  const submitReview = async ({ clerkUserId, userName, rating, comment }) => {
    if (!productId) throw new Error('Product ID is required')
    
    try {
      const { data, error: sbError } = await supabase
        .from('product_reviews')
        .insert([{
          product_id: productId,
          clerk_user_id: clerkUserId,
          user_name: userName,
          rating,
          comment
        }])
        .select()
        .single()
        
      if (sbError) throw sbError
      
      // Since it's inserted with status='approved' by default, we can just append it locally
      if (data) {
        setReviews(prev => [data, ...prev])
      }
      return data
    } catch (err) {
      console.error('Error submitting review:', err)
      throw err
    }
  }

  // Calculate average rating dynamically
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 0

  return { 
    reviews, 
    loading, 
    error, 
    averageRating,
    totalReviews: reviews.length,
    submitReview, 
    refetch: fetchReviews 
  }
}
