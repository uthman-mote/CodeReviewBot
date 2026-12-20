'use client'

import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [reviews, setReviews] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [owner, setOwner] = useState('')
  const [repo, setRepo] = useState('')
  const [pullNumber, setPullNumber] = useState('')
  const [reviewing, setReviewing] = useState(false)

  async function loadDashboard() {
    setLoading(true)
    setError('')
    const response = await fetch('/api/dashboard', { cache: 'no-store' })
    if (response.status === 401) {
      window.location.href = '/login'
      return
    }
    if (!response.ok) {
      setError('Unable to load dashboard data.')
      setLoading(false)
      return
    }
    const data = await response.json()
    setUser(data.user)
    setReviews(data.reviews)
    setProjects(data.projects)
    setLoading(false)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  async function submitReview(event) {
    event.preventDefault()
    setReviewing(true)
    setError('')
    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        owner: owner.trim(),
        repo: repo.trim(),
        pull_number: Number(pullNumber),
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'Review failed.')
    } else {
      setOwner('')
      setRepo('')
      setPullNumber('')
      await loadDashboard()
    }
    setReviewing(false)
  }

  async function signOut() {
    await fetch('/api/auth/github/logout', { method: 'POST' })
    window.location.href = '/'
  }

  if (loading) {
    return <div className="min-h-screen grid place-items-center text-gray-600">Loading dashboard...</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">CodeReviewBot</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user?.github_username}
              </span>
              <button
                onClick={signOut}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-500">Track your code review statistics and productivity</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
          <div className="bg-white overflow-hidden border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold text-gray-900">{reviews.length}</span>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Reviews</dt>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold text-gray-900">{projects.length}</span>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Repositories</dt>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold text-gray-900">
                  {reviews.reduce((total, review) => total + (review.comment_count || 0), 0)}
                </span>
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Comments Found</dt>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={submitReview} className="mb-8 bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
          <h3 className="text-lg font-medium text-gray-900">Review a Pull Request</h3>
          {error && (
            <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>
          )}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_140px_auto]">
            <input
              required
              value={owner}
              onChange={(event) => setOwner(event.target.value)}
              placeholder="Repository owner"
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              required
              value={repo}
              onChange={(event) => setRepo(event.target.value)}
              placeholder="Repository name"
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              required
              type="number"
              min="1"
              value={pullNumber}
              onChange={(event) => setPullNumber(event.target.value)}
              placeholder="PR number"
              className="rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={reviewing}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {reviewing ? 'Reviewing...' : 'Run review'}
            </button>
          </div>
        </form>

        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
          </div>
          <div className="px-6 py-5">
            {reviews.length === 0 ? (
              <p className="text-sm text-gray-500">No recent reviews. Run one using a repository and pull request number.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                    <p className="font-medium text-gray-900">
                      {review.owner}/{review.repo} #{review.pull_number}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      {review.details?.summary || 'Review completed'}
                    </p>
                    <p className="mt-2 text-xs text-gray-500">
                      {review.comment_count || 0} comments · {new Date(review.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}