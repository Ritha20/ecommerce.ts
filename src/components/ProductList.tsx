import { ProductCard } from "./ProductCard";
import { Product } from "../types/Product";


interface ProductListProps {
  products: Product[];
}


export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) return <p>No products found.</p>;


  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  );
}


