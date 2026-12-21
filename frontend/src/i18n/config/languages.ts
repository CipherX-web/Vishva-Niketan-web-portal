import { getScriptConfig, type ScriptId, type TextDirection } from './scripts'
import { getScriptFontConfig, type ScriptFontConfig } from './fonts'

export type LanguageCode = 'en' | 'si' | 'ta'

export interface LanguageConfig {
  code: LanguageCode
  /** English name of the language */
  name: string
  /** Native endonym displayed in language selectors */
  nativeName: string
  /** Writing system identifier (multiple languages can share a script) */
  script: ScriptId
  /** Text direction derived from script or explicit override */
  dir: TextDirection
}

export const DEFAULT_LANGUAGE: LanguageCode = 'en'

/**
 * Centralized language registry.
 * Adding a new language on an existing script only requires adding an entry here
 * and providing its locale JSON file under src/i18n/locales/.
 */
export const LANGUAGE_REGISTRY: Record<LanguageCode, LanguageConfig> = {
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
}

export const SUPPORTED_LANGUAGES: readonly LanguageConfig[] = Object.values(LANGUAGE_REGISTRY)

export function isSupportedLanguage(code: string): code is LanguageCode {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_REGISTRY, code)
}

export function getLanguageConfig(code: string): LanguageConfig {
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
