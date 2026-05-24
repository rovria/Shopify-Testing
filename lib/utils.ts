// lib/utils.ts
//
// Shared utility functions used across the entire app.
// Every file that needs cn(), formatPrice(), or createUrl() imports from here.

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Money } from './shopify/types'

// ─── cn() ─────────────────────────────────────────────────────────
// Merges Tailwind classes safely, resolving conflicts.
// e.g. cn('text-sm', isActive && 'text-black', className)

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── formatPrice() ────────────────────────────────────────────────
// Converts Shopify's Money object to a display string.
// { amount: "149.00", currencyCode: "USD" } → "$149"

export function formatPrice(money: Money): string {
  return new Intl.NumberFormat('en-US', {
    style:                 'currency',
    currency:              money.currencyCode,
    minimumFractionDigits: money.amount.endsWith('.00') ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(parseFloat(money.amount))
}

// ─── createUrl() ──────────────────────────────────────────────────
// Builds URLs with query params cleanly.
// createUrl('/collections/women', { sort: 'price' }) → "/collections/women?sort=price"

export function createUrl(
  pathname: string,
  params: URLSearchParams | Record<string, string>
): string {
  const paramsString =
    params instanceof URLSearchParams
      ? params.toString()
      : new URLSearchParams(params).toString()

  return paramsString.length ? `${pathname}?${paramsString}` : pathname
}

// ─── slugify() ────────────────────────────────────────────────────
// Converts a string to a URL-safe slug.
// "Wool Coat — Black" → "wool-coat-black"

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
