export default function manifest() {
  return {
    name: 'Tadix Artz',
    short_name: 'Tadix Artz',
    description: 'Tadix Artz apparel. Made for both sides of you.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0d0d',
    theme_color: '#0d0d0d',
    icons: [
      { src: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { src: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { src: '/favicon-180.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
