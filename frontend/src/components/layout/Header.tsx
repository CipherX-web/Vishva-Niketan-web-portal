import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useI18n } from '../../i18n/context'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import handsLogo from '../../assets/hands_logo.png'

const NAV_SCALE_CLASSES = [
  { nav: 'gap-4 xl:gap-6', text: 'text-[15px] xl:text-[16px]' },
  { nav: 'gap-3.5', text: 'text-[13.5px]' },
  { nav: 'gap-3', text: 'text-[12.5px]' },
  { nav: 'gap-2.5', text: 'text-[11.5px]' },
] as const

export default function Header() {
  const { t, language, isFontReady } = useI18n()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [navScale, setNavScale] = useState(0)
  const navRef = useRef<HTMLElement>(null)
  const lastNavWidthRef = useRef<number>(0)
  const location = useLocation()

  // Reset scale when language or font readiness changes so we re-measure with real font metrics
  useLayoutEffect(() => {
    setNavScale(0)
  }, [language, isFontReady])

  // Step down nav font size & gap only when single-line nav overflows horizontally
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    if (nav.clientWidth > 0 && nav.scrollWidth > nav.clientWidth + 1 && navScale < NAV_SCALE_CLASSES.length - 1) {
      setNavScale((prev) => Math.min(prev + 1, NAV_SCALE_CLASSES.length - 1))
    }
  }, [navScale, language, isFontReady])

  // Re-evaluate nav fit only when container width actually changes (avoids height-change loops)
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    lastNavWidthRef.current = nav.clientWidth
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? nav.clientWidth
      if (Math.abs(width - lastNavWidthRef.current) > 1) {
        lastNavWidthRef.current = width
        setNavScale(0)
      }
    })
    observer.observe(nav)
    return () => observer.disconnect()
  }, [])

  const activeScale = NAV_SCALE_CLASSES[navScale]

  const navItems = [
    { label: t('nav.home'), path: '/' },
    {
      label: t('nav.about'),
      path: '/about',
      children: [
        { label: t('nav.founder'), path: '/about/founder' },
        { label: t('nav.history'), path: '/about/history' },
        { label: t('nav.trust'), path: '/about/trust' },
        { label: t('nav.people'), path: '/about/people' },
      ],
    },
    { label: t('nav.programmes'), path: '/programmes' },
    { label: t('nav.centre'), path: '/centre' },
    { label: t('nav.gallery', 'Gallery'), path: '/gallery' },
    { label: t('nav.resources'), path: '/resources' },
  ]

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  return (
    <header className="sticky top-0 z-50 bg-cream-50/90 border-b border-cream-200/50 shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6">
        <div className="flex min-h-20 items-center justify-between gap-3 xl:gap-6 py-2">
          {/* Logo Section */}
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sage-200 bg-white overflow-hidden shadow-sm">
              <img
                src={handsLogo}
                alt="Vishva Niketan Logo"
                className="h-full w-full object-cover scale-110"
              />
            </div>
            <span lang="en" className="font-serif text-2xl xl:text-3xl font-bold tracking-tight text-sage-900 whitespace-nowrap">
              Vishva Niketan
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav
            ref={navRef}
            className={`hidden min-w-0 flex-1 items-center justify-center flex-nowrap whitespace-nowrap lg:flex ${activeScale.nav}`}
          >
            {navItems.map((link) =>
              link.children ? (
                <div
                  key={link.path}
                  className="relative shrink-0"
                  onMouseEnter={() => setOpenDropdown(link.path)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1 font-serif ${activeScale.text} font-medium transition-colors cursor-pointer py-2 whitespace-nowrap ${
                      isActive(link.path)
                        ? 'text-sage-900 border-b-2 border-gold-500'
                        : 'text-sage-700 hover:text-sage-900'
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 shrink-0 text-sage-400" />
                  </button>
                  {openDropdown === link.path && (
                    <div className="absolute top-full start-0 min-w-56 rounded-lg border border-cream-200 bg-white py-2 shadow-lg animate-in fade-in slide-in-from-top-1 duration-200">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2.5 text-[15px] text-sage-700 transition-colors hover:bg-cream-100 hover:text-sage-900 font-medium whitespace-normal"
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
                  className={`shrink-0 font-serif ${activeScale.text} font-medium transition-colors py-2 whitespace-nowrap ${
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
          <div className="hidden items-center gap-3 xl:gap-4 lg:flex shrink-0">
            <Link
              to="/connect"
              className="bg-gold-500 border border-gold-600 px-4 xl:px-5 py-2.5 max-w-52 text-center text-xs xl:text-sm font-bold tracking-wider leading-snug text-white hover:bg-gold-600 transition-all shadow-sm rounded-[2px] uppercase"
            >
              {t('nav.connectCta')}
            </Link>
            <Link
              to="/connect"
              className="font-serif text-[15px] xl:text-[16px] font-semibold text-sage-700 hover:text-sage-900 tracking-wide uppercase transition-colors whitespace-nowrap"
            >
              {t('nav.donate')}
            </Link>
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="rounded-lg p-2 text-sage-700 hover:bg-cream-100 lg:hidden transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-4 py-6 lg:hidden animate-in fade-in slide-in-from-top-2 duration-250">
          <nav className="flex flex-col gap-3">
            {navItems.map((link) => (
              <div key={link.path} className="border-b border-cream-200/50 pb-2">
                {link.children ? (
                  <>
                    <span className="block px-3 py-1 font-serif text-lg font-bold text-sage-800 uppercase tracking-wider">
                      {link.label}
                    </span>
                    <div className="ms-4 mt-1 flex flex-col gap-1 border-s border-sage-200 ps-3">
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
                className="block bg-gold-500 border border-gold-600 py-3 px-4 text-center text-sm font-bold tracking-wider text-white hover:bg-gold-600 transition-all rounded-[2px] uppercase"
              >
                {t('nav.connectCtaMobile')}
              </Link>
              <Link
                to="/connect"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-center font-serif text-lg font-bold text-sage-700 hover:text-sage-900 uppercase tracking-wide"
              >
                {t('nav.donate')}
              </Link>
              <div className="flex items-center justify-between border-t border-cream-200 pt-3">
                <span className="text-xs font-semibold tracking-wider text-sage-600 uppercase">
                  {t('language.label')}
                </span>
                <LanguageSwitcher dropUp />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
