import type {
  AuthResponse,
  LoginRequest,
  PageProductResponse,
  Product,
  ProductRequest,
  RegisterRequest,
} from '../types/store'

const API_URL =
  import.meta.env.VITE_API_URL ??
  'https://cs2031-2026-1-pc2-techstore-production.up.railway.app'

async function request<T>(path: string, options: RequestInit = {}) {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 10000)
  const token = localStorage.getItem('token')

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })

    if (response.status === 404) {
      throw new Error('404: recurso no existe')
    }

    if (!response.ok) {
      throw new Error('No se pudo completar la solicitud')
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await response.json()) as T
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Error de red: timeout del servidor')
    }

    if (error instanceof TypeError) {
      throw new Error('Error de red: servidor no disponible')
    }

    throw error
  } finally {
    window.clearTimeout(timeout)
  }
}

export function login(body: LoginRequest) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function register(body: RegisterRequest) {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function getProducts(page: number, size: number) {
  return request<PageProductResponse>(`/products?page=${page}&size=${size}`)
}

export function getProduct(id: number) {
  return request<Product>(`/products/${id}`)
}

export function createProduct(body: ProductRequest) {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function updateProduct(id: number, body: ProductRequest) {
  return request<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function deleteProduct(id: number) {
  return request<void>(`/products/${id}`, {
    method: 'DELETE',
  })
}
