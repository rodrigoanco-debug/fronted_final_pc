import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProduct } from '../api/api'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import Message from '../components/Message'
import type { ProductRequest } from '../types/store'
import {
  availabilities,
  categories,
  emptyProductForm,
  getErrorText,
} from '../utils/products'

function ProductFormPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<ProductRequest>(emptyProductForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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

    if (!form.name || !form.description) {
      setError('Nombre y descripcion son requeridos')
      return
    }

    try {
      setLoading(true)
      await createProduct(form)
      navigate('/dashboard')
    } catch (requestError) {
      setError(getErrorText(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Crear producto</h1>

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

          <Button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Crear producto'}
          </Button>
        </form>
      </section>
    </main>
  )
}

export default ProductFormPage
