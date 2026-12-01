# Spotify Learn — concept prototype

A clickable, mobile-first prototype built for a design-thinking class project at
ICN Business School. It explores one question:

> How might Spotify help new music learners, or people who have lost touch with
> music, play songs quickly through affordable, flexible guidance that keeps them
> motivated?

Two features, each kept deliberately small:

1. **Peer learning.** Learners who finished a song become certified peer tutors
   for it. You can meet them, book a 20-minute video session or send a
   30-second clip, and pay from a monthly plan or a session pack.
2. **Community, hosted events and points.** Private song groups with friends,
   points for practising and helping, a playable mini-game, and jam evenings in
   your city.

Concept prototype only. Not affiliated with Spotify. There is no Spotify audio,
no Spotify API and no backend: all data is mock data in `src/data/`, playback is
simulated with a timer, and play-along chords are synthesised with the Web Audio
API.

## Run it

```bash
npm install
npm run dev
```

On a desktop screen the app sits inside a 390 × 844 phone frame; on a phone it
fills the screen.

```bash
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
npm run typecheck
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

Vercel detects Vite automatically: build command `npm run build`, output
directory `dist`. No environment variables are needed.

## Demo mode, for the video

Open **Settings** (tap the profile initial on Home):

- **Demo as Camille / Lucas** loads that person's name, city, instrument,
  privacy choice, plan, groups, events and songs. Lucas starts at the sign-up
  screen, because he opens Spotify for the first time.
- **Journey captions** (off by default) show a one-line caption at the top of the
  screen, e.g. *"Step 5 of 8: She gets stuck on the chorus and opens the
  tutors."* Step through them by hand with the arrows so the narration can
  follow.
- **Language** switches the interface between English and French.
- **Reset demo data** clears everything and returns to the splash.

### Camille Durand, 34, Los Angeles

1. Hears Amazing Grace in her Sunday Choir Mix on Now Playing.
2. Taps **Learn this song**.
3. Chooses piano, played as a kid, 10 minutes a day, practise privately.
4. Plays along at 0.75×.
5. Gets stuck on the chorus and opens the tutors.
6. Meets Mara, books 20 minutes included in Learn Monthly, and rates the session.
7. Checks her points.
8. Finishes the song and sees **Teach this song**.

### Lucas Bernard, 21, Paris

1. Opens Spotify for the first time with a free account.
2. Uses **Help me choose** and gets guitar.
3. Picks **Learn with friends**.
4. Learns Scarborough Fair and plays a round of Chord Runner.
5. Sends a clip to Théo.
6. Buys a 5-session pack.
7. Joins his flatmates' group and checks the scoreboard.
8. Books a jam evening in Paris with points.

## Screens

**Spotify shell** — splash, log in / sign up, Home (chips, quick-access grid,
four shelves including *Learn the songs you play most*), playlist, Now Playing
with a **Learn this song** pill, Search with a Learn filter, Your Library,
Settings. A mini player sits above the bottom nav whenever a song is loaded.

**Getting started in Learn** — choose your instrument, a three-question
*Help me choose*, then your starting point as three short steps: level, daily
goal, and private vs with friends with reminders off by default.

**Learning** — the Learn hub (the week with seven dots, Continue, points and
level, the learn shelf, and the two doors) and play-along: the chord you play
now, the chords coming next, the lyric line, 0.5× / 0.75× / 1×, loop a section,
and *Stuck? Ask a peer tutor*.

**Peer learning** — tutors for this song with filters, the tutor's profile with
reviews and slots, book and pay, plans and pricing, the live session, the rating
screen, become a tutor, and the tutor dashboard.

**Community** — points and levels, Chord Runner, your groups with a private feed
and a friends-only scoreboard, creating a group with an invite link, and hosted
events you can book with 200 points or money.

## Content rules

- Songs with copyrighted lyrics show title and artist only and never appear in
  Learn. Everything in the feed is a fictional title by a fictional artist.
- Only public-domain songs carry chords and lyric lines: Amazing Grace, Ode to
  Joy, Für Elise, Scarborough Fair, House of the Rising Sun, Auld Lang Syne.
- Prices are examples and all live in `src/data/pricing.ts`. The teacher
  comparison line cites Superprof's average hourly rate in Paris; the source is
  in the same file.
- No ads anywhere in Learn, reminders off by default, nothing shared unless you
  choose to share it.
- Tutor bios, reviews and group posts are written in English only. The interface
  itself is fully English and French.

## The logo

No Spotify logo is drawn in code. Drop your own file at
`public/brand/logo.svg` and it appears on the splash, login and Home screens.
Until that file exists, the app shows a plain green circle with the word
"Spotify" underneath in the app font.

## Project layout

```
src/
  data/         songs, tutors, groups, events, pricing, points, personas
  store/        zustand state, persisted to localStorage inside try/catch
  i18n/         English and French copy, switchable in Settings
  hooks/        Web Audio chord tones
  components/   shell (phone frame, nav, mini player), ui primitives, cards
  screens/      one file per screen, Learn screens under screens/learn
  lib/          small helpers
```

## Stack

React 19, Vite 7, TypeScript, Tailwind CSS 4, React Router 7, Zustand.
