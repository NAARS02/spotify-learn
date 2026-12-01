import type { DictKey } from '../i18n/en'

/**
 * The whole points system in one place: how you earn, what you can spend
 * points on, the levels, and the rules that keep it fair.
 */
export const POINTS = {
  perFiveMinutes: 10,
  perSection: 50,
  perSong: 100,
  perGroupHelp: 30,
  perEventAttended: 40,
  /** Each coin collected in Chord Runner. Coins are practice, so the cap applies. */
  perGameCoin: 5,
  /** Runs a day without Learn Monthly. */
  gameRunsPerDay: 3,
  /** Short sessions should count as much as long ones. */
  dailyCap: 300,
  /** One free rest day a week, so missing a day never loses progress. */
  restDaysPerWeek: 1,
} as const

export type EarnRule = { id: string; points: number; labelKey: DictKey }

export const earnRules: EarnRule[] = [
  { id: 'practice', points: POINTS.perFiveMinutes, labelKey: 'points.earn.practice' },
  { id: 'section', points: POINTS.perSection, labelKey: 'points.earn.section' },
  { id: 'song', points: POINTS.perSong, labelKey: 'points.earn.song' },
  { id: 'help', points: POINTS.perGroupHelp, labelKey: 'points.earn.help' },
  { id: 'event', points: POINTS.perEventAttended, labelKey: 'points.earn.event' },
]

export type SpendOption = { id: string; cost: number | null; labelKey: DictKey }

export const spendOptions: SpendOption[] = [
  { id: 'event-spot', cost: 200, labelKey: 'points.spend.eventSpot' },
  { id: 'session-discount', cost: 500, labelKey: 'points.spend.sessionDiscount' },
  { id: 'badge', cost: 150, labelKey: 'points.spend.badge' },
]

export type Rank = { id: string; min: number; labelKey: DictKey }

export const ranks: Rank[] = [
  { id: 'listener', min: 0, labelKey: 'rank.listener' },
  { id: 'beginner', min: 150, labelKey: 'rank.beginner' },
  { id: 'player', min: 500, labelKey: 'rank.player' },
  { id: 'performer', min: 1200, labelKey: 'rank.performer' },
  { id: 'tutor-ready', min: 2500, labelKey: 'rank.tutorReady' },
]

export function rankFor(total: number) {
  let current = ranks[0]
  for (const r of ranks) if (total >= r.min) current = r
  return current
}

export function nextRankFor(total: number) {
  return ranks.find((r) => r.min > total) ?? null
}

export const fairnessRules: DictKey[] = [
  'points.fair.noPayToWin',
  'points.fair.dailyCap',
  'points.fair.restDay',
]
