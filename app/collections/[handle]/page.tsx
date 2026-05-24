import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Metadata } from 'next'
import { getCollectionWithProducts } from '@/lib/shopify'
import CollectionHeader from '@/components/collection/CollectionHeader'
import SortSelector from '@/components/collection/SortSelector'
import { SORT_MAP, SortValue } from '@/lib/sort'
import ProductCard from '@/components/product/ProductCard'

export const revalidate = 60

type Props = {
  params: Promise<{ handle: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const collection = await getCollectionWithProducts({ handle, first: 1 })
  if (!collection) return {}
  return {
    title: collection.title,
    description: collection.description || collection.seo.description || undefined,
  }
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { handle } = await params
  const { sort: sortParam } = await searchParams

  const sort = (Array.isArray(sortParam) ? sortParam[0] : sortParam ?? 'featured') as SortValue
  const { sortKey, reverse } = SORT_MAP[sort] ?? SORT_MAP.featured

  const collection = await getCollectionWithProducts({
    handle,
    first: 48,
    sortKey,
    reverse,
  })

  if (!collection) notFound()

  const products = collection.products.nodes

  return (
    <main className="pt-(--header-height) min-h-screen">

      <CollectionHeader
        title={collection.title}
        description={collection.description}
        productCount={products.length}
      />

      <div className="px-6 md:px-10 lg:px-16 py-10 md:py-14">

        {/* Sort bar */}
        <div className="flex justify-end mb-8">
          <Suspense fallback={null}>
            <SortSelector currentSort={sort} />
          </Suspense>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">
            {products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                priority={i < 4}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-32">
            <p className="font-sans text-sm tracking-widest uppercase text-stone-400">
              No products in this collection
            </p>
          </div>
        )}

      </div>
    </main>
  )
}
