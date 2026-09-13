export const metadata = { title: 'Privacy Policy | Tadix Artz' }

export default function PrivacyPage() {
  return (
    <div className="page legal-page">
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: [add date before launch]</p>

      <h2>1. What we collect</h2>
      <p>
        When you place an order, we collect the information you provide at
        checkout: your name, phone number, and delivery address. This
        information is sent to us directly through WhatsApp so we can
        confirm and fulfil your order.
      </p>

      <h2>2. How we use your information</h2>
      <p>
        We use the information you give us only to process your order,
        arrange delivery, and communicate with you about your purchase. We
        do not sell or share your information with third parties for
        marketing purposes.
      </p>

      <h2>3. Cart data</h2>
      <p>
        Items you add to your cart are stored in your own browser and are
        not saved on our servers unless you complete checkout.
      </p>

      <h2>4. Cookies and analytics</h2>
      <p>
        This site may use basic analytics to understand how visitors use
        the site, such as which pages are viewed. This data is not used to
        personally identify you.
      </p>

      <h2>5. Data retention</h2>
      <p>
        We keep order-related information for as long as needed to fulfil
        your order and to meet any legal or accounting requirements.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You can ask us at any time what information we hold about you, or
        ask us to delete it, by contacting us through our{' '}
        <a href="/contact">contact page</a> or on WhatsApp.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Any changes will be
        posted on this page.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about this policy can be sent to us on WhatsApp or through
        our <a href="/contact">contact page</a>.
      </p>

      <p className="legal-disclaimer">
        This page is a general template and has not been reviewed by a
        lawyer. Please have it checked by a qualified professional before
        relying on it.
      </p>
    </div>
  )
}
