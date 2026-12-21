import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { navLinks } from '../../data/content'
import handsLogo from '../../assets/hands_logo.png'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const location = useLocation()

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  return (
    <header className="sticky top-0 z-50 bg-cream-50/90 border-b border-cream-200/50 shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sage-200 bg-white overflow-hidden shadow-sm">
              <img
                src={handsLogo}
                alt="Vishva Niketan Logo"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <span className="font-serif text-3xl font-bold tracking-tight text-sage-900">
              Vishva Niketan
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1 font-serif text-[16px] font-medium transition-colors cursor-pointer py-2 ${
                      isActive(link.path)
                        ? 'text-sage-900 border-b-2 border-gold-500'
                        : 'text-sage-700 hover:text-sage-900'
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 text-sage-400" />
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 min-w-56 rounded-lg border border-cream-200 bg-white py-2 shadow-lg animate-in fade-in slide-in-from-top-1 duration-200">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                      className="block px-4 py-2.5 text-[15px] text-sage-700 transition-colors hover:bg-cream-100 hover:text-sage-900 font-medium"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-serif text-[16px] font-medium transition-colors py-2 ${
                    isActive(link.path) && link.path !== '#'
                      ? 'text-sage-900 border-b-2 border-gold-500'
                      : 'text-sage-700 hover:text-sage-900'
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden items-center gap-6 lg:flex">
            <Link
              to="/connect"
              className="bg-gold-500 border border-gold-600 px-5 py-2.5 text-sm font-bold tracking-wider text-white hover:bg-gold-600 transition-all shadow-sm rounded-[2px] uppercase"
            >
              Connect & Booking Retreat
            </Link>
            <Link
              to="/connect"
              className="font-serif text-[16px] font-semibold text-sage-700 hover:text-sage-900 tracking-wide uppercase transition-colors"
            >
              Donate
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="rounded-lg p-2 text-sage-700 hover:bg-cream-100 lg:hidden transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-4 py-6 lg:hidden animate-in fade-in slide-in-from-top-2 duration-250">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <div key={link.path} className="border-b border-cream-200/50 pb-2">
                {link.children ? (
                  <>
                    <span className="block px-3 py-1 font-serif text-lg font-bold text-sage-800 uppercase tracking-wider">
                      {link.label}
                    </span>
                    <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-sage-200 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-[15px] font-medium text-sage-600 hover:text-sage-900"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-lg font-serif font-medium ${
                      isActive(link.path) && link.path !== '#'
                        ? 'bg-sage-100 text-sage-900 font-semibold'
                        : 'text-sage-700 hover:text-sage-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3 px-3">
              <Link
                to="/connect"
                onClick={() => setMobileOpen(false)}
                className="block bg-gold-500 border border-gold-600 py-3 text-center text-sm font-bold tracking-wider text-white hover:bg-gold-600 transition-all rounded-[2px] uppercase"
              >
                Connect & reserve Retreat
              </Link>
              <Link
                to="/connect"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-center font-serif text-lg font-bold text-sage-700 hover:text-sage-900 uppercase tracking-wide"
              >
                Donate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
