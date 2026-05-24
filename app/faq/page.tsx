import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about MAISON.',
}

const FAQS = [
  {
    q: 'How do I find my size?',
    a: 'Visit our Size Guide for measurements in centimetres. If you are between sizes, we recommend sizing up. You can also email fit@maison.com and our team will help.',
  },
  {
    q: 'How long does delivery take?',
    a: 'UK standard delivery takes 3–5 working days. EU delivery takes 5–8 working days. International orders take 7–18 working days depending on destination. See our Shipping page for full details.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: 'We accept returns on unworn, unwashed items within 30 days of delivery. We do not process direct exchanges — please return and place a new order. Email returns@maison.com to begin the process.',
  },
  {
    q: 'Do you offer repairs?',
    a: 'Yes. We offer free repairs on any MAISON piece, for life. Email repairs@maison.com with a description and photo of the issue.',
  },
  {
    q: 'Where are your clothes made?',
    a: 'We work with family-run ateliers in Portugal, Italy, and Japan. We visit each supplier at least once a year and publish our full supply-chain map annually.',
  },
  {
    q: 'How do I care for my garments?',
    a: 'Each piece includes care instructions on the label. As a general rule: cold wash, gentle cycle, lay flat to dry. Never tumble dry wool or silk.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we ship to over 60 countries. Duties and taxes may apply depending on your destination — these are the responsibility of the customer.',
  },
]

export default function FAQPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Help
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          Frequently Asked Questions
        </h1>

        <div className="divide-y divide-stone-200">
          {FAQS.map(({ q, a }) => (
            <div key={q} className="py-7">
              <h2 className="font-serif text-xl tracking-tight text-black mb-3">{q}</h2>
              <p className="font-sans text-sm text-stone-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-10 border-t border-stone-200">
          <p className="font-sans text-sm text-stone-500">
            Still have a question?{' '}
            <a href="/contact" className="underline hover:text-black transition-colors duration-300">
              Contact us
            </a>
            .
          </p>
        </div>

      </div>
    </main>
  )
}
