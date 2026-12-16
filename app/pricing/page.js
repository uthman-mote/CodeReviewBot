'use client'

import { useState } from 'react'
import { PLANS } from '../../lib/subscriptions'

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState(null)

  const handleSubscribe = async (planId) => {
    setLoadingPlan(planId)
    const checkoutUrl = `https://paddle.com/checkout?vendor=${process.env.NEXT_PUBLIC_PADDLE_VENDOR_ID}&product=${process.env.NEXT_PUBLIC_PADDLE_PRODUCT_ID}&checkoutUrl=${encodeURIComponent(process.env.NEXT_PUBLIC_SITE_URL)}`
    window.location.href = checkoutUrl
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">CodeReviewBot</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/" className="text-sm text-gray-500 hover:text-gray-700">Home</a>
              <a href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</a>
              <a href="/login" className="text-sm font-medium text-gray-700">Sign In</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Choose Your Plan</h2>
          <p className="mt-4 text-lg text-gray-600">
            Simple, transparent pricing. No credit card required for free plan.
          </p>
        </div>

        <div className="mt-12 max-w-md mx-auto grid gap-8 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-3">
          {Object.values(PLANS).map((plan) => (
            <div key={plan.id} className="bg-white rounded-lg shadow divide-y divide-gray-200">
              <div className="px-6 py-8">
                <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                <p className="mt-4 text-sm text-gray-500">{plan.features.join(' • ')}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan.price}
                    <span className="text-sm font-medium text-gray-500">/mo</span>
                  </span>
                </div>
              </div>
              <div className="px-6 pb-8">
                <button
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={loadingPlan === plan.id || plan.price === 0}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingPlan === plan.id
                    ? 'Redirecting...'
                    : plan.price === 0
                      ? 'Get Started Free'
                      : 'Subscribe'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">
            All plans include a 14-day free trial. Cancel anytime.
          </p>
        </div>
      </main>
    </div>
  )
}