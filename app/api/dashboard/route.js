import { NextResponse } from 'next/server'
import { getSession } from '../../../lib/session'
import { getSupabaseAdmin } from '../../../lib/supabase'

export async function GET() {
  const session = getSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const admin = getSupabaseAdmin()
    const { data: user, error: userError } = await admin
      .from('users')
      .select('id, github_username, github_email, avatar_url')
      .eq('github_id', session.githubId)
      .single()

    if (userError) throw userError

    const { data: reviews, error: reviewsError } = await admin
      .from('reviews')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
    if (reviewsError) throw reviewsError

    const { data: projects, error: projectsError } = await admin
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)
    if (projectsError) throw projectsError

    return NextResponse.json({
      user,
      reviews: reviews || [],
      projects: projects || [],
    })
  } catch (error) {
    console.error('Dashboard API failed:', error)
    return NextResponse.json({ error: 'Failed to load dashboard' }, { status: 500 })
  }
}
