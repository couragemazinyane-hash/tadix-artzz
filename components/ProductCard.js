import Link from 'next/link'
import { resolveImageUrl } from '../lib/sanity'
import { formatPrice } from '../lib/currency'

export default function ProductCard({ product }) {
  const imageUrl = resolveImageUrl(product.frontImage, 600)
  const comingSoon = product.status === 'Coming Soon' || product.price == null

  return (
    <Link href={`/product/${product.slug.current}`} className="product-card">
      <div className="product-card-image-wrap">
        {imageUrl && <img src={imageUrl} alt={product.name} />}
        {comingSoon && <span className="badge">Coming soon</span>}
      </div>
      <h3>{product.name}</h3>
      <p>{comingSoon ? 'Coming soon' : formatPrice(product.price)}</p>
    </Link>
  )
}
