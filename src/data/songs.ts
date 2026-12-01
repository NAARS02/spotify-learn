import type { Playlist, Song } from '../types'

/**
 * Content rules for this prototype:
 * - Songs with copyrighted lyrics show title and artist only, and never appear in Learn.
 *   All of those here are fictional titles by fictional artists.
 * - Only public-domain songs carry chords and lyric lines (the `learn` field).
 */

export const songs: Song[] = [
  // ---------------------------------------------------------------- learnable
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    artist: 'Ellory Vance',
    durationSec: 212,
    art: ['#2a5f7a', '#0e2230'],
    learn: {
      instrument: 'piano',
      level: 'Easy',
      bpm: 72,
      chords: ['G', 'C', 'D'],
      publicDomain: true,
      sections: [
        {
          id: 'verse-1',
          name: 'Verse 1',
          steps: [
            { chord: 'G', lyric: 'Amazing grace! how', beats: 3 },
            { chord: 'C', lyric: 'sweet the sound', beats: 3 },
            { chord: 'G', lyric: 'That saved a wretch like', beats: 3 },
            { chord: 'D', lyric: 'me!', beats: 3 },
            { chord: 'G', lyric: 'I once was lost, but', beats: 3 },
            { chord: 'C', lyric: 'now am found,', beats: 3 },
            { chord: 'G', lyric: 'Was blind, but', beats: 3 },
            { chord: 'D', lyric: 'now I see.', beats: 3 },
          ],
        },
        {
          id: 'chorus',
          name: 'Chorus',
          steps: [
            { chord: 'G', lyric: 'Amazing grace, how', beats: 3 },
            { chord: 'C', lyric: 'sweet the sound,', beats: 3 },
            { chord: 'D', lyric: 'how sweet the', beats: 3 },
            { chord: 'G', lyric: 'sound.', beats: 3 },
            { chord: 'C', lyric: 'Amazing grace, how', beats: 3 },
            { chord: 'G', lyric: 'sweet the sound,', beats: 3 },
            { chord: 'D', lyric: 'that saved a wretch like', beats: 3 },
            { chord: 'G', lyric: 'me.', beats: 3 },
          ],
        },
        {
          id: 'verse-2',
          name: 'Verse 2',
          steps: [
            { chord: 'G', lyric: "'Twas grace that taught my", beats: 3 },
            { chord: 'C', lyric: 'heart to fear,', beats: 3 },
            { chord: 'G', lyric: 'And grace my fears re-', beats: 3 },
            { chord: 'D', lyric: 'lieved;', beats: 3 },
            { chord: 'G', lyric: 'How precious did that', beats: 3 },
            { chord: 'C', lyric: 'grace appear', beats: 3 },
            { chord: 'G', lyric: 'The hour I first be-', beats: 3 },
            { chord: 'G', lyric: 'lieved.', beats: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 'ode-to-joy',
    title: 'Ode to Joy',
    artist: 'Marlowe Quartet',
    durationSec: 168,
    art: ['#7a5a2a', '#2a1c0e'],
    learn: {
      instrument: 'piano',
      level: 'Beginner',
      bpm: 84,
      chords: ['C', 'F', 'G'],
      publicDomain: true,
      sections: [
        {
          id: 'theme-a',
          name: 'Main theme',
          steps: [
            { chord: 'C', lyric: 'Joyful, joyful, we a-', beats: 4 },
            { chord: 'G', lyric: 'dore thee', beats: 4 },
            { chord: 'C', lyric: 'God of glory, Lord of', beats: 4 },
            { chord: 'G', lyric: 'love', beats: 4 },
            { chord: 'C', lyric: 'Hearts unfold like flowers be-', beats: 4 },
            { chord: 'F', lyric: 'fore thee', beats: 4 },
            { chord: 'G', lyric: 'Opening to the sun a-', beats: 4 },
            { chord: 'C', lyric: 'bove', beats: 4 },
          ],
        },
        {
          id: 'theme-b',
          name: 'Second half',
          steps: [
            { chord: 'C', lyric: 'Melt the clouds of sin and', beats: 4 },
            { chord: 'G', lyric: 'sadness', beats: 4 },
            { chord: 'C', lyric: 'Drive the dark of doubt a-', beats: 4 },
            { chord: 'G', lyric: 'way', beats: 4 },
            { chord: 'F', lyric: 'Giver of immortal', beats: 4 },
            { chord: 'C', lyric: 'gladness', beats: 4 },
            { chord: 'G', lyric: 'Fill us with the light of', beats: 4 },
            { chord: 'C', lyric: 'day', beats: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 'fur-elise',
    title: 'Für Elise',
    artist: 'Noor Petit',
    durationSec: 184,
    art: ['#4a3a6a', '#17122a'],
    learn: {
      instrument: 'piano',
      level: 'Intermediate',
      bpm: 66,
      chords: ['Am', 'E', 'C'],
      publicDomain: true,
      sections: [
        {
          id: 'opening',
          name: 'Opening phrase',
          steps: [
            { chord: 'Am', cue: 'R.H.  E  D♯  E  D♯', beats: 2 },
            { chord: 'Am', cue: 'R.H.  E  B  D  C', beats: 2 },
            { chord: 'Am', cue: 'R.H.  A  —  L.H.  A  E  A', beats: 4 },
            { chord: 'Am', cue: 'R.H.  C  E  A', beats: 4 },
            { chord: 'E', cue: 'R.H.  B  —  L.H.  E  E  G♯', beats: 4 },
            { chord: 'E', cue: 'R.H.  E  G♯  B', beats: 4 },
            { chord: 'Am', cue: 'R.H.  C  —  L.H.  A  E  A', beats: 4 },
            { chord: 'Am', cue: 'R.H.  E  C  B', beats: 4 },
          ],
        },
        {
          id: 'repeat',
          name: 'Repeat and close',
          steps: [
            { chord: 'Am', cue: 'R.H.  A  —  hold', beats: 4 },
            { chord: 'Am', cue: 'R.H.  E  D♯  E  D♯', beats: 2 },
            { chord: 'Am', cue: 'R.H.  E  B  D  C', beats: 2 },
            { chord: 'Am', cue: 'R.H.  A  —  L.H.  A  E  A', beats: 4 },
            { chord: 'C', cue: 'R.H.  C  E  A', beats: 4 },
            { chord: 'E', cue: 'R.H.  B  —  L.H.  E  E  G♯', beats: 4 },
            { chord: 'Am', cue: 'R.H.  C  B  A', beats: 4 },
            { chord: 'Am', cue: 'R.H.  A  —  hold', beats: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 'scarborough-fair',
    title: 'Scarborough Fair',
    artist: 'Hale & Ivy',
    durationSec: 226,
    art: ['#2f6b4f', '#0f241b'],
    learn: {
      instrument: 'guitar',
      level: 'Beginner',
      bpm: 76,
      chords: ['Am', 'C', 'G'],
      publicDomain: true,
      sections: [
        {
          id: 'verse-1',
          name: 'Verse 1',
          steps: [
            { chord: 'Am', lyric: 'Are you going to', beats: 3 },
            { chord: 'C', lyric: 'Scarborough Fair?', beats: 3 },
            { chord: 'G', lyric: 'Parsley, sage, rosemary and', beats: 3 },
            { chord: 'Am', lyric: 'thyme', beats: 3 },
            { chord: 'Am', lyric: 'Remember me to one who', beats: 3 },
            { chord: 'C', lyric: 'lives there', beats: 3 },
            { chord: 'G', lyric: 'For once she was a true love of', beats: 3 },
            { chord: 'Am', lyric: 'mine', beats: 3 },
          ],
        },
        {
          id: 'verse-2',
          name: 'Verse 2',
          steps: [
            { chord: 'Am', lyric: 'Tell her to make me a', beats: 3 },
            { chord: 'C', lyric: 'cambric shirt', beats: 3 },
            { chord: 'G', lyric: 'Parsley, sage, rosemary and', beats: 3 },
            { chord: 'Am', lyric: 'thyme', beats: 3 },
            { chord: 'Am', lyric: 'Without no seams nor', beats: 3 },
            { chord: 'C', lyric: 'needlework', beats: 3 },
            { chord: 'G', lyric: 'Then she shall be a true love of', beats: 3 },
            { chord: 'Am', lyric: 'mine', beats: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 'rising-sun',
    title: 'House of the Rising Sun',
    artist: 'The Quiet Hours',
    durationSec: 248,
    art: ['#7a3a2a', '#2a120e'],
    learn: {
      instrument: 'guitar',
      level: 'Easy',
      bpm: 70,
      chords: ['Am', 'C', 'D', 'F'],
      publicDomain: true,
      sections: [
        {
          id: 'verse-1',
          name: 'Verse 1',
          steps: [
            { chord: 'Am', lyric: 'There is a', beats: 3 },
            { chord: 'C', lyric: 'house in New', beats: 3 },
            { chord: 'D', lyric: 'Or-', beats: 3 },
            { chord: 'F', lyric: 'leans', beats: 3 },
            { chord: 'Am', lyric: 'They call the', beats: 3 },
            { chord: 'C', lyric: 'Rising', beats: 3 },
            { chord: 'D', lyric: 'Sun', beats: 3 },
            { chord: 'Am', lyric: '', beats: 3 },
          ],
        },
        {
          id: 'verse-2',
          name: 'Verse 2',
          steps: [
            { chord: 'Am', lyric: "And it's been the", beats: 3 },
            { chord: 'C', lyric: 'ruin of many a poor', beats: 3 },
            { chord: 'D', lyric: 'boy', beats: 3 },
            { chord: 'F', lyric: '', beats: 3 },
            { chord: 'Am', lyric: 'And God, I', beats: 3 },
            { chord: 'C', lyric: "know I'm", beats: 3 },
            { chord: 'D', lyric: 'one', beats: 3 },
            { chord: 'Am', lyric: '', beats: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 'auld-lang-syne',
    title: 'Auld Lang Syne',
    artist: 'Juniper Blue',
    durationSec: 174,
    art: ['#2a4a7a', '#0e1a2e'],
    learn: {
      instrument: 'ukulele',
      level: 'Beginner',
      bpm: 80,
      chords: ['C', 'F', 'G7'],
      publicDomain: true,
      sections: [
        {
          id: 'verse-1',
          name: 'Verse 1',
          steps: [
            { chord: 'C', lyric: 'Should auld ac-', beats: 4 },
            { chord: 'F', lyric: 'quaintance be for-', beats: 4 },
            { chord: 'C', lyric: 'got,', beats: 4 },
            { chord: 'G7', lyric: 'and never brought to mind?', beats: 4 },
            { chord: 'C', lyric: 'Should auld ac-', beats: 4 },
            { chord: 'F', lyric: 'quaintance be for-', beats: 4 },
            { chord: 'G7', lyric: 'got, and auld', beats: 4 },
            { chord: 'C', lyric: 'lang syne?', beats: 4 },
          ],
        },
        {
          id: 'chorus',
          name: 'Chorus',
          steps: [
            { chord: 'C', lyric: 'For auld lang', beats: 4 },
            { chord: 'F', lyric: 'syne, my dear,', beats: 4 },
            { chord: 'C', lyric: 'for auld lang', beats: 4 },
            { chord: 'G7', lyric: 'syne,', beats: 4 },
            { chord: 'C', lyric: "we'll take a cup o'", beats: 4 },
            { chord: 'F', lyric: 'kindness yet,', beats: 4 },
            { chord: 'G7', lyric: 'for auld lang', beats: 4 },
            { chord: 'C', lyric: 'syne.', beats: 4 },
          ],
        },
      ],
    },
  },

  // ------------------------------------------- feed only (title + artist only)
  { id: 'late-night-drive', title: 'Late Night Drive', artist: 'Nova Hale', durationSec: 203, art: ['#3b2f6b', '#141027'] },
  { id: 'paper-boats', title: 'Paper Boats', artist: 'Kit Avery', durationSec: 187, art: ['#1f5f5a', '#0b2322'] },
  { id: 'glass-harbour', title: 'Glass Harbour', artist: 'Fenn', durationSec: 221, art: ['#2a3f7a', '#0e1630'] },
  { id: 'slow-hours', title: 'Slow Hours', artist: 'Marlowe & Son', durationSec: 254, art: ['#6b4a2f', '#271a10'] },
  { id: 'blue-static', title: 'Blue Static', artist: 'Rowan Vale', durationSec: 198, art: ['#2f5a7a', '#101f2a'] },
  { id: 'cold-coffee', title: 'Cold Coffee', artist: 'Mina Okoro', durationSec: 176, art: ['#6b2f4a', '#27101b'] },
  { id: 'chapel-light', title: 'Chapel Light', artist: 'Ellory Vance', durationSec: 231, art: ['#4a5f2f', '#1a2210'] },
  { id: 'westbound', title: 'Westbound', artist: 'The Quiet Hours', durationSec: 212, art: ['#5a3a6b', '#201327'] },
  { id: 'kitchen-radio', title: 'Kitchen Radio', artist: 'Dalia Fournier', durationSec: 165, art: ['#7a6b2a', '#2a240e'] },
  { id: 'north-window', title: 'North Window', artist: 'Aleph Cole', durationSec: 244, art: ['#2a7a6b', '#0e2a24'] },

  // ------------------------------------------------- podcast episodes (fiction)
  { id: 'ep-long-way', title: 'The Long Way Round', artist: 'Dalia Fournier', kind: 'episode', durationSec: 2410, art: ['#3a3a3a', '#141414'] },
  { id: 'ep-two-chords', title: 'Two Chords and the Truth', artist: 'Aleph Cole', kind: 'episode', durationSec: 1980, art: ['#2f4a3a', '#0f1a14'] },
  { id: 'ep-nightshift', title: 'Nightshift Stories', artist: 'Mina Okoro', kind: 'episode', durationSec: 2730, art: ['#4a2f3a', '#1a0f14'] },
  { id: 'ep-ten-minutes', title: 'Ten Minutes on Music', artist: 'Rowan Vale', kind: 'episode', durationSec: 640, art: ['#2f3a4a', '#0f141a'] },
]

export const playlists: Playlist[] = [
  {
    id: 'liked-songs',
    title: 'Liked Songs',
    subtitle: 'Playlist',
    art: ['#5038a8', '#b1aef2'],
    songIds: ['late-night-drive', 'amazing-grace', 'paper-boats', 'cold-coffee', 'westbound'],
  },
  {
    id: 'sunday-choir-mix',
    title: 'Sunday Choir Mix',
    subtitle: 'Made for you',
    art: ['#2a5f7a', '#0e2230'],
    songIds: ['amazing-grace', 'chapel-light', 'ode-to-joy', 'north-window'],
  },
  {
    id: 'late-night-drive-pl',
    title: 'Late Night Drive',
    subtitle: 'Playlist',
    art: ['#3b2f6b', '#141027'],
    songIds: ['late-night-drive', 'blue-static', 'glass-harbour', 'westbound'],
  },
  {
    id: 'morning-piano',
    title: 'Morning Piano',
    subtitle: 'Playlist',
    art: ['#4a3a6a', '#17122a'],
    songIds: ['fur-elise', 'ode-to-joy', 'slow-hours'],
  },
  {
    id: 'guitar-starters',
    title: 'Guitar Starters',
    subtitle: 'Playlist',
    art: ['#2f6b4f', '#0f241b'],
    songIds: ['scarborough-fair', 'rising-sun', 'paper-boats'],
  },
  {
    id: 'first-chords',
    title: 'First Chords',
    subtitle: 'Playlist',
    art: ['#7a3a2a', '#2a120e'],
    songIds: ['auld-lang-syne', 'scarborough-fair', 'ode-to-joy'],
  },
  {
    id: 'choir-warmups',
    title: 'Choir Warm-ups',
    subtitle: 'Playlist',
    art: ['#4a5f2f', '#1a2210'],
    songIds: ['amazing-grace', 'ode-to-joy', 'chapel-light'],
  },
  {
    id: 'flat-party',
    title: 'Flat Party',
    subtitle: 'Playlist',
    art: ['#6b2f4a', '#27101b'],
    songIds: ['cold-coffee', 'blue-static', 'kitchen-radio', 'late-night-drive'],
  },
  {
    id: 'daily-mix-1',
    title: 'Daily Mix 1',
    subtitle: 'Nova Hale, Fenn, Kit Avery',
    art: ['#2a3f7a', '#0e1630'],
    songIds: ['late-night-drive', 'glass-harbour', 'paper-boats'],
  },
  {
    id: 'daily-mix-2',
    title: 'Daily Mix 2',
    subtitle: 'The Quiet Hours, Rowan Vale',
    art: ['#5a3a6b', '#201327'],
    songIds: ['westbound', 'blue-static', 'rising-sun'],
  },
  {
    id: 'slow-sunday',
    title: 'Slow Sunday',
    subtitle: 'Made for you',
    art: ['#1f5f5a', '#0b2322'],
    songIds: ['slow-hours', 'north-window', 'chapel-light'],
  },
  {
    id: 'paris-flat',
    title: 'Paris Flat',
    subtitle: 'Playlist',
    art: ['#7a6b2a', '#2a240e'],
    songIds: ['kitchen-radio', 'cold-coffee', 'scarborough-fair'],
  },
]

export const songMap = new Map(songs.map((s) => [s.id, s]))
export const playlistMap = new Map(playlists.map((p) => [p.id, p]))

export function getSong(id: string | undefined) {
  return id ? songMap.get(id) : undefined
}

export function getPlaylist(id: string | undefined) {
  return id ? playlistMap.get(id) : undefined
}

/** Songs you can learn, i.e. the public-domain ones. */
export const learnSongs = songs.filter((s) => s.learn)

export const episodes = songs.filter((s) => s.kind === 'episode')

export function learnSongsFor(instrument: string | null) {
  if (!instrument) return learnSongs
  return learnSongs.filter((s) => s.learn!.instrument === instrument)
}

export function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(s / 60)
  return `${m}:${String(s % 60).padStart(2, '0')}`
}
