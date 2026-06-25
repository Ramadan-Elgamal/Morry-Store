import { useTranslation } from 'react-i18next'

/**
 * Pure function to apply localization.
 */
export function getLocalizedProduct(product, language) {
  if (!product) return product
  const isAr = language === 'ar'

  return {
    ...product,
    localizedName: isAr && product.name_ar ? product.name_ar : product.name,
    localizedDescription: isAr && product.description_ar ? product.description_ar : product.description,
    localizedCategory: isAr && product.category_ar ? product.category_ar : product.category,
    localizedAgeRange: isAr && product.age_range_ar ? product.age_range_ar : product.age_range,
  }
}

/**
 * Hook to automatically apply the correct language string (ar or en)
 * to a product's text fields.
 */
export function useLocalizedProduct(product) {
  const { i18n } = useTranslation()
  return getLocalizedProduct(product, i18n.language)
}
