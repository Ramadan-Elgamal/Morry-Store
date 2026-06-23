import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useUser } from '@clerk/clerk-react'
import { Star, Send, User } from 'lucide-react'

export default function ProductReviews({ reviews, loading, error, averageRating, totalReviews, submitReview }) {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn, user } = useUser()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isSignedIn) return
    
    setIsSubmitting(true)
    setSubmitError(null)
    
    try {
      await submitReview({
        clerkUserId: user.id,
        userName: user.fullName || user.firstName || 'Anonymous User',
        rating,
        comment
      })
      setRating(5)
      setComment('')
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit review')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-4 my-12">
        <div className="h-8 w-48 bg-[var(--morry-surface-container)] rounded-xl" />
        <div className="h-32 w-full bg-[var(--morry-surface-container)] rounded-xl" />
      </div>
    )
  }

  return (
    <div className="my-16 border-t pt-12" style={{ borderColor: 'var(--morry-surface-container)' }}>
      <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3" style={{ color: 'var(--morry-on-surface)' }}>
        {t('reviews.customerReviews', 'Customer Reviews')}
        <span className="text-lg font-medium px-3 py-1 rounded-full bg-[var(--morry-surface-container)]">
          {totalReviews > 0 ? `${averageRating} / 5.0` : t('reviews.noReviewsYet', 'No reviews yet')}
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Review Form */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-3xl" style={{ background: 'var(--morry-surface-container)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--morry-on-surface)' }}>{t('reviews.writeReview', 'Write a Review')}</h3>
            
            {!isLoaded ? (
              <div className="text-sm opacity-50">{t('common.loading', 'Loading...')}</div>
            ) : !isSignedIn ? (
              <div className="text-center py-8">
                <p className="text-sm mb-4" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  {t('reviews.mustLogin', 'You must be logged in to leave a review.')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitError && (
                  <div className="p-3 rounded-xl bg-red-100 text-red-700 text-sm font-medium">
                    {submitError}
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{t('reviews.rating', 'Rating')}</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star 
                          size={24} 
                          fill={star <= rating ? '#e8b059' : 'transparent'} 
                          strokeWidth={star <= rating ? 0 : 1.5}
                          style={{ color: star <= rating ? '#e8b059' : 'var(--morry-outline)' }} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{t('reviews.comment', 'Comment')}</label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full rounded-xl p-3 text-sm focus:outline-none focus:ring-2"
                    style={{ 
                      background: 'var(--morry-surface)', 
                      color: 'var(--morry-on-surface)',
                      '--tw-ring-color': 'var(--morry-primary)'
                    }}
                    placeholder={t('reviews.commentPlaceholder', 'What did you think of this product?')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                  style={{ background: 'var(--morry-primary)' }}
                >
                  <Send size={16} className="rtl:-scale-x-100" />
                  {isSubmitting ? t('reviews.submitting', 'Submitting...') : t('reviews.submitReview', 'Submit Review')}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-red-50 text-red-600 font-medium text-sm">
              {t('reviews.failedLoad', 'Failed to load reviews.')}
            </div>
          )}

          {reviews.length === 0 && !error ? (
            <div className="text-center py-16 rounded-3xl border-2 border-dashed" style={{ borderColor: 'var(--morry-surface-container)' }}>
              <p className="text-lg font-medium" style={{ color: 'var(--morry-on-surface-variant)' }}>{t('reviews.noReviewsYetFull', 'No reviews yet.')}</p>
              <p className="text-sm mt-1" style={{ color: 'var(--morry-outline)' }}>{t('reviews.beFirst', 'Be the first to review this product!')}</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="p-6 rounded-3xl" style={{ background: 'var(--morry-surface)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
                      <User size={20} style={{ color: 'var(--morry-on-surface-variant)' }} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm" style={{ color: 'var(--morry-on-surface)' }}>{review.user_name}</h4>
                      <p className="text-xs" style={{ color: 'var(--morry-outline)' }}>
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        size={14} 
                        fill={star <= review.rating ? '#e8b059' : 'transparent'} 
                        strokeWidth={star <= review.rating ? 0 : 1.5}
                        style={{ color: star <= review.rating ? '#e8b059' : 'var(--morry-outline)' }} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
                  {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
