import { useEffect, useMemo, useRef, useState } from 'react'
import { Globe, ChevronDown, Check, Search } from 'lucide-react'
import { useI18n } from '../../i18n/context'

interface LanguageSwitcherProps {
  /** Opens dropdown upward (useful inside mobile drawer) */
  dropUp?: boolean
}

export default function LanguageSwitcher({ dropUp = false }: LanguageSwitcherProps) {
  const { language, languageConfig, languages, setLanguage, t } = useI18n()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const showSearch = languages.length > 5

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return languages
    return languages.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q),
    )
  }, [languages, query])

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
        setQuery('')
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (open && showSearch) {
      searchInputRef.current?.focus()
    }
  }, [open, showSearch])

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev
      if (!next) setQuery('')
      return next
    })
  }

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={handleToggle}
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
        <div
          className={`absolute end-0 z-50 min-w-48 rounded-md border border-cream-200 bg-white shadow-lg ${
            dropUp ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          {showSearch && (
            <div className="border-b border-cream-200 p-2">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-sage-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('language.searchPlaceholder')}
                  aria-label={t('language.searchPlaceholder')}
                  className="w-full rounded border border-sage-200 bg-cream-50 py-1.5 ps-8 pe-2.5 text-xs text-sage-900 placeholder:text-sage-400 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <ul
            role="listbox"
            aria-label={t('language.label')}
            className="max-h-[180px] overflow-y-auto py-1"
          >
            {filteredLanguages.length === 0 ? (
              <li className="px-3 py-2 text-center text-xs text-sage-500">
                {t('language.noResults')}
              </li>
            ) : (
              filteredLanguages.map((lang) => {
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
                        setQuery('')
                      }}
                      className={`flex h-9 w-full items-center justify-between gap-3 px-3 text-start text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-cream-100 font-semibold text-sage-950'
                          : 'text-sage-700 hover:bg-cream-50 hover:text-sage-900'
                      }`}
                    >
                      <span className="truncate">{lang.nativeName}</span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-gold-600" />}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
