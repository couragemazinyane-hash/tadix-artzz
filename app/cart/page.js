'use client'

import Link from 'next/link'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../lib/currency'
import { resolveImageUrl } from '../../lib/sanity'
import BasketIcon from '../../components/BasketIcon'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, count } = useCart()

  if (items.length === 0) {
    return (
      <div className="page bag-page">
        <div className="bag-empty">
          <BasketIcon size={40} />
          <h1 className="bag-title">Your basket is empty</h1>
          <p className="empty-note">Add something you love and it will show up here.</p>
          <Link href="/shop" className="button">
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page bag-page">
      <header className="bag-head">
        <h1 className="bag-title">Basket</h1>
        <p className="bag-sub">
          {count} {count === 1 ? 'item' : 'items'} <span aria-hidden="true">|</span> {formatPrice(total)}
        </p>
      </header>

      <div className="bag-list">
        {items.map((item) => {
          const img = resolveImageUrl(item.image, 200)
          return (
            <div key={item.lineId} className="bag-line">
              <div className="bag-thumb">
                {img ? (
                  <img src={img || "/placeholder.svg"} alt={item.name} />
                ) : (
                  <span className="bag-thumb-fallback" aria-hidden="true">
                    <BasketIcon size={22} />
                  </span>
                )}
              </div>

              <div className="bag-line-body">
                <p className="bag-line-price">{formatPrice(item.price)}</p>
                <p className="bag-line-name">{item.name}</p>
                {(item.size || item.color) && (
                  <p className="bag-line-variant">
                    {[item.size ? `Size ${item.size}` : null, item.color]
                      .filter(Boolean)
                      .join(' / ')}
                  </p>
                )}

                <div className="bag-qty">
                  <button
                    type="button"
                    aria-label={item.quantity === 1 ? 'Remove item' : 'Decrease quantity'}
                    onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                  >
                    {item.quantity === 1 ? <TrashIcon /> : '−'}
                  </button>
                  <span className="bag-qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="bag-remove"
                aria-label="Remove item"
                onClick={() => removeItem(item.lineId)}
              >
                <TrashIcon />
              </button>
            </div>
          )
        })}
      </div>

      <section className="bag-summary" aria-label="Order summary">
        <h2>Summary</h2>
        <div className="bag-summary-row">
          <span>Subtotal</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="bag-summary-row bag-summary-total">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </section>

      <Link href="/checkout" className="button button-block button-pill">
        Go to checkout
      </Link>
    </div>
  )
}

function TrashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 7h16" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
    </svg>
  )
}
