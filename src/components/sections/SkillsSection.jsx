import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import Badge from '@/components/ui/Badge'

function groupSkills(skills = [], technologies = []) {
  const skillsByCategory = skills.reduce((acc, item) => {
    const key = item.category || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(item.name)
    return acc
  }, {})

  const technologiesByType = technologies.reduce((acc, item) => {
    const key = item.type || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(item.name)
    return acc
  }, {})

  const result = []

  Object.entries(skillsByCategory).forEach(([title, items]) => {
    result.push({ title, items })
  })

  Object.entries(technologiesByType).forEach(([title, items]) => {
    result.push({ title: `Tech • ${title}`, items })
  })

  return result
}

export default function SkillsSection({ skills = [], technologies = [] }) {
  const groups = groupSkills(skills, technologies)

  return (
    <section id="skills" className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Structured skills with a modern product-driven workflow"
          description="The stack is now loaded from Supabase, so you can update it later from the admin dashboard instead of changing code."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((group) => (
            <GlassCard key={group.title} className="p-6">
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <Badge key={item} className="bg-white/[0.04] text-white/80">
                    {item}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  )
}