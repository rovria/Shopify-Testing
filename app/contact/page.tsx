import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the MAISON team.',
}

export default function ContactPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Get in Touch
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          Contact
        </h1>

        <div className="grid sm:grid-cols-2 gap-10 font-sans text-sm text-stone-600 leading-relaxed">

          <div>
            <h2 className="font-serif text-xl tracking-tight text-black mb-3">Customer Care</h2>
            <p className="mb-2">Monday – Friday, 9am – 6pm GMT</p>
            <a href="mailto:hello@maison.com" className="underline hover:text-black transition-colors duration-300">
              hello@maison.com
            </a>
          </div>

          <div>
            <h2 className="font-serif text-xl tracking-tight text-black mb-3">Orders & Returns</h2>
            <p className="mb-2">For order queries and returns.</p>
            <a href="mailto:orders@maison.com" className="underline hover:text-black transition-colors duration-300">
              orders@maison.com
            </a>
          </div>

          <div>
            <h2 className="font-serif text-xl tracking-tight text-black mb-3">Press</h2>
            <p className="mb-2">Editorial, collaboration, and partnerships.</p>
            <a href="mailto:press@maison.com" className="underline hover:text-black transition-colors duration-300">
              press@maison.com
            </a>
          </div>

          <div>
            <h2 className="font-serif text-xl tracking-tight text-black mb-3">Wholesale</h2>
            <p className="mb-2">Stockist and trade enquiries.</p>
            <a href="mailto:wholesale@maison.com" className="underline hover:text-black transition-colors duration-300">
              wholesale@maison.com
            </a>
          </div>

        </div>

        <div className="mt-16 pt-10 border-t border-stone-200">
          <p className="font-sans text-xs text-stone-400">
            We aim to respond to all enquiries within one business day.
          </p>
        </div>

      </div>
    </main>
  )
}
