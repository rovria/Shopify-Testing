import { redirect } from 'next/navigation'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getCustomerAction, logoutAction } from '@/app/actions/customer'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = { title: 'My Account' }

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function statusLabel(s: string) {
  return s.charAt(0) + s.slice(1).toLowerCase().replace(/_/g, ' ')
}

export default async function AccountPage() {
  const customer = await getCustomerAction()
  if (!customer) redirect('/account/login')

  const orders = customer.orders.nodes

  return (
    <main className="pt-(--header-height) min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-24">

        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-2">
              Account
            </p>
            <h1 className="font-serif text-4xl tracking-tighter">
              {customer.firstName} {customer.lastName}
            </h1>
            <p className="font-sans text-sm text-stone-500 mt-1">{customer.email}</p>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="font-sans text-xs tracking-widest uppercase text-stone-400 hover:text-black transition-colors duration-300 border-b border-stone-200 pb-0.5"
            >
              Sign Out
            </button>
          </form>
        </div>

        {/* Orders */}
        <section>
          <h2 className="font-serif text-2xl tracking-tight mb-8">Order History</h2>

          {orders.length === 0 ? (
            <div className="border border-stone-200 py-16 text-center">
              <p className="font-sans text-sm text-stone-400 tracking-widest uppercase mb-6">
                No orders yet
              </p>
              <Link
                href="/collections"
                className="font-sans text-xs tracking-widest uppercase border border-black px-8 py-3 hover:bg-black hover:text-white transition-colors duration-300"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border border-stone-200 p-6">
                  {/* Order header row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <p className="font-sans text-xs tracking-widest uppercase text-stone-400 mb-1">
                        Order {order.name}
                      </p>
                      <p className="font-sans text-xs text-stone-500">
                        {formatDate(order.processedAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-sans text-sm font-medium">
                        {formatPrice(order.currentTotalPrice)}
                      </p>
                      <div className="flex gap-2 mt-1 justify-end flex-wrap">
                        <span className="font-sans text-2xs tracking-wide uppercase bg-stone-100 px-2 py-0.5">
                          {statusLabel(order.financialStatus)}
                        </span>
                        <span className="font-sans text-2xs tracking-wide uppercase bg-stone-100 px-2 py-0.5">
                          {statusLabel(order.fulfillmentStatus)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Line items */}
                  <div className="space-y-3">
                    {order.lineItems.nodes.map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        {item.variant?.image && (
                          <div className="relative w-14 h-14 flex-shrink-0 bg-stone-100 overflow-hidden">
                            <Image
                              src={item.variant.image.url}
                              alt={item.variant.image.altText ?? item.title}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-sans text-xs text-black truncate">{item.title}</p>
                          <p className="font-sans text-2xs text-stone-400 mt-0.5">
                            Qty {item.quantity}
                            {item.variant && (
                              <span className="ml-2">{formatPrice(item.variant.price)}</span>
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  )
}
