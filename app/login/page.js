import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setLoading(true)
    const response = await fetch('/api/auth/github', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    setLoading(false)
  }

  const clientId = encodeURIComponent(process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID)
  const redirectUri = encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/github/callback`)
  const scope = 'repo'

  const githubUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 sm:px-6 lg:px-8">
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
            onClick={() => window.location.href = githubUrl}
            disabled={loading}
            className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50"
          >
            {loading ? 'Redirecting...' : 'Continue with GitHub'}
          </button>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-hexagonal flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm text-gray-500">
                <span className="bg-gray-50 px-2">Or</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs text-gray-500 text-center">
              By signing in, you agree to our{' '}
              <a href="/terms" className="text-gray-600 hover:underline">Terms of Service</a>
              {' '} and{' '}
              <a href="/privacy" className="text-gray-600 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}