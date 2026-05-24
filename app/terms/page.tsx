import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for shopping at MAISON.',
}

export default function TermsPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Legal
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-4">
          Terms of Service
        </h1>
        <p className="font-sans text-xs text-stone-400 mb-12">Last updated: May 2026</p>

        <div className="space-y-10 font-sans text-sm text-stone-600 leading-relaxed">

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Orders</h2>
            <p>
              By placing an order you confirm that all information provided is accurate and
              that you are authorised to use the payment method provided. We reserve the right
              to cancel orders at our discretion, in which case you will receive a full refund.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Pricing</h2>
            <p>
              All prices are shown in GBP and include VAT where applicable. Prices are subject
              to change without notice. The price charged will be the price shown at the time
              of purchase.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Intellectual Property</h2>
            <p>
              All content on this site — including photography, copy, and design — is the
              property of MAISON and may not be reproduced without written permission.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, MAISON shall not be liable for any
              indirect, incidental, or consequential damages arising from the use of this
              website or the purchase of our products.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Governing Law</h2>
            <p>
              These terms are governed by the laws of England and Wales. Any disputes shall
              be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Contact</h2>
            <p>
              Questions about these terms? Email{' '}
              <a href="mailto:legal@maison.com" className="underline hover:text-black transition-colors duration-300">
                legal@maison.com
              </a>
              .
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}
