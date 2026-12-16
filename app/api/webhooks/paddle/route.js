import { getSupabaseAdmin } from '../../../../lib/supabase'
import { NextResponse } from 'next/server'
import { createHmac, timingSafeEqual } from 'crypto'

export async function POST(request) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('paddle-signature')
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.PADDLE_WEBHOOK_SECRET || !signature) {
        return NextResponse.json({ error: 'Webhook signature is required' }, { status: 401 })
      }
      const timestampMatch = signature.match(/(?:^|;)ts=([^;]+)/)
      const h1Match = signature.match(/(?:^|;)(?:h1|v1)=([a-f0-9]+)/i)
      const signedPayload = timestampMatch ? `${timestampMatch[1]}:${rawBody}` : rawBody
      const suppliedSignature = h1Match ? h1Match[1] : signature
      const expected = createHmac('sha256', process.env.PADDLE_WEBHOOK_SECRET)
        .update(signedPayload)
        .digest('hex')
      const signatureBuffer = Buffer.from(suppliedSignature)
      const expectedBuffer = Buffer.from(expected)
      if (signatureBuffer.length !== expectedBuffer.length ||
          !timingSafeEqual(signatureBuffer, expectedBuffer)) {
        return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 })
      }
    }

    const event = JSON.parse(rawBody)
    const data = event.data || {}
    if (!data.id) {
      return NextResponse.json({ error: 'Invalid webhook payload' }, { status: 400 })
    }
    const admin = getSupabaseAdmin()

    const { error } = await admin
      .from('subscriptions')
      .upsert({
        paddle_subscription_id: data.id,
        user_email: data.customer?.email || data.customer_email_address,
        plan_id: data.product_id || data.items?.[0]?.price?.product_id,
        price: data.amount || data.details?.totals?.subtotal,
        status: data.status,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'paddle_subscription_id' })

    if (error) {
      console.error('Webhook error:', error)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}