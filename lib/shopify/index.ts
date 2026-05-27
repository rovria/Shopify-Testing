// lib/shopify/index.ts
//
// THE SHOPIFY CLIENT — the only file that talks to Shopify directly.
//
// Architecture decision: one fetch function, many wrapper functions.
// This means:
//   • Error handling lives in ONE place
//   • API version lives in ONE place  
//   • Headers live in ONE place
//   • TypeScript generics make every response fully typed
//
// All functions here are called from Server Components or API routes.
// They NEVER run in the browser — env vars are server-only.

import {
  Cart,
  Collection,
  CollectionWithProducts,
  Customer,
  CustomerAccessToken,
  CustomerUserError,
  Product,
  ProductCard,
  ShopifyResponse,
} from './types'

import {
  GET_PRODUCT_QUERY,
  GET_PRODUCTS_QUERY,
  GET_PRODUCTS_BY_TAG_QUERY,
} from './queries/product'

import { SEARCH_QUERY } from './queries/search'

import {
  GET_COLLECTION_QUERY,
  GET_COLLECTION_WITH_PRODUCTS_QUERY,
  GET_COLLECTIONS_QUERY,
} from './queries/collection'

import {
  CREATE_CART_MUTATION,
  ADD_TO_CART_MUTATION,
  REMOVE_FROM_CART_MUTATION,
  UPDATE_CART_MUTATION,
  GET_CART_QUERY,
} from './queries/cart'

import {
  CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION,
  CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION,
  CUSTOMER_CREATE_MUTATION,
  GET_CUSTOMER_QUERY,
} from './queries/customer'

// ─── CONFIGURATION ────────────────────────────────────────────────

// Shopify releases a new API version quarterly.
// Using a fixed version means your app won't break when they update.
// Check https://shopify.dev/docs/api/usage/versioning for latest stable.
const SHOPIFY_API_VERSION = '2025-01'

const domain    = process.env.SHOPIFY_STORE_DOMAIN!
const token     = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!
const endpoint  = `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`

// ─── CORE FETCH FUNCTION ──────────────────────────────────────────
//
// Generic function — T is the shape of data we expect back.
// TypeScript infers T from how we call the function, so every
// caller gets a fully typed response without extra boilerplate.
//
// WHY native fetch() instead of axios or apollo-client?
//   Next.js extends native fetch() with caching superpowers.
//   We can pass { next: { revalidate: 60 } } to ISR-cache the response.
//   Third-party HTTP libraries don't get these Next.js cache extensions.

async function shopifyFetch<T>({
  query,
  variables,
  cache = 'force-cache',       // default: aggressively cache (ISR)
  revalidate,
}: {
  query: string
  variables?: Record<string, unknown>
  cache?: RequestCache
  revalidate?: number           // seconds — overrides cache for ISR
}): Promise<T> {
  
  const options: RequestInit & { next?: { revalidate?: number } } = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // This token is safe to use server-side — it's read-only and rate-limited
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
  }

  // Apply caching strategy
  // If revalidate is provided, use ISR (rebuild every N seconds)
  // Otherwise use the cache parameter
  if (revalidate !== undefined) {
    options.next = { revalidate }
  } else {
    options.cache = cache
  }

  const response = await fetch(endpoint, options)

  if (!response.ok) {
    throw new Error(
      `Shopify API error: ${response.status} ${response.statusText}`
    )
  }

  const json: ShopifyResponse<T> = await response.json()

  // GraphQL can return 200 OK but still have errors in the body
  if (json.errors?.length) {
    throw new Error(
      `Shopify GraphQL error: ${json.errors.map(e => e.message).join(', ')}`
    )
  }

  return json.data
}

// ─── PRODUCT FUNCTIONS ────────────────────────────────────────────

// Get a single product by handle (URL slug)
// Revalidates every 30 seconds — product data changes (inventory, price)
export async function getProduct(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{ product: Product | null }>({
    query: GET_PRODUCT_QUERY,
    variables: { handle },
    revalidate: 30,
  })
  return data.product
}

// Get multiple products — for homepage sections
export async function getProducts({
  first = 12,
  sortKey = 'CREATED_AT',
  reverse = true,
}: {
  first?: number
  sortKey?: string
  reverse?: boolean
} = {}): Promise<ProductCard[]> {
  const data = await shopifyFetch<{ products: { nodes: ProductCard[] } }>({
    query: GET_PRODUCTS_QUERY,
    variables: { first, sortKey, reverse },
    revalidate: 60,
  })
  return data.products.nodes
}

// Get products by tag — e.g. "new-arrivals"
export async function getProductsByTag(
  tag: string,
  first = 12
): Promise<ProductCard[]> {
  const data = await shopifyFetch<{ products: { nodes: ProductCard[] } }>({
    query: GET_PRODUCTS_BY_TAG_QUERY,
    variables: { tag, first },
    revalidate: 60,
  })
  return data.products.nodes
}

export async function searchProducts(
  query: string,
  first = 12
): Promise<{ results: ProductCard[]; totalCount: number }> {
  if (!query.trim()) return { results: [], totalCount: 0 }
  const data = await shopifyFetch<{
    search: { totalCount: number; nodes: ProductCard[] }
  }>({
    query: SEARCH_QUERY,
    variables: { query, first },
    cache: 'no-store',
  })
  return {
    results:    data.search.nodes ?? [],
    totalCount: data.search.totalCount ?? 0,
  }
}

// ─── COLLECTION FUNCTIONS ─────────────────────────────────────────

export async function getCollection(handle: string): Promise<Collection | null> {
  const data = await shopifyFetch<{ collection: Collection | null }>({
    query: GET_COLLECTION_QUERY,
    variables: { handle },
    revalidate: 60,
  })
  return data.collection
}

export async function getCollectionWithProducts({
  handle,
  first = 24,
  after,
  sortKey = 'COLLECTION_DEFAULT',
  reverse = false,
}: {
  handle: string
  first?: number
  after?: string
  sortKey?: string
  reverse?: boolean
}): Promise<CollectionWithProducts | null> {
  const data = await shopifyFetch<{
    collection: CollectionWithProducts | null
  }>({
    query: GET_COLLECTION_WITH_PRODUCTS_QUERY,
    variables: { handle, first, after, sortKey, reverse },
    revalidate: 60,
  })
  return data.collection
}

export async function getCollections(first = 20) {
  const data = await shopifyFetch<{
    collections: { nodes: Collection[] }
  }>({
    query: GET_COLLECTIONS_QUERY,
    variables: { first },
    revalidate: 60,
  })
  return data.collections.nodes
}

// ─── CART FUNCTIONS ───────────────────────────────────────────────
//
// Cart functions are DIFFERENT from product/collection functions.
// They use cache: 'no-store' because cart data is personal and
// changes constantly. We never want a cached cart response.
// These are called from API routes or Server Actions — never directly
// from components.

type CartLineInput = {
  merchandiseId: string
  quantity: number
}

export async function createCart(lines: CartLineInput[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart } }>({
    query: CREATE_CART_MUTATION,
    variables: { lines },
    cache: 'no-store',
  })
  return data.cartCreate.cart
}

export async function addToCart(
  cartId: string,
  lines: CartLineInput[]
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>({
    query: ADD_TO_CART_MUTATION,
    variables: { cartId, lines },
    cache: 'no-store',
  })
  return data.cartLinesAdd.cart
}

export async function removeFromCart(
  cartId: string,
  lineIds: string[]
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: Cart } }>({
    query: REMOVE_FROM_CART_MUTATION,
    variables: { cartId, lineIds },
    cache: 'no-store',
  })
  return data.cartLinesRemove.cart
}

export async function updateCart(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart } }>({
    query: UPDATE_CART_MUTATION,
    variables: { cartId, lines },
    cache: 'no-store',
  })
  return data.cartLinesUpdate.cart
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: Cart | null }>({
    query: GET_CART_QUERY,
    variables: { cartId },
    cache: 'no-store',
  })
  return data.cart
}

// ─── CUSTOMER FUNCTIONS ───────────────────────────────────────────

export async function createCustomerToken(
  email: string,
  password: string
): Promise<{ accessToken: string | null; errors: CustomerUserError[] }> {
  const data = await shopifyFetch<{
    customerAccessTokenCreate: {
      customerAccessToken: CustomerAccessToken | null
      customerUserErrors: CustomerUserError[]
    }
  }>({
    query: CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION,
    variables: { input: { email, password } },
    cache: 'no-store',
  })
  return {
    accessToken: data.customerAccessTokenCreate.customerAccessToken?.accessToken ?? null,
    errors: data.customerAccessTokenCreate.customerUserErrors,
  }
}

export async function createCustomer(input: {
  email: string
  password: string
  firstName: string
  lastName: string
}): Promise<{ customerId: string | null; errors: CustomerUserError[] }> {
  const data = await shopifyFetch<{
    customerCreate: {
      customer: { id: string } | null
      customerUserErrors: CustomerUserError[]
    }
  }>({
    query: CUSTOMER_CREATE_MUTATION,
    variables: { input },
    cache: 'no-store',
  })
  return {
    customerId: data.customerCreate.customer?.id ?? null,
    errors: data.customerCreate.customerUserErrors,
  }
}

export async function deleteCustomerToken(customerAccessToken: string): Promise<void> {
  await shopifyFetch({
    query: CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION,
    variables: { customerAccessToken },
    cache: 'no-store',
  })
}

export async function getCustomer(customerAccessToken: string): Promise<Customer | null> {
  const data = await shopifyFetch<{ customer: Customer | null }>({
    query: GET_CUSTOMER_QUERY,
    variables: { customerAccessToken },
    cache: 'no-store',
  })
  return data.customer
}