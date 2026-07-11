import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteProduct, getProduct, updateProduct } from '../api/api'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import Message from '../components/Message'
import type { ProductRequest, Review } from '../types/store'
import {
  availabilities,
  categories,
  emptyProductForm,
  getErrorText,
  getReviews,
  saveReviews,
} from '../utils/products'

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const productId = Number(id)
  const [form, setForm] = useState<ProductRequest>(emptyProductForm)
  const [reviews, setReviews] = useState<Review[]>([])
  const [review, setReview] = useState({ author: '', comment: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    async function loadProduct() {
      setError('')

      try {
        const product = await getProduct(productId)
        setForm({
          name: product.name,
          description: product.description,
          category: product.category,
          price: product.price,
          stock: product.stock,
          imageUrl: product.imageUrl,
          availability: product.availability,
        })
        setReviews(getReviews(productId))
      } catch (requestError) {
        setError(getErrorText(requestError))
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [productId])

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.name || !form.description) {
      setError('Nombre y descripcion son requeridos')
      return
    }

    try {
      setSaving(true)
      await updateProduct(productId, form)
      setSuccess('Producto actualizado')
    } catch (requestError) {
      setError(getErrorText(requestError))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    setError('')

    try {
      await deleteProduct(productId)
      navigate('/dashboard')
    } catch (requestError) {
      setError(getErrorText(requestError))
    }
  }

  function handleAddReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!review.author || !review.comment) {
      setError('Completa autor y comentario de la resena')
      return
    }

    const nextReviews = [
      ...reviews,
      {
        id: Date.now(),
        productId,
        author: review.author,
        comment: review.comment,
      },
    ]

    setReviews(nextReviews)
    saveReviews(productId, nextReviews)
    setReview({ author: '', comment: '' })
    setError('')
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p className="text-sm text-slate-600">Cargando...</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Detalle y edicion
          </h1>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
          >
            Eliminar producto
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <FormInput
            label="Nombre del producto"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <FormInput
            label="Descripcion"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Categoria
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="rounded border border-slate-300 bg-white px-3 py-2"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <FormInput
            label="Precio"
            name="price"
            type="number"
            value={String(form.price)}
            onChange={handleChange}
          />
          <FormInput
            label="Stock"
            name="stock"
            type="number"
            value={String(form.stock)}
            onChange={handleChange}
          />
          <FormInput
            label="Imagen URL"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
          />
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Disponibilidad
            <select
              name="availability"
              value={form.availability}
              onChange={handleChange}
              className="rounded border border-slate-300 bg-white px-3 py-2"
            >
              {availabilities.map((availability) => (
                <option key={availability} value={availability}>
                  {availability}
                </option>
              ))}
            </select>
          </label>

          {error && <Message type="error" text={error} />}
          {success && <Message type="success" text={success} />}

          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={saving}>
              {saving ? 'Guardando...' : 'Actualizar'}
            </Button>
            <Link
              to="/dashboard"
              className="rounded border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100"
            >
              Volver
            </Link>
          </div>
        </form>
      </section>

      <section className="mt-6 rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Resenas</h2>
        <form onSubmit={handleAddReview} className="mt-4 grid gap-4">
          <FormInput
            label="Autor"
            name="author"
            value={review.author}
            onChange={(event) =>
              setReview((current) => ({
                ...current,
                author: event.target.value,
              }))
            }
          />
          <FormInput
            label="Comentario"
            name="comment"
            value={review.comment}
            onChange={(event) =>
              setReview((current) => ({
                ...current,
                comment: event.target.value,
              }))
            }
          />
          <Button type="submit">Agregar resena</Button>
        </form>

        <div className="mt-6 grid gap-3">
          {reviews.length === 0 && (
            <p className="text-sm text-slate-600">Aun no hay resenas.</p>
          )}
          {reviews.map((item) => (
            <article key={item.id} className="rounded border border-slate-200 p-3">
              <h3 className="font-bold text-slate-900">{item.author}</h3>
              <p className="text-sm text-slate-600">{item.comment}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ProductPage
