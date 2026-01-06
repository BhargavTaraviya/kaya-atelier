export type Product = {
  slug: string
  name: string
  price: number
  description: string
  sizes: string[]
  finishes: string[]
}

export const products: Product[] = [
  {
    slug: "silver-hoop-earrings",
    name: "Silver Hoop Earrings",
    price: 89,
    description: "Timeless sterling silver hoops for everyday wear.",
    sizes: ["S", "M", "L"],
    finishes: ["Silver", "Gold Plated"]
  },
  {
    slug: "minimal-silver-ring",
    name: "Minimal Silver Ring",
    price: 65,
    description: "A clean, modern silver ring with a minimalist design.",
    sizes: ["S", "M", "L"],
    finishes: ["Silver", "Gold Plated"]
  },
  {
    slug: "layered-chain-necklace",
    name: "Layered Chain Necklace",
    price: 120,
    description: "Elegant layered chains crafted in sterling silver.",
    sizes: ["One Size"],
    finishes: ["Silver"]
  }
]
