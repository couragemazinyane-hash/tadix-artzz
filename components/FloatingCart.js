'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/currency'
import BasketIcon from './BasketIcon'

export default function FloatingCart() {
  const { count, total } = useCart()
  const pathname = usePathname()
  const [bump, setBump] = useState(false)
  const prevCount = useRef(count)

  useEffect(() => {
    if (count > prevCount.current) {
      setBump(true)
      const timer = setTimeout(() => setBump(false), 600)
      prevCount.current = count
      return () => clearTimeout(timer)
    }
    prevCount.current = count
  }, [count])

  // Nothing to show, or we're already on the cart/checkout flow
  if (count === 0) return null
  if (pathname === '/cart' || pathname === '/checkout') return null

  return (
    <Link
      href="/cart"
      className={`floating-cart${bump ? ' is-bumping' : ''}`}
      aria-label={`View basket, ${count} items, ${formatPrice(total)}`}
    >
      <span className="floating-cart-icon">
        <BasketIcon size={24} />
        <span className="floating-cart-count">{count}</span>
      </span>
      <span className="floating-cart-total">{formatPrice(total)}</span>
    </Link>
  )
}
