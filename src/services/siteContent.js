import { supabase } from '@/lib/supabase'

function ensureClient() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.')
  }
}

export async function getProfile() {
  ensureClient()

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .limit(1)
    .single()

  if (error) throw error
  return data
}

export async function getSiteSettings() {
  ensureClient()

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .limit(1)
    .single()

  if (error) throw error
  return data
}

export async function getSocialLinks() {
  ensureClient()

  const { data, error } = await supabase
    .from('social_links')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getSkills() {
  ensureClient()

  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getTechnologies() {
  ensureClient()

  const { data, error } = await supabase
    .from('technologies')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getServices() {
  ensureClient()

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getVisibleProjects() {
  ensureClient()

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getFeaturedProject() {
  ensureClient()

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_visible', true)
    .eq('is_featured', true)
    .order('display_order', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function getWorkflowSteps() {
  ensureClient()

  const { data, error } = await supabase
    .from('workflow_steps')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getTimelineItems() {
  ensureClient()

  const { data, error } = await supabase
    .from('timeline_items')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}

export async function getFaqs() {
  ensureClient()

  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .eq('is_visible', true)
    .order('display_order', { ascending: true })

  if (error) throw error
  return data
}