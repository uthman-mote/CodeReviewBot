import { supabase } from './supabase'

// Subscription plans
export const PLANS = {
  FREE: {
    id: 'free',
    name: 'Free',
    price: 0,
    reviewsPerMonth: 50,
    teamSize: 1,
    features: ['Basic reviews', '50 reviews/month'],
  },
  STARTER: {
    id: 'starter',
    name: 'Starter',
    price: 15,
    reviewsPerMonth: 500,
    teamSize: 5,
    features: ['Unlimited reviews', 'Team features', 'Priority support'],
  },
  PRO: {
    id: 'pro',
    name: 'Pro',
    price: 30,
    reviewsPerMonth: -1, // unlimited
    teamSize: 10,
    features: ['Advanced analytics', 'API access', 'Custom rules'],
  },
}

// Paddle checkout URL generator
export function generateCheckoutUrl(userId, planId, returnUrl) {
  const plan = PLANS[planId] || PLANS.FREE
  const baseUrl = 'https://paddle.com/checkout'

  const params = new URLSearchParams({
    vendor: process.env.PADDLE_VENDOR_ID,
    product: process.env.PADDLE_PRODUCT_ID,
    passthrough: userId,
    returnUrl,
    checkoutUrl: process.env.NEXT_PUBLIC_SITE_URL,
  })

  return `${baseUrl}?${params.toString()}`
}