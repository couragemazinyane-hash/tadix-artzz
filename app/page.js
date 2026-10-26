import Link from 'next/link'
import { getFeaturedProducts } from '../lib/sanity'
import ProductCard from '../components/ProductCard'

export const revalidate = 60

export default async function HomePage() {
  const products = await getFeaturedProducts()

  return (
    <div className="page">
      <section className="hero">
        <img src="/logo.png" alt="Tadix Artz" className="hero-logo hero-reveal hero-reveal-logo" />
        <h1 className="hero-slogan brand-title hero-reveal hero-reveal-title">TADIX ARTZ</h1>
        <Link href="/shop" className="button hero-reveal hero-reveal-button">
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
