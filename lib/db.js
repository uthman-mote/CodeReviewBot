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

export async function deleteUser(userId) {
  const { error } = await supabase.from('users').delete().eq('id', userId)
  if (error) throw error
  return true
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

export async function getProjectById(projectId) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single()
  if (error) throw error
  return data
}

export async function deleteProject(projectId) {
  const { error } = await supabase.from('projects').delete().eq('id', projectId)
  if (error) throw error
  return true
}

// Review CRUD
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

export async function getReviewStats(userId) {
  const { data, error } = await supabase
    .from('reviews')
    .select('created_at, comment_count, suggestions_count, project_id')
    .in('project_id', (SELECT id FROM projects WHERE user_id = userId))
  if (error) throw error
  return data || []
}

export async function incrementReviewStats(reviewId, delta = 1) {
  const { data, error } = await supabase
    .from('reviews')
    .update({ comment_count: supabase.raw('comment_count + ?', delta) })
    .eq('id', reviewId)
    .select('comment_count')
    .single()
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

// Get subscription by user
export async function getSubscriptionByUserId(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

// Get user with subscription
export async function getUserWithSubscription(userId) {
  const { data, error } = await supabase
    .from('users')
    .select('*, subscriptions(*)')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}