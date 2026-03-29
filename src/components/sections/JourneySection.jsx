import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

export default function JourneySection({ items = [] }) {
  return (
    <section id="journey" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Journey"
          title="A timeline that shows progression instead of just claims"
          description="This timeline now reads from Supabase."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {items.map((item, index) => (
              <div key={item.id} className="relative md:grid md:grid-cols-2 md:gap-8">
                <div className={`mb-4 md:mb-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:order-2 md:pl-8'}`}>
                  <div className="ml-10 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 md:ml-0">
                    <p className="text-xs tracking-[0.22em] text-blue-200/70 uppercase">
                      {item.period_label}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/65">{item.description}</p>
                  </div>
                </div>

                <div className="hidden md:block" />

                <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full border border-blue-300/30 bg-blue-400/70 shadow-[0_0_20px_rgba(75,141,255,0.8)] md:left-1/2" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}