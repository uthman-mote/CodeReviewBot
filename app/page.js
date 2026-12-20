import Link from 'next/link'
import { ArrowRight, Check, GitPullRequest, Layers, MessageSquare, Sparkles } from 'lucide-react'

const features = [
  { icon: GitPullRequest, title: 'Pull request workflow', description: 'Keep review activity connected to the pull requests your team already uses.' },
  { icon: MessageSquare, title: 'Actionable feedback', description: 'Give contributors clear, focused feedback they can act on.' },
  { icon: Layers, title: 'Team visibility', description: 'Follow review activity and see how your team is using the product.' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-tight">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500"><GitPullRequest size={22} aria-hidden="true" /></span>
            CodeReviewBot
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium sm:gap-7">
            <Link href="/pricing" className="text-slate-300 hover:text-white">Pricing</Link>
            <Link href="/login" className="rounded-lg border border-slate-700 px-4 py-2 text-white hover:bg-slate-800">Sign in</Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-200">
              <Sparkles size={15} aria-hidden="true" /> AI-assisted reviews
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">A clearer view of every pull request.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">Bring focused feedback into your team's review workflow and keep track of review activity from one dashboard.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400">Get started <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/pricing" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold hover:bg-slate-800">View pricing</Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl sm:p-7" aria-label="Illustrative review preview">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <span className="flex items-center gap-2 font-semibold"><GitPullRequest size={19} className="text-indigo-300" aria-hidden="true" /> Review preview</span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">Example</span>
            </div>
            <div className="py-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Pull request</p>
              <h2 className="mt-2 text-xl font-semibold">Update account preferences</h2>
              <p className="mt-1 text-sm text-slate-400">Feature branch · Review complete</p>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-indigo-200"><MessageSquare size={17} aria-hidden="true" /> Review summary</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Preferences are now grouped in one view. Consider adding a test for saving an unchanged selection.</p>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-emerald-300"><Check size={16} aria-hidden="true" /> Feedback ready for discussion</p>
          </div>
        </section>

        <section className="border-t border-slate-800 bg-slate-900/50">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
            <h2 className="text-2xl font-bold tracking-tight">Built for your review workflow</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                  <Icon size={23} className="text-indigo-300" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
