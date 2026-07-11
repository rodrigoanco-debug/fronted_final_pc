import { NavLink, useNavigate } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'font-medium text-blue-700'
    : 'font-medium text-slate-600 hover:text-blue-700'

function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <NavLink to="/dashboard" className="text-lg font-bold text-slate-900">
          TechStore
        </NavLink>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          {token && (
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          )}
          {token && (
            <NavLink to="/products/new" className={linkClass}>
              Nuevo producto
            </NavLink>
          )}
          {!token && (
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
          )}
          {!token && (
            <NavLink to="/registro" className={linkClass}>
              Registro
            </NavLink>
          )}
          {token && (
            <button
              type="button"
              onClick={handleLogout}
              className="font-medium text-slate-600 hover:text-blue-700"
            >
              Cerrar sesion
            </button>
          )}
          {!token && (
            <NavLink to="/dashboard" className={linkClass}>
              Productos
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
