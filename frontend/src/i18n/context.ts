import { createContext, useContext } from 'react'
import type { LanguageCode, RegisteredLanguageConfig } from './config/languages'

export interface I18nContextValue {
  language: LanguageCode
  languageConfig: RegisteredLanguageConfig
  languages: readonly RegisteredLanguageConfig[]
  setLanguage: (code: LanguageCode) => Promise<void>
  t: (key: string, fallback?: string) => string
  isFontReady: boolean
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return ctx
}
