import { openai } from '@ai-sdk/openai'
import { generateObject } from 'ai'
import { z } from 'zod'

// Code review schema
const CodeReviewSchema = z.object({
  summary: z.string().describe('Brief summary of the changes'),
  comments: z.array(z.object({
    file: z.string(),
    line: z.number(),
    severity: z.enum(['info', 'warning', 'error']).optional(),
    message: z.string(),
  })).describe('Review comments'),
  suggestions: z.array(z.string()).describe('Optional improvements'),
})

export async function analyzePullRequest(files, options = {}) {
  const model = openai('gpt-4o-mini')

  const prompt = `You are an expert code reviewer. Analyze this pull request and provide helpful feedback.

Files to review:
${files.map(f => `
File: ${f.path}
Line ${f.start_line}-${f.end_line}:
\`\`\`
${f.patch}
\`\`\`
`).join('\n')}

Options:
- Review style: ${options.style || 'balanced'}
- Focus areas: ${options.focus || 'general'}
- Programming languages: ${files.some(f => f.path.endsWith('.ts') || f.path.endsWith('.tsx')) ? 'TypeScript' : 'JavaScript'}

Provide:
1. A brief summary of what the PR changes
2. Comments on specific lines with issues or suggestions
3. Optional broader suggestions for improvement
`

  const { object } = await generateObject({
    model,
    schema: CodeReviewSchema,
    prompt,
    temperature: 0.3,
  })

  return object
}

export async function generateReviewSummary(reviews, stats) {
  const model = openai('gpt-4o-mini')

  const prompt = `Generate a summary of code review statistics for a team dashboard.

Statistics:
- Total reviews: ${stats.totalReviews}
- Average review time: ${stats.avgReviewTime} seconds
- Comments per review: ${stats.commentsPerReview}
- Top languages: ${stats.topLanguages.join(', ')}

Recent reviews:
${reviews.slice(0, 5).map(r => `- ${r.filename}: ${r.status}`).join('\n')}

Generate a concise, human-readable summary.`

  const { object } = await generateObject({
    model,
    schema: z.object({
      summary: z.string(),
    }),
    prompt,
    temperature: 0.5,
  })

  return object.summary
}