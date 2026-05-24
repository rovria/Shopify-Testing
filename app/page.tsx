// app/page.tsx
//
// The homepage. This is a SERVER COMPONENT.
// It fetches data from Shopify on the server, then passes it to
// client components for rendering and animation.
//
// Data fetched here:
//   - Featured products (newest 8)
//
// Rendering: ISR — cached at the edge, revalidates every 60 seconds.
// This means the homepage loads instantly from a CDN near the user.

import { getProducts } from '@/lib/shopify'
import Hero from '@/components/home/Hero'
import FeaturedProducts from '@/components/home/FeaturedProducts'

// This tells Next.js to revalidate (rebuild) this page every 60 seconds.
// The first visitor after 60s triggers a background rebuild.
// All other visitors get the cached version instantly.
export const revalidate = 60

export default async function HomePage() {
  // Runs on the server — Shopify credentials never reach the browser
  const products = await getProducts({ first: 8, sortKey: 'CREATED_AT', reverse: true })

  return (
    <main>
      <Hero />
      <FeaturedProducts products={products} />
      <EditorialBanner />
    </main>
  )
}

// A purely decorative section — no data needed, no component file required
// for something this simple. We'll extract it if it grows.
function EditorialBanner() {
  return (
    <section className="py-30 md:py-42 px-6 md:px-16 text-center">
      <p className={[
        'font-serif text-4xl md:text-5xl lg:text-6xl',
        'tracking-tighter text-balance',
        'max-w-4xl mx-auto',
        'text-stone-800',
      ].join(' ')}>
        Considered design.<br />
        <em className="not-italic text-stone-400">Enduring quality.</em>
      </p>
    </section>
  )
}