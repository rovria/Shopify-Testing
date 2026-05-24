export const SORT_OPTIONS = [
  { label: 'Featured',        value: 'featured'    },
  { label: 'Newest',          value: 'newest'      },
  { label: 'Best Selling',    value: 'best-selling' },
  { label: 'Price: Low–High', value: 'price-asc'   },
  { label: 'Price: High–Low', value: 'price-desc'  },
] as const

export type SortValue = typeof SORT_OPTIONS[number]['value']

export const SORT_MAP: Record<SortValue, { sortKey: string; reverse: boolean }> = {
  'featured':     { sortKey: 'COLLECTION_DEFAULT', reverse: false },
  'newest':       { sortKey: 'CREATED',            reverse: true  },
  'best-selling': { sortKey: 'BEST_SELLING',        reverse: false },
  'price-asc':    { sortKey: 'PRICE',              reverse: false },
  'price-desc':   { sortKey: 'PRICE',              reverse: true  },
}
