import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import PrimaryButton from '@/components/ui/PrimaryButton'
import GlassCard from '@/components/ui/GlassCard'

export default function FeaturedProjectSection({ project }) {
  if (!project) return null

  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Featured Project"
          title="A spotlight section designed to sell the project as a real case study"
          description="This featured content now comes directly from Supabase."
        />

        <GlassCard className="overflow-hidden p-0">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="min-h-[320px] bg-[radial-gradient(circle_at_top_left,rgba(75,141,255,0.28),transparent_36%),linear-gradient(135deg,#0f1522_0%,#111827_100%)]" />

            <div className="p-8 md:p-10">
              <div className="flex flex-wrap gap-3">
                <Badge>{project.category}</Badge>
                {project.is_featured ? <Badge>Featured</Badge> : null}
                {project.status ? <Badge>{project.status}</Badge> : null}
              </div>

              <h3 className="mt-6 text-3xl font-semibold text-white">{project.title}</h3>

              <p className="mt-5 text-base leading-8 text-white/65">
                {project.full_description || project.short_description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Category</p>
                  <p className="mt-2 text-sm text-white/75">{project.category}</p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Stack</p>
                  <p className="mt-2 text-sm text-white/75">
                    {project.stack_summary || 'React, Vite, Supabase'}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <PrimaryButton to={`/projects/${project.slug}`}>
                  <span className="inline-flex items-center gap-2">
                    Explore Case Study
                    <ArrowUpRight size={16} />
                  </span>
                </PrimaryButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </Container>
    </section>
  )
}