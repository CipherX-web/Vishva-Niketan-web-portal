import { useEffect, useRef, useState } from 'react'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { useI18n } from '../../i18n/context'

interface LanguageSwitcherProps {
  /** Opens dropdown upward (useful inside mobile drawer) */
  dropUp?: boolean
}

export default function LanguageSwitcher({ dropUp = false }: LanguageSwitcherProps) {
  const { language, languageConfig, languages, setLanguage, t } = useI18n()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('language.select')}
        className="flex items-center gap-1.5 rounded-[2px] border border-sage-200 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-sage-800 transition-colors hover:border-gold-500 hover:text-sage-950 cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-gold-600" />
        <span lang={languageConfig.code}>{languageConfig.nativeName}</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-sage-500" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language.label')}
          className={`absolute end-0 z-50 min-w-40 rounded-md border border-cream-200 bg-white py-1 shadow-lg ${
            dropUp ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          {languages.map((lang) => {
            const active = lang.code === language
            return (
              <li key={lang.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  lang={lang.code}
                  dir={lang.dir}
                  onClick={() => {
                    void setLanguage(lang.code)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-cream-100 font-semibold text-sage-950'
                      : 'text-sage-700 hover:bg-cream-50 hover:text-sage-900'
                  }`}
                >
                  <span>{lang.nativeName}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-gold-600" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
