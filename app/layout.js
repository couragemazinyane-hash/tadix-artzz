import { UnifrakturCook } from 'next/font/google'
import { CartProvider } from '../context/CartContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingCart from '../components/FloatingCart'
import './globals.css'

const blackletter = UnifrakturCook({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-blackletter',
  display: 'swap',
})

export const metadata = {
  title: 'Tadix Artz',
  description: 'Tadix Artz apparel. Made for both sides of you.',
  icons: {
    icon: [{ url: '/app-icon.png', type: 'image/png' }],
    shortcut: '/app-icon.png',
    apple: '/app-icon.png',
  },
  openGraph: {
    title: 'Tadix Artz',
    description: 'Tadix Artz apparel. Made for both sides of you.',
    type: 'website',
    images: [{ url: '/app-icon.png', width: 960, height: 1280, alt: 'Tadix Artz character' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tadix Artz',
    description: 'Tadix Artz apparel. Made for both sides of you.',
    images: ['/app-icon.png'],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0d0d0d',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={blackletter.variable}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingCart />
        </CartProvider>
      </body>
    </html>
  )
}
