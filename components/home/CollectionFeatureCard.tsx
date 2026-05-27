import Image from 'next/image'
import Link from 'next/link'
import { Collection } from '@/lib/shopify/types'

interface CollectionFeatureCardProps {
  collection: Collection
}

export default function CollectionFeatureCard({ collection }: CollectionFeatureCardProps) {
  return (
    <Link
      href={`/collections/${collection.handle}`}
      className="relative aspect-square overflow-hidden bg-stone-200 block group"
    >
      {/* ── Collection image ──────────────────────────────────────── */}
      {collection.image ? (
        <Image
          src={collection.image.url}
          alt={collection.image.altText ?? collection.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 bg-stone-300" />
      )}

      {/* ── Gradient overlay ──────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      {/* ── Text content — bottom-left ────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-2">

        <h2 className="font-serif text-xl font-bold uppercase tracking-tight text-white leading-tight">
          {collection.title}
        </h2>

        {collection.description && (
          <p className="font-serif text-[11px] tracking-[0.1em] text-white/70 leading-relaxed line-clamp-2">
            {collection.description}
          </p>
        )}

        <span className="font-serif text-[9px] tracking-[0.22em] uppercase text-white/60 mt-1">
          VIEW COLLECTION →
        </span>

      </div>
    </Link>
  )
}
