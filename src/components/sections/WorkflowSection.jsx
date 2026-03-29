import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

export default function WorkflowSection({ steps = [] }) {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Workflow"
          title="A simple but strong process for building quality products"
          description="This section is now driven by Supabase content."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((item, index) => (
            <div
              key={item.id}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
            >
              <p className="text-sm tracking-[0.22em] text-blue-200/70 uppercase">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}