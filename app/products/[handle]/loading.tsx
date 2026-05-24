export default function ProductLoading() {
  return (
    <div className="pt-[var(--header-height)]">
      <div className="px-6 md:px-10 lg:px-16 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_420px] gap-8 md:gap-16 max-w-[1600px] mx-auto">

        {/* Gallery skeleton */}
        <div className="aspect-product bg-stone-100 animate-pulse" />

        {/* Info skeleton */}
        <div className="flex flex-col gap-6 pt-2">
          <div className="w-3/4 h-10 bg-stone-200 rounded animate-pulse" />
          <div className="w-1/4 h-5 bg-stone-200 rounded animate-pulse" />
          <div className="w-full h-px bg-stone-200 mt-2" />
          <div className="flex gap-2 mt-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-14 h-10 bg-stone-100 animate-pulse" />
            ))}
          </div>
          <div className="w-full h-14 bg-stone-200 animate-pulse mt-4" />
        </div>

      </div>
    </div>
  )
}