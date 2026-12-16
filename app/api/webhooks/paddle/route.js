import { supabase } from '../../../../lib/supabase'

export async function POST(request) {
  try {
    const event = await request.json()

    const { data, error } = await supabase
      .from('subscriptions')
      .upsert({
        paddle_subscription_id: event.data.id,
        user_email: event.data.customer_email_address,
        plan_id: event.data.product_id,
        price: event.data.amount,
        status: event.data.status,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'paddle_subscription_id' })

    if (error) {
      console.error('Webhook error:', error)
      return new Response(JSON.stringify({ error: 'Database error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Webhook error:', error)
    return new Response(JSON.stringify({ error: 'Webhook handler failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export const config = {
  api: {
    bodyParser: true,
  },
}