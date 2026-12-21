import type { ScriptId } from './scripts'

export type FontRole = 'serif' | 'sans'

export interface RoleFontDefinition {
  /** Primary font family name for this role */
  family: string
  /** CSS font-family stack including fallbacks */
  stack: string
  /** Weights required for this role */
  weights: readonly number[]
  /** Google Fonts family query fragment (e.g. "Noto+Sans+Sinhala:wght@400;500;600;700") */
  googleFontsSpec?: string
}

export interface ScriptFontConfig {
  script: ScriptId
  /** True when the script's fonts are loaded statically with the initial bundle */
  preloaded: boolean
  serif: RoleFontDefinition
  sans: RoleFontDefinition
}

/**
 * Centralized script-to-font registry.
 * English (latin) defines the permanent baseline: Cormorant Garamond + Source Sans 3.
 * Other scripts define only their script-specific font families and fall back to the
 * English stacks for embedded Latin characters and numerals.
 */
export const FONT_REGISTRY: Record<ScriptId, ScriptFontConfig> = {
  latin: {
    script: 'latin',
    preloaded: true,
    serif: {
      family: 'Cormorant Garamond',
      stack: "'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400',
    },
    sans: {
      family: 'Source Sans 3',
      stack: "'Source Sans 3', system-ui, sans-serif",
      weights: [300, 400, 500, 600, 700],
      googleFontsSpec: 'Source+Sans+3:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400',
    },
  },
  sinhala: {
    script: 'sinhala',
    preloaded: false,
    serif: {
      family: 'Noto Sans Sinhala',
      stack: "'Noto Sans Sinhala', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Sinhala:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans Sinhala',
      stack: "'Noto Sans Sinhala', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Sinhala:wght@400;500;600;700',
    },
  },
  tamil: {
    script: 'tamil',
    preloaded: false,
    serif: {
      family: 'Noto Sans Tamil',
      stack: "'Noto Sans Tamil', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Tamil:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans Tamil',
      stack: "'Noto Sans Tamil', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Tamil:wght@400;500;600;700',
    },
  },
  arabic: {
    script: 'arabic',
    preloaded: false,
    serif: {
      family: 'Noto Naskh Arabic',
      stack: "'Noto Naskh Arabic', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Naskh+Arabic:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans Arabic',
      stack: "'Noto Sans Arabic', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Arabic:wght@400;500;600;700',
    },
  },
  devanagari: {
    script: 'devanagari',
    preloaded: false,
    serif: {
      family: 'Noto Serif Devanagari',
      stack: "'Noto Serif Devanagari', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Serif+Devanagari:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans Devanagari',
      stack: "'Noto Sans Devanagari', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+Devanagari:wght@400;500;600;700',
    },
  },
  japanese: {
    script: 'japanese',
    preloaded: false,
    serif: {
      family: 'Noto Serif JP',
      stack: "'Noto Serif JP', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Serif+JP:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans JP',
      stack: "'Noto Sans JP', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+JP:wght@400;500;600;700',
    },
  },
  chinese: {
    script: 'chinese',
    preloaded: false,
    serif: {
      family: 'Noto Serif SC',
      stack: "'Noto Serif SC', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Serif+SC:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans SC',
      stack: "'Noto Sans SC', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+SC:wght@400;500;600;700',
    },
  },
  korean: {
    script: 'korean',
    preloaded: false,
    serif: {
      family: 'Noto Serif KR',
      stack: "'Noto Serif KR', 'Cormorant Garamond', Georgia, serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Serif+KR:wght@400;500;600;700',
    },
    sans: {
      family: 'Noto Sans KR',
      stack: "'Noto Sans KR', 'Source Sans 3', system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      googleFontsSpec: 'Noto+Sans+KR:wght@400;500;600;700',
    },
  },
}

export function getScriptFontConfig(script: ScriptId): ScriptFontConfig {
  return FONT_REGISTRY[script]
}

export function buildGoogleFontsUrl(script: ScriptId): string | null {
  const config = FONT_REGISTRY[script]
  const specs = Array.from(
    new Set(
      [config.serif.googleFontsSpec, config.sans.googleFontsSpec].filter(
        (spec): spec is string => Boolean(spec),
      ),
    ),
  )

  if (specs.length === 0) return null
  const params = specs.map((spec) => `family=${spec}`).join('&')
  return `https://fonts.googleapis.com/css2?${params}&display=swap`
}
