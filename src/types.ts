export type Instrument = 'piano' | 'guitar' | 'ukulele'

export type PersonaId = 'camille' | 'lucas'

export type Lang = 'en' | 'fr'

/** One chord in a play-along section. */
export type ChordStep = {
  chord: string
  /** Public-domain lyric fragment sung under this chord. */
  lyric?: string
  /** For instrumental pieces: the notes or fingering to play instead of words. */
  cue?: string
  beats: number
}

export type LearnSection = {
  id: string
  name: string
  steps: ChordStep[]
}

export type LearnContent = {
  instrument: Instrument
  level: 'Beginner' | 'Easy' | 'Intermediate'
  bpm: number
  chords: string[]
  sections: LearnSection[]
  /** Only public-domain songs carry chords and lyrics in this prototype. */
  publicDomain: true
}

export type Song = {
  id: string
  title: string
  artist: string
  /** Episodes exist so the Podcasts chip on Home has real content. */
  kind?: 'song' | 'episode'
  durationSec: number
  /** Two-colour gradient used to generate the artwork tile. */
  art: [string, string]
  /** Present only on songs you can learn. Everything else is title + artist only. */
  learn?: LearnContent
}

export type Playlist = {
  id: string
  title: string
  subtitle?: string
  art: [string, string]
  songIds: string[]
}
