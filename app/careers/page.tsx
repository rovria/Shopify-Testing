import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the MAISON team.',
}

export default function CareersPage() {
  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-32">

        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-6">
          Join Us
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter mb-12">
          Careers
        </h1>

        <p className="font-sans text-sm text-stone-600 leading-relaxed mb-16">
          We are a small, focused team. We hire slowly and invest deeply in the people
          who join us. If you care about craft, precision, and building things that last,
          we would like to hear from you.
        </p>

        <div className="border-t border-stone-200 pt-12">
          <p className="font-sans text-sm text-stone-400 tracking-widest uppercase text-center">
            No open roles at this time
          </p>
          <p className="font-sans text-xs text-stone-400 text-center mt-3">
            Send a speculative application to{' '}
            <a
              href="mailto:careers@maison.com"
              className="underline hover:text-black transition-colors duration-300"
            >
              careers@maison.com
            </a>
          </p>
        </div>

      </div>
    </main>
  )
}
