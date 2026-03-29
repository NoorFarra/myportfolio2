import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import Container from '@/components/ui/Container'
import PrimaryButton from '@/components/ui/PrimaryButton'
import Badge from '@/components/ui/Badge'
import GlassCard from '@/components/ui/GlassCard'

function getIcon(platform) {
  const key = platform?.toLowerCase()

  if (key === 'github') return Github
  if (key === 'linkedin') return Linkedin
  return Mail
}

export default function HeroSection({
  profile,
  siteSettings,
  socialLinks = [],
  technologies = [],
}) {
  const stack = technologies.length
    ? technologies.map((item) => item.name)
    : ['React', 'Vite', 'Supabase', 'Framer Motion']

  return (
    <section className="section-padding relative overflow-hidden">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 inline-flex rounded-full border border-blue-400/15 bg-blue-500/10 px-4 py-2 text-xs font-medium tracking-[0.22em] text-blue-100 uppercase">
            {siteSettings?.hero_badge_text || profile?.headline || 'Full Stack Web Developer'}
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            {profile?.subheadline ? (
              <span className="text-gradient">{profile.subheadline}</span>
            ) : (
              <>
                Building <span className="text-gradient">premium web products</span> with modern frontend precision and scalable backend logic.
              </>
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            {profile?.short_bio ||
              'I create visually polished, production-level web experiences that combine strong UI, dynamic systems, and maintainable full stack architecture.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PrimaryButton href="#projects">
              <span className="inline-flex items-center gap-2">
                {siteSettings?.hero_primary_cta_text || 'View Projects'}
                <ArrowRight size={16} />
              </span>
            </PrimaryButton>

            <PrimaryButton href={profile?.cv_url || '#'} variant="secondary">
              <span className="inline-flex items-center gap-2">
                {siteSettings?.hero_secondary_cta_text || 'Download CV'}
                <Download size={16} />
              </span>
            </PrimaryButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = getIcon(link.platform)

              return (
                <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                  <Badge>
                    <span className="inline-flex items-center gap-2">
                      <Icon size={14} />
                      {link.label || link.platform}
                    </span>
                  </Badge>
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <GlassCard className="p-6">
            <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs tracking-[0.24em] text-white/45 uppercase">
                    Developer Snapshot
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    {profile?.full_name || 'Noor Farra'}
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-white/60">
                    {profile?.headline || 'Full Stack Web Developer'}
                  </p>
                </div>

                <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  {profile?.availability_status || 'Open to opportunities'}
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {stack.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/8 bg-[#10131A] px-4 py-3 text-sm text-white/80 transition hover:-translate-y-0.5 hover:border-white/15"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-white/8 bg-[#0D1016] p-5">
                  <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Focus</p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Frontend execution, reusable architecture, dynamic content, and smooth interface motion.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/8 bg-[#0D1016] p-5">
                  <p className="text-xs tracking-[0.22em] text-white/40 uppercase">Location</p>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {profile?.location || 'Palestine'}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  )
}