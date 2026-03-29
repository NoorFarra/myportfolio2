import { Link } from 'react-router'

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container-shell flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold tracking-[0.3em] text-white uppercase">
            Noor Farra
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/60">
            Full Stack Web Developer building modern interfaces and scalable web experiences.
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm text-white/60">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin/login">Admin</Link>
        </div>
      </div>
    </footer>
  )
}