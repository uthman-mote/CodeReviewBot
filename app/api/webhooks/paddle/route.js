import { handlePaddleWebhook } from '../../../../lib/subscriptions'

export async function POST(request) {
  try {
    const event = await request.json()

    // Verify webhook signature (Paddle-specific)
    // In production, verify the webhook signature using Paddle's secret key
    // const signature = request.headers.get('paddle-signature')
    // if (!verifySignature(signature, JSON.stringify(event), process.env.PADDLE_WEBHOOK_SECRET)) {
    //   return new Response('Unauthorized', { status: 401 })
    // }

    await handlePaddleWebhook(event)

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