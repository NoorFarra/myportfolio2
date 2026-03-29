import Container from '@/components/ui/Container'

const stats = [
  { value: 'Premium', label: 'Interface direction' },
  { value: 'Full Stack', label: 'Development identity' },
  { value: 'Modern', label: 'React-based workflow' },
  { value: 'Scalable', label: 'Content architecture' },
]

export default function StatsSection() {
  return (
    <section className="pb-10">
      <Container>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-0.5 hover:border-white/15"
            >
              <p className="text-3xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm text-white/60">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}