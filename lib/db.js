import { supabase } from './supabase'

// Users CRUD
export async function createUser(data) {
  const { data: user, error } = await supabase.from('users').insert(data).select().single()
  if (error) throw error
  return user
}

export async function getUserByGitHubId(githubId) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('github_id', githubId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function getUserById(userId) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

export async function updateUser(userId, data) {
  const { data: user, error } = await supabase
    .from('users')
    .update(data)
    .eq('id', userId)
    .select()
    .single()
  if (error) throw error
  return user
}

// Project CRUD
export async function createProject(data) {
  const { data: project, error } = await supabase.from('projects').insert(data).select().single()
  if (error) throw error
  return project
}

export async function getProjectsByUser(userId, limit = 50, offset = 0) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)
  if (error) throw error
  return data
}

// Reviews CRUD
export async function createReview(data) {
  const { data: review, error } = await supabase.from('reviews').insert(data).select().single()
  if (error) throw error
  return review
}

export async function getReviewsByProject(projectId, limit = 50, offset = 0) {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)
  if (error) throw error
  return data
}

// Subscription CRUD
export async function createSubscription(data) {
  const { data: subscription, error } = await supabase.from('subscriptions').insert(data).select().single()
  if (error) throw error
  return subscription
}

export async function getSubscriptionByPaddleId(paddleSubscriptionId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*, users(*)')
    .eq('paddle_subscription_id', paddleSubscriptionId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function updateSubscription(subscriptionId, data) {
  const { data: subscription, error } = await supabase
    .from('subscriptions')
    .update(data)
    .eq('id', subscriptionId)
    .select()
    .single()
  if (error) throw error
  return subscription
}