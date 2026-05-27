import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, getProducts } from '@/lib/shopify'
import ProductPageLayout from '@/components/product/ProductPageLayout'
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
      <ProductPageLayout product={product} />

      {/* ── YOU MIGHT ALSO LIKE ────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#EFEFEF] pt-10 pb-0">
          <h2 className="font-serif text-[11px] tracking-[0.22em] uppercase text-black px-6 md:px-10 mb-6">
            YOU MIGHT ALSO LIKE
          </h2>

          <div className="grid grid-cols-3 gap-1">
            {relatedProducts.slice(0, 3).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
