import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import PrimaryButton from '@/components/ui/PrimaryButton'

export default function ProjectsPreviewSection({ projects = [] }) {
  return (
    <section id="projects" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work presented with a stronger premium portfolio structure"
          description="These cards are now loaded from Supabase and will later be fully manageable from the admin dashboard."
        />

        <div className="grid gap-5 xl:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-white/15"
            >
              <div className="h-52 bg-[radial-gradient(circle_at_top_left,rgba(75,141,255,0.24),transparent_38%),linear-gradient(135deg,#101622_0%,#0a0d14_100%)]" />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{project.short_description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Badge>{project.category}</Badge>
                  {project.is_featured ? <Badge>Featured</Badge> : null}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm text-blue-200 transition group-hover:text-white"
                >
                  View details
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <PrimaryButton to="/projects">View All Projects</PrimaryButton>
        </div>
      </Container>
    </section>
  )
}