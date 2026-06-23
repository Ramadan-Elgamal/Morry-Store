import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useProducts } from '@/hooks/useProducts'
import ProductGrid from '@/components/product/ProductGrid'
import FilterSidebar from '@/components/product/FilterSidebar'
import { CATEGORY_LABELS } from '@/lib/utils'

export default function ShopPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const { products, loading, filters, setFilter, clearFilters } = useProducts()

  // Sync URL param → filter on mount
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setFilter('category', cat)
  }, [])

  const activeFilterCount = [filters.category, filters.ageRange, filters.search].filter(Boolean).length

  return (
    <>
      <title>Shop — Morry Store</title>
      <div className="morry-container py-10">
        {/* Page header */}
        <div className="mb-8">
          <h1
            className="font-extrabold mb-2"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--morry-on-surface)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            {filters.category ? t(`home.category.${filters.category}.label`, CATEGORY_LABELS[filters.category]) : t('shop.allGames', 'All Games')}
          </h1>
          <p style={{ color: 'var(--morry-on-surface-variant)' }}>
            {loading ? t('shop.loading', 'Loading...') : t('shop.productsFound', { count: products.length, defaultValue: '{{count}} products found' })}
          </p>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {filters.category && (
                <Chip label={CATEGORY_LABELS[filters.category]} onRemove={() => setFilter('category', '')} />
              )}
              {filters.ageRange && (
                <Chip label={`${filters.ageRange} yrs`} onRemove={() => setFilter('ageRange', '')} />
              )}
              {filters.search && (
                <Chip label={`"${filters.search}"`} onRemove={() => setFilter('search', '')} />
              )}
            </div>
          )}
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block w-56 flex-shrink-0">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilter}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Products + mobile filter toggle */}
          <div className="flex-1 min-w-0">
            {/* Mobile filter button */}
            <div className="lg:hidden mb-5">
              <button
                id="mobile-filter-btn"
                onClick={() => setMobileFilterOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors hover:border-[var(--morry-primary)]"
                style={{
                  background: 'var(--morry-surface-lowest)',
                  borderColor: 'var(--morry-outline-variant)',
                  color: 'var(--morry-on-surface)',
                }}
              >
                <SlidersHorizontal size={15} />
                {t('shop.filters', 'Filters')}
                {activeFilterCount > 0 && (
                  <span
                    className="w-5 h-5 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                    style={{ background: 'var(--morry-primary)' }}
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            <ProductGrid products={products} loading={loading} columns={3} />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/30" onClick={() => setMobileFilterOpen(false)} />
          <div
            className="w-72 h-full overflow-y-auto p-6 animate-slide-in-right rtl:animate-slide-in-left rtl:right-auto rtl:left-0"
            style={{ background: 'var(--morry-surface-lowest)' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold" style={{ color: 'var(--morry-on-surface)' }}>{t('shop.filters', 'Filters')}</h3>
              <button onClick={() => setMobileFilterOpen(false)}>
                <X size={20} style={{ color: 'var(--morry-on-surface)' }} />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onFilterChange={(k, v) => { setFilter(k, v); setMobileFilterOpen(false) }}
              onClearFilters={() => { clearFilters(); setMobileFilterOpen(false) }}
            />
          </div>
        </div>
      )}
    </>
  )
}

function Chip({ label, onRemove }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
      style={{
        background: 'var(--morry-secondary-container)',
        color: 'var(--morry-on-secondary-container)',
      }}
    >
      {label}
      <button onClick={onRemove} className="hover:opacity-70 transition-opacity">
        <X size={10} />
      </button>
    </span>
  )
}
