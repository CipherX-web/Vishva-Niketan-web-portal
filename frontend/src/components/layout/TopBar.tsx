import { Phone, Mail } from 'lucide-react'
import { siteConfig } from '../../data/content'

export default function TopBar() {
  return (
    <div className="bg-sage-800 text-cream-100">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 transition-colors hover:text-gold-400"
          >
            <Phone className="h-3.5 w-3.5" />
            {siteConfig.phone}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-1.5 transition-colors hover:text-gold-400"
          >
            <Mail className="h-3.5 w-3.5" />
            {siteConfig.email}
          </a>
        </div>
        <div className="flex items-center gap-3">
          {siteConfig.languages.map((lang, i) => (
            <span key={lang.code} className="flex items-center gap-3">
              {i > 0 && <span className="text-sage-500">|</span>}
              <button
                type="button"
                className={`transition-colors hover:text-gold-400 ${i === 0 ? 'font-medium text-gold-400' : ''}`}
              >
                {lang.label}
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
