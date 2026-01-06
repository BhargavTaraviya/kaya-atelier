import { products } from "@/lib/products"
import ProductCard from "@/components/ProductCard"

export default function HomePage() {
  return (
    <main className="px-10 py-20 max-w-7xl mx-auto">
      <h1 className="text-5xl font-semibold mb-4">
        Kaya Atelier
      </h1>

      <p className="text-neutral-500 mb-16 max-w-xl">
        Thoughtfully designed sterling silver jewelry for everyday elegance.
      </p>

      <div className="grid grid-cols-3 gap-10">
        {products.slice(0, 3).map((product) => (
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
