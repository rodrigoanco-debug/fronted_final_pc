import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/api'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import Message from '../components/Message'
import type { RegisterRequest } from '../types/store'
import { getErrorText } from '../utils/products'

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<RegisterRequest>({
    username: '',
    email: '',
    password: '',
    fullName: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!form.username || !form.email || !form.password || !form.fullName) {
      setError('Completa todos los campos')
      return
    }

    try {
      setLoading(true)
      const response = await register(form)
      localStorage.setItem('token', response.token)
      navigate('/dashboard')
    } catch (requestError) {
      setError(getErrorText(requestError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-10">
      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Registro</h1>
        <p className="mt-2 text-sm text-slate-600">
          Crea una cuenta para usar TechStore.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <FormInput
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          <FormInput
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <FormInput
            label="Full name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
          />

          {error && <Message type="error" text={error} />}

          <Button type="submit" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrar'}
          </Button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Ya tienes cuenta?{' '}
          <Link to="/login" className="font-medium text-blue-700">
            Ir a login
          </Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
