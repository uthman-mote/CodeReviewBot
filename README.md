# CodeReviewBot - AI-Powered Pull Request Review Assistant

An AI-powered tool that automates code review assistance for developers, saving 2+ hours per week on manual code reviews.

## Features

- AI-powered code review comments on pull requests
- GitHub App integration
- Team collaboration
- Review analytics and insights
- Customizable review rules

## Tech Stack

- **Frontend**: Next.js + Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-4o-mini
- **Auth**: GitHub OAuth
- **Hosting**: Cloudflare Pages + Workers
- **Payments**: Paddle (Merchant of Record)

## Quick Start

```bash
npm install
npm run dev
```

## API Endpoints

- `POST /api/auth` - GitHub OAuth
- `POST /api/reviews` - Create code review
- `GET /api/reviews/[id]` - Get review results
- `GET /api/settings` - Get user settings
- `POST /api/settings` - Update user settings

## Environment Variables

```bash
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
OPENAI_API_KEY=your_openai_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key
PADDLE_VENDOR_ID=your_paddle_vendor_id
PADDLE_CHECKOUT_SECRET=your_paddle_webhook_secret
```

## Deployment

Deployed to Cloudflare Pages with worker routes for API endpoints.

## License

MIT