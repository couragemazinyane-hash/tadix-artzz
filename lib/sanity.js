import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { demoProducts, getDemoProductBySlug } from './demo-products'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Only construct the Sanity client when a projectId is configured.
// @sanity/client throws at construction time if projectId is missing, which
// would otherwise crash the whole build. When it is absent we fall back to the
// local seed/demo products so the site still builds and renders.
export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    })
  : null

const builder = client ? imageUrlBuilder(client) : null

// Works with both real Sanity image objects and plain local path strings
// (used by the seed/demo products before Sanity is connected).
export function resolveImageUrl(image, width) {
  if (!image) return null
  if (typeof image === 'string') return image
  if (!builder) return null
  return builder.image(image).width(width || 800).url()
}

// Kept for any code still calling the old helper name directly.
export function urlFor(source) {
  if (!builder) return null
  return builder.image(source)
}

const PRODUCT_FIELDS = `
  _id, name, slug, price, description, category, status,
  frontImage, backImage, images, variants, featured
`

export async function getAllProducts() {
  if (!client) return demoProducts
  try {
    const products = await client.fetch(
      `*[_type == "product" && status == "Live"] | order(_createdAt desc){${PRODUCT_FIELDS}}`
    )
    if (products && products.length > 0) return products
  } catch (e) {
    console.error('Sanity fetch failed, showing seed products instead', e)
  }
  return demoProducts
}

export async function getFeaturedProducts() {
  if (!client) return demoProducts.filter((p) => p.featured)
  try {
    const products = await client.fetch(
      `*[_type == "product" && status == "Live" && featured == true]{${PRODUCT_FIELDS}}`
    )
    if (products && products.length > 0) return products
  } catch (e) {
    console.error('Sanity fetch failed, showing seed products instead', e)
  }
  return demoProducts.filter((p) => p.featured)
}

export async function getProductBySlug(slug) {
  if (!client) return getDemoProductBySlug(slug)
  try {
    const product = await client.fetch(
      `*[_type == "product" && slug.current == $slug][0]{${PRODUCT_FIELDS}}`,
      { slug }
    )
    if (product) return product
  } catch (e) {
    console.error('Sanity fetch failed, checking seed products instead', e)
  }
  return getDemoProductBySlug(slug)
}
