import type { Instrument, PersonaId } from '../types'

/**
 * Hosted events: beginner jam evenings and song workshops at fictional partner
 * venues. Paris for Lucas, Los Angeles for Camille.
 */

export type HostedEvent = {
  id: string
  title: string
  city: string
  venue: string
  date: string
  time: string
  instruments: Instrument[]
  spotsLeft: number
  friendsGoing: string[]
  songIds: string[]
  priceEur: number
  /** Price with Learn Monthly. */
  memberPriceEur: number
  pointsCost: number
  persona: PersonaId
}

export const events: HostedEvent[] = [
  {
    id: 'paris-jam',
    title: 'Beginner jam evening',
    city: 'Paris',
    venue: 'Café Perrin, 11e',
    date: 'Thursday 11 December',
    time: '19:30 to 21:30',
    instruments: ['guitar', 'ukulele', 'piano'],
    spotsLeft: 6,
    friendsGoing: ['Hugo', 'Maya'],
    songIds: ['scarborough-fair', 'rising-sun', 'auld-lang-syne'],
    priceEur: 8,
    memberPriceEur: 6,
    pointsCost: 200,
    persona: 'lucas',
  },
  {
    id: 'paris-workshop',
    title: 'Song workshop: House of the Rising Sun',
    city: 'Paris',
    venue: 'Rue Clef Music, 5e',
    date: 'Saturday 13 December',
    time: '11:00 to 12:30',
    instruments: ['guitar'],
    spotsLeft: 4,
    friendsGoing: ['Hugo'],
    songIds: ['rising-sun'],
    priceEur: 10,
    memberPriceEur: 8,
    pointsCost: 200,
    persona: 'lucas',
  },
  {
    id: 'la-jam',
    title: 'Beginner jam evening',
    city: 'Los Angeles',
    venue: 'The Lantern Room, Echo Park',
    date: 'Wednesday 10 December',
    time: '19:00 to 21:00',
    instruments: ['piano', 'guitar'],
    spotsLeft: 8,
    friendsGoing: ['Dana'],
    songIds: ['amazing-grace', 'ode-to-joy'],
    priceEur: 8,
    memberPriceEur: 6,
    pointsCost: 200,
    persona: 'camille',
  },
  {
    id: 'la-workshop',
    title: 'Song workshop: Amazing Grace',
    city: 'Los Angeles',
    venue: 'Westside Keys, Culver City',
    date: 'Sunday 14 December',
    time: '16:00 to 17:30',
    instruments: ['piano'],
    spotsLeft: 5,
    friendsGoing: ['Peter', 'Ruth'],
    songIds: ['amazing-grace'],
    priceEur: 10,
    memberPriceEur: 8,
    pointsCost: 200,
    persona: 'camille',
  },
]

export const eventMap = new Map(events.map((e) => [e.id, e]))

export function getEvent(id: string | undefined) {
  return id ? eventMap.get(id) : undefined
}

export function eventsForCity(city: string | null) {
  if (!city) return events
  return events.filter((e) => e.city === city)
}
