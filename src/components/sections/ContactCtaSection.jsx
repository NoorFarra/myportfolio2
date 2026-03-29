import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import PrimaryButton from '@/components/ui/PrimaryButton'
import GlassCard from '@/components/ui/GlassCard'

export default function ContactCtaSection() {
  return (
    <section className="section-padding pt-6">
      <Container>
        <GlassCard className="p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                Let’s build something strong together
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/65">
                The next phase will connect this call to action to a secure Supabase-powered contact flow and admin inbox.
              </p>
            </div>

            <PrimaryButton to="/contact">
              <span className="inline-flex items-center gap-2">
                Contact Me
                <ArrowRight size={16} />
              </span>
            </PrimaryButton>
          </div>
        </GlassCard>
      </Container>
    </section>
  )
}