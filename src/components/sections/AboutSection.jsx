import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'

const items = [
  {
    title: 'Who I am',
    text: 'A developer focused on building polished, modern, and technically strong web experiences.',
  },
  {
    title: 'What I build',
    text: 'Responsive interfaces, dynamic full stack applications, and structured user-focused systems.',
  },
  {
    title: 'How I work',
    text: 'I care about clean implementation, reusable architecture, thoughtful UI, and smooth delivery.',
  },
]

const stats = [
  'Modern UI mindset',
  'Full stack direction',
  'Reusable components',
  'Scalable content structure',
]

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="A premium full stack presence built on strong engineering taste"
          description="This portfolio is designed to communicate clarity, technical confidence, and the ability to build modern digital products end to end."
        />

        <GlassCard className="p-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.title} className="rounded-[22px] border border-white/8 bg-white/[0.03] p-6">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-base leading-8 text-white/65">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {stats.map((stat) => (
                <div key={stat} className="rounded-[22px] border border-white/8 bg-[#0F131B] p-6">
                  <p className="text-sm text-white/70">{stat}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </Container>
    </section>
  )
}