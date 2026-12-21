import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import enTranslations from './locales/en.json'
import {
  DEFAULT_LANGUAGE,
  getLanguageConfig,
  isSupportedLanguage,
  SUPPORTED_LANGUAGES,
  type LanguageCode,
} from './config/languages'
import { applyLanguageEnvironment } from './fontLoader'
import { I18nContext, type I18nContextValue } from './context'

type TranslationTree = Record<string, unknown>

const STORAGE_KEY = 'vn_language'

const localeCache: Partial<Record<LanguageCode, TranslationTree>> = {
  en: enTranslations,
}

const localeModules = import.meta.glob(['./locales/*.json', '!./locales/en.json'])

function getLocaleLoader(code: LanguageCode): (() => Promise<TranslationTree>) | undefined {
  if (code === DEFAULT_LANGUAGE) {
    return () => Promise.resolve(enTranslations)
  }
  const loader = localeModules[`./locales/${code}.json`]
  if (!loader) return undefined
  return () => loader().then((m) => (m as { default: TranslationTree }).default)
}

function getNestedValue(tree: TranslationTree | undefined, key: string): string | undefined {
  if (!tree) return undefined
  const parts = key.split('.')
  let current: unknown = tree
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }
  return typeof current === 'string' ? current : undefined
}

function getInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && isSupportedLanguage(stored)) {
      return stored
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LANGUAGE
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage)
  const [translations, setTranslations] = useState<TranslationTree>(
    () => localeCache[language] ?? enTranslations,
  )
  const [isFontReady, setIsFontReady] = useState<boolean>(language === DEFAULT_LANGUAGE)
  const latestRequestRef = useRef(0)

  const activateLanguage = useCallback(async (code: LanguageCode) => {
    const requestId = ++latestRequestRef.current
    setIsFontReady(code === DEFAULT_LANGUAGE)
    const fontPromise = applyLanguageEnvironment(code)

    let dict = localeCache[code]
    if (!dict) {
      const loader = getLocaleLoader(code)
      if (loader) {
        try {
          dict = await loader()
          localeCache[code] = dict
        } catch {
          dict = enTranslations
        }
      } else {
        dict = enTranslations
      }
    }

    if (requestId !== latestRequestRef.current) {
      return
    }

    setTranslations(dict)
    setLanguageState(code)

    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // Ignore storage access errors
    }

    await fontPromise
    if (requestId === latestRequestRef.current) {
      setIsFontReady(true)
    }
  }, [])

  useEffect(() => {
    void activateLanguage(language)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const t = useCallback(
    (key: string, fallback?: string): string => {
      return (
        getNestedValue(translations, key) ??
        getNestedValue(enTranslations, key) ??
        fallback ??
        key
      )
    },
    [translations],
  )

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      languageConfig: getLanguageConfig(language),
      languages: SUPPORTED_LANGUAGES,
      setLanguage: activateLanguage,
      t,
      isFontReady,
    }),
    [language, activateLanguage, t, isFontReady],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
