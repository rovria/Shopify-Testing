'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useWishlist } from '@/context/WishlistContext'
import { formatPrice } from '@/lib/utils'

export default function WishlistPage() {
  const { items, toggle } = useWishlist()

  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="px-6 md:px-16 pt-16 pb-10 md:pt-20 md:pb-12 border-b border-stone-200">
        <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-5">
          Saved
        </p>
        <h1 className="font-serif text-5xl md:text-6xl tracking-tighter">
          Wishlist
          {items.length > 0 && (
            <span className="font-sans text-sm text-stone-400 ml-4 tracking-normal align-middle">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          )}
        </h1>
      </div>

      <section className="px-6 md:px-10 lg:px-16 py-12 md:py-16">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-6">
            <p className="font-sans text-sm tracking-widest uppercase text-stone-400">
              Your wishlist is empty
            </p>
            <Link
              href="/collections"
              className="font-sans text-xs tracking-widest uppercase border border-black px-8 py-4 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Browse Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">
            {items.map((item) => (
              <div key={item.id} className="group relative">
                {/* Remove button */}
                <button
                  onClick={() => toggle(item)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 flex items-center justify-center hover:bg-white transition-colors duration-200"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-black">
                    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
                  </svg>
                </button>

                <Link href={`/products/${item.handle}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-serif text-4xl text-stone-300">
                          {item.title.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-sans text-sm text-black group-hover:text-stone-500 transition-colors duration-300">
                      {item.title}
                    </p>
                    <p className="font-sans text-sm text-stone-500 whitespace-nowrap flex-shrink-0">
                      {formatPrice({ amount: item.price, currencyCode: item.currencyCode })}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
