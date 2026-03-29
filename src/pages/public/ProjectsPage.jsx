import { useQuery } from '@tanstack/react-query'
import { getVisibleProjects } from '@/services/siteContent'
import Container from '@/components/ui/Container'
import GlassCard from '@/components/ui/GlassCard'
import Badge from '@/components/ui/Badge'

export default function ProjectsPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['projects'],
    queryFn: getVisibleProjects,
  })

  return (
    <section className="section-padding">
      <Container>
        <div className="mb-10">
          <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Projects</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Dynamic projects from Supabase</h1>
          <p className="mt-4 max-w-2xl text-white/65">
            This page is now prepared to load visible projects directly from your database.
          </p>
        </div>

        {isLoading ? (
          <GlassCard className="p-8">
            <p className="text-white/65">Loading projects...</p>
          </GlassCard>
        ) : null}

        {isError ? (
          <GlassCard className="p-8">
            <p className="text-red-300">Failed to load projects.</p>
            <p className="mt-2 text-sm text-white/60">{error?.message}</p>
          </GlassCard>
        ) : null}

        {!isLoading && !isError ? (
          <div className="grid gap-5 xl:grid-cols-3">
            {data?.map((project) => (
              <article
                key={project.id}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04]"
              >
                <div className="h-52 bg-[radial-gradient(circle_at_top_left,rgba(75,141,255,0.24),transparent_38%),linear-gradient(135deg,#101622_0%,#0a0d14_100%)]" />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-white">{project.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {project.short_description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge>{project.category}</Badge>
                    {project.is_featured ? <Badge>Featured</Badge> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  )
}