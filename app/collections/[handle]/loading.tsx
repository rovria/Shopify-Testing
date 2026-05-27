export default function CollectionLoading() {
  return (
    <div className="pt-(--header-height) min-h-screen bg-white">

      {/* Filter bar skeleton */}
      <div className="bg-black h-10" />

      {/* Hero skeleton */}
      <div className="w-full h-[45vh] bg-stone-200 animate-pulse" />

      {/* Heading skeleton */}
      <div className="px-6 md:px-8 pt-8 pb-2">
        <div className="w-64 h-10 bg-stone-200 rounded animate-pulse" />
      </div>

      {/* Sort row skeleton */}
      <div className="px-6 md:px-8 flex justify-end py-4">
        <div className="w-20 h-4 bg-stone-200 rounded animate-pulse" />
      </div>

      {/* Product grid skeleton */}
      <div className="px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-square bg-stone-200 animate-pulse mb-2.5" />
              <div className="flex items-center justify-between gap-2 px-0.5">
                <div className="w-2/3 h-2.5 bg-stone-200 rounded animate-pulse" />
                <div className="w-1/5 h-2.5 bg-stone-200 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
