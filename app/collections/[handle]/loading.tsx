// Shown while the collection page fetches from Shopify.
// Matches the exact grid layout so there's no layout shift when content arrives.

export default function CollectionLoading() {
  return (
    <div className="pt-[var(--header-height)]">

      {/* Header skeleton */}
      <div className="px-6 md:px-16 pt-16 pb-10 border-b border-stone-200">
        <div className="w-16 h-3 bg-stone-200 rounded mb-5 animate-pulse" />
        <div className="w-48 h-10 bg-stone-200 rounded animate-pulse" />
      </div>
      <div className="px-6 md:px-16 py-4 border-b border-stone-200">
        <div className="w-20 h-3 bg-stone-200 rounded animate-pulse" />
      </div>

      {/* Product grid skeleton */}
      <div className="px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-product bg-stone-100 animate-pulse mb-4" />
              <div className="w-3/4 h-3 bg-stone-200 rounded animate-pulse mb-2" />
              <div className="w-1/4 h-3 bg-stone-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}