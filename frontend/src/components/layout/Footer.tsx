import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n/context'

export default function Footer() {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return

    setStatus('submitting')
    setErrorMessage(null)

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setStatus('error')
        setErrorMessage(data?.error || null)
        return
      }

      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
      setErrorMessage(null)
    }
  }

  return (
    <footer className="bg-cream-100 border-t border-cream-300/60 text-sage-800">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-6">
            <div>
              <p lang="en" className="font-serif text-2xl font-bold tracking-tight text-sage-900">
                Vishva Niketan
              </p>
              <p lang="en" className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-sage-600 font-medium">
                Pioneers of Awakening and Healing for All - From Self to Society to Earth.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-500 hover:text-gold-500 transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/vishvaniketanpeacecentre/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-500 hover:text-gold-500 transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage-500 hover:text-gold-500 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Links */}
          <div className="md:ps-12">
            <h3 className="mb-6 font-sans text-xs font-bold tracking-widest text-gold-600 uppercase">
              {t('footer.explore')}
            </h3>
            <ul className="flex flex-col gap-3 font-serif text-[15px] font-medium text-sage-700">
              <li>
                <Link to="/about" className="hover:text-gold-500 transition-colors">
                  {t('footer.mission')}
                </Link>
              </li>
              <li>
                <Link to="/about/history" className="hover:text-gold-500 transition-colors">
                  {t('footer.history')}
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-gold-500 transition-colors">
                  {t('footer.pathways')}
                </Link>
              </li>
              <li>
                <Link to="/about/trust" className="hover:text-gold-500 transition-colors">
                  {t('footer.knowledgeHub')}
                </Link>
              </li>
              <li>
                <Link to="/connect" className="hover:text-gold-500 transition-colors">
                  {t('footer.contactUs')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-bold tracking-widest text-gold-600 uppercase">
              {t('footer.newsletter')}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-sage-600 font-medium">
              {t('footer.newsletterDesc')}
            </p>
            <form onSubmit={handleSubmit} className="flex border-b border-sage-300 py-1">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                placeholder={t('footer.emailPlaceholder')}
                required
                disabled={status === 'submitting'}
                className="w-full bg-transparent px-2 py-1 text-sm text-sage-900 placeholder:text-sage-400 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="shrink-0 px-3 text-xs font-bold tracking-widest text-gold-600 hover:text-gold-700 transition-colors uppercase cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? t('footer.subscribing') : t('footer.submit')}
              </button>
            </form>
            {status === 'success' && (
              <p role="status" className="mt-3 text-xs font-medium text-emerald-700">
                {t('footer.subscribed')}
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                {errorMessage || t('footer.subscribeError')}
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-16 border-t border-cream-300/40 pt-8 text-center">
          <p className="text-xs tracking-wider text-sage-500 font-medium">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
