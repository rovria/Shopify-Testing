import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sustainability',
  description: 'Our commitment to responsible design and production.',
}

export default function SustainabilityPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Responsibility
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          Sustainability
        </h1>

        <div className="space-y-10 font-sans text-sm text-stone-600 leading-relaxed">
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-3">Materials</h2>
            <p>
              We source natural fibres — merino wool, organic cotton, linen, silk — from
              certified farms that maintain high standards for animal welfare and land
              stewardship. Synthetics appear only where performance demands it.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-3">Production</h2>
            <p>
              Our partner ateliers are all independently audited for fair wages and safe
              working conditions. We visit every supplier at least once a year and publish
              our full supply-chain map annually.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-3">Packaging</h2>
            <p>
              All packaging is either recycled, recyclable, or compostable. We have
              eliminated single-use plastic from our supply chain entirely.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-black mb-3">Longevity</h2>
            <p>
              The most sustainable garment is the one you keep for decades. We offer free
              repairs on any MAISON piece, for life.
            </p>
          </div>
        </div>

      </div>
    </main>
  )
}
