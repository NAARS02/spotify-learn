import { useApp } from '../store/useApp'
import { en, type DictKey } from './en'
import { fr } from './fr'

export type { DictKey }

const dicts = { en, fr }

export function translate(lang: 'en' | 'fr', key: DictKey, vars?: Record<string, string | number>) {
  const table = dicts[lang] as Partial<Record<DictKey, string>>
  let out = table[key] ?? en[key] ?? key
  if (vars) {
    for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v))
  }
  return out
}

/** `const t = useT()` then `t('nav.home')`. */
export function useT() {
  const lang = useApp((s) => s.lang)
  return (key: DictKey, vars?: Record<string, string | number>) => translate(lang, key, vars)
}
