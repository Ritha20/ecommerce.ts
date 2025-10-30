import { Product } from "../types/Product"


export function ProductCard({ title, price, thumbnail, rating }: Product) {
  return (
    <div className="border p-3 rounded-lg shadow hover:shadow-lg transition">
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-40 object-cover rounded-md"
      />
      <h3 className="font-semibold mt-2">{title}</h3>
      <p className="text-sm text-gray-500">${price}</p>
      <p className="text-xs text-yellow-600">{rating}</p>
    </div>
  )
  }