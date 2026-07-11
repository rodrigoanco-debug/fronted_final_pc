export interface Product {
  id: number
  name: string
  category: string
  description: string
  price: number
  imageUrl: string
  stock: number
  availability: Availability
}

export type Availability = 'DISPONIBLE' | 'AGOTADO' | 'PROXIMAMENTE'

export interface ProductRequest {
  name: string
  description: string
  category: string
  price: number
  stock: number
  imageUrl: string
  availability: Availability
}

export interface PageProductResponse {
  content: Product[]
  number: number
  totalPages: number
  totalElements: number
  first: boolean
  last: boolean
  empty: boolean
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  fullName: string
}

export interface AuthResponse {
  token: string
}

export interface Review {
  id: number
  productId: number
  author: string
  comment: string
}
