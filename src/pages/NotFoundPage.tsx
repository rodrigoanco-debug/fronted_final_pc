import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <section className="rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          Pagina no encontrada
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          La ruta que buscas no existe.
        </p>
        <Link
          to="/dashboard"
          className="mt-4 inline-block font-medium text-blue-700 hover:text-blue-800"
        >
          Volver al dashboard
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
