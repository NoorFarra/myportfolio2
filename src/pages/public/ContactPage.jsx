export default function ContactPage() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="glass-panel rounded-[28px] p-8">
          <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Let&apos;s build something strong</h1>
          <p className="mt-4 max-w-2xl text-white/65">
            The dedicated contact page is ready. Later we will connect a secure form that stores
            messages in Supabase with loading, success, and error states.
          </p>
        </div>
      </div>
    </section>
  )
}