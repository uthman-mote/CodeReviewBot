import { NextResponse } from 'next/server'
import { exchangeCodeForToken } from '../../../../../lib/github'
import { getSupabaseAdmin } from '../../../../../lib/supabase'
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '../../../../../lib/session'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    return NextResponse.redirect(new URL('/login?error=github_denied', request.url))
  }
  if (!code) {
    return NextResponse.redirect(new URL('/login?error=missing_code', request.url))
  }

  try {
    const accessToken = await exchangeCodeForToken(
      code,
      process.env.GITHUB_CLIENT_ID,
      process.env.GITHUB_CLIENT_SECRET
    )
    if (!accessToken) {
      return NextResponse.redirect(new URL('/login?error=github_auth_failed', request.url))
    }

    const githubResponse = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/vnd.github+json',
      },
    })
    if (!githubResponse.ok) {
      return NextResponse.redirect(new URL('/login?error=github_auth_failed', request.url))
    }

    const githubUser = await githubResponse.json()
    const admin = getSupabaseAdmin()
    const { error: dbError } = await admin.from('users').upsert({
      github_id: githubUser.id,
      github_username: githubUser.login,
      github_email: githubUser.email,
      avatar_url: githubUser.avatar_url,
      access_token: accessToken,
    }, { onConflict: 'github_id' })

    if (dbError) {
      console.error('Failed to save GitHub user:', dbError)
      return NextResponse.redirect(new URL('/login?error=server_error', request.url))
    }

    const response = NextResponse.redirect(new URL('/dashboard', request.url))
    response.cookies.set(
      SESSION_COOKIE,
      signSession(githubUser.id),
      sessionCookieOptions()
    )
    return response
  } catch (dbError) {
    console.error('GitHub OAuth callback failed:', dbError)
    return NextResponse.redirect(new URL('/login?error=server_error', request.url))
  }
}
