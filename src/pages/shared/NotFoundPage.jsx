import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="glass-panel rounded-[28px] p-8 text-center">
          <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">404</p>
          <h1 className="mt-4 text-5xl font-semibold text-white">Page not found</h1>
          <p className="mt-4 text-white/65">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-full border border-blue-400/20 bg-blue-500/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500/25"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}