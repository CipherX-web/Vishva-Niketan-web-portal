import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import Layout from './components/layout/Layout'
import AdminLayout from './components/admin/AdminLayout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import FounderPage from './pages/FounderPage'
import HistoryPage from './pages/HistoryPage'
import TrustPage from './pages/TrustPage'
import PeoplePage from './pages/PeoplePage'
import CentrePage from './pages/CentrePage'
import ProgrammesPage from './pages/ProgrammesPage'
import ConnectPage from './pages/ConnectPage'
import ResourcesPage from './pages/ResourcesPage'
import GalleryPage from './pages/GalleryPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminEventsPage from './pages/admin/AdminEventsPage'
import AdminProgrammesPage from './pages/admin/AdminProgrammesPage'
import AdminGalleryPage from './pages/admin/AdminGalleryPage'
import AdminSiteMediaPage from './pages/admin/AdminSiteMediaPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="about/founder" element={<FounderPage />} />
            <Route path="about/history" element={<HistoryPage />} />
            <Route path="about/trust" element={<TrustPage />} />
            <Route path="about/people" element={<PeoplePage />} />
            <Route path="centre" element={<CentrePage />} />
            <Route path="programmes" element={<ProgrammesPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="connect" element={<ConnectPage />} />
          </Route>

          <Route path="admin/login" element={<AdminLoginPage />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="events" element={<AdminEventsPage />} />
            <Route path="programmes" element={<AdminProgrammesPage />} />
            <Route path="gallery" element={<AdminGalleryPage />} />
            <Route path="media" element={<AdminSiteMediaPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
