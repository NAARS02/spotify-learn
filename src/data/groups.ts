import type { PersonaId } from '../types'

/**
 * Private song groups. Nothing here is public: a group is only reachable by
 * invite link, and posts and scoreboards stay inside the group.
 * Clips are placeholders, nothing is recorded in this prototype.
 */

export type Post = {
  id: string
  author: string
  kind: 'clip' | 'text'
  text: string
  /** Clip length shown on the placeholder, in seconds. */
  clipSeconds?: number
  claps: number
}

export type ScoreRow = { name: string; points: number }

export type Group = {
  id: string
  name: string
  songId: string
  members: string[]
  posts: Post[]
  scoreboard: ScoreRow[]
  /** Which persona this group belongs to in demo mode. */
  persona: PersonaId
}

export const groups: Group[] = [
  {
    id: 'flatmates',
    name: 'Flatmates: Scarborough Fair',
    songId: 'scarborough-fair',
    persona: 'lucas',
    members: ['You', 'Hugo', 'Maya'],
    posts: [
      {
        id: 'p1',
        author: 'Hugo',
        kind: 'clip',
        text: 'First try at the verse. The G change is still slow.',
        clipSeconds: 24,
        claps: 2,
      },
      {
        id: 'p2',
        author: 'Maya',
        kind: 'text',
        text: 'Ten minutes before class every morning is working better than an hour at night.',
        claps: 3,
      },
      {
        id: 'p3',
        author: 'Hugo',
        kind: 'text',
        text: 'Anyone free Thursday? The jam evening at Café Perrin has spots left.',
        claps: 1,
      },
    ],
    scoreboard: [
      { name: 'Maya', points: 420 },
      { name: 'You', points: 240 },
      { name: 'Hugo', points: 180 },
    ],
  },
  {
    id: 'choir-friends',
    name: 'Choir friends: Amazing Grace',
    songId: 'amazing-grace',
    persona: 'camille',
    members: ['You', 'Dana', 'Peter', 'Ruth'],
    posts: [
      {
        id: 'p1',
        author: 'Dana',
        kind: 'clip',
        text: 'Verse one, slowly. Right hand only for now.',
        clipSeconds: 31,
        claps: 4,
      },
      {
        id: 'p2',
        author: 'Peter',
        kind: 'text',
        text: 'Counting in three out loud fixed my timing. Obvious in hindsight.',
        claps: 2,
      },
      {
        id: 'p3',
        author: 'Ruth',
        kind: 'clip',
        text: 'The chorus at 0.75×. Still missing the D.',
        clipSeconds: 28,
        claps: 3,
      },
    ],
    scoreboard: [
      { name: 'Dana', points: 510 },
      { name: 'You', points: 240 },
      { name: 'Ruth', points: 220 },
      { name: 'Peter', points: 150 },
    ],
  },
]

export const groupMap = new Map(groups.map((g) => [g.id, g]))

export function getGroup(id: string | undefined) {
  return id ? groupMap.get(id) : undefined
}

/** A mock invite link. Nothing is sent anywhere. */
export function inviteLink(groupId: string) {
  return `spotify.link/learn/${groupId}`
}
