import { Routes, Route } from 'react-router'
import PublicLayout from '@/app/layouts/PublicLayout'
import AdminLayout from '@/app/layouts/AdminLayout'
import ProtectedRoute from '@/components/common/ProtectedRoute'
import HomePage from '@/pages/public/HomePage'
import ProjectsPage from '@/pages/public/ProjectsPage'
import ProjectDetailsPage from '@/pages/public/ProjectDetailsPage'
import ContactPage from '@/pages/public/ContactPage'
import AdminLoginPage from '@/pages/admin/AdminLoginPage'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import NotFoundPage from '@/pages/shared/NotFoundPage'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}