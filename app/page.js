import Link from 'next/link'
import { getFeaturedProducts } from '../lib/sanity'
import ProductCard from '../components/ProductCard'

export const revalidate = 60

export default async function HomePage() {
  const products = await getFeaturedProducts()

  return (
    <div className="page">
      <section className="hero">
        <img src="/logo.png" alt="Tadix Artz" className="hero-logo" />
        <img src="/wordmark.png" alt="Tadix Artz" className="hero-wordmark" />
        <h1 className="hero-slogan">Saints in the Struggle</h1>
        <p className="hero-sub">Oversized tees. Hand drawn art. Made for both sides of you.</p>
        <Link href="/shop" className="button">
          Shop the collection
        </Link>
      </section>

      <section>
        <h2>New drops</h2>
        {products.length === 0 ? (
          <p className="empty-note">New pieces are on the way. Check back soon.</p>
        ) : (
          <div className="grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
