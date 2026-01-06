import Link from "next/link"

type ProductCardProps = {
  name: string
  price: number
  slug: string
}

export default function ProductCard({
  name,
  price,
  slug
}: ProductCardProps) {
  return (
    <Link href={`/product/${slug}`}>
      <div className="border rounded-lg overflow-hidden hover:shadow-md transition group">
        <div className="aspect-square bg-gray-100 overflow-hidden group">
            <img
            src="/product-placeholder.jpg"
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        </div>
        <h3 className="text-sm font-medium">{name}</h3>
        <p className="text-sm text-neutral-500 mt-1">${price}</p>
      </div>
    </Link>
  )
}
