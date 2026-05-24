import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind MAISON — considered design, enduring quality.',
}

export default function AboutPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Our Story
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          About MAISON
        </h1>

        <div className="space-y-8 font-sans text-sm text-stone-600 leading-relaxed">
          <p>
            MAISON was founded on a single conviction: that the clothes we wear every day
            deserve the same thoughtfulness as the spaces we inhabit. We design with
            restraint, choosing materials that age well and silhouettes that resist trend.
          </p>
          <p>
            Every piece is developed in close partnership with family-run ateliers across
            Europe and Japan — makers who share our commitment to craft over speed. We
            release collections seasonally, not monthly, because quality cannot be rushed.
          </p>
          <p>
            We believe in transparency. Our prices reflect fair wages, premium materials,
            and the time it takes to make something properly. Nothing more, nothing less.
          </p>
        </div>

      </div>
    </main>
  )
}
