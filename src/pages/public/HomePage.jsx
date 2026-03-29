import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import StatsSection from '@/components/sections/StatsSection'
import SkillsSection from '../../components/sections/SkillsSection'
import ServicesSection from '../../components/sections/ServicesSection'
import FeaturedProjectSection from '@/components/sections/FeaturedProjectSection'
import ProjectsPreviewSection from '../../components/sections/ProjectsPreviewSection'
import WorkflowSection from '@/components/sections/WorkflowSection'
import JourneySection from '@/components/sections/JourneySection'
import ContactCtaSection from '@/components/sections/ContactCtaSection'

export default function HomePage() {
  return (
    <div className="grid-background">
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <SkillsSection />
      <ServicesSection />
      <FeaturedProjectSection />
      <ProjectsPreviewSection />
      <WorkflowSection />
      <JourneySection />
      <ContactCtaSection />
    </div>
  )
}