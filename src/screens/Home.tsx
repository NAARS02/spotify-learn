import { useState } from 'react'
import { useNavigate } from 'react-router'
import { LearnSongCard, PlaylistCard, Shelf, SongCard, QuickTile } from '../components/media/Cards'
import { Avatar } from '../components/ui/Avatar'
import { Chip } from '../components/ui/primitives'
import { episodes, getPlaylist, getSong, learnSongs } from '../data/songs'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'
import { learnPathFor } from '../lib/paths'

const quickAccessIds = [
  'liked-songs',
  'sunday-choir-mix',
  'late-night-drive-pl',
  'morning-piano',
  'guitar-starters',
  'first-chords',
  'choir-warmups',
  'flat-party',
]

const jumpBackInIds = ['sunday-choir-mix', 'late-night-drive-pl', 'morning-piano', 'first-chords', 'daily-mix-1']
const recentlyPlayedIds = ['amazing-grace', 'late-night-drive', 'chapel-light', 'scarborough-fair', 'cold-coffee']
const madeForYouIds = ['daily-mix-1', 'daily-mix-2', 'slow-sunday', 'sunday-choir-mix']

export function Home() {
  const t = useT()
  const navigate = useNavigate()
  const displayName = useApp((s) => s.displayName)
  const onboardingDone = useApp((s) => s.onboarding.done)
  const playSong = useApp((s) => s.playSong)
  const [chip, setChip] = useState<'all' | 'music' | 'podcasts'>('all')

  function openSong(songId: string, fromPlaylistId?: string) {
    playSong(songId, fromPlaylistId ?? null)
    navigate(`/player/${songId}`)
  }

  const showMusic = chip === 'all' || chip === 'music'
  const showPodcasts = chip === 'all' || chip === 'podcasts'

  return (
    <div>
      <header className="sticky top-0 z-20 bg-base/95 pt-3 backdrop-blur">
        <div className="flex items-center gap-3 px-4">
          <button onClick={() => navigate('/settings')} aria-label={t('home.openSettings')}>
            <Avatar name={displayName || 'You'} size={32} />
          </button>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            <Chip active={chip === 'all'} onClick={() => setChip('all')}>
              {t('home.chip.all')}
            </Chip>
            <Chip active={chip === 'music'} onClick={() => setChip('music')}>
              {t('home.chip.music')}
            </Chip>
            <Chip active={chip === 'podcasts'} onClick={() => setChip('podcasts')}>
              {t('home.chip.podcasts')}
            </Chip>
            <Chip onClick={() => navigate('/learn')}>{t('home.chip.learn')}</Chip>
          </div>
        </div>
        <div className="h-3" />
      </header>

      {showMusic && (
        <div className="grid grid-cols-2 gap-2 px-4">
          {quickAccessIds.map((id) => {
            const pl = getPlaylist(id)
            if (!pl) return null
            return <QuickTile key={id} playlist={pl} onClick={() => navigate(`/playlist/${id}`)} />
          })}
        </div>
      )}

      {showMusic && (
        <Shelf title={t('home.shelf.jumpBackIn')}>
          {jumpBackInIds.map((id) => {
            const pl = getPlaylist(id)
            if (!pl) return null
            return <PlaylistCard key={id} playlist={pl} onClick={() => navigate(`/playlist/${id}`)} />
          })}
        </Shelf>
      )}

      {showMusic && (
        <Shelf title={t('home.shelf.recentlyPlayed')}>
          {recentlyPlayedIds.map((id) => {
            const song = getSong(id)
            if (!song) return null
            return <SongCard key={id} song={song} onClick={() => openSong(id)} />
          })}
        </Shelf>
      )}

      {showMusic && (
        <Shelf title={t('home.shelf.madeForYou')}>
          {madeForYouIds.map((id) => {
            const pl = getPlaylist(id)
            if (!pl) return null
            return <PlaylistCard key={id} playlist={pl} onClick={() => navigate(`/playlist/${id}`)} />
          })}
        </Shelf>
      )}

      {showMusic && (
        <Shelf title={t('home.shelf.learnMostPlayed')}>
          {learnSongs.map((song) => (
            <LearnSongCard
              key={song.id}
              song={song}
              onClick={() => navigate(learnPathFor(song.id, onboardingDone))}
            />
          ))}
        </Shelf>
      )}

      {showPodcasts && (
        <Shelf title={t('home.shelf.shows')}>
          {episodes.map((song) => (
            <SongCard key={song.id} song={song} onClick={() => openSong(song.id)} />
          ))}
        </Shelf>
      )}

      <div className="h-6" />
    </div>
  )
}
