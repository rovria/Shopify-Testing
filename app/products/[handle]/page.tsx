// app/products/[handle]/page.tsx
//
// Individual product page. The most important page for conversion.
//
// Layout: two-column on desktop
//   Left (60%):  ProductGallery — image viewer
//   Right (40%): ProductInfo    — title, price, variants, add to cart
//
// The right column is sticky — it stays in view as you scroll through
// multiple product images on the left. Standard luxury ecommerce pattern.

import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/shopify'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import ProductCard from '@/components/product/ProductCard'

export const revalidate = 30

// Pre-build the 24 most recently updated product pages at deploy time.
// Everything else builds on first request via ISR.
export async function generateStaticParams() {
  const products = await getProducts({ first: 24 })
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) return {}

  return {
    title:       product.seo.title       || product.title,
    description: product.seo.description || product.description,
    openGraph: {
      title:  product.title,
      images: product.featuredImage
        ? [{ url: product.featuredImage.url, alt: product.featuredImage.altText ?? product.title }]
        : [],
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) notFound()

  // Related products — same tag as first tag on this product, or just recent
  const relatedProducts = await getProducts({ first: 4 })

  return (
    <main className="pt-[var(--header-height)]">

      {/* ── PRODUCT SECTION ────────────────────────────────────── */}
      <section className={[
        'px-6 md:px-10 lg:px-16',
        'py-10 md:py-16',
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px]',
        'gap-8 md:gap-12 lg:gap-16',
        'max-w-[1600px] mx-auto',
      ].join(' ')}>

        {/* Gallery — left column */}
        <ProductGallery
          images={product.images.nodes}
          title={product.title}
        />

        {/* Info — right column, sticky on desktop */}
        <div className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start">
          <ProductInfo product={product} />
        </div>

      </section>

      {/* ── RELATED PRODUCTS ───────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-stone-200 px-6 md:px-10 lg:px-16 py-16 md:py-22">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-3">
                You May Also Like
              </p>
              <h2 className="font-serif text-4xl tracking-tighter">
                Related Products
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

    </main>
  )
}