import { supabase } from '@/lib/supabase'

function ensureClient() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.')
  }
}

export async function signInAdmin({ email, password }) {
  ensureClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export async function signOutAdmin() {
  ensureClient()

  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentSession() {
  ensureClient()

  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

export async function getCurrentUser() {
  ensureClient()

  const { data, error } = await supabase.auth.getUser()
  if (error) throw error
  return data.user
}