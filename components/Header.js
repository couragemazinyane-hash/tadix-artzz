'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '../context/CartContext'
import BasketIcon from './BasketIcon'

export default function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <Link href="/" className="logo" onClick={() => setMenuOpen(false)}>
        <img src="/logo.png" alt="Tadix Artz" className="logo-mark" />
      </Link>

      <nav className="nav-desktop">
        <Link href="/shop">Shop</Link>
        <Link href="/cart" className="nav-cart" aria-label={`Basket, ${count} items`}>
          <BasketIcon />
          <span>Basket</span>
          {count > 0 && <span className="nav-cart-count">{count}</span>}
        </Link>
      </nav>

      <button
        className="hamburger"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {menuOpen && (
        <>
          <button
            className="nav-backdrop"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="nav-mobile">
            <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link href="/cart" onClick={() => setMenuOpen(false)}>Cart ({count})</Link>
          <Link href="/returns" onClick={() => setMenuOpen(false)}>Shipping and returns</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        </>
      )}
    </header>
  )
}
