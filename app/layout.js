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
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon-180.png',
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
