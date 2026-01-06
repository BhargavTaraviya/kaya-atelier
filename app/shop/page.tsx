import { products } from "@/lib/products"
import ProductCard from "@/components/ProductCard"

export default function Shop() {
  return (
    <main className="px-10 py-20 max-w-7xl mx-auto">
      <h1 className="text-4xl font-semibold mb-12">Shop Silver Jewelry</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-20">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            name={product.name}
            price={product.price}
            slug={product.slug}
          />
        ))}
      </div>
    </main>
  )
}


