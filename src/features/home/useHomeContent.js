import { useQuery } from '@tanstack/react-query'
import {
  getProfile,
  getSiteSettings,
  getSocialLinks,
  getSkills,
  getTechnologies,
  getServices,
  getFeaturedProject,
  getVisibleProjects,
  getWorkflowSteps,
  getTimelineItems,
  getFaqs,
} from '@/services/siteContent'

export function useHomeContent() {
  const profileQuery = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const settingsQuery = useQuery({
    queryKey: ['site-settings'],
    queryFn: getSiteSettings,
  })

  const socialLinksQuery = useQuery({
    queryKey: ['social-links'],
    queryFn: getSocialLinks,
  })

  const skillsQuery = useQuery({
    queryKey: ['skills'],
    queryFn: getSkills,
  })

  const technologiesQuery = useQuery({
    queryKey: ['technologies'],
    queryFn: getTechnologies,
  })

  const servicesQuery = useQuery({
    queryKey: ['services'],
    queryFn: getServices,
  })

  const featuredProjectQuery = useQuery({
    queryKey: ['featured-project'],
    queryFn: getFeaturedProject,
  })

  const projectsQuery = useQuery({
    queryKey: ['projects-preview'],
    queryFn: getVisibleProjects,
  })

  const workflowQuery = useQuery({
    queryKey: ['workflow-steps'],
    queryFn: getWorkflowSteps,
  })

  const timelineQuery = useQuery({
    queryKey: ['timeline-items'],
    queryFn: getTimelineItems,
  })

  const faqsQuery = useQuery({
    queryKey: ['faqs'],
    queryFn: getFaqs,
  })

  const isLoading = [
    profileQuery,
    settingsQuery,
    socialLinksQuery,
    skillsQuery,
    technologiesQuery,
    servicesQuery,
    featuredProjectQuery,
    projectsQuery,
    workflowQuery,
    timelineQuery,
    faqsQuery,
  ].some((query) => query.isLoading)

  return {
    profile: profileQuery.data,
    siteSettings: settingsQuery.data,
    socialLinks: socialLinksQuery.data ?? [],
    skills: skillsQuery.data ?? [],
    technologies: technologiesQuery.data ?? [],
    services: servicesQuery.data ?? [],
    featuredProject: featuredProjectQuery.data,
    projects: projectsQuery.data ?? [],
    workflowSteps: workflowQuery.data ?? [],
    timelineItems: timelineQuery.data ?? [],
    faqs: faqsQuery.data ?? [],
    isLoading,
    queries: {
      profileQuery,
      settingsQuery,
      socialLinksQuery,
      skillsQuery,
      technologiesQuery,
      servicesQuery,
      featuredProjectQuery,
      projectsQuery,
      workflowQuery,
      timelineQuery,
      faqsQuery,
    },
  }
}