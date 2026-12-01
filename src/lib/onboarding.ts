import { learnSongsFor } from '../data/songs'
import type { Instrument } from '../types'

/** Keeps `?song=` attached while the learner walks through the short setup. */
export function withSong(path: string, songId: string | null) {
  return songId ? `${path}?song=${encodeURIComponent(songId)}` : path
}

/** Where to land after setup: the song they tapped, or the easiest one for their instrument. */
export function firstSongFor(instrument: Instrument | null, songId: string | null) {
  if (songId) return songId
  const order = { Beginner: 0, Easy: 1, Intermediate: 2 }
  const candidates = [...learnSongsFor(instrument)].sort(
    (a, b) => order[a.learn!.level] - order[b.learn!.level]
  )
  return candidates[0]?.id ?? 'scarborough-fair'
}
