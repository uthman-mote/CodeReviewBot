# CodeReviewBot - AI-Powered Pull Request Review Assistant

An AI-powered tool that automates code review assistance for developers, saving 2+ hours per week on manual code reviews.

## Features

- AI-powered code review comments on pull requests
- GitHub App integration
- Team collaboration
- Review analytics and insights
- Customizable review rules

## Tech Stack

- **Frontend**: Next.js 14 + Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-4o-mini
- **Auth**: GitHub OAuth
- **Payments**: Paddle (Merchant of Record)
- **Hosting**: Cloudflare Pages + Workers

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env.local` file in the root directory:

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key

# OpenAI
OPENAI_API_KEY=your_openai_key

# Paddle
PADDLE_VENDOR_ID=your_paddle_vendor_id
PADDLE_PRODUCT_ID=your_paddle_product_id

# Next.js
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_key
```

## Database Setup

Run the SQL schema in your Supabase SQL editor:

```bash
# Open Supabase dashboard
# Go to SQL Editor
# Paste contents of lib/schema.sql
# Run
```

## Project Structure

```
codereviewbot/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/github/   # GitHub OAuth callback
│   │   ├── reviews/       # Code review API
│   │   └── webhooks/paddle # Payment webhooks
│   ├── dashboard/         # User dashboard
│   ├── checkout/          # Checkout page
│   ├── login/             # Sign in page
│   ├── pricing/           # Pricing page
│   ├── page.js            # Home page
│   └── layout.js          # Root layout
├── components/            # React components
├── lib/                   # Libraries and utilities
│   ├── db.js              # Database operations
│   ├── github.js          # GitHub API integration
│   ├── openai.js          # OpenAI integration
│   ├── subscriptions.js   # Subscription management
│   ├── supabase.js        # Supabase client
│   └── schema.sql         # Database schema
├── package.json
├── tailwind.config.js
└── README.md
```

## Pricing

| Plan | Price | Features |
|------|-------|----------|
| Free | $0 | 50 reviews/month, basic features |
| Starter | $15/month | 500 reviews/month, team features |
| Pro | $30/month | Unlimited reviews, advanced analytics, API access |

## Deployment

Deployed to Cloudflare Pages with worker routes for API endpoints.

1. Connect your GitHub repository
2. Set environment variables in Cloudflare Pages
3. Build command: `npm run build`
4. Build directory: `.next`

## API Endpoints

- `POST /api/auth/github` - GitHub OAuth
- `POST /api/reviews` - Create code review
- `POST /api/webhooks/paddle` - Paddle webhooks

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## License

MIT

## Keeping deployments in sync

Work from a checkout that tracks `origin/main`. Before starting release work, run
`git fetch origin` and `git status -sb`. Update a clean main checkout with
`git pull --ff-only`. If Git reports divergence, preserve local work on a
separate branch and reconcile it before publishing.

Commit intended changes, then run `git push` from the tracking main checkout.
Confirm the production deployment in Vercel is Ready and its Git commit SHA
matches `git rev-parse HEAD`. GitHub edits made through a connector also create
commits, so fetch and fast-forward the local checkout before the next edit.
