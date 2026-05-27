// lib/shopify/types.ts
//
// These interfaces mirror the Shopify Storefront API's GraphQL schema.
// Every field here corresponds to a field we explicitly request in our queries.
// We only type what we actually use — no bloat.
//
// Reading order: start at the bottom (big objects) and work upward.
// The smaller types are building blocks for the larger ones.

// ─── PRIMITIVE TYPES ──────────────────────────────────────────────

// Money is always an object in Shopify — never a plain number.
// This prevents currency formatting bugs.
export interface Money {
  amount: string        // "149.00" — string to avoid float precision issues
  currencyCode: string  // "USD", "EUR", "GBP"
}

// Every Shopify image has these fields
export interface ShopifyImage {
  url: string
  altText: string | null
  width: number
  height: number
}

// SEO metadata — Shopify lets merchants set custom SEO per product
export interface SEO {
  title: string | null
  description: string | null
}

// ─── PRODUCT TYPES ────────────────────────────────────────────────

// A single selectable option value, e.g. { name: "Color", value: "Black" }
export interface SelectedOption {
  name: string
  value: string
}

// A product variant = a specific combination of options.
// "Wool Coat / Black / Size M" is one variant.
// Each variant has its own price, availability, and ID.
export interface ProductVariant {
  id: string                       // Shopify's global ID (gid://shopify/...)
  title: string                    // "Black / M"
  availableForSale: boolean
  selectedOptions: SelectedOption[]
  price: Money
  compareAtPrice: Money | null     // original price if on sale, else null
  image: ShopifyImage | null
}

// Product options define what customers choose.
// e.g. { name: "Color", values: ["Black", "Ivory", "Slate"] }
export interface ProductOption {
  id: string
  name: string
  values: string[]
}

// The full product object — this is what a product page needs
export interface Product {
  id: string
  handle: string            // URL slug — "merino-wool-coat"
  title: string
  description: string
  descriptionHtml: string   // rich text — we'll render this as HTML
  availableForSale: boolean
  productType: string
  tags: string[]
  priceRange: {
    minVariantPrice: Money
    maxVariantPrice: Money
  }
  options: ProductOption[]
  variants: {
    nodes: ProductVariant[]
  }
  images: {
    nodes: ShopifyImage[]
  }
  seo: SEO
  featuredImage: ShopifyImage | null
  updatedAt: string
}

// A slimmed-down product for collection grids and carousels.
// We don't need description or all variants — just enough to render a card.
export interface ProductCard {
  id: string
  handle: string
  title: string
  availableForSale: boolean
  priceRange: {
    minVariantPrice: Money
  }
  featuredImage: ShopifyImage | null
  // We grab the first variant for quick "add to cart" on hover
  variants: {
    nodes: Pick<ProductVariant, 'id' | 'availableForSale' | 'selectedOptions' | 'price'>[]
  }
}

// ─── COLLECTION TYPES ─────────────────────────────────────────────

export interface Collection {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  seo: SEO
  updatedAt: string
}

// A collection with its products — used on collection pages
export interface CollectionWithProducts extends Collection {
  products: {
    nodes: ProductCard[]
    pageInfo: {
      hasNextPage: boolean
      endCursor: string | null
    }
  }
}

// ─── CART TYPES ───────────────────────────────────────────────────

// A single line item in the cart
export interface CartItem {
  id: string                  // the cart line ID (not the product ID)
  quantity: number
  merchandise: {              // "merchandise" = the variant in Shopify's cart API
    id: string
    title: string             // variant title e.g. "Black / M"
    selectedOptions: SelectedOption[]
    product: {
      id: string
      handle: string
      title: string
      featuredImage: ShopifyImage | null
    }
    price: Money
  }
  cost: {
    totalAmount: Money        // quantity × price
  }
}

// The full cart object
export interface Cart {
  id: string
  checkoutUrl: string         // Shopify-hosted checkout — we redirect here to pay
  totalQuantity: number
  lines: {
    nodes: CartItem[]
  }
  cost: {
    subtotalAmount: Money
    totalAmount: Money
    totalTaxAmount: Money | null
  }
}

// ─── CUSTOMER TYPES ───────────────────────────────────────────────

export interface CustomerUserError {
  code: string
  field: string[] | null
  message: string
}

export interface CustomerAccessToken {
  accessToken: string
  expiresAt: string
}

export interface CustomerOrderLineItem {
  title: string
  quantity: number
  variant: {
    price: Money
    image: ShopifyImage | null
  } | null
}

export interface CustomerOrder {
  id: string
  name: string
  orderNumber: number
  processedAt: string
  financialStatus: string
  fulfillmentStatus: string
  currentTotalPrice: Money
  lineItems: {
    nodes: CustomerOrderLineItem[]
  }
}

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  orders: {
    nodes: CustomerOrder[]
  }
}

// ─── API RESPONSE TYPES ───────────────────────────────────────────
//
// Shopify wraps everything in a standard GraphQL response envelope.
// We need to unwrap this in our fetch function.

export interface ShopifyResponse<T> {
  data: T
  errors?: { message: string }[]
}