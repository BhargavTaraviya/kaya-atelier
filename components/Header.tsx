"use client"

import Link from "next/link"
import { useCart } from "@/lib/cart-context"

export default function Header() {
  const { cart } = useCart()

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <header className="flex justify-between items-center px-10 py-6 border-b">
      <Link href="/" className="text-xl font-semibold">
        Kaya Atelier
      </Link>

      <nav className="flex items-center gap-6 text-sm">
        <Link href="/shop">Shop</Link>

        <Link href="/cart" className="relative">
          Cart
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 text-xs bg-black text-white rounded-full px-2 py-0.5">
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}
