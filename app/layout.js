import './globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'CodeReviewBot - AI-Powered Pull Request Review Assistant',
  description: 'Save 2+ hours per week on manual code reviews. Get AI-powered feedback on every pull request.',
  keywords: 'code review, ai, github, developer, pr, pull request, software',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Script src="https://cdn.paddle.com/paddle/v2/paddle.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}