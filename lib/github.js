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

  // Get the patch content for each file
  const fileContents = await Promise.all(
    files.map(async (file) => {
      let patch = file.patch || ''

      // If patch is empty, try to get file content
      if (!patch && file.status !== 'removed') {
        try {
          const { data: commit } = await octokit.rest.pulls.get({
            owner,
            repo,
            pull_number: pullNumber,
          })

          const baseSha = commit.base.sha
          const headSha = commit.head.sha

          const { data: diff } = await octokit.rest.compare.getCompare({
            owner,
            repo,
            base: baseSha,
            head: headSha,
          })

          // Find the file in the diff
          const fileDiff = diff.files?.find(f => f.filename === file.filename)
          patch = fileDiff?.patch || ''
        } catch (e) {
          console.error('Error getting diff:', e)
        }
      }

      return {
        path: file.filename,
        status: file.status,
        additions: file.additions,
        deletions: file.deletions,
        patch,
        language: file.filename.split('.').pop(),
      }
    })
  )

  return fileContents
}

// Create a review comment
export async function createReviewComment(octokit, owner, repo, pullNumber, comment, event = 'COMMENT') {
  await octokit.rest.pulls.createReview({
    owner,
    repo,
    pull_number: pullNumber,
    event,
    comments: comment.map(c => ({
      path: c.file,
      position: c.line,
      body: c.message,
    })),
  })
}

// Create a review with suggestions
export async function createReviewWithSuggestions(octokit, owner, repo, pullNumber, comments, suggestions) {
  let event = 'COMMENT'
  if (comments.some(c => c.severity === 'error')) {
    event = 'REQUEST_CHANGES'
  } else if (comments.length > 0) {
    event = 'APPROVE'
  }

  const reviewComments = comments.map(c => ({
    path: c.file,
    position: c.line,
    body: c.message,
  }))

  const suggestionComment = suggestions.length > 0
    ? `\n## Suggestions\n\n${suggestions.map(s => `- ${s}`).join('\n')}`
    : ''

  if (suggestionComment) {
    reviewComments.push({
      path: 'REVIEW',
      position: 1,
      body: suggestionComment,
    })
  }

  await octokit.rest.pulls.createReview({
    owner,
    repo,
    pull_number: pullNumber,
    event,
    comments: reviewComments,
  })
}

// Get repository details
export async function getRepository(octokit, owner, repo) {
  const { data: repository } = await octokit.rest.repos.get({
    owner,
    repo,
  })
  return repository
}