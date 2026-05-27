import { getProducts, getCollection } from '@/lib/shopify'
import Hero from '@/components/home/Hero'
import HomeGrid from '@/components/home/HomeGrid'

export const revalidate = 60

export default async function HomePage() {
  const [products, heroCollection, featuredCollection] = await Promise.all([
    getProducts({ first: 5, sortKey: 'CREATED_AT', reverse: true }),
    getCollection('ss-2026'),
    getCollection('frontpage'),
  ])

  const gridCollection = featuredCollection ?? heroCollection

  return (
    <main>
      <Hero
        image={heroCollection?.image}
        title={heroCollection?.title}
      />

      {gridCollection && products.length > 0 && (
        <HomeGrid
          products={products}
          featuredCollection={gridCollection}
        />
      )}
    </main>
  )
}
