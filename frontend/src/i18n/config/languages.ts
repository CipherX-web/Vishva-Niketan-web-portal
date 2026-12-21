import { getScriptConfig, type ScriptId, type TextDirection } from './scripts'
import { getScriptFontConfig, type ScriptFontConfig } from './fonts'

export type LanguageCode = string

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
 * Maps ISO 15924 script codes (returned by Intl.Locale.maximize()) to our ScriptId registry.
 */
const ISO_SCRIPT_MAP: Record<string, ScriptId> = {
  Latn: 'latin',
  Sinh: 'sinhala',
  Taml: 'tamil',
  Arab: 'arabic',
  Deva: 'devanagari',
  Jpan: 'japanese',
  Hans: 'chinese',
  Hant: 'chinese',
  Kore: 'korean',
}

const enDisplayNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['en'], { type: 'language' })
    : null

interface LocaleModuleShape {
  language?: {
    nativeName?: string
  }
}

function createLanguageConfig(code: string, localeModule?: LocaleModuleShape): LanguageConfig {
  let script: ScriptId = 'latin'
  if (typeof Intl !== 'undefined' && 'Locale' in Intl) {
    try {
      const maximized = new Intl.Locale(code).maximize()
      if (maximized.script && maximized.script in ISO_SCRIPT_MAP) {
        script = ISO_SCRIPT_MAP[maximized.script]
      }
    } catch {
      // Fallback to latin
    }
  }

  let nativeName = localeModule?.language?.nativeName?.trim()
  if (!nativeName && typeof Intl !== 'undefined' && 'DisplayNames' in Intl) {
    try {
      const nativeDisplayNames = new Intl.DisplayNames([code], { type: 'language' })
      nativeName = nativeDisplayNames.of(code) ?? code
    } catch {
      nativeName = code
    }
  }

  const name = enDisplayNames?.of(code) ?? code
  const dir = getScriptConfig(script).direction

  return {
    code,
    name,
    nativeName: nativeName || code,
    script,
    dir,
  }
}

/**
 * Auto-discovers all locale JSON files under src/i18n/locales/*.json.
 * Native names are read from each locale's `language.nativeName` (or resolved via Intl.DisplayNames).
 * To add a new language, simply drop <code >.json into src/i18n/locales/.
 */
const discoveredLocaleFiles = import.meta.glob<LocaleModuleShape>('../../i18n/locales/*.json', {
  eager: true,
})

const discoveredEntries = Object.entries(discoveredLocaleFiles)
  .map(([path, mod]) => {
    const code = path.match(/\/([^/]+)\.json$/)?.[1]
    return code ? ([code, mod] as const) : null
  })
  .filter((entry): entry is readonly [string, LocaleModuleShape] => Boolean(entry))
  .sort(([a], [b]) => {
    if (a === DEFAULT_LANGUAGE) return -1
    if (b === DEFAULT_LANGUAGE) return 1
    return a.localeCompare(b)
  })

export const LANGUAGE_REGISTRY: Record<string, LanguageConfig> = Object.fromEntries(
  discoveredEntries.map(([code, mod]) => [code, createLanguageConfig(code, mod)]),
)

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
