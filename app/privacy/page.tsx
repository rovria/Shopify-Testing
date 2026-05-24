import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MAISON collects and uses your personal data.',
}

export default function PrivacyPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Legal
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-4">
          Privacy Policy
        </h1>
        <p className="font-sans text-xs text-stone-400 mb-12">Last updated: May 2026</p>

        <div className="space-y-10 font-sans text-sm text-stone-600 leading-relaxed">

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">What we collect</h2>
            <p>
              When you place an order we collect your name, email address, shipping address,
              and payment information. Payment details are processed securely by Shopify Payments
              and are never stored on our servers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">How we use it</h2>
            <p>
              We use your information to fulfil orders, send order confirmations and shipping
              updates, and respond to customer service enquiries. We do not sell or share your
              data with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Cookies</h2>
            <p>
              We use essential cookies to keep your cart session active. We do not use
              third-party tracking cookies or retargeting pixels.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Your rights</h2>
            <p>
              Under GDPR you have the right to access, correct, or delete the personal data
              we hold about you. To make a request, email{' '}
              <a href="mailto:privacy@maison.com" className="underline hover:text-black transition-colors duration-300">
                privacy@maison.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Contact</h2>
            <p>
              Questions about this policy? Email{' '}
              <a href="mailto:privacy@maison.com" className="underline hover:text-black transition-colors duration-300">
                privacy@maison.com
              </a>
              .
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}
