import { getAllProducts } from '../../lib/sanity'
import ProductCard from '../../components/ProductCard'

export const revalidate = 60

export default async function ShopPage() {
  const products = await getAllProducts()

  return (
    <div className="page">
      <h1>Shop</h1>
      {products.length === 0 ? (
        <p>Nothing here yet. Check back soon.</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
