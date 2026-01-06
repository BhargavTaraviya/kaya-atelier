"use client"

import { useCart } from "@/lib/cart-context"
import Link from "next/link"

export default function CartPage() {
  const { cart, removeFromCart } = useCart()

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (cart.length === 0) {
    return <div className="p-10">Your cart is empty.</div>
  }

  return (
    <main className="px-10 py-20 max-w-4xl mx-auto">
      <h1 className="text-3xl font-semibold mb-10">Your Cart</h1>

      <div className="space-y-8">
        {cart.map(item => (
          <div
            key={item.slug}
            className="flex gap-6 items-center border-b pb-6"
          >
            <div className="w-24 h-24 bg-gray-100 overflow-hidden">
              <img
                src="/product-placeholder.jpg"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1">
              <h2 className="font-medium">{item.name}</h2>
              <p className="text-sm text-gray-500">
                Qty: {item.quantity}
              </p>
            </div>

            <div className="text-right space-y-2">
              <p>${item.price * item.quantity}</p>
              <button
                onClick={() => removeFromCart(item.slug)}
                className="text-sm underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between items-center border-t pt-6">
        <p className="text-lg font-medium">Total</p>
        <p className="text-lg font-medium">${total}</p>
      </div>

      {/* Checkout Button */}
      <Link href="/checkout">
        <button
          className="
            mt-8
            w-full
            py-4
            border
            text-sm
            uppercase
            tracking-widest
            hover:bg-black
            hover:text-white
            transition
          "
        >
          Proceed to Checkout
        </button>
      </Link>
    </main>
  )
}
