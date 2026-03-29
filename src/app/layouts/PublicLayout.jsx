import { Outlet } from 'react-router'
import SiteNavbar from '@/components/navigation/SiteNavbar'
import SiteFooter from '@/components/navigation/SiteFooter'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-transparent text-white">
      <SiteNavbar />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}