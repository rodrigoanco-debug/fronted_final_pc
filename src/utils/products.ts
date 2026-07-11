import type { Availability, ProductRequest, Review } from '../types/store'

export const categories = ['Tecnologia', 'Accesorios', 'Gaming', 'Hogar']
export const availabilities: Availability[] = [
  'DISPONIBLE',
  'AGOTADO',
  'PROXIMAMENTE',
]

export const emptyProductForm: ProductRequest = {
  name: '',
  description: '',
  category: 'Tecnologia',
  price: 0,
  stock: 0,
  imageUrl: '',
  availability: 'DISPONIBLE',
}

export function getAvailabilityClass(availability: Availability) {
  if (availability === 'DISPONIBLE') {
    return 'bg-green-100 text-green-700'
  }

  if (availability === 'AGOTADO') {
    return 'bg-red-100 text-red-700'
  }

  return 'bg-yellow-100 text-yellow-700'
}

export function getErrorText(error: unknown) {
  return error instanceof Error ? error.message : 'Ocurrio un error inesperado'
}

export function getFavorites() {
  const value = localStorage.getItem('favorites')

  if (!value) {
    return []
  }

  try {
    const parsed = JSON.parse(value) as number[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveFavorites(ids: number[]) {
  localStorage.setItem('favorites', JSON.stringify(ids))
}

export function getReviews(productId: number) {
  const value = localStorage.getItem(`reviews-${productId}`)

  if (!value) {
    return []
  }

  try {
    const parsed = JSON.parse(value) as Review[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveReviews(productId: number, reviews: Review[]) {
  localStorage.setItem(`reviews-${productId}`, JSON.stringify(reviews))
}
