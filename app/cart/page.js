'use client'

import Link from 'next/link'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../lib/currency'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link href="/shop" className="button">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Your cart</h1>
      <div className="cart-list">
        {items.map((item) => (
          <div key={item.lineId} className="cart-line">
            <div>
              <p className="cart-line-name">{item.name}</p>
              {(item.size || item.color) && (
                <p className="cart-line-variant">
                  {[item.size, item.color].filter(Boolean).join(' / ')}
                </p>
              )}
            </div>
            <div className="cart-line-qty">
              <button onClick={() => updateQuantity(item.lineId, item.quantity - 1)}>
                −
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.lineId, item.quantity + 1)}>
                +
              </button>
            </div>
            <p>{formatPrice(item.price * item.quantity)}</p>
            <button className="remove-link" onClick={() => removeItem(item.lineId)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <p>Total</p>
        <p>{formatPrice(total)}</p>
      </div>

      <Link href="/checkout" className="button">
        Checkout
      </Link>
    </div>
  )
}
