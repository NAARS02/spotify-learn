import type { DictKey } from '../i18n/en'

/**
 * Every price in the prototype lives here. These are example prices for the
 * class project, not real Spotify pricing.
 */

export const CURRENCY = '€'

export function money(amount: number) {
  return `${CURRENCY}${amount.toFixed(2).replace(/\.00$/, '')}`
}

export const SESSION_MINUTES = 20
export const CLIP_SECONDS = 30

/** What a tutor keeps from each session. */
export const TUTOR_SHARE = 0.7

export const monthlyPlan = {
  id: 'learn-monthly',
  priceEur: 7.99,
  sessionsPerMonth: 2,
  perkKeys: [
    'pricing.perk.playAlong',
    'pricing.perk.game',
    'pricing.perk.sessions',
    'pricing.perk.events',
  ] as DictKey[],
}

export type SessionPack = { id: string; sessions: number; priceEur: number }

export const sessionPacks: SessionPack[] = [
  { id: 'pack-1', sessions: 1, priceEur: 6 },
  { id: 'pack-5', sessions: 5, priceEur: 25 },
  { id: 'pack-10', sessions: 10, priceEur: 45 },
]

export function packById(id: string) {
  return sessionPacks.find((p) => p.id === id)
}

export function perSession(pack: SessionPack) {
  return pack.priceEur / pack.sessions
}

/**
 * The comparison line on the pricing screen. Source kept here so it can be
 * checked and updated in one place.
 */
export const teacherComparison = {
  lowEur: 27,
  highEur: 29,
  city: 'Paris',
  source: 'Superprof, average hourly rate for private music lessons in Paris',
  url: 'https://www.superprof.fr',
}
