'use client'

import { useState } from 'react'
import { resolveImageUrl } from '../lib/sanity'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/currency'

export default function ProductDetail({ product }) {
  const { addItem } = useCart()
  const variants = product.variants || []
  const [selectedVariant, setSelectedVariant] = useState(
    variants.find((v) => v.inStock) || variants[0] || null
  )
  const [side, setSide] = useState('front')
  const [added, setAdded] = useState(false)

  const comingSoon = product.status === 'Coming Soon' || product.price == null
  const outOfStock = variants.length > 0 && !variants.some((v) => v.inStock)
  const hasBack = Boolean(product.backImage)

  const activeImageUrl = resolveImageUrl(
    side === 'back' && hasBack ? product.backImage : product.frontImage,
    900
  )

  function handleAddToCart() {
    if (comingSoon) return
    if (selectedVariant && !selectedVariant.inStock) return
    addItem(product, selectedVariant, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="product-detail">
      <div className="product-images">
        <div className="image-frame">
          {activeImageUrl && <img src={activeImageUrl} alt={product.name + ' ' + side} />}
        </div>

        <div className="side-toggle" role="tablist" aria-label="Front or back view">
          <button
            type="button"
            className={'side-toggle-btn' + (side === 'front' ? ' active' : '')}
            onClick={() => setSide('front')}
          >
            Front
          </button>
          <button
            type="button"
            className={'side-toggle-btn' + (side === 'back' ? ' active' : '')}
            onClick={() => hasBack && setSide('back')}
            disabled={!hasBack}
            title={hasBack ? '' : 'Back photo coming soon'}
          >
            Back{!hasBack ? ' (soon)' : ''}
          </button>
        </div>

        {(product.images || []).length > 0 && (
          <div className="extra-images">
            {product.images.map((img, i) => (
              <img key={i} src={resolveImageUrl(img, 400)} alt={product.name + ' detail'} />
            ))}
          </div>
        )}
      </div>

      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">{comingSoon ? 'Coming soon' : formatPrice(product.price)}</p>
        {product.description && <p className="description">{product.description}</p>}

        {variants.length > 0 && (
          <div className="variant-picker">
            <p>Select size and color:</p>
            <div className="variant-options">
              {variants.map((v, i) => (
                <button
                  key={i}
                  disabled={!v.inStock}
                  className={
                    'variant-option' +
                    (selectedVariant === v ? ' selected' : '') +
                    (!v.inStock ? ' sold-out' : '')
                  }
                  onClick={() => setSelectedVariant(v)}
                >
                  {[v.size, v.color].filter(Boolean).join(' / ')}
                  {!v.inStock && ' (Sold out)'}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          className="button"
          onClick={handleAddToCart}
          disabled={comingSoon || outOfStock || (selectedVariant && !selectedVariant.inStock)}
        >
          {comingSoon
            ? 'Coming soon'
            : outOfStock
            ? 'Sold out'
            : added
            ? 'Added'
            : 'Add to cart'}
        </button>
      </div>
    </div>
  )
}
