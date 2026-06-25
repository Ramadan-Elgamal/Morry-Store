import React, { useEffect, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getLocalizedProduct } from '@/hooks/useLocalizedProduct'

export default function HeroCarousel({ products, loading }) {
  const { t, i18n } = useTranslation()
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ])

  // Scroll to prev/next functions
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  if (loading) {
    return (
      <section className="relative overflow-hidden min-h-[85vh] flex items-center bg-[var(--morry-surface-container)]">
        <div className="morry-container w-full py-20 flex justify-center">
          <div className="w-full max-w-4xl h-[500px] rounded-3xl animate-pulse bg-[var(--morry-surface-high)] flex flex-col justify-center items-start p-10 gap-4">
             <div className="h-8 w-1/3 bg-[var(--morry-surface-highest)] rounded"></div>
             <div className="h-16 w-2/3 bg-[var(--morry-surface-highest)] rounded"></div>
             <div className="h-6 w-1/2 bg-[var(--morry-surface-highest)] rounded"></div>
             <div className="h-12 w-40 bg-[var(--morry-surface-highest)] rounded-xl mt-4"></div>
          </div>
        </div>
      </section>
    )
  }

  if (!products || products.length === 0) {
    return null
  }

  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center bg-[var(--morry-surface-container)] pt-10 pb-10">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, var(--morry-primary-container), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, var(--morry-secondary-container), transparent 70%)' }}
        />
        {/* Floating emojis */}
        {['🌟', '🔥', '✨', '🎈', '🎉'].map((emoji, i) => (
          <span
            key={i}
            className="absolute text-3xl select-none animate-bounce"
            style={{
              top: `${20 + i * 15}%`,
              right: `${10 + (i % 2) * 10}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '4s',
              opacity: 0.5,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="morry-container relative z-10 w-full overflow-hidden">
        <div className="text-center mb-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 animate-fade-in"
              style={{
                background: 'var(--morry-secondary-container)',
                color: 'var(--morry-on-secondary-container)',
              }}
            >
              <Star size={14} className="fill-current" />
              {t('home.heroBadge', 'Our Best Sellers')}
            </div>
            <h1
              className="font-extrabold leading-tight animate-fade-in-up"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: 'var(--morry-on-surface)',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                letterSpacing: '-0.02em',
              }}
            >
              {t('home.heroTitle1', 'Loved by kids,')} <br />
              <span style={{ color: 'var(--morry-primary)' }}>{t('home.heroTitle2', 'trusted by parents.')}</span>
            </h1>
        </div>

        {/* Embla Viewport */}
        <div className="embla overflow-hidden rounded-3xl" ref={emblaRef}>
          <div className="embla__container flex touch-pan-y">
            {products.map((rawProduct) => {
              const product = getLocalizedProduct(rawProduct, i18n.language)
              return (
              <div
                className="embla__slide flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] lg:flex-[0_0_70%] pl-4 pr-4 py-4"
                key={product.id}
              >
                <div 
                  className="relative overflow-hidden rounded-3xl bg-[var(--morry-surface-lowest)] shadow-xl border border-[var(--morry-outline-variant)] flex flex-col md:flex-row h-full group transition-all duration-500 hover:shadow-2xl"
                >
                  {/* Image Section */}
                  <div className="md:w-1/2 relative bg-[var(--morry-surface-container)] flex items-center justify-center p-8 overflow-hidden">
                     {/* Circular blob behind image */}
                     <div className="absolute w-64 h-64 rounded-full bg-[var(--morry-primary-container)] opacity-40 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                     <img
                        src={product.images?.[0] || 'https://placehold.co/600x600?text=No+Image'}
                        alt={product.name}
                        className="relative z-10 w-full max-w-[280px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                      />
                  </div>

                  {/* Content Section */}
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                       <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--morry-primary)] text-white">
                         {t('home.topSeller', 'Top Seller')}
                       </span>
                       <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--morry-surface-variant)] text-[var(--morry-on-surface-variant)]">
                         {product.localizedCategory}
                       </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--morry-on-surface)]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {product.localizedName}
                    </h2>
                    
                    <p className="text-[var(--morry-on-surface-variant)] text-base mb-6 line-clamp-3">
                      {product.localizedDescription || t('home.heroProductDesc', 'A wonderful educational toy designed to spark creativity and imagination in young minds.')}
                    </p>

                    <div className="flex items-center gap-6 mb-8">
                      <div className="text-3xl font-extrabold text-[var(--morry-primary)]">
                        {t('common.egp', 'EGP')} {product.price}
                      </div>
                      {product.localizedAgeRange && (
                        <div className="text-sm font-semibold text-[var(--morry-on-surface-variant)] flex items-center gap-1">
                          <Sparkles size={16} /> {t('common.ages', 'Ages')} {product.localizedAgeRange}
                        </div>
                      )}
                    </div>

                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base transition-all hover:scale-105 active:scale-95 btn-bounce shadow-lg"
                        style={{ background: 'var(--morry-primary)' }}
                      >
                        {t('home.shopNow', 'Shop Now')} <ArrowRight size={18} className="rtl:rotate-180" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>
        
        {/* Carousel Controls */}
         <div className="flex justify-center gap-4 mt-8">
           <button 
             onClick={scrollPrev} 
             className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--morry-surface-lowest)] shadow-md text-[var(--morry-on-surface)] hover:bg-[var(--morry-surface-variant)] transition-colors border border-[var(--morry-outline-variant)]"
           >
             <ArrowRight className="rotate-180 rtl:rotate-0" size={20} />
           </button>
           <button 
             onClick={scrollNext} 
             className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--morry-surface-lowest)] shadow-md text-[var(--morry-on-surface)] hover:bg-[var(--morry-surface-variant)] transition-colors border border-[var(--morry-outline-variant)]"
           >
             <ArrowRight className="rtl:rotate-180" size={20} />
           </button>
        </div>

      </div>
    </section>
  )
}
