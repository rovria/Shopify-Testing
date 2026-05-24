import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Size Guide',
  description: 'Find your perfect MAISON fit.',
}

const TOPS = [
  { size: 'XS', chest: '80–84', waist: '62–66', hip: '86–90' },
  { size: 'S',  chest: '84–88', waist: '66–70', hip: '90–94' },
  { size: 'M',  chest: '88–92', waist: '70–74', hip: '94–98' },
  { size: 'L',  chest: '92–96', waist: '74–78', hip: '98–102' },
  { size: 'XL', chest: '96–100',waist: '78–82', hip: '102–106' },
]

export default function SizeGuidePage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Fit
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-6">
          Size Guide
        </h1>
        <p className="font-sans text-sm text-stone-500 leading-relaxed mb-12">
          All measurements are in centimetres and refer to body measurements, not garment measurements.
          If you are between sizes, we recommend sizing up.
        </p>

        <section className="mb-12">
          <h2 className="font-serif text-2xl tracking-tight text-black mb-6">Tops & Outerwear</h2>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200">
                {['Size', 'Chest', 'Waist', 'Hip'].map(h => (
                  <th key={h} className="text-left py-3 pr-6 font-sans tracking-widest uppercase text-stone-400 font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOPS.map((row) => (
                <tr key={row.size} className="border-b border-stone-100">
                  <td className="py-3 pr-6 font-medium text-black">{row.size}</td>
                  <td className="py-3 pr-6 text-stone-600">{row.chest}</td>
                  <td className="py-3 pr-6 text-stone-600">{row.waist}</td>
                  <td className="py-3 text-stone-600">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <p className="font-sans text-xs text-stone-400 leading-relaxed">
          Need help? Email{' '}
          <a href="mailto:fit@maison.com" className="underline hover:text-black transition-colors duration-300">
            fit@maison.com
          </a>{' '}
          and our team will guide you to the right size.
        </p>

      </div>
    </main>
  )
}
