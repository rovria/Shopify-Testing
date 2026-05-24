import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/shopify'
import ProductGallery from '@/components/product/ProductGallery'
import ProductInfo from '@/components/product/ProductInfo'
import ProductCard from '@/components/product/ProductCard'

export const revalidate = 30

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

  const relatedProducts = await getProducts({ first: 4 })

  return (
    <>
      {/* ── PRODUCT SPLIT ──────────────────────────────────────────
       *  Desktop: left column scrolls through stacked images;
       *           right panel is sticky — stays in view the whole time.
       *  Mobile:  stacked — images first, info below.
       * ─────────────────────────────────────────────────────────── */}
      <section
        className="flex flex-col lg:flex-row"
        style={{ marginTop: 'var(--header-height)' }}
      >
        {/* LEFT — scrollable image stack on grey */}
        <div className="flex-1 bg-[#EBEBEB]">
          <ProductGallery images={product.images.nodes} title={product.title} />
        </div>

        {/* RIGHT — sticky info panel */}
        <div className="lg:w-[440px] lg:shrink-0 border-t border-stone-200 lg:border-t-0 lg:border-l">
          <div
            className="lg:sticky lg:overflow-y-auto bg-[#F3F3F3]"
            style={{
              top:    'var(--header-height)',
              height: 'calc(100vh - var(--header-height))',
            }}
          >
            <ProductInfo product={product} />
          </div>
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
    </>
  )
}
