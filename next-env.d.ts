/// <reference types="next" />
/// <reference types="next/types/global" />

declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_SITE_URL: string
    GITHUB_CLIENT_ID: string
    GITHUB_CLIENT_SECRET: string
    SUPABASE_URL: string
    SUPABASE_ANON_KEY: string
    SUPABASE_SERVICE_ROLE_KEY: string
    OPENAI_API_KEY: string
    PADDLE_VENDOR_ID: string
    PADDLE_PRODUCT_ID: string
    PADDLE_WEBHOOK_SECRET?: string
    NEXTAUTH_SECRET: string
  }
}