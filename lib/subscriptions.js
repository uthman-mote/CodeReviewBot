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

// Paddle webhook handler
export async function handlePaddleWebhook(req) {
  const body = await req.json()
  const { event, data } = body

  switch (event) {
    case 'subscription_created':
    case 'subscription_updated':
      await handleSubscriptionCreated(data)
      break
    case 'subscription_cancelled':
      await handleSubscriptionCancelled(data)
      break
    case 'subscription_payment_succeeded':
      await handlePaymentSucceeded(data)
      break
    default:
      console.log(`Unhandled event: ${event}`)
  }

  return { received: true }
}

async function handleSubscriptionCreated(data) {
  const { user_email, subscription_id, plan_id, price } = data

  const existingSubscription = await supabase
    .from('subscriptions')
    .select('*')
    .eq('paddle_subscription_id', subscription_id)
    .single()

  if (!existingSubscription.data) {
    await supabase.from('subscriptions').insert({
      user_email,
      paddle_subscription_id: subscription_id,
      plan_id,
      price,
      status: 'active',
      started_at: new Date().toISOString(),
    })
  }
}

async function handleSubscriptionCancelled(data) {
  const { subscription_id } = data

  await supabase
    .from('subscriptions')
    .update({ status: 'cancelled', ended_at: new Date().toISOString() })
    .eq('paddle_subscription_id', subscription_id)
}

async function handlePaymentSucceeded(data) {
  const { subscription_id, amount, currency } = data

  await supabase
    .from('subscriptions')
    .update({
      last_payment_at: new Date().toISOString(),
      last_payment_amount: amount,
      last_payment_currency: currency,
    })
    .eq('paddle_subscription_id', subscription_id)
}

// Check if user has valid subscription
export async function checkSubscription(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*, users(*)')
    .eq('user_id', userId)
    .eq('status', 'active')
    .single()

  if (error) return null

  return {
    isValid: true,
    plan: PLANS[data.plan_id] || PLANS.FREE,
    subscription: data,
  }
}

// Paddle checkout URL generator
export function generateCheckoutUrl(userId, planId, returnUrl) {
  const plan = PLANS[planId] || PLANS.FREE
  const baseUrl = 'https://paddle.com/checkout'

  const params = new URLSearchParams({
    vendor: process.env.PADDLE_VENDOR_ID,
    product: process.env[`PADDLE_PRODUCT_ID_${planId.toUpperCase()}`] || process.env.PADDLE_PRODUCT_ID,
    passthrough: userId,
    returnUrl,
    checkoutUrl: process.env.NEXT_PUBLIC_SITE_URL,
  })

  return `${baseUrl}?${params.toString()}`
}