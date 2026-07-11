import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/api'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import Message from '../components/Message'
import type { LoginRequest } from '../types/store'
import { getErrorText } from '../utils/products'

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<LoginRequest>({
    username: '',
    password: '',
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

    if (!form.username || !form.password) {
      setError('Completa email/username y password')
      return
    }

    try {
      setLoading(true)
      const response = await login(form)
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
        <h1 className="text-2xl font-bold text-slate-900">Login</h1>
        <p className="mt-2 text-sm text-slate-600">
          Ingresa para administrar TechStore.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <FormInput
            label="Email o username"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />

          {error && <Message type="error" text={error} />}

          <Button type="submit" disabled={loading}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          No tienes cuenta?{' '}
          <Link to="/registro" className="font-medium text-blue-700">
            Registrate
          </Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
