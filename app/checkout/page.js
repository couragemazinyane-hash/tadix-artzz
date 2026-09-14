'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '../../context/CartContext'
import { buildWhatsAppOrderLink } from '../../lib/whatsapp'
import { formatPrice } from '../../lib/currency'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Cash on delivery',
  })
  const [fallbackLink, setFallbackLink] = useState(null)

  useEffect(() => {
    if (items.length === 0 && !fallbackLink) {
      router.push('/shop')
    }
  }, [items.length, fallbackLink, router])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) return

    const link = buildWhatsAppOrderLink(form, items, total)
    setFallbackLink(link)

    // Try to open WhatsApp directly
    window.open(link, '_blank')

    clearCart()
  }

  if (items.length === 0 && !fallbackLink) {
    return null
  }

  return (
    <div className="page bag-page">
      <div className="bag-head">
        <h1 className="bag-title">Checkout</h1>
        <p className="bag-sub">Fill in your details, then confirm on WhatsApp</p>
      </div>

      <div className="checkout-summary">
        <div className="bag-summary-row bag-summary-total">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Full name
          <input name="name" required value={form.name} onChange={handleChange} />
        </label>

        <label>
          Phone number
          <input name="phone" required value={form.phone} onChange={handleChange} />
        </label>

        <label>
          Delivery address / area
          <input name="address" required value={form.address} onChange={handleChange} />
        </label>

        <label>
          Payment method
          <select name="payment" value={form.payment} onChange={handleChange}>
            <option>Cash on delivery</option>
            <option>Mobile money</option>
            <option>Bank transfer</option>
          </select>
        </label>

        <button type="submit" className="button button-block button-pill">
          Send order on WhatsApp
        </button>
        <p className="checkout-note">You will confirm your order and payment directly with us on WhatsApp.</p>
      </form>

      {fallbackLink && (
        <p className="fallback-note">
          If WhatsApp didn&apos;t open automatically,{' '}
          <a href={fallbackLink} target="_blank" rel="noreferrer">
            tap here to send your order
          </a>
          .
        </p>
      )}
    </div>
  )
}
