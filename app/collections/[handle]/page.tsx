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

  const products     = collection.products.nodes
  const hasNextPage  = collection.products.pageInfo.hasNextPage

  return (
    <main className="pt-(--header-height) min-h-screen bg-white">

      {/* Filter bar + hero + heading */}
      <CollectionHeader
        title={collection.title}
        description={collection.description}
        productCount={products.length}
        image={collection.image}
      />

      {/* Sort row + product grid */}
      <div className="px-6 md:px-8">

        {/* Sort row */}
        <div className="flex justify-end py-4">
          <Suspense fallback={null}>
            <SortSelector currentSort={sort} />
          </Suspense>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
            {products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                priority={i < 3}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-32">
            <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400">
              No products in this collection
            </p>
          </div>
        )}

        {/* Load more indicator */}
        {hasNextPage && (
          <div className="py-16 flex items-center justify-center">
            <p className="font-serif text-[10px] tracking-[0.18em] uppercase text-stone-400">
              LOADING MORE...
            </p>
          </div>
        )}

        {/* Bottom spacing */}
        <div className="h-16" />
      </div>

    </main>
  )
}
