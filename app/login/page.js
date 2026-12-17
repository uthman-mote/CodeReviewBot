'use client'

import { useState } from 'react'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const authError = typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('error')
    : null

  const clientId = (process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || '').trim()
  const githubConfigured = Boolean(clientId)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : '')
  const redirectUri = encodeURIComponent(`${siteUrl}/api/auth/github/callback`)
  const scope = 'repo'

  const githubUrl = githubConfigured
    ? `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=${redirectUri}&scope=${scope}`
    : null

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">CodeReviewBot</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/" className="text-sm text-gray-500 hover:text-gray-700">Home</a>
              <a href="/pricing" className="text-sm text-gray-500 hover:text-gray-700">Pricing</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-md mx-auto py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Sign in to CodeReviewBot
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Connect your GitHub account to get started
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="py-8 px-4 shadow bg-white sm:rounded-md sm:px-6">
            <button
              onClick={() => {
                if (!githubUrl) return
                setLoading(true)
                window.location.href = githubUrl
              }}
              disabled={loading || !githubUrl}
              className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              {loading ? 'Redirecting...' : githubUrl ? 'Continue with GitHub' : 'GitHub sign-in not configured'}
            </button>
            {!githubUrl && (
              <p className="mt-4 text-sm text-center text-red-700" role="alert">
                Set NEXT_PUBLIC_GITHUB_CLIENT_ID in the deployment environment.
              </p>
            )}
            {authError && (
              <p className="mt-4 text-sm text-center text-red-700" role="alert">
                GitHub sign-in could not be completed. Please try again.
              </p>
            )}

            <div className="mt-6">
              <a href="/pricing" className="block text-center text-sm text-gray-500 hover:text-gray-700">
                View pricing plans
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}