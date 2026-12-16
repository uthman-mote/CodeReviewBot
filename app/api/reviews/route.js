import { createOctokit, getPullRequestFiles } from '../../../../lib/github'
import { analyzePullRequest } from '../../../../lib/openai'
import { createReview, incrementReviewStats } from '../../../../lib/db'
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

    const octokit = createOctokit(access_token)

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

    // Save review to database
    const savedReview = await createReview({
      owner,
      repo,
      pull_number,
      status: 'completed',
      comment_count: reviewResult.comments?.length || 0,
      suggestions_count: reviewResult.suggestions?.length || 0,
      details: reviewResult,
    })

    return new Response(JSON.stringify({
      success: true,
      review: reviewResult,
      reviewId: savedReview?.id,
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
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

export const config = {
  api: {
    bodyParser: true,
  },
}