import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: 'Shipping rates, delivery times, and our returns policy.',
}

const SHIPPING_ROWS = [
  { region: 'United Kingdom',  service: 'Standard (3–5 days)',  cost: 'Free over £150 / £5' },
  { region: 'United Kingdom',  service: 'Express (1–2 days)',   cost: '£12' },
  { region: 'European Union',  service: 'Standard (5–8 days)',  cost: 'Free over £200 / £10' },
  { region: 'United States',   service: 'Standard (7–12 days)', cost: 'Free over £200 / £14' },
  { region: 'Rest of World',   service: 'Standard (10–18 days)',cost: '£18' },
]

export default function ShippingPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Delivery
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          Shipping & Returns
        </h1>

        <div className="space-y-12 font-sans text-sm text-stone-600 leading-relaxed">

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-6">Shipping</h2>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="text-left py-3 pr-6 font-sans tracking-widest uppercase text-stone-400 font-normal">Region</th>
                  <th className="text-left py-3 pr-6 font-sans tracking-widest uppercase text-stone-400 font-normal">Service</th>
                  <th className="text-left py-3 font-sans tracking-widest uppercase text-stone-400 font-normal">Cost</th>
                </tr>
              </thead>
              <tbody>
                {SHIPPING_ROWS.map((row, i) => (
                  <tr key={i} className="border-b border-stone-100">
                    <td className="py-3 pr-6 text-stone-600">{row.region}</td>
                    <td className="py-3 pr-6 text-stone-600">{row.service}</td>
                    <td className="py-3 text-stone-600">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Returns</h2>
            <p>
              We accept returns on unworn, unwashed items in original condition within
              30 days of delivery. Items must be returned in their original packaging
              with all tags attached.
            </p>
            <p className="mt-4">
              To initiate a return, email{' '}
              <a href="mailto:returns@maison.com" className="underline hover:text-black transition-colors duration-300">
                returns@maison.com
              </a>{' '}
              with your order number. We will send a prepaid label within one business day.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-4">Exchanges</h2>
            <p>
              We do not process direct exchanges. Please return your item for a refund
              and place a new order for the size or colour you need.
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}
