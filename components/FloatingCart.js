'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/currency'
import BasketIcon from './BasketIcon'

export default function FloatingCart() {
  const { count, total } = useCart()
  const pathname = usePathname()

  // Nothing to show, or we're already on the cart/checkout flow
  if (count === 0) return null
  if (pathname === '/cart' || pathname === '/checkout') return null

  return (
    <Link href="/cart" className="floating-cart" aria-label={`View basket, ${count} items, ${formatPrice(total)}`}>
      <span className="floating-cart-icon">
        <BasketIcon size={24} />
        <span className="floating-cart-count">{count}</span>
      </span>
      <span className="floating-cart-total">{formatPrice(total)}</span>
    </Link>
  )
}
