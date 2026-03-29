import { Code2, LayoutTemplate, DatabaseZap, Blocks } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'

const iconMap = {
  LayoutTemplate,
  Code2,
  DatabaseZap,
  Blocks,
}

export default function ServicesSection({ services = [] }) {
  return (
    <section id="services" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="What I build with clarity, structure, and technical intent"
          description="This section now reads from Supabase, which means your services will be editable later from the admin dashboard."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon_name] || LayoutTemplate

            return (
              <GlassCard key={service.id} className="p-6 transition hover:-translate-y-1">
                <div className="inline-flex rounded-2xl border border-blue-400/15 bg-blue-500/10 p-3 text-blue-200">
                  <Icon size={20} />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{service.description}</p>
              </GlassCard>
            )
          })}
        </div>
      </Container>
    </section>
  )
}