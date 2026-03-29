export default function AdminDashboardPage() {
  const cards = [
    { label: 'Projects', value: '0' },
    { label: 'Skills', value: '0' },
    { label: 'Messages', value: '0' },
    { label: 'Featured', value: '0' },
  ]

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Overview</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Admin dashboard foundation</h1>
        <p className="mt-4 max-w-2xl text-white/65">
          This area is prepared for protected admin content management.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[24px] border border-white/10 bg-white/5 p-6"
          >
            <p className="text-sm text-white/60">{card.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}