"use client"

import { useCart } from "@/lib/cart-context"
import { useState } from "react"
import { useParams } from "next/navigation"
import { products } from "@/lib/products"


export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = products.find(p => p.slug === slug)

  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  if (!product) {
    return <div className="p-10">Product not found</div>
  }

  return (
    <main className="px-10 py-24 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

        <div className="bg-gray-100 rounded-lg aspect-square overflow-hidden">
          <img
            src="/product-placeholder.jpg"
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-semibold">{product.name}</h1>
          <p className="text-2xl">${product.price}</p>
          <div className="space-y-4">
            <select className="border px-4 py-2 w-full">
                <option>Select Size</option>
                {product.sizes.map(size => (
                <option key={size}>{size}</option>
                ))}
            </select>

            <select className="border px-4 py-2 w-full">
                <option>Select Finish</option>
                {product.finishes.map(finish => (
                <option key={finish}>{finish}</option>
                ))}
            </select>
            </div>


          <p className="text-gray-400 max-w-md">
            Crafted in sterling silver with a modern, timeless design.
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-10 h-10 border"
            >
              −
            </button>

            <span className="w-10 text-center">{quantity}</span>

            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-10 h-10 border"
            >
              +
            </button>
          </div>

          {/* Add to cart */}
          <button
            disabled={quantity < 1}
            onClick={() =>
                addToCart({
                slug: product.slug,
                name: product.name,
                price: product.price,
                quantity
                })
            }
            className={`
                w-full py-4 mt-6 border transition
                ${quantity < 1
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-black hover:text-white"}
            `}
            >
            Add to Cart
            </button>

        </div>

      </div>
    </main>
  )
}
