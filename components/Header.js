'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <Link href="/" className="logo" onClick={() => setMenuOpen(false)}>
        <img src="/logo.png" alt="Tadix Artz" className="logo-mark" />
        <img src="/wordmark.png" alt="Tadix Artz, Saints in Struggle" className="logo-wordmark" />
      </Link>

      <nav className="nav-desktop">
        <Link href="/shop">Shop</Link>
        <Link href="/cart">Cart ({count})</Link>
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
        <div className="nav-mobile">
          <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link href="/cart" onClick={() => setMenuOpen(false)}>Cart ({count})</Link>
          <Link href="/returns" onClick={() => setMenuOpen(false)}>Shipping and returns</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  )
}
