// These show on the site until real products are published in Sanity Studio.
// Update or delete this file's usage once the client is publishing real
// products directly through Studio.

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

function sizeVariants() {
  return SIZES.map((size) => ({ size, color: null, inStock: true, stockCount: 10 }))
}

export const demoProducts = [
  {
    _id: 'demo-child-of-god-tee',
    name: 'Child of God Tee',
    slug: { current: 'child-of-god-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: 'Blackletter back print with a John 1:2 verse.',
    frontImage: '/products/child-of-god-tee.jpg',
    backImage: null,
    variants: sizeVariants(),
    featured: true,
    isDemo: true,
  },
  {
    _id: 'demo-crown-tee',
    name: 'Tadix Artz Crown Tee',
    slug: { current: 'crown-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: 'Tadix Artz wordmark with a hand drawn crown of thorns piece.',
    frontImage: '/products/crown-tee.jpg',
    backImage: null,
    variants: sizeVariants(),
    featured: true,
    isDemo: true,
  },
  {
    _id: 'demo-dino-tee',
    name: 'Tadix Artz Dino Tee',
    slug: { current: 'dino-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: 'Hand drawn dino graphic with the Tadix Artz wordmark.',
    frontImage: '/products/dino-tee.jpg',
    backImage: null,
    variants: sizeVariants(),
    featured: true,
    isDemo: true,
  },
  {
    _id: 'demo-saints-tee',
    name: 'Saints in Struggle Tee',
    slug: { current: 'saints-in-struggle-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: 'The Tadix Artz wordmark with the Saints in Struggle line, small chest placement.',
    frontImage: '/products/saints-tee-front.jpg',
    backImage: '/products/saints-tee-back.jpg',
    variants: sizeVariants(),
    featured: true,
    isDemo: true,
  },
  {
    _id: 'demo-faith-it-tee',
    name: 'Faith It Tee',
    slug: { current: 'faith-it-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: '"Faith it till you make it," 2025 graphic print.',
    frontImage: '/products/faith-it-tee-front.jpg',
    backImage: '/products/faith-it-tee-back.jpg',
    variants: sizeVariants(),
    featured: true,
    isDemo: true,
  },
  {
    _id: 'demo-couple-tee',
    name: 'Tadix Artz Graphic Tee',
    slug: { current: 'graphic-tee' },
    price: 250,
    status: 'Live',
    category: 'Tops',
    description: 'Illustrated graphic print with the Tadix Artz wordmark.',
    frontImage: '/products/couple-tee-front.jpg',
    backImage: '/products/couple-tee-back.jpg',
    variants: sizeVariants(),
    featured: false,
    isDemo: true,
  },
]

export function getDemoProductBySlug(slug) {
  return demoProducts.find((p) => p.slug.current === slug) || null
}
