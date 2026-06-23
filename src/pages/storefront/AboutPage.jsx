import { Stethoscope, MapPin, Calendar, Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function AboutPage() {
  const { t } = useTranslation()
  return (
    <div className="py-20" style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--morry-surface-container)' }}>
      <div className="morry-container max-w-4xl mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1
            className="font-extrabold mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {t('about.title', 'Meet the Owner 👋')}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('about.subtitle', 'The passionate mind behind Morry Store, combining a love for medicine with a mission to bring joy and development to young minds.')}
          </p>
        </div>

        <div 
          className="rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row gap-10 items-center animate-fade-in-up"
          style={{ 
            background: 'var(--morry-surface-lowest)',
            animationDelay: '100ms',
            animationFillMode: 'both'
          }}
        >
          {/* Profile Visual */}
          <div className="flex-shrink-0 relative">
            <div 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center text-8xl"
              style={{ background: 'var(--morry-surface-high)' }}
            >
              👨‍⚕️
            </div>
            <div 
              className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce"
              style={{ background: 'var(--morry-primary)', color: 'white' }}
            >
              ✨
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-6">
            <div>
              <h2 
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ color: 'var(--morry-on-surface)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {t('about.name', 'Omar Elsherbeny')}
              </h2>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold" style={{ background: 'var(--morry-primary-container)', color: 'var(--morry-primary)' }}>
                <Stethoscope size={16} /> {t('about.role', 'Doctor & Founder')}
              </div>
            </div>

            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--morry-on-surface-variant)' }}>
              {t('about.bio', "Hello! I'm Omar, a 23-year-old doctor from Egypt. I founded Morry Store with the belief that play is the foundation of growth. By day, I'm dedicated to healthcare and medicine, and I bring that same care and attention to detail when curating educational and developmental toys for your children.")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: 'var(--morry-surface-high)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
                  <Calendar size={20} style={{ color: 'var(--morry-primary)' }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{t('about.ageLabel', 'Age')}</p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{t('about.ageValue', '23 Years Old')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--morry-surface-container)' }}>
                  <MapPin size={20} style={{ color: 'var(--morry-primary)' }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--morry-on-surface-variant)' }}>{t('about.locationLabel', 'Location')}</p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--morry-on-surface)' }}>{t('about.locationValue1', 'Abonabhan, Mit Ghamr')}<br/>{t('about.locationValue2', 'Dakahlia, Egypt')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Quote */}
        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
          <Heart size={40} className="mx-auto mb-4" style={{ color: 'var(--morry-primary)' }} />
          <p className="text-xl md:text-2xl font-medium italic max-w-2xl mx-auto" style={{ color: 'var(--morry-on-surface-variant)' }}>
            {t('about.quote', '"Prescribing play, joy, and curiosity for every child."')}
          </p>
        </div>
      </div>
    </div>
  )
}
