"use client"

import { useCart } from "@/lib/cart-context"
import Link from "next/link"

export default function CheckoutPage() {
  const { cart } = useCart()

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  if (cart.length === 0) {
    return (
      <main className="px-10 py-24 max-w-3xl mx-auto text-center">
        <h1 className="text-2xl font-semibold mb-4">
          Your cart is empty
        </h1>
        <Link href="/shop" className="underline text-sm">
          Continue Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="px-10 py-24 max-w-4xl mx-auto">
      <h1 className="text-3xl font-semibold mb-12">
        Checkout
      </h1>

      {/* Order summary */}
      <div className="space-y-6 mb-12">
        {cart.map(item => (
          <div
            key={item.slug}
            className="flex justify-between items-center border-b pb-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 overflow-hidden">
                <img
                  src="/product-placeholder.jpg"
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-medium">
                  {item.name}
                </h2>
                <p className="text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>
            </div>

            <p className="font-medium">
              ${item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t pt-6 space-y-4 mb-12">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-500">
          <span>Shipping</span>
          <span>Calculated at next step</span>
        </div>

        <div className="flex justify-between font-medium text-lg">
          <span>Total</span>
          <span>${subtotal}</span>
        </div>
      </div>

      {/* Checkout action */}
      <button
        className="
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
        Place Order (Dummy)
      </button>

      <p className="text-sm text-gray-500 mt-4">
        This is a demo checkout. Payments are not enabled yet.
      </p>

      <Link
        href="/cart"
        className="block mt-8 underline text-sm"
      >
        Back to Cart
      </Link>
    </main>
  )
}
