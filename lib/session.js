import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

const SESSION_COOKIE = 'crb_session'

function secret() {
  if (!process.env.NEXTAUTH_SECRET) {
    throw new Error('NEXTAUTH_SECRET is not configured')
  }
  return process.env.NEXTAUTH_SECRET
}

export function signSession(githubId) {
  const payload = Buffer.from(JSON.stringify({
    githubId,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
  })).toString('base64url')
  const signature = createHmac('sha256', secret()).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export function verifySession(token) {
  if (!token) return null
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return null

  const expected = createHmac('sha256', secret()).update(payload).digest('base64url')
  const signatureBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (signatureBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(signatureBuffer, expectedBuffer)) {
    return null
  }

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString())
    if (!session.githubId || session.expiresAt < Date.now()) return null
    return session
  } catch {
    return null
  }
}

export function getSession() {
  return verifySession(cookies().get(SESSION_COOKIE)?.value)
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  }
}

export { SESSION_COOKIE }
