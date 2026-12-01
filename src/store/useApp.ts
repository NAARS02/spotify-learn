import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { personaFor } from '../data/personas'
import { POINTS } from '../data/points'
import { monthlyPlan, packById } from '../data/pricing'
import type { Instrument, Lang, PersonaId } from '../types'

/** localStorage can throw (private mode, quota, file:// origins). Never let it break the demo. */
const safeStorage = {
  getItem: (name: string) => {
    try {
      return localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name: string, value: string) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      /* ignore */
    }
  },
  removeItem: (name: string) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* ignore */
    }
  },
}

export type StartingPoint = 'never' | 'as-a-kid' | 'a-little'
export type LearnMode = 'private' | 'friends'
export type DailyGoal = 5 | 10 | 15

export type Onboarding = {
  done: boolean
  instrument: Instrument | null
  startingPoint: StartingPoint | null
  dailyGoal: DailyGoal
  learnMode: LearnMode
  /** Off by default, on purpose. */
  reminders: boolean
}

export type PlayerState = {
  songId: string | null
  playing: boolean
  progress: number
  fromPlaylistId: string | null
}

export type SongProgress = {
  sectionsDone: string[]
  completed: boolean
}

export type LearnState = {
  /** Day of the first-song week, 1 to 7. */
  dayIndex: number
  currentSongId: string | null
  progress: Record<string, SongProgress>
  practiceSeconds: number
}

export type PointsState = {
  total: number
  /** Today's total, so the daily cap can be applied. */
  today: number
  day: string
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export type PaidWith = 'plan' | 'pack' | 'single'

export type Booking = {
  id: string
  tutorId: string
  songId: string
  slotId: string
  slotLabel: string
  paidWith: PaidWith
  /** What this booking cost right now: 0 when a plan or pack covers it. */
  paidEur: number
  status: 'booked' | 'done'
  tutorNote?: string
  stars?: number
  comment?: string
}

export type Clip = {
  id: string
  tutorId: string
  songId: string
  note: string
}

export type Billing = {
  plan: 'none' | 'monthly'
  /** Sessions left on the monthly plan this month. */
  planSessionsLeft: number
  packSessionsLeft: number
}

/** A group the learner made themselves, by inviting friends with a link. */
export type OwnGroup = {
  id: string
  name: string
  songId: string
  members: string[]
}

export type OwnPost = {
  id: string
  groupId: string
  kind: 'clip' | 'text'
  text: string
  clipSeconds?: number
}

export type GameState = {
  day: string
  runsUsed: number
  best: number
}

export type TutorAccount = {
  /** 0 not started, 1 level check passed, 2 training read, 3 certified. */
  stage: number
  certified: boolean
  songIds: string[]
  acceptedRequestIds: string[]
  availability: Record<string, boolean>
}

type State = {
  // session
  signedIn: boolean
  displayName: string
  lang: Lang
  persona: PersonaId

  // demo video helpers
  captionsOn: boolean
  captionStep: number

  // shell
  player: PlayerState
  liked: string[]
  recentSearches: string[]

  // learn
  onboarding: Onboarding
  learn: LearnState
  points: PointsState

  // peer learning
  billing: Billing
  bookings: Booking[]
  clips: Clip[]
  tutorAccount: TutorAccount
  seq: number

  // community, events and the game
  clapped: string[]
  ownGroups: OwnGroup[]
  ownPosts: OwnPost[]
  bookedEventIds: string[]
  game: GameState

  // actions
  signIn: (name: string) => void
  signOut: () => void
  setLang: (lang: Lang) => void
  setPersona: (persona: PersonaId) => void
  /** Demo mode: load one persona's name, city, instrument, plan, groups and songs. */
  applyPersona: (persona: PersonaId) => void
  setCaptionsOn: (on: boolean) => void
  setCaptionStep: (step: number) => void

  playSong: (songId: string, fromPlaylistId?: string | null) => void
  togglePlay: () => void
  setPlaying: (playing: boolean) => void
  setProgress: (seconds: number) => void
  toggleLike: (songId: string) => void
  addRecentSearch: (term: string) => void

  setOnboarding: (patch: Partial<Onboarding>) => void

  setCurrentSong: (songId: string) => void
  setDayIndex: (day: number) => void
  /** Returns the points actually awarded, which is 0 once the daily cap is hit. */
  awardPoints: (amount: number) => number
  addPracticeSeconds: (seconds: number) => number
  completeSection: (songId: string, sectionId: string) => number
  completeSong: (songId: string) => number

  subscribeMonthly: () => void
  buyPack: (packId: string) => void
  bookSession: (input: {
    tutorId: string
    songId: string
    slotId: string
    slotLabel: string
    paidWith: PaidWith
    paidEur: number
    tutorNote: string
  }) => string
  finishSession: (bookingId: string) => void
  rateSession: (bookingId: string, stars: number, comment: string) => void
  sendClip: (input: { tutorId: string; songId: string; note: string }) => void
  setTutorStage: (stage: number, songId?: string) => void
  acceptRequest: (requestId: string) => void
  toggleAvailability: (day: string) => void

  toggleClap: (key: string) => void
  createGroup: (input: { name: string; songId: string }) => string
  shareClip: (groupId: string, text: string) => void
  /** Spends points if there are enough. Points can never be bought. */
  spendPoints: (amount: number) => boolean
  bookEvent: (eventId: string, payWith: 'points' | 'cash', pointsCost: number) => boolean
  /** False when the three daily runs are used up and there is no monthly plan. */
  startGameRun: () => boolean
  endGameRun: (coins: number) => number

  resetDemo: () => void
}

const initialOnboarding: Onboarding = {
  done: false,
  instrument: null,
  startingPoint: null,
  dailyGoal: 10,
  learnMode: 'private',
  reminders: false,
}

const initialPlayer: PlayerState = {
  songId: null,
  playing: false,
  progress: 0,
  fromPlaylistId: null,
}

const initialLearn: LearnState = {
  dayIndex: 1,
  currentSongId: null,
  progress: {},
  practiceSeconds: 0,
}

const initialPoints: PointsState = { total: 0, today: 0, day: todayKey() }

const initialBilling: Billing = { plan: 'none', planSessionsLeft: 0, packSessionsLeft: 0 }

const initialGame: GameState = { day: todayKey(), runsUsed: 0, best: 0 }

const initialTutorAccount: TutorAccount = {
  stage: 0,
  certified: false,
  songIds: [],
  acceptedRequestIds: [],
  availability: { mon: false, tue: true, wed: false, thu: true, fri: false, sat: true, sun: false },
}

export const useApp = create<State>()(
  persist(
    (set, get) => ({
      signedIn: false,
      displayName: '',
      lang: 'en',
      persona: 'camille',
      captionsOn: false,
      captionStep: 0,
      player: initialPlayer,
      liked: ['late-night-drive', 'cold-coffee'],
      recentSearches: [],
      onboarding: initialOnboarding,
      learn: initialLearn,
      points: initialPoints,
      billing: initialBilling,
      bookings: [],
      clips: [],
      tutorAccount: initialTutorAccount,
      seq: 1,
      clapped: [],
      ownGroups: [],
      ownPosts: [],
      bookedEventIds: [],
      game: initialGame,

      signIn: (name) => set({ signedIn: true, displayName: name.trim() || 'You' }),
      signOut: () => set({ signedIn: false, player: initialPlayer }),
      setLang: (lang) => set({ lang }),
      setPersona: (persona) => set({ persona, captionStep: 0 }),

      applyPersona: (persona) => {
        const p = personaFor(persona)
        set({
          persona,
          captionStep: 0,
          signedIn: !p.startsSignedOut,
          displayName: p.firstName,
          // Both journeys walk through the short setup, so it starts undone.
          onboarding: {
            done: false,
            instrument: null,
            startingPoint: null,
            dailyGoal: p.dailyGoal,
            learnMode: p.learnMode,
            reminders: false,
          },
          learn: {
            dayIndex: p.dayIndex,
            currentSongId: p.songId,
            progress: {},
            practiceSeconds: 0,
          },
          points: { total: p.points, today: 0, day: todayKey() },
          billing: {
            plan: p.plan,
            planSessionsLeft: p.planSessionsLeft,
            packSessionsLeft: p.packSessionsLeft,
          },
          player: p.startsSignedOut
            ? initialPlayer
            : { songId: p.songId, playing: false, progress: 0, fromPlaylistId: p.playlistId },
          bookings: [],
          clips: [],
          clapped: [],
          ownGroups: [],
          ownPosts: [],
          bookedEventIds: [],
          tutorAccount: initialTutorAccount,
          game: { day: todayKey(), runsUsed: 0, best: 0 },
          liked: ['late-night-drive', 'cold-coffee'],
          recentSearches: [],
        })
      },
      setCaptionsOn: (captionsOn) => set({ captionsOn }),
      setCaptionStep: (captionStep) => set({ captionStep }),

      playSong: (songId, fromPlaylistId = null) =>
        set({ player: { songId, playing: true, progress: 0, fromPlaylistId } }),
      togglePlay: () =>
        set((s) => ({ player: { ...s.player, playing: !s.player.playing } })),
      setPlaying: (playing) => set((s) => ({ player: { ...s.player, playing } })),
      setProgress: (seconds) =>
        set((s) => ({ player: { ...s.player, progress: Math.max(0, seconds) } })),

      toggleLike: (songId) =>
        set((s) => ({
          liked: s.liked.includes(songId)
            ? s.liked.filter((id) => id !== songId)
            : [songId, ...s.liked],
        })),

      addRecentSearch: (term) => {
        const t = term.trim()
        if (!t) return
        const next = [t, ...get().recentSearches.filter((r) => r !== t)].slice(0, 5)
        set({ recentSearches: next })
      },

      setOnboarding: (patch) => set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),

      setCurrentSong: (songId) =>
        set((s) => ({
          learn: {
            ...s.learn,
            currentSongId: songId,
            progress: s.learn.progress[songId]
              ? s.learn.progress
              : { ...s.learn.progress, [songId]: { sectionsDone: [], completed: false } },
          },
        })),

      setDayIndex: (day) =>
        set((s) => ({ learn: { ...s.learn, dayIndex: Math.min(7, Math.max(1, day)) } })),

      awardPoints: (amount) => {
        const { points } = get()
        const day = todayKey()
        const today = points.day === day ? points.today : 0
        const room = Math.max(0, POINTS.dailyCap - today)
        const granted = Math.min(amount, room)
        set({ points: { total: points.total + granted, today: today + granted, day } })
        return granted
      },

      addPracticeSeconds: (seconds) => {
        const before = get().learn.practiceSeconds
        const after = before + seconds
        set((s) => ({ learn: { ...s.learn, practiceSeconds: after } }))
        const blocks = Math.floor(after / 300) - Math.floor(before / 300)
        return blocks > 0 ? get().awardPoints(blocks * POINTS.perFiveMinutes) : 0
      },

      completeSection: (songId, sectionId) => {
        const existing = get().learn.progress[songId] ?? { sectionsDone: [], completed: false }
        if (existing.sectionsDone.includes(sectionId)) return 0
        set((s) => ({
          learn: {
            ...s.learn,
            progress: {
              ...s.learn.progress,
              [songId]: { ...existing, sectionsDone: [...existing.sectionsDone, sectionId] },
            },
          },
        }))
        return get().awardPoints(POINTS.perSection)
      },

      completeSong: (songId) => {
        const existing = get().learn.progress[songId] ?? { sectionsDone: [], completed: false }
        if (existing.completed) return 0
        set((s) => ({
          learn: {
            ...s.learn,
            progress: { ...s.learn.progress, [songId]: { ...existing, completed: true } },
          },
        }))
        return get().awardPoints(POINTS.perSong)
      },

      subscribeMonthly: () =>
        set({
          billing: {
            plan: 'monthly',
            planSessionsLeft: monthlyPlan.sessionsPerMonth,
            packSessionsLeft: get().billing.packSessionsLeft,
          },
        }),

      buyPack: (packId) => {
        const pack = packById(packId)
        if (!pack) return
        set((s) => ({
          billing: { ...s.billing, packSessionsLeft: s.billing.packSessionsLeft + pack.sessions },
        }))
      },

      bookSession: ({ tutorId, songId, slotId, slotLabel, paidWith, paidEur, tutorNote }) => {
        const id = `booking-${get().seq}`
        set((s) => {
          const billing = { ...s.billing }
          if (paidWith === 'plan') billing.planSessionsLeft = Math.max(0, billing.planSessionsLeft - 1)
          if (paidWith === 'pack') billing.packSessionsLeft = Math.max(0, billing.packSessionsLeft - 1)
          return {
            seq: s.seq + 1,
            billing,
            bookings: [
              ...s.bookings,
              {
                id,
                tutorId,
                songId,
                slotId,
                slotLabel,
                paidWith,
                paidEur,
                status: 'booked' as const,
                tutorNote,
              },
            ],
          }
        })
        return id
      },

      finishSession: (bookingId) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: 'done' as const } : b
          ),
        })),

      rateSession: (bookingId, stars, comment) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: 'done' as const, stars, comment } : b
          ),
        })),

      sendClip: ({ tutorId, songId, note }) =>
        set((s) => ({
          seq: s.seq + 1,
          clips: [...s.clips, { id: `clip-${s.seq}`, tutorId, songId, note }],
        })),

      setTutorStage: (stage, songId) =>
        set((s) => ({
          tutorAccount: {
            ...s.tutorAccount,
            stage,
            certified: stage >= 3,
            songIds:
              stage >= 3 && songId && !s.tutorAccount.songIds.includes(songId)
                ? [...s.tutorAccount.songIds, songId]
                : s.tutorAccount.songIds,
          },
        })),

      acceptRequest: (requestId) =>
        set((s) => ({
          tutorAccount: {
            ...s.tutorAccount,
            acceptedRequestIds: s.tutorAccount.acceptedRequestIds.includes(requestId)
              ? s.tutorAccount.acceptedRequestIds
              : [...s.tutorAccount.acceptedRequestIds, requestId],
          },
        })),

      toggleAvailability: (day) =>
        set((s) => ({
          tutorAccount: {
            ...s.tutorAccount,
            availability: {
              ...s.tutorAccount.availability,
              [day]: !s.tutorAccount.availability[day],
            },
          },
        })),

      toggleClap: (key) =>
        set((s) => ({
          clapped: s.clapped.includes(key)
            ? s.clapped.filter((k) => k !== key)
            : [...s.clapped, key],
        })),

      createGroup: ({ name, songId }) => {
        const id = `group-${get().seq}`
        set((s) => ({
          seq: s.seq + 1,
          ownGroups: [...s.ownGroups, { id, name, songId, members: ['You'] }],
        }))
        return id
      },

      shareClip: (groupId, text) =>
        set((s) => ({
          seq: s.seq + 1,
          ownPosts: [
            ...s.ownPosts,
            { id: `post-${s.seq}`, groupId, kind: 'clip' as const, text, clipSeconds: 26 },
          ],
        })),

      spendPoints: (amount) => {
        const { points } = get()
        if (points.total < amount) return false
        set({ points: { ...points, total: points.total - amount } })
        return true
      },

      bookEvent: (eventId, payWith, pointsCost) => {
        if (get().bookedEventIds.includes(eventId)) return true
        if (payWith === 'points' && !get().spendPoints(pointsCost)) return false
        set((s) => ({ bookedEventIds: [...s.bookedEventIds, eventId] }))
        return true
      },

      startGameRun: () => {
        const { game, billing } = get()
        const day = todayKey()
        const used = game.day === day ? game.runsUsed : 0
        // Learn Monthly gets unlimited runs; everyone else gets three a day.
        if (billing.plan !== 'monthly' && used >= 3) {
          set({ game: { ...game, day, runsUsed: used } })
          return false
        }
        set({ game: { ...game, day, runsUsed: used + 1 } })
        return true
      },

      endGameRun: (coins) => {
        set((s) => ({ game: { ...s.game, best: Math.max(s.game.best, coins) } }))
        return get().awardPoints(coins * POINTS.perGameCoin)
      },

      resetDemo: () =>
        set({
          signedIn: false,
          displayName: '',
          persona: 'camille',
          captionsOn: false,
          captionStep: 0,
          player: initialPlayer,
          liked: ['late-night-drive', 'cold-coffee'],
          recentSearches: [],
          onboarding: initialOnboarding,
          learn: initialLearn,
          points: { total: 0, today: 0, day: todayKey() },
          billing: initialBilling,
          bookings: [],
          clips: [],
          tutorAccount: initialTutorAccount,
          seq: 1,
          clapped: [],
          ownGroups: [],
          ownPosts: [],
          bookedEventIds: [],
          game: { day: todayKey(), runsUsed: 0, best: 0 },
        }),
    }),
    {
      name: 'spotify-learn-demo',
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      onRehydrateStorage: () => (state) => {
        // Never come back from a reload mid-playback.
        if (state) state.player = { ...state.player, playing: false }
      },
    }
  )
)
