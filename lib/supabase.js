import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export const TABLES = {
  USERS: 'users',
  PROJECTS: 'projects',
  REVIEWS: 'reviews',
  SUBSCRIPTIONS: 'subscriptions',
}