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
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not configured')
  }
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