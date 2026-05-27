'use server'

export type NewsletterResult =
  | { success: true }
  | { success: false; error: string }

export async function subscribeToNewsletter(
  email: string
): Promise<NewsletterResult> {
  const domain     = process.env.SHOPIFY_STORE_DOMAIN
  const adminToken = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN

  if (!domain || !adminToken) {
    return { success: false, error: 'Newsletter service is not configured.' }
  }

  const trimmed = email.trim().toLowerCase()
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { success: false, error: 'Please enter a valid email address.' }
  }

  let res: Response
  try {
    res = await fetch(
      `https://${domain}/admin/api/2025-01/customers.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type':          'application/json',
          'X-Shopify-Access-Token': adminToken,
        },
        body: JSON.stringify({
          customer: {
            email:                trimmed,
            accepts_marketing:    true,
            tags:                 'newsletter',
            send_email_welcome:   false,
          },
        }),
        cache: 'no-store',
      }
    )
  } catch {
    return { success: false, error: 'Network error. Please try again.' }
  }

  // 422 = email already exists in Shopify — treat as success (already subscribed)
  if (res.status === 422) {
    return { success: true }
  }

  if (!res.ok) {
    return { success: false, error: 'Something went wrong. Please try again.' }
  }

  return { success: true }
}
