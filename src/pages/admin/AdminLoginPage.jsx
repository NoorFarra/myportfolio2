import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signInAdmin } from '@/services/auth'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const from = location.state?.from?.pathname || '/admin'

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(values) {
    try {
      setIsSubmitting(true)
      await signInAdmin(values)
      toast.success('Admin login successful.')
      navigate(from, { replace: true })
    } catch (error) {
      toast.error(error.message || 'Login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen bg-[#08090c] px-4 py-20">
      <div className="mx-auto max-w-md">
        <div className="glass-panel rounded-[28px] p-8">
          <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">Admin Access</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Sign in to dashboard</h1>
          <p className="mt-4 text-white/65">
            Use your Supabase admin account to access the content management area.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-white/70">Email</label>
              <input
                type="email"
                {...register('email', { required: 'Email is required.' })}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-blue-400/30"
                placeholder="admin@example.com"
              />
              {errors.email ? (
                <p className="mt-2 text-sm text-red-300">{errors.email.message}</p>
              ) : null}
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">Password</label>
              <input
                type="password"
                {...register('password', { required: 'Password is required.' })}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-blue-400/30"
                placeholder="••••••••"
              />
              {errors.password ? (
                <p className="mt-2 text-sm text-red-300">{errors.password.message}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full border border-blue-400/20 bg-blue-500/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}