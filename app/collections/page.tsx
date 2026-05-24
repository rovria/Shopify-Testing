import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getCollections } from '@/lib/shopify'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Browse all MAISON collections.',
}

export default async function CollectionsPage() {
  const collections = await getCollections(20)

  return (
    <main className="pt-[var(--header-height)] min-h-screen">

      <div className="px-6 md:px-16 pt-16 pb-10 md:pt-20 md:pb-12 border-b border-stone-200">
        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-5">
          Browse
        </p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl tracking-tighter">
          All Collections
        </h1>
      </div>

      <section className="px-6 md:px-10 lg:px-16 py-12 md:py-16">
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {collections.map((collection, i) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.handle}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 mb-4">
                  {collection.image ? (
                    <Image
                      src={collection.image.url}
                      alt={collection.image.altText ?? collection.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      priority={i < 3}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-stone-200 flex items-center justify-center">
                      <span className="font-serif text-5xl text-stone-300">
                        {collection.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl tracking-tight group-hover:text-stone-500 transition-colors duration-300">
                    {collection.title}
                  </h2>
                  <span className="font-sans text-xs tracking-widest uppercase text-stone-400 group-hover:text-black transition-colors duration-300">
                    Shop →
                  </span>
                </div>

                {collection.description && (
                  <p className="font-sans text-xs text-stone-500 mt-1 line-clamp-1">
                    {collection.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-32">
            <p className="font-sans text-sm tracking-widest uppercase text-stone-400">
              No collections found
            </p>
          </div>
        )}
      </section>

    </main>
  )
}
