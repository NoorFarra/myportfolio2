import { Outlet, Link, NavLink, useNavigate } from 'react-router'
import { LayoutDashboard, FolderKanban, Wrench, Mail, LogOut } from 'lucide-react'
import { useAuth } from '@/app/providers/AuthProvider'
import { toast } from 'sonner'

const items = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/settings', label: 'Settings', icon: Wrench },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  async function handleSignOut() {
    try {
      await signOut()
      toast.success('Signed out successfully.')
      navigate('/admin/login', { replace: true })
    } catch (error) {
      toast.error(error.message || 'Failed to sign out.')
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white">
      <div className="border-b border-white/10 bg-white/5">
        <div className="container-shell flex h-16 items-center justify-between">
          <Link to="/" className="text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">
            Noor Portfolio Admin
          </Link>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              {user?.email || 'Admin'}
            </span>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:border-white/20 hover:text-white"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container-shell grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4">
          <nav className="space-y-2">
            {items.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                      isActive
                        ? 'border border-blue-400/20 bg-blue-500/15 text-white'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}