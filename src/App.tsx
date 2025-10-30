import { useEffect, useState } from "react";
import axios from "axios"
import { Product, FetchStatus, Category } from "./types/Product";
import { Header } from "./components/Header";
import { ProductList } from "./components/ProductList";


export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<FetchStatus>("idle");


  // Literal type in action: `status` only accepts "idle" | "loading" | "success" | "error"


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setStatus("loading");
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    };
    fetchProducts();
  }, []);




  // Narrowing example
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );


  const handleSearch = (e: any) => {
    setSearch(e.target.value);
  };


return (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-8">
    <Header />


    <div className="w-full max-w-5xl">
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search products..."
        className="border border-gray-300 p-2 rounded-md w-full mb-6 shadow-sm"
      />


      {status === "loading" && <p className="text-gray-500">Loading products...</p>}
      {status === "error" && <p className="text-red-500">Failed to fetch products.</p>}


      {status === "success" && (
        <ProductList products={filtered} />
      )}
    </div>
  </div>
);


}
