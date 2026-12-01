import type { DailyGoal, LearnMode, StartingPoint } from '../store/useApp'
import type { Instrument, PersonaId } from '../types'

/**
 * The two people this prototype is designed for. Demo mode in Settings swaps
 * between them: name, city, instrument, privacy choice, groups, events and songs.
 */

export type JourneyStep = {
  /** Shown in the caption bar during the demo video. */
  en: string
  fr: string
}

export type Persona = {
  id: PersonaId
  firstName: string
  lastName: string
  age: number
  city: string
  country: string
  instrument: Instrument
  startingPoint: StartingPoint
  dailyGoal: DailyGoal
  learnMode: LearnMode
  songId: string
  playlistId: string
  groupId: string
  eventId: string
  /** Where the demo starts: the day of their first-song week. */
  dayIndex: number
  /** Lucas opens Spotify for the first time, so his demo starts at sign-up. */
  startsSignedOut: boolean
  points: number
  plan: 'none' | 'monthly'
  planSessionsLeft: number
  packSessionsLeft: number
  journey: JourneyStep[]
}

export const personas: Record<PersonaId, Persona> = {
  camille: {
    id: 'camille',
    firstName: 'Camille',
    lastName: 'Durand',
    age: 34,
    city: 'Los Angeles',
    country: 'USA',
    instrument: 'piano',
    startingPoint: 'as-a-kid',
    dailyGoal: 10,
    learnMode: 'private',
    songId: 'amazing-grace',
    playlistId: 'sunday-choir-mix',
    groupId: 'choir-friends',
    eventId: 'la-workshop',
    dayIndex: 3,
    startsSignedOut: false,
    points: 240,
    plan: 'monthly',
    planSessionsLeft: 2,
    packSessionsLeft: 0,
    journey: [
      {
        en: 'Camille hears Amazing Grace in her Sunday Choir Mix.',
        fr: 'Camille entend Amazing Grace dans sa Sunday Choir Mix.',
      },
      { en: 'She taps Learn this song.', fr: 'Elle appuie sur Apprendre ce morceau.' },
      {
        en: 'She chooses piano, played as a kid, 10 minutes a day, practise privately.',
        fr: 'Elle choisit le piano, a joué enfant, 10 minutes par jour, en privé.',
      },
      { en: 'She plays along at 0.75×.', fr: 'Elle joue en play-along à 0,75×.' },
      {
        en: 'She gets stuck on the chorus and opens the tutors.',
        fr: 'Elle bloque sur le refrain et ouvre la liste des tuteurs.',
      },
      {
        en: 'She meets Mara, books 20 minutes included in Learn Monthly, and rates the session.',
        fr: 'Elle rencontre Mara, réserve 20 minutes incluses dans Learn Monthly, puis évalue la séance.',
      },
      { en: 'She checks her points.', fr: 'Elle consulte ses points.' },
      {
        en: 'She finishes the song and sees Teach this song.',
        fr: 'Elle termine le morceau et voit Enseigner ce morceau.',
      },
    ],
  },
  lucas: {
    id: 'lucas',
    firstName: 'Lucas',
    lastName: 'Bernard',
    age: 21,
    city: 'Paris',
    country: 'France',
    instrument: 'guitar',
    startingPoint: 'never',
    dailyGoal: 15,
    learnMode: 'friends',
    songId: 'scarborough-fair',
    playlistId: 'paris-flat',
    groupId: 'flatmates',
    eventId: 'paris-jam',
    dayIndex: 2,
    startsSignedOut: true,
    points: 240,
    plan: 'none',
    planSessionsLeft: 0,
    packSessionsLeft: 0,
    journey: [
      {
        en: 'Lucas opens Spotify for the first time with a free account.',
        fr: 'Lucas ouvre Spotify pour la première fois avec un compte gratuit.',
      },
      {
        en: 'He uses Help me choose and gets guitar.',
        fr: 'Il utilise Aidez-moi à choisir et obtient la guitare.',
      },
      { en: 'He picks Learn with friends.', fr: 'Il choisit Apprendre avec des amis.' },
      {
        en: 'He learns Scarborough Fair and plays a round of Chord Runner.',
        fr: 'Il apprend Scarborough Fair et fait une partie de Chord Runner.',
      },
      { en: 'He sends a clip to Théo.', fr: 'Il envoie un clip à Théo.' },
      { en: 'He buys a 5-session pack.', fr: 'Il achète un pack de 5 séances.' },
      {
        en: "He joins his flatmates' group and checks the scoreboard.",
        fr: 'Il rejoint le groupe de ses colocs et regarde le classement.',
      },
      {
        en: 'He books a jam evening in Paris with points.',
        fr: 'Il réserve une soirée jam à Paris avec ses points.',
      },
    ],
  },
}

export function personaFor(id: PersonaId) {
  return personas[id]
}
