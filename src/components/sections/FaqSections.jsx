import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'

export default function FaqSection({ faqs = [] }) {
  if (!faqs.length) return null

  return (
    <section className="section-padding pt-6">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Useful answers for hiring and freelance conversations"
          description="These FAQ items are now loaded from Supabase."
        />

        <div className="grid gap-4">
          {faqs.map((item) => (
            <GlassCard key={item.id} className="p-6">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{item.answer}</p>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  )
}