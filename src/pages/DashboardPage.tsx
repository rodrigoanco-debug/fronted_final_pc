import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteProduct, getProducts } from '../api/api'
import Button from '../components/Button'
import Message from '../components/Message'
import ProductCard from '../components/ProductCard'
import type { Product } from '../types/store'
import { getErrorText, getFavorites, saveFavorites } from '../utils/products'

const pageSize = 6

function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [favorites, setFavorites] = useState<number[]>(getFavorites)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadProducts = useCallback(async () => {
    setError('')

    try {
      setLoading(true)
      const response = await getProducts(page, pageSize)
      setProducts(response.content)
      setTotalPages(Math.max(response.totalPages, 1))
    } catch (requestError) {
      setError(getErrorText(requestError))
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  async function handleDelete(productId: number) {
    setError('')

    try {
      await deleteProduct(productId)
      await loadProducts()
    } catch (requestError) {
      setError(getErrorText(requestError))
    }
  }

  function handleToggleFavorite(productId: number) {
    const nextFavorites = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId]

    setFavorites(nextFavorites)
    saveFavorites(nextFavorites)
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">
            Gestiona el catalogo de productos tecnologicos.
          </p>
        </div>
        <Link to="/products/new">
          <Button>Crear producto</Button>
        </Link>
      </section>

      {error && <Message type="error" text={error} />}
      {loading && <p className="mt-4 text-sm text-slate-600">Cargando...</p>}

      {!loading && products.length === 0 && (
        <p className="mt-4 rounded border border-slate-200 bg-white p-4 text-sm text-slate-600">
          Sin productos.
        </p>
      )}

      <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={handleDelete}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={favorites.includes(product.id)}
          />
        ))}
      </section>

      <section className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button disabled={page === 0} onClick={() => setPage((value) => value - 1)}>
          Previous
        </Button>
        <span className="text-sm font-medium text-slate-700">
          Pagina {page + 1} de {totalPages}
        </span>
        <Button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage((value) => value + 1)}
        >
          Next
        </Button>
      </section>
    </main>
  )
}

export default DashboardPage
