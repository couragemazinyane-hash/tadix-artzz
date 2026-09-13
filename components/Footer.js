import Link from 'next/link'
import { site } from '../lib/site-config'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/logo.png" alt={site.name} className="footer-logo" />
          <p>{site.name}</p>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Shop</p>
          <Link href="/shop">All products</Link>
          <Link href="/cart">Cart</Link>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Info</p>
          <Link href="/returns">Shipping and returns</Link>
          <Link href="/terms">Terms and conditions</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Follow</p>
          <a href={site.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.socials.tiktok} target="_blank" rel="noreferrer">TikTok</a>
          <a href={site.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
