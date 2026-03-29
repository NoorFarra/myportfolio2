import { Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router'
import Container from '@/components/ui/Container'

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <Container className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.3em] text-white uppercase">
            Noor Farra
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
            Full Stack Web Developer building premium interfaces, modern web products, and scalable content-driven experiences.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex items-center gap-5 text-sm text-white/60">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin/login">Admin</Link>
          </div>

          <div className="flex items-center gap-3 text-white/65">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:border-white/20 hover:text-white"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:border-white/20 hover:text-white"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:hello@example.com"
              className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:border-white/20 hover:text-white"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}