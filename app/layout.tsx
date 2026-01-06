import "./globals.css"
import Header from "@/components/Header"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"

export const metadata = {
  title: "Kaya Atelier – Contemporary Silver Jewelry",
  description:
    "Discover contemporary sterling silver jewelry crafted with timeless design.",
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          <CartProvider>
            <Header />
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
