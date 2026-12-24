import { useState } from 'react'
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  Sparkles,
  Images,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ShieldAlert,
} from 'lucide-react'
import { useAuth } from '../../auth/AuthContext'
import handsLogo from '../../assets/hands_logo.png'

const adminNav = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Events', to: '/admin/events', icon: CalendarDays, end: false },
  { label: 'Programmes', to: '/admin/programmes', icon: Sparkles, end: false },
  { label: 'Event Gallery', to: '/admin/gallery', icon: Images, end: false },
  { label: 'Site Images', to: '/admin/media', icon: ImageIcon, end: false },
]

export default function AdminLayout() {
  const { session, profile, isAdmin, loading, signOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 text-sage-700">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sage-300 border-t-sage-800" />
          <p className="text-sm font-medium">Loading Admin Portal...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 px-4">
        <div className="max-w-md w-full rounded-xl border border-cream-300 bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto h-12 w-12 text-gold-600 mb-4" />
          <h1 className="font-serif text-2xl font-bold text-sage-900">Admin Access Required</h1>
          <p className="mt-2 text-sm text-sage-600">
            Signed in as <strong>{session.user.email}</strong> (role:{' '}
            <code className="font-mono text-xs">{profile?.role ?? 'viewer'}</code>). Ask an
            administrator to grant your account the <code className="font-mono text-xs">admin</code>{' '}
            role in Supabase.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-cream-300 px-4 py-2 text-sm font-medium text-sage-700 hover:bg-cream-100"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="rounded-lg bg-sage-800 px-4 py-2 text-sm font-semibold text-white hover:bg-sage-900 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-sage-900 text-cream-100">
      <div className="flex items-center justify-between border-b border-sage-800 px-5 py-5">
        <Link to="/admin" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white overflow-hidden">
            <img src={handsLogo} alt="Vishva Niketan" className="h-full w-full object-cover scale-110" />
          </div>
          <div>
            <div className="font-serif text-lg font-bold leading-tight text-white">Vishva Niketan</div>
            <div className="text-[11px] uppercase tracking-widest text-gold-400">Admin Portal</div>
          </div>
        </Link>
        <button
          type="button"
          className="rounded-lg p-1.5 text-cream-200 hover:bg-sage-800 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {adminNav.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gold-500 text-white shadow-sm'
                    : 'text-cream-200 hover:bg-sage-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-sage-800 p-4 space-y-3">
        <div className="px-2">
          <p className="truncate text-xs font-semibold text-white">
            {profile?.full_name || session.user.email}
          </p>
          <p className="text-[11px] uppercase tracking-wider text-sage-300">{profile?.role}</p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-lg border border-sage-700 px-3 py-2 text-xs font-medium text-cream-200 hover:bg-sage-800 transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Public Website
        </a>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-cream-300 hover:bg-sage-800 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0">{sidebarContent}</aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-cream-300 bg-white/95 backdrop-blur px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-sage-700 hover:bg-cream-100"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-serif text-lg font-bold text-sage-900">Vishva Niketan Admin</span>
          <div className="w-9" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
