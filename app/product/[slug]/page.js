import { getProductBySlug } from '../../../lib/sanity'
import ProductDetail from '../../../components/ProductDetail'

export const revalidate = 60

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug)

  if (!product) {
    return (
      <div className="page">
        <p>Product not found.</p>
      </div>
    )
  }

  return (
    <div className="page">
      <ProductDetail product={product} />
    </div>
  )
}
