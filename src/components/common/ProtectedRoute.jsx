import { Navigate, useLocation } from 'react-router'
import { useAuth } from '@/app/providers/AuthProvider'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isAuthLoading } = useAuth()
  const location = useLocation()

  if (isAuthLoading) {
    return (
      <div className="container-shell py-16">
        <div className="glass-panel rounded-[28px] p-8">
          <p className="text-white/65">Checking admin access...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return children
}