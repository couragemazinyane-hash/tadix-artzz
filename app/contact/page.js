import { site } from '../../lib/site-config'

export const metadata = { title: 'Contact | Tadix Artz' }

export default function ContactPage() {
  const whatsappLink = 'https://wa.me/' + site.whatsappNumber

  return (
    <div className="page legal-page">
      <h1>Contact</h1>
      <p>
        The fastest way to reach us is on WhatsApp. Message us there for
        order questions, sizing help, or anything else.
      </p>

      <a href={whatsappLink} target="_blank" rel="noreferrer" className="button">
        Message us on WhatsApp
      </a>

      <h2 style={{ marginTop: '2.5rem' }}>Find us online</h2>
      <p>
        <a href={site.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
        {' · '}
        <a href={site.socials.tiktok} target="_blank" rel="noreferrer">TikTok</a>
        {' · '}
        <a href={site.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
      </p>
    </div>
  )
}
