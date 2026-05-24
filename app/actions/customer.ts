'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import {
  createCustomer,
  createCustomerToken,
  deleteCustomerToken,
  getCustomer,
} from '@/lib/shopify'
import { Customer } from '@/lib/shopify/types'

const AUTH_COOKIE = 'maison_customer_token'

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  maxAge: 60 * 60 * 24 * 30,
}

export async function loginAction(
  formData: FormData
): Promise<{ error: string } | never> {
  const email    = formData.get('email') as string
  const password = formData.get('password') as string

  const { accessToken, errors } = await createCustomerToken(email, password)

  if (!accessToken || errors.length) {
    return { error: errors[0]?.message ?? 'Invalid email or password.' }
  }

  const cookieStore = await cookies()
  cookieStore.set(AUTH_COOKIE, accessToken, COOKIE_OPTIONS)
  redirect('/account')
}

export async function signupAction(
  formData: FormData
): Promise<{ error: string } | never> {
  const firstName = formData.get('firstName') as string
  const lastName  = formData.get('lastName') as string
  const email     = formData.get('email') as string
  const password  = formData.get('password') as string

  const { errors: createErrors } = await createCustomer({
    firstName,
    lastName,
    email,
    password,
  })

  if (createErrors.length) {
    return { error: createErrors[0].message }
  }

  // Auto-login after signup
  const { accessToken, errors: tokenErrors } = await createCustomerToken(email, password)
  if (!accessToken || tokenErrors.length) {
    // Account created but login failed — send to login page
    redirect('/account/login')
  }

  const cookieStore = await cookies()
  cookieStore.set(AUTH_COOKIE, accessToken, COOKIE_OPTIONS)
  redirect('/account')
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE)?.value
  if (token) {
    await deleteCustomerToken(token).catch(() => {})
    cookieStore.delete(AUTH_COOKIE)
  }
  redirect('/')
}

export async function getCustomerAction(): Promise<Customer | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE)?.value
  if (!token) return null
  try {
    return await getCustomer(token)
  } catch {
    return null
  }
}

export async function getCustomerTokenAction(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get(AUTH_COOKIE)?.value ?? null
}
