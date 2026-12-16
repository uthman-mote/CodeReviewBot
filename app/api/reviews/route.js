import { createOctokit, getPullRequestFiles, createReviewWithSuggestions } from '../../../../lib/github'
import { analyzePullRequest } from '../../../../lib/openai'
import { supabase } from '../../../../lib/supabase'

export async function POST(request) {
  try {
    const body = await request.json()
    const { owner, repo, pull_number, access_token, options } = body

    if (!owner || !repo || !pull_number) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Get user access token from request or fetch user record
    let token = access_token
    if (!token) {
      return new Response(JSON.stringify({ error: 'Access token required' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const octokit = createOctokit(token)

    // Get PR files
    const files = await getPullRequestFiles(octokit, owner, repo, pull_number)

    if (files.length === 0) {
      return new Response(JSON.stringify({ error: 'No files to review' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Analyze with OpenAI
    const reviewResult = await analyzePullRequest(files, options)

    // Create review on GitHub
    await createReviewWithSuggestions(
      octokit,
      owner,
      repo,
      pull_number,
      reviewResult.comments || [],
      reviewResult.suggestions || []
    )

    // Save review to database
    const { data: savedReview, error } = await supabase.from('reviews').insert({
      owner,
      repo,
      pull_number,
      status: 'completed',
      comment_count: reviewResult.comments?.length || 0,
      suggestions_count: reviewResult.suggestions?.length || 0,
      details: reviewResult,
    }).select().single()

    if (error) {
      console.error('Database error:', error)
    }

    return new Response(JSON.stringify({
      success: true,
      review: reviewResult,
      saved: savedReview,
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Review error:', error)
    return new Response(JSON.stringify({ error: 'Failed to analyze pull request' }), {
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