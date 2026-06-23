import { X } from 'lucide-react'
import { CATEGORY_LABELS, AGE_RANGES } from '@/lib/utils'
import { useTranslation } from 'react-i18next'

const CATEGORIES = Object.entries(CATEGORY_LABELS)

const CATEGORY_ICONS = {
  puzzle: '🧩',
  blocks: '🧱',
  memory: '🃏',
  coloring: '🎨',
}

export default function FilterSidebar({ filters, onFilterChange, onClearFilters }) {
  const { t } = useTranslation()
  const hasActiveFilters = filters.category || filters.ageRange || filters.search

  return (
    <aside className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3
          className="font-bold text-sm uppercase tracking-widest"
          style={{ color: 'var(--morry-on-surface)', letterSpacing: '0.08em' }}
        >
          {t('shop.filters', 'Filters')}
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[var(--morry-primary)]"
            style={{ color: 'var(--morry-on-surface-variant)' }}
          >
            <X size={12} /> {t('shop.clearAll', 'Clear all')}
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <label
          className="block text-xs font-semibold mb-2 uppercase tracking-wider"
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          {t('shop.searchLabel', 'Search')}
        </label>
        <input
          id="product-search"
          type="text"
          placeholder={t('shop.searchPlaceholder', 'Search games...')}
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          className="w-full px-3 py-2 rounded-xl border text-sm focus:outline-none focus:ring-2"
          style={{
            background: 'var(--morry-surface-lowest)',
            borderColor: 'var(--morry-outline-variant)',
            color: 'var(--morry-on-surface)',
          }}
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label
          className="block text-xs font-semibold mb-3 uppercase tracking-wider"
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          {t('shop.categoryLabel', 'Category')}
        </label>
        <div className="space-y-1">
          <button
            onClick={() => onFilterChange('category', '')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
              !filters.category ? 'text-white' : 'hover:bg-[var(--morry-surface-container)]'
            }`}
            style={{
              background: !filters.category ? 'var(--morry-primary)' : 'transparent',
              color: !filters.category ? '#fff' : 'var(--morry-on-surface)',
            }}
          >
            🎮 {t('shop.allGames', 'All Games')}
          </button>
          {CATEGORIES.map(([value, label]) => (
            <button
              key={value}
              onClick={() => onFilterChange('category', value)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                filters.category === value
                  ? 'text-white'
                  : 'hover:bg-[var(--morry-surface-container)]'
              }`}
              style={{
                background:
                  filters.category === value ? 'var(--morry-primary)' : 'transparent',
                color:
                  filters.category === value ? '#fff' : 'var(--morry-on-surface)',
              }}
            >
              {CATEGORY_ICONS[value]} {t(`home.category.${value}.label`, label)}
            </button>
          ))}
        </div>
      </div>

      {/* Age Range */}
      <div>
        <label
          className="block text-xs font-semibold mb-3 uppercase tracking-wider"
          style={{ color: 'var(--morry-on-surface-variant)' }}
        >
          {t('shop.ageRangeLabel', 'Age Range')}
        </label>
        <div className="flex flex-wrap gap-2">
          {AGE_RANGES.map((range) => (
            <button
              key={range}
              onClick={() =>
                onFilterChange('ageRange', filters.ageRange === range ? '' : range)
              }
              className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:scale-105"
              style={{
                background:
                  filters.ageRange === range
                    ? 'var(--morry-primary)'
                    : 'var(--morry-surface-container)',
                color:
                  filters.ageRange === range ? '#fff' : 'var(--morry-on-surface)',
              }}
            >
              {range} {t('common.yrs', 'yrs')}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
