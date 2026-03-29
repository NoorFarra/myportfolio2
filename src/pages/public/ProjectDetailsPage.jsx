import { useParams } from 'react-router'

export default function ProjectDetailsPage() {
  const { slug } = useParams()

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="glass-panel rounded-[28px] p-8">
          <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Project details</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Project: {slug}</h1>
          <p className="mt-4 text-white/65">
            This dynamic project details page is ready and will be connected to Supabase later.
          </p>
        </div>
      </div>
    </section>
  )
}