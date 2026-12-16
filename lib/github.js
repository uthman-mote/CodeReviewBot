import { Octokit } from '@octokit/rest'

// GitHub App OAuth token exchange
export async function exchangeCodeForToken(code, clientId, clientSecret) {
  const response = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
    }),
  })

  const data = await response.json()
  return data.access_token
}

// Create Octokit instance
export function createOctokit(token) {
  return new Octokit({ auth: token })
}

// Get pull request files
export async function getPullRequestFiles(octokit, owner, repo, pullNumber) {
  const { data: files } = await octokit.rest.pulls.listFiles({
    owner,
    repo,
    pull_number: pullNumber,
  })

  const fileContents = files.map(file => ({
    path: file.filename,
    status: file.status,
    additions: file.additions,
    deletions: file.deletions,
    patch: file.patch || '',
    language: file.filename.split('.').pop(),
  }))

  return fileContents
}

// Create a review comment
export async function createReviewComment(octokit, owner, repo, pullNumber, comment, event = 'COMMENT') {
  const body = [
    comment.summary ? `## Summary\n${comment.summary}` : '',
    comment.comments?.length
      ? `## Findings\n${comment.comments.map(item => `- **${item.file}:${item.line}** (${item.severity || 'info'}) ${item.message}`).join('\n')}`
      : '',
    comment.suggestions?.length
      ? `## Suggestions\n${comment.suggestions.map(item => `- ${item}`).join('\n')}`
      : '',
  ].filter(Boolean).join('\n\n')

  await octokit.rest.pulls.createReview({
    owner,
    repo,
    pull_number: pullNumber,
    event,
    body: body || 'CodeReviewBot completed this review.',
  })
}