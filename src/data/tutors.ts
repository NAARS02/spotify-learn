import type { Instrument } from '../types'

/**
 * Peer tutors: learners who finished a song and were certified to teach it.
 * All fictional. Avatars are initials on a coloured circle, never photos.
 * Bios, reviews and notes are written in English only; the interface itself
 * switches between English and French.
 */

export type TeachesLevel = 'first-timers' | 'improvers' | 'all-levels'

export type Review = { id: string; by: string; stars: number; text: string }

export type Slot = {
  id: string
  /** Short label shown on the profile and the booking screen. */
  label: string
  tonight?: boolean
}

export type TaughtSong = { songId: string; learnedWeeksAgo: number }

export type Tutor = {
  id: string
  firstName: string
  city: string
  instruments: Instrument[]
  teaches: TeachesLevel
  languages: string[]
  rating: number
  sessions: number
  priceEur: number
  availableTonight: boolean
  about: string
  /** The note the tutor saves for the learner after a session. */
  sessionNote: string
  songs: TaughtSong[]
  slots: Slot[]
  reviews: Review[]
}

export const tutors: Tutor[] = [
  {
    id: 'theo',
    firstName: 'Théo',
    city: 'Paris',
    instruments: ['guitar'],
    teaches: 'first-timers',
    languages: ['French', 'English'],
    rating: 4.9,
    sessions: 41,
    priceEur: 6,
    availableTonight: true,
    about:
      'Business student in Paris. I learned my first song eight months ago, so I still remember exactly which bits are hard. We start slow and keep the chords simple.',
    sessionNote:
      'Keep your wrist loose on the Am to C change and count out loud. Try verse 1 at 0.75× tomorrow, then 1×.',
    songs: [
      { songId: 'scarborough-fair', learnedWeeksAgo: 3 },
      { songId: 'rising-sun', learnedWeeksAgo: 7 },
    ],
    slots: [
      { id: 'theo-1', label: 'Tonight, 19:30', tonight: true },
      { id: 'theo-2', label: 'Tomorrow, 18:00' },
      { id: 'theo-3', label: 'Thursday, 20:30' },
      { id: 'theo-4', label: 'Saturday, 11:00' },
    ],
    reviews: [
      { id: 'r1', by: 'Hugo', stars: 5, text: 'Explained the Am shape three different ways until one clicked.' },
      { id: 'r2', by: 'Léa', stars: 5, text: 'Patient and clear. I played the whole verse by the end.' },
      { id: 'r3', by: 'Sam', stars: 4, text: 'Good session. Would have liked five more minutes on strumming.' },
    ],
  },
  {
    id: 'mara',
    firstName: 'Mara',
    city: 'Los Angeles',
    instruments: ['piano'],
    teaches: 'all-levels',
    languages: ['English', 'Spanish'],
    rating: 4.8,
    sessions: 23,
    priceEur: 6,
    availableTonight: true,
    about:
      'I sing in a choir in Los Angeles and started playing the hymns I already knew. I teach the chords and the left hand, not theory you will never use.',
    sessionNote:
      'Your right hand is already there. Keep the left hand light on G and lift between chords. The chorus works best counted in three.',
    songs: [
      { songId: 'amazing-grace', learnedWeeksAgo: 3 },
      { songId: 'ode-to-joy', learnedWeeksAgo: 5 },
      { songId: 'fur-elise', learnedWeeksAgo: 11 },
    ],
    slots: [
      { id: 'mara-1', label: 'Tonight, 20:00', tonight: true },
      { id: 'mara-2', label: 'Tomorrow, 07:30' },
      { id: 'mara-3', label: 'Wednesday, 12:30' },
      { id: 'mara-4', label: 'Sunday, 16:00' },
    ],
    reviews: [
      { id: 'r1', by: 'Dana', stars: 5, text: 'She knew the choir version, which made it much easier to follow.' },
      { id: 'r2', by: 'Peter', stars: 5, text: 'Twenty minutes and the chorus finally made sense.' },
      { id: 'r3', by: 'Ruth', stars: 4, text: 'Calm and kind. No pressure at all.' },
    ],
  },
  {
    id: 'ines',
    firstName: 'Inès',
    city: 'Paris',
    instruments: ['piano', 'ukulele'],
    teaches: 'first-timers',
    languages: ['French', 'English'],
    rating: 4.7,
    sessions: 15,
    priceEur: 5,
    availableTonight: false,
    about:
      'I had never touched an instrument a year ago. I teach the first week: which four chords to learn, and how to practise ten minutes a day without giving up.',
    sessionNote:
      'Ten minutes a day beats an hour on Sunday. Play the first four bars until they are boring, then add the next line.',
    songs: [
      { songId: 'amazing-grace', learnedWeeksAgo: 6 },
      { songId: 'ode-to-joy', learnedWeeksAgo: 2 },
      { songId: 'auld-lang-syne', learnedWeeksAgo: 4 },
    ],
    slots: [
      { id: 'ines-1', label: 'Tomorrow, 19:00' },
      { id: 'ines-2', label: 'Friday, 18:30' },
      { id: 'ines-3', label: 'Saturday, 10:00' },
    ],
    reviews: [
      { id: 'r1', by: 'Marion', stars: 5, text: 'She remembers being a beginner. That helps more than I expected.' },
      { id: 'r2', by: 'Yanis', stars: 5, text: 'Gave me a ten-minute plan I actually stuck to.' },
      { id: 'r3', by: 'Chloé', stars: 4, text: 'Clear and friendly. Connection dropped once.' },
    ],
  },
  {
    id: 'jonas',
    firstName: 'Jonas',
    city: 'Paris',
    instruments: ['guitar'],
    teaches: 'improvers',
    languages: ['English', 'German'],
    rating: 4.6,
    sessions: 58,
    priceEur: 7,
    availableTonight: false,
    about:
      'I play in a covers band on weekends. If you already know three chords and want them to sound clean and in time, that is what I work on.',
    sessionNote:
      'Chords are fine, timing is the work. Practise the change from F to Am on a slow count of four, four times, then play the verse.',
    songs: [
      { songId: 'rising-sun', learnedWeeksAgo: 9 },
      { songId: 'scarborough-fair', learnedWeeksAgo: 12 },
    ],
    slots: [
      { id: 'jonas-1', label: 'Wednesday, 21:00' },
      { id: 'jonas-2', label: 'Thursday, 19:00' },
      { id: 'jonas-3', label: 'Sunday, 14:00' },
    ],
    reviews: [
      { id: 'r1', by: 'Eva', stars: 5, text: 'Fixed my timing in one session. Blunt but kind.' },
      { id: 'r2', by: 'Tom', stars: 4, text: 'Knows a lot. Moves fast, so ask him to slow down.' },
      { id: 'r3', by: 'Ali', stars: 5, text: 'My F chord finally rings properly.' },
    ],
  },
  {
    id: 'priya',
    firstName: 'Priya',
    city: 'Los Angeles',
    instruments: ['piano'],
    teaches: 'improvers',
    languages: ['English', 'Hindi'],
    rating: 5,
    sessions: 9,
    priceEur: 6,
    availableTonight: true,
    about:
      'I learned Für Elise last winter after years away from the piano. I am good at the parts where your hands have to do two different things.',
    sessionNote:
      'Hands separately first, then together at half speed. The left hand is the metronome, so let it lead.',
    songs: [
      { songId: 'fur-elise', learnedWeeksAgo: 4 },
      { songId: 'amazing-grace', learnedWeeksAgo: 8 },
    ],
    slots: [
      { id: 'priya-1', label: 'Tonight, 18:30', tonight: true },
      { id: 'priya-2', label: 'Tomorrow, 20:00' },
      { id: 'priya-3', label: 'Saturday, 09:30' },
    ],
    reviews: [
      { id: 'r1', by: 'Noah', stars: 5, text: 'Broke the hard bar into three pieces. Obvious afterwards.' },
      { id: 'r2', by: 'Grace', stars: 5, text: 'Nine sessions in and she is already excellent.' },
      { id: 'r3', by: 'Ivan', stars: 5, text: 'Practical, no lectures.' },
    ],
  },
  {
    id: 'noor',
    firstName: 'Noor',
    city: 'Los Angeles',
    instruments: ['ukulele', 'guitar'],
    teaches: 'all-levels',
    languages: ['English', 'French'],
    rating: 4.9,
    sessions: 31,
    priceEur: 5,
    availableTonight: false,
    about:
      'Ukulele first, guitar second. I like teaching people who think they are not musical, because they usually are after twenty minutes.',
    sessionNote:
      'Your strumming hand is steadier than you think. Count in four and keep it moving, even through the chord change.',
    songs: [
      { songId: 'auld-lang-syne', learnedWeeksAgo: 2 },
      { songId: 'scarborough-fair', learnedWeeksAgo: 10 },
    ],
    slots: [
      { id: 'noor-1', label: 'Tomorrow, 17:00' },
      { id: 'noor-2', label: 'Friday, 20:00' },
      { id: 'noor-3', label: 'Sunday, 11:30' },
    ],
    reviews: [
      { id: 'r1', by: 'Keiko', stars: 5, text: 'I played a full song on day one. Still surprised.' },
      { id: 'r2', by: 'Marc', stars: 5, text: 'Relaxed and encouraging without being fake about it.' },
      { id: 'r3', by: 'Elena', stars: 4, text: 'Great session, wish it had been thirty minutes.' },
    ],
  },
]

export const tutorMap = new Map(tutors.map((t) => [t.id, t]))

export function getTutor(id: string | undefined) {
  return id ? tutorMap.get(id) : undefined
}

export function tutorsForSong(songId: string | undefined) {
  if (!songId) return tutors
  return tutors.filter((t) => t.songs.some((s) => s.songId === songId))
}

export function weeksAgoFor(tutor: Tutor, songId: string | undefined) {
  return tutor.songs.find((s) => s.songId === songId)?.learnedWeeksAgo ?? tutor.songs[0]?.learnedWeeksAgo ?? 0
}

export function getSlot(tutor: Tutor, slotId: string | undefined) {
  return tutor.slots.find((s) => s.id === slotId)
}

/** What a certified tutor sees waiting for them on their dashboard. */
export type TutorRequest = {
  id: string
  kind: 'session' | 'clip'
  from: string
  songId: string
  when: string
}

export const incomingRequests: TutorRequest[] = [
  { id: 'req-1', kind: 'session', from: 'Ana', songId: 'amazing-grace', when: 'Thursday, 19:00' },
  { id: 'req-2', kind: 'session', from: 'Bruno', songId: 'amazing-grace', when: 'Saturday, 10:30' },
  { id: 'req-3', kind: 'clip', from: 'Wendy', songId: 'amazing-grace', when: 'Sent 2 hours ago' },
]

export const weekDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const
export type WeekDay = (typeof weekDays)[number]
