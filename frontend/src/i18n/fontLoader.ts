import { buildGoogleFontsUrl, getScriptFontConfig } from './config/fonts'
import { getLanguageConfig, type LanguageCode } from './config/languages'
import type { ScriptId } from './config/scripts'

const loadedScripts = new Set<ScriptId>(['latin'])
const pendingScriptLoads = new Map<ScriptId, Promise<void>>()

/**
 * Lazily injects a script's font stylesheet into <head> on first activation.
 * Deduplicates concurrent and repeated requests so switching languages back and forth
 * never re-downloads fonts.
 */
export function loadScriptFonts(script: ScriptId): Promise<void> {
  if (typeof document === 'undefined') {
    return Promise.resolve()
  }

  const fontConfig = getScriptFontConfig(script)
  if (fontConfig.preloaded || loadedScripts.has(script)) {
    return Promise.resolve()
  }

  const existingPromise = pendingScriptLoads.get(script)
  if (existingPromise) {
    return existingPromise
  }

  const url = buildGoogleFontsUrl(script)
  if (!url) {
    loadedScripts.add(script)
    return Promise.resolve()
  }

  const existingLink = document.querySelector<HTMLLinkElement>(
    `link[data-font-script="${script}"]`,
  )
  if (existingLink) {
    loadedScripts.add(script)
    return Promise.resolve()
  }

  const loadPromise = new Promise<void>((resolve) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = url
    link.dataset.fontScript = script
    link.crossOrigin = 'anonymous'

    link.onload = () => {
      const finish = () => {
        loadedScripts.add(script)
        pendingScriptLoads.delete(script)
        resolve()
      }

      if ('fonts' in document && document.fonts?.ready) {
        void document.fonts.ready.then(finish, finish)
      } else {
        finish()
      }
    }

    link.onerror = () => {
      // Resolve gracefully so fallback system fonts still render without blocking UI
      pendingScriptLoads.delete(script)
      resolve()
    }

    document.head.appendChild(link)
  })

  pendingScriptLoads.set(script, loadPromise)
  return loadPromise
}

/**
 * Applies language, direction, and script attributes to <html> and triggers lazy font loading.
 * Never mutates :root CSS variables; script overrides are driven declaratively via [data-script].
 */
export function applyLanguageEnvironment(languageCode: LanguageCode | string): Promise<void> {
  const config = getLanguageConfig(languageCode)

  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.lang = config.code
    root.dir = config.dir
    root.dataset.script = config.script
  }

  return loadScriptFonts(config.script)
}

export function isScriptFontLoaded(script: ScriptId): boolean {
  return loadedScripts.has(script)
}
