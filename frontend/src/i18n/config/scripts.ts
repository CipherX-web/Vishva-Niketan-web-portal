export type ScriptId =
  | 'latin'
  | 'sinhala'
  | 'tamil'
  | 'arabic'
  | 'devanagari'
  | 'japanese'
  | 'chinese'
  | 'korean'

export type TextDirection = 'ltr' | 'rtl'

export interface ScriptConfig {
  id: ScriptId
  name: string
  direction: TextDirection
  /**
   * Whether this script requires Indic/complex-shaping letter-spacing normalization
   * (disabling wide Latin tracking that breaks conjuncts or ligatures).
   */
  preserveLigatures: boolean
}

export const SCRIPT_REGISTRY: Record<ScriptId, ScriptConfig> = {
  latin: {
    id: 'latin',
    name: 'Latin',
    direction: 'ltr',
    preserveLigatures: false,
  },
  sinhala: {
    id: 'sinhala',
    name: 'Sinhala',
    direction: 'ltr',
    preserveLigatures: true,
  },
  tamil: {
    id: 'tamil',
    name: 'Tamil',
    direction: 'ltr',
    preserveLigatures: true,
  },
  arabic: {
    id: 'arabic',
    name: 'Arabic',
    direction: 'rtl',
    preserveLigatures: true,
  },
  devanagari: {
    id: 'devanagari',
    name: 'Devanagari',
    direction: 'ltr',
    preserveLigatures: true,
  },
  japanese: {
    id: 'japanese',
    name: 'Japanese',
    direction: 'ltr',
    preserveLigatures: false,
  },
  chinese: {
    id: 'chinese',
    name: 'Chinese',
    direction: 'ltr',
    preserveLigatures: false,
  },
  korean: {
    id: 'korean',
    name: 'Korean',
    direction: 'ltr',
    preserveLigatures: false,
  },
}

export function getScriptConfig(script: ScriptId): ScriptConfig {
  return SCRIPT_REGISTRY[script]
}
