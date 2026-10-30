'use client'

import { useEffect, useState } from 'react'

const slides = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8071-DqwM9FBBG4Hfe9qr8TF70ro833RWjH.jpeg',
    alt: 'Tadix Artz model wearing a black graphic hoodie with a Bible',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8073-TWjSStlJrpH3TxmFylV3Is8SMicCUq.jpeg',
    alt: 'Tadix Artz model standing in a field wearing a black hoodie',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8074-XESoHX5DaJIQ8Bf6p5Ndv0axr79Jiq.jpeg',
    alt: 'Tadix Artz model seated in a field wearing a hooded sweatshirt',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8075-8MBlf1cdXvWVZdTo3jzxthdzKHbitv.jpeg',
    alt: 'Close portrait of a Tadix Artz model revealing a face covering',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8072-Zm7ntoaem8h419lq1OSaGDhXDt2iIU.jpeg',
    alt: 'Vintage collage of religious imagery and symbolism',
  },
]

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="hero-slideshow" aria-label="Tadix Artz campaign images">
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`hero-slide ${index === activeIndex ? 'is-active' : ''}`}
          aria-hidden={index !== activeIndex}
        />
      ))}
      <div className="hero-slide-overlay" />
      <div className="hero-top-branding">
        <img src="/wordmark.png" alt="Tadix Artz" className="hero-wordmark-watermark" />
        <img src="/logo.png" alt="" className="hero-mark-watermark" aria-hidden="true" />
      </div>
      <div className="hero-slide-caption">
        <img src="/wordmark.png" alt="Tadix Artz" className="hero-quote-wordmark" />
        <p className="hero-quote">An external expression of an internal world, where obscurity becomes art, and silence acquires a language of its own.</p>
      </div>
    </div>
  )
}
