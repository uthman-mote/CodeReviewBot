# CodeReviewBot - Complete Setup Guide

This guide will walk you through setting up all the credentials and services needed for CodeReviewBot.

## Table of Contents

1. [GitHub OAuth App](#1-github-oauth-app)
2. [Supabase Project](#2-supabase-project)
3. [OpenAI API](#3-openai-api)
4. [Paddle Merchant Account](#4-paddle-merchant-account)
5. [Cloudflare Pages Deployment](#5-cloudflare-pages-deployment)
6. [Database Setup](#6-database-setup)
7. [Environment Variables](#7-environment-variables)

---

## 1. GitHub OAuth App

### Step 1: Create GitHub Developer Account
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Log in with your GitHub account
3. If you don't have a personal account, create one first at [github.com](https://github.com)

### Step 2: Create OAuth App
1. Click **OAuth Apps** in the left sidebar
2. Click **New OAuth App**
3. Fill in the form:
   - **Application name**: CodeReviewBot
   - **Homepage URL**: `https://codereviewbot.pages.dev` (or your custom domain)
   - **Authorization callback URL**: `https://codereviewbot.pages.dev/api/auth/github/callback`
4. Click **Register application**

### Step 3: Get Credentials
1. Go to your new OAuth app
2. Scroll down to **Personal access tokens**
3. Copy the **Client ID**
4. Click **Generate new client secret**
5. Copy the **Client Secret**
6. Store these securely - you'll never see the secret again!

### Useful Links
- [GitHub OAuth Apps](https://github.com/settings/developers)
- [GitHub OAuth Docs](https://docs.github.com/en/developers/apps/building-oauth-apps)

---

## 2. Supabase Project

### Step 1: Create Account
1. Go to [supabase.com](https://supabase.com)
2. Click **Sign up** and create an account
3. Verify your email

### Step 2: Create New Project
1. Click **New project**
2. Fill in:
   - **Project name**: codereviewbot
   - **Password**: Create a strong password (save this!)
3. Select a region close to you
4. Click **Create project**

### Step 3: Get Connection Details
1. Go to **Settings** → **Database**
2. Copy:
   - **URL**: `https://xxxx.supabase.co`
   - **anon key**: For public operations
   - **service_role key**: For admin operations (WARNING: keep this secret!)

### Useful Links
- [Supabase Dashboard](https://app.supabase.com)
- [Supabase Docs](https://supabase.com/docs)

---

## 3. OpenAI API

### Step 1: Create OpenAI Account
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign in or create an account

### Step 2: Get API Key
1. Click your profile → **API keys**
2. Click **Create new secret key**
3. Name it: `codereviewbot`
4. Copy the key immediately (you won't see it again)
5. **Store this securely!**

### Step 3: Set Budget Limits (Recommended)
1. Go to **Settings** → **Billing**
2. Set a usage limit to prevent surprise charges
3. Free tier gives you $5 credit for new accounts

### Step 4: Get API Base URL
- **Base URL**: `https://api.openai.com/v1`

### Useful Links
- [OpenAI Platform](https://platform.openai.com)
- [API Keys](https://platform.openai.com/api-keys)
- [Pricing](https://platform.openai.com/pricing)
- [Free Tier](https://platform.openai.com/docs/models)

---

## 4. Paddle Merchant Account

### Step 1: Sign Up
1. Go to [paddle.com](https://paddle.com)
2. Click **Sign up**
3. Enter your business details

**Important**: Since you're based in Kenya, Paddle allows Kenyan individuals to set up accounts. You may need to:
- Use a UK or US address if you don't have a registered business
- Complete additional verification

### Step 2: Complete Business Verification
1. Go to **Dashboard** → **Business details**
2. Fill in:
   - **Primary business location**: Enter your Kenyan location
   - **Business type**: Individual/Sole trader
   - **Tax information**: You may need to provide Kenyan tax details

### Step 3: Get Vendor ID
1. Go to **Dashboard** → **Settings** → **Your account**
2. Find your **Vendor ID**
3. Copy it

### Step 4: Create a Product
1. Go to **Dashboard** → **Products**
2. Click **Create product**
3. Fill in:
   - **Name**: CodeReviewBot - Starter Plan
   - **Price**: $15
   - **Billing cycle**: Recurring (monthly)
   - **Description**: AI-powered pull request review assistant
4. Click **Create product**
5. Copy the **Product ID**

### Step 5: Set Up Webhooks
1. Go to **Dashboard** → **Webhooks**
2. Add webhook URL: `https://codereviewbot.pages.dev/api/webhooks/paddle`
3. Select events to listen for:
   - subscription.created
   - subscription.updated
   - subscription.cancelled
   - subscription.payment_succeeded
4. Copy the **Webhooks signing secret**

### Useful Links
- [Paddle Dashboard](https://dashboard.paddle.com)
- [Paddle Sign Up](https://paddle.com/signup)
- [Paddle Developer Docs](https://paddle.com/docs)
- [API Reference](https://paddle.com/reference)

**⚠️ Important**: Paddle handles:
- Tax compliance (VAT/GST/sales tax)
- Payment processing
- Payouts to your bank account (can be in USD)
- Fraud protection

---

## 5. Cloudflare Pages Deployment

### Step 1: Create Cloudflare Account
1. Go to [cloudflare.com](https://cloudflare.com)
2. Sign up or log in

### Step 2: Get API Tokens
1. Go to **Dashboard** → **My Profile** → **API Tokens**
2. Click **Create Token**
3. Use template: **Edit Cloudflare Workers**
4. Permissions:
   - **Zone.Zone**: Read
   - **Workers Scripts**: Edit
   - **Workers KV**: Edit
   - **R2 Buckets**: Edit
5. Click **Continue to summary** → **Create Token**
6. Copy the token (store securely!)

### Step 3: Create Pages Project
1. Go to **Workers** → **Pages**
2. Click **Create a project**
3. Connect your GitHub repository:
   - If you don't have one, create it first at [github.com](https://github.com)
   - Create a repo named: `codereviewbot`
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Build directory**: `.next`
   - **Framework**: Next.js

### Step 4: Set Environment Variables
1. In your Pages project, click **Settings** → **Environment variables**
2. Add these variables:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
   - `PADDLE_VENDOR_ID`
   - `PADDLE_PRODUCT_ID`
   - `NEXT_PUBLIC_SITE_URL`

### Useful Links
- [Cloudflare Dashboard](https://dash.cloudflare.com)
- [Cloudflare Pages](https://pages.cloudflare.com)
- [Next.js on Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-nextjs-site)

---

## 6. Database Setup

### Step 1: Run Schema in Supabase SQL Editor
1. Go to your Supabase project
2. Click **SQL Editor** in the left sidebar
3. Copy and paste the contents of `lib/schema.sql`
4. Click **Run**

### Step 2: Enable Row Level Security
The schema already includes RLS policies. Verify they're working:
1. Go to **Table editor**
2. Click each table
3. Verify **RLS is enabled**
4. Check **Policies** tab

### Step 3: Create Indexes (Optional)
The schema includes indexes for performance. You can run additional ones:
```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_reviews_created_at ON reviews(created_at);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_projects_created_at ON projects(created_at);
```

### Useful Links
- [Supabase SQL Editor](https://supabase.com/docs/guides/database/sql)
- [Supabase Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

## 7. Environment Variables

Create a `.env.local` file in your project root:

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id_from_step_1_3
GITHUB_CLIENT_SECRET=your_github_client_secret_from_step_1_3

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_from_step_2_3
SUPABASE_SERVICE_ROLE_KEY=your_service_key_from_step_2_3

# OpenAI
OPENAI_API_KEY=your_openai_key_from_step_3_2

# Paddle
PADDLE_VENDOR_ID=your_vendor_id_from_step_4_3
PADDLE_PRODUCT_ID=your_product_id_from_step_4_4
PADDLE_WEBHOOK_SECRET=your_webhook_secret_from_step_4_5

# Next.js
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_key (run: openssl rand -base64 32)
```

### Generating NEXTAUTH_SECRET
```bash
# On Linux/Mac:
openssl rand -base64 32

# On Windows PowerShell:
[System.Text.Encoding]::UTF8.GetString([System.Security.Cryptography.RandomNumberGenerator]::Create().GenerateBytes(32))
```

---

## Testing Your Setup

### Local Development
1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` with your credentials (see above)

3. Start development server:
```bash
npm run dev
```

4. Visit [http://localhost:3000](http://localhost:3000)

### Deploy to Production
1. Push to your GitHub repository
2. Cloudflare Pages will auto-deploy
3. Verify environment variables are set in Cloudflare

---

## Troubleshooting

### Common Issues

1. **GitHub OAuth failing**: Check callback URL matches exactly
2. **Supabase RLS errors**: Ensure policies are enabled
3. **OpenAI rate limits**: Set usage limits in your OpenAI dashboard
4. **Paddle webhooks not firing**: Verify webhook URL is correct

### Need Help?

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Community](https://github.com/supabase/supabase/discussions)
- [Paddle Support](https://paddle.com/contact/)
- [Cloudflare Community](https://community.cloudflare.com)

---

## Next Steps After Setup

1. Test GitHub OAuth login
2. Create a test repository
3. Run a code review on a PR
4. Subscribe to verify Paddle integration
5. Set up custom domain (optional)

Good luck building CodeReviewBot!