'use client'

import { useState } from 'react'
import { PLANS } from '../../lib/subscriptions'

export default function CheckoutPage() {
  const [planId, setPlanId] = useState('starter')
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async () => {
    setLoading(true)
    const priceId = planId === 'starter'
      ? process.env.NEXT_PUBLIC_PADDLE_PRICE_STARTER_ID
      : process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_ID
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN

    if (!priceId || !token || !window.Paddle) {
      alert('Paddle checkout is not configured. Please try again later.')
      setLoading(false)
      return
    }

    window.Paddle.Initialize({ token })
    window.Paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      settings: {
        successUrl: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/dashboard`,
      },
    })
  }

  const plan = PLANS[planId] || PLANS.STARTER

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
              <a href="/pricing" className="text-sm font-medium text-gray-700">Pricing</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Checkout</h2>
          <p className="mt-4 text-lg text-gray-600">Select your plan to continue</p>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow divide-y divide-gray-200">
          <div className="px-6 py-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Choose a Plan</h3>

            <div className="space-y-4">
              {Object.values(PLANS).map((p) => (
                <div
                  key={p.id}
                  onClick={() => setPlanId(p.id)}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    planId === p.id
                      ? 'border-gray-800 ring-2 ring-gray-800'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{p.name}</h4>
                      <p className="mt-1 text-sm text-gray-500">{p.features.join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900">${p.price}/mo</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-8">
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Redirecting to Paddle...' : `Subscribe to ${plan.name}`}
            </button>

            <p className="mt-4 text-xs text-gray-500 text-center">
              By subscribing, you agree to our Terms of Service. All payments processed securely by Paddle.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}