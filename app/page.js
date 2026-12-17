'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function HomePage() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thanks for your interest! We'll be in touch at ${email}`)
  }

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
    <div className="min-h-screen bg-white">
      <nav className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">CodeReviewBot</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/pricing" className="text-sm font-medium text-gray-300 hover:text-white">Pricing</Link>
              <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">AI-Powered Pull Request Reviews</h2>
          <p className="mt-4 text-lg text-gray-600">
            Save 2+ hours per week on manual code reviews.
            Get actionable feedback on every pull request.
          </p>
        </div>

        <div className="mt-10 text-center">
          {githubUrl ? (
            <a
              href={githubUrl}
              className="inline-flex items-center justify-center rounded-md bg-gray-800 px-5 py-3 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Sign in with GitHub
            </a>
          ) : (
            <p className="text-sm text-red-700" role="alert">
              GitHub sign-in is not configured. Set NEXT_PUBLIC_GITHUB_CLIENT_ID.
            </p>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-3">
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M9 8h6M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Easy Integration</h3>
            <p className="mt-2 text-sm text-gray-600">Connect with GitHub in minutes and start getting AI reviews immediately.</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 2c2.67 0 8-1.34 8-4V6c0-.55-.45-1-1-1s-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1V6c0-.55-.45-1-1-1s-1 .45-1 1v2c0 1.66-5.33 3-8 3z"/>
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Fast Reviews</h3>
            <p className="mt-2 text-sm text-gray-600">Get your pull requests reviewed in seconds, not minutes.</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Customizable</h3>
            <p className="mt-2 text-sm text-gray-600">Tailor reviews to your team's coding standards and preferences.</p>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-200 pt-16">
          <form className="text-center" onSubmit={handleSubmit}>
            <h3 className="text-lg font-medium text-gray-900">Stay Updated</h3>
            <p className="mt-2 text-sm text-gray-600">Get notified about new features and updates.</p>
            <div className="mt-6 flex justify-center space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}