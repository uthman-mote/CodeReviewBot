import { createOctokit, createReviewComment, getPullRequestFiles } from '../../../lib/github'
import { analyzePullRequest } from '../../../lib/openai'
import { getSupabaseAdmin } from '../../../lib/supabase'
import { getSession } from '../../../lib/session'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const session = getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { owner, repo, pull_number, options } = body

    const pullNumber = Number(pull_number)
    if (!owner || !repo || !Number.isInteger(pullNumber) || pullNumber < 1) {
      return NextResponse.json({ error: 'Owner, repo, and pull number are required' }, { status: 400 })
    }

    const admin = getSupabaseAdmin()
    const { data: user, error: userError } = await admin
      .from('users')
      .select('id, access_token')
      .eq('github_id', session.githubId)
      .single()
    if (userError || !user?.access_token) {
      return NextResponse.json({ error: 'GitHub authorization is unavailable' }, { status: 401 })
    }

    const access_token = user.access_token
    const { data: project } = await admin.from('projects').upsert({
      user_id: user.id,
      name: `${owner}/${repo}`,
      owner,
      repo,
    }, { onConflict: 'user_id,owner,repo' }).select().single()

    const octokit = createOctokit(access_token)

    // Get PR files
    const files = await getPullRequestFiles(octokit, owner, repo, pullNumber)

    if (files.length === 0) {
      return NextResponse.json({ error: 'No files to review' }, { status: 400 })
    }

    // Analyze with OpenAI
    const reviewResult = await analyzePullRequest(files, options)
    await createReviewComment(octokit, owner, repo, pullNumber, reviewResult)

    // Save review to database
    const { data: savedReview, error: reviewError } = await admin.from('reviews').insert({
      user_id: user.id,
      project_id: project?.id,
      owner,
      repo,
      pull_number: pullNumber,
      status: 'completed',
      comment_count: reviewResult.comments?.length || 0,
      suggestions_count: reviewResult.suggestions?.length || 0,
      details: reviewResult,
    }).select().single()
    if (reviewError) throw reviewError

    return NextResponse.json({
      success: true,
      review: reviewResult,
      reviewId: savedReview?.id,
    })
  } catch (error) {
    console.error('Review error:', error)
    return new Response(JSON.stringify({
      error: 'Failed to analyze pull request',
      details: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}