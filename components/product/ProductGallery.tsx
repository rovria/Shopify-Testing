import Image from 'next/image'
import { ShopifyImage } from '@/lib/shopify/types'

interface ProductGalleryProps {
  images: ShopifyImage[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  if (!images.length) {
    return (
      <div
        className="relative flex items-center justify-center"
        style={{ height: 'calc(100vh - var(--header-height))' }}
      >
        <span className="font-sans text-xs tracking-widest uppercase text-[#737373]">No Image</span>
      </div>
    )
  }

  return (
    <div>
      {images.map((image, i) => (
        <div
          key={image.url}
          className="relative w-full"
          style={{ height: 'calc(100vh - var(--header-height))' }}
        >
          <Image
            src={image.url}
            alt={image.altText ?? `${title} — view ${i + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-contain"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  )
}
