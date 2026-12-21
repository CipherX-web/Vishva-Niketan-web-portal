import { getScriptConfig, type ScriptId, type TextDirection } from './scripts'
import { getScriptFontConfig, type ScriptFontConfig } from './fonts'

export interface LanguageConfig {
  code: string
  /** English name of the language */
  name: string
  /** Native endonym displayed in language selectors */
  nativeName: string
  /** Writing system identifier (multiple languages can share a script) */
  script: ScriptId
  /** Text direction derived from script or explicit override */
  dir: TextDirection
}

/**
 * Centralized language registry.
 * Adding a new language on an existing script only requires adding an entry here
 * and dropping <code >.json into src/i18n/locales/ (auto-discovered via import.meta.glob).
 */
export const LANGUAGE_REGISTRY = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    script: 'latin',
    dir: 'ltr',
  },
  si: {
    code: 'si',
    name: 'Sinhala',
    nativeName: 'සිංහල',
    script: 'sinhala',
    dir: 'ltr',
  },
  ta: {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'tamil',
    dir: 'ltr',
  },
} as const satisfies Record<string, LanguageConfig>

export type LanguageCode = keyof typeof LANGUAGE_REGISTRY
export type RegisteredLanguageConfig = (typeof LANGUAGE_REGISTRY)[LanguageCode]

export const DEFAULT_LANGUAGE: LanguageCode = 'en'

export const SUPPORTED_LANGUAGES: readonly RegisteredLanguageConfig[] =
  Object.values(LANGUAGE_REGISTRY)

export function isSupportedLanguage(code: string): code is LanguageCode {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_REGISTRY, code)
}

export function getLanguageConfig(code: string): RegisteredLanguageConfig {
  return isSupportedLanguage(code) ? LANGUAGE_REGISTRY[code] : LANGUAGE_REGISTRY[DEFAULT_LANGUAGE]
}

export function getScriptForLanguage(code: string): ScriptId {
  return getLanguageConfig(code).script
}

export function getDirectionForLanguage(code: string): TextDirection {
  const lang = getLanguageConfig(code)
  return lang.dir ?? getScriptConfig(lang.script).direction
}

export function getFontsForLanguage(code: string): ScriptFontConfig {
  return getScriptFontConfig(getScriptForLanguage(code))
}
