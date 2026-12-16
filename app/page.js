import Link from 'next/link'
import { useState } from 'react'

export default function HomePage() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter signup or similar
    alert(`Thanks for your interest! We'll be in touch at ${email}`)
  }

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">CodeReviewBot</h1>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/pricing" className="text-sm text-gray-300 hover:text-white">Pricing</a>
              <a
                href="/login"
                className="text-sm text-gray-300 hover:text-white"
              >
                Sign In
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            <span className="block">AI-Powered Pull Request Reviews</span>
            <span className="block text-gray-600"> for Development Teams</span>
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Save 2+ hours per week on manual code reviews.
            Get actionable feedback on every pull request.
          </p>

          <div className="mt-10 flex justify-center gap-x-4">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-md bg-gray-800 px-5 py-3 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Get Started Free
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0 2c2.67 0 8 1.25 8 4v2H4v-2c0-2.75 5.33-4 8-4z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Fast Reviews</h3>
              <p className="mt-2 text-sm text-gray-600">Get your pull requests reviewed in seconds, not minutes.</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zM5.293 17.707a1 1 0 010-1.414L8.586 13H4a1 1 0 110-2h9.414l-3.293 3.293a1 1 0 010 1.414L13.414 17H20a1 1 0 110 2H9.414l3.293-3.293a1 1 0 010-1.414z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Customizable</h3>
              <p className="mt-2 text-sm text-gray-600">Tailor reviews to your team's coding standards and preferences.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-100">
        <div className="max-w-4xl mx-auto py-12 px-4 text-center">
          <h3 className="text-lg font-medium text-gray-900">Stay Updated</h3>
          <p className="mt-2 text-sm text-gray-600">Get notified about new features and updates.</p>
          <form className="mt-6 flex justify-center space-x-3">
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
              onSubmit={handleSubmit}
            >
              Subscribe
            </button>
          </form>
        </div>
      </footer>
    </div>
  )
}