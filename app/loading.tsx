// app/loading.tsx
// Shown during initial page load while server components fetch data.

export default function Loading() {
  return (
    <div className="pt-[var(--header-height)] flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-px h-12 bg-stone-300 animate-pulse" />
        <p className="font-sans text-2xs tracking-widest uppercase text-stone-400">
          Loading
        </p>
      </div>
    </div>
  )
}