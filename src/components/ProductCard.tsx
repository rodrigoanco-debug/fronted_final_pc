import { Link } from 'react-router-dom'
import type { Product } from '../types/store'
import { getAvailabilityClass } from '../utils/products'
import Button from './Button'

interface ProductCardProps {
  product: Product
  onDelete: (productId: number) => void
  onToggleFavorite: (productId: number) => void
  isFavorite: boolean
}

function ProductCard({
  product,
  onDelete,
  onToggleFavorite,
  isFavorite,
}: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="grid gap-3 p-4">
        <div>
          <p className="text-xs font-medium uppercase text-blue-700">
            {product.category}
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">
            {product.name}
          </h2>
        </div>
        <span
          className={`w-fit rounded-full px-2 py-1 text-xs font-bold ${getAvailabilityClass(
            product.availability,
          )}`}
        >
          {product.availability}
        </span>
        <p className="text-sm text-slate-600">Stock: {product.stock}</p>
        <p className="text-xl font-bold text-slate-900">S/ {product.price}</p>
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/products/${product.id}`}
            className="rounded border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100"
          >
            Ver/Editar
          </Link>
          <Button onClick={() => onToggleFavorite(product.id)}>
            {isFavorite ? 'Quitar favorito' : 'Favorito'}
          </Button>
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            className="rounded bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
