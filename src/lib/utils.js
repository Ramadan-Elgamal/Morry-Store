import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * shadcn/ui cn helper — merges tailwind classes
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// ──────────────────────────────────────────────────────────
// Morry Store utilities
// ──────────────────────────────────────────────────────────

/**
 * Format a number as Egyptian Pounds
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `${Number(amount).toLocaleString('ar-EG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} ج.م`
}

/**
 * Generate a URL-friendly slug from a string
 * @param {string} text
 * @returns {string}
 */
export function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
}

/**
 * Generate a human-readable order number
 * @returns {string} e.g. MRY-00142
 */
export function generateOrderNumber() {
  const num = Math.floor(Math.random() * 90000) + 10000
  return `MRY-${num}`
}

/**
 * Clamp a number between min and max
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Category-based gradient class for placeholder images
 * @param {string} category
 * @returns {string}
 */
export function getPlaceholderGradient(category = 'puzzle') {
  const gradients = {
    puzzle: 'from-orange-100 to-amber-200',
    blocks: 'from-teal-100 to-cyan-200',
    memory: 'from-purple-100 to-pink-200',
    coloring: 'from-yellow-100 to-lime-200',
  }
  return gradients[category] || gradients.puzzle
}

/**
 * Truncate text to a max length with ellipsis
 */
export function truncate(text, maxLength = 100) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '…'
}

/**
 * Debounce a function
 */
export function debounce(fn, delay = 300) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Get category label
 */
export const CATEGORY_LABELS = {
  puzzle: 'Puzzles',
  blocks: 'Building Blocks',
  memory: 'Memory Cards',
  coloring: 'Coloring Kits',
}

export const AGE_RANGES = ['1-4', '2-4', '2-5', '3-5', '3-7', '3-8', '4-6', '4-8', '5-8', '5-10', '6-8', '6-9']

export const ORDER_STATUSES = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
}
