import { exchangeCodeForToken } from '../../../../lib/github'
import { getSupabaseAdmin } from '../../../../lib/supabase'
import { NextResponse } from 'next/server'
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '../../../../lib/session'

export async function POST(request) {
  try {
    const body = await request.json()
    const { code } = body

    if (!code) {
      return new Response(JSON.stringify({ error: 'Code is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const accessToken = await exchangeCodeForToken(
      code,
      process.env.GITHUB_CLIENT_ID,
      process.env.GITHUB_CLIENT_SECRET
    )

    if (!accessToken) {
      return new Response(JSON.stringify({ error: 'Failed to get access token' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Get user info from GitHub
    const githubResponse = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    })

    const githubUser = await githubResponse.json()

    if (!githubUser.login) {
      return new Response(JSON.stringify({ error: 'Failed to get user info' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Upsert user in Supabase
    const admin = getSupabaseAdmin()
    const { error } = await admin.from('users').upsert({
      github_id: githubUser.id,
      github_username: githubUser.login,
      github_email: githubUser.email,
      avatar_url: githubUser.avatar_url,
      access_token: accessToken,
    }, { onConflict: 'github_id' })

    if (error) {
      console.error('Supabase error:', error)
      return new Response(JSON.stringify({ error: 'Failed to save user' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const resultResponse = NextResponse.json({
      success: true,
      user: {
        id: githubUser.id,
        username: githubUser.login,
        email: githubUser.email,
        avatar: githubUser.avatar_url,
      },
    })
    resultResponse.cookies.set(SESSION_COOKIE, signSession(githubUser.id), sessionCookieOptions())
    return resultResponse
  } catch (error) {
    console.error('Auth error:', error)
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}