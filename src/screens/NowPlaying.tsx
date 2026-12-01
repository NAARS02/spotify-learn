import type { MouseEvent } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { ArtTile } from '../components/ui/ArtTile'
import {
  ChevronDownIcon,
  HeartIcon,
  MoreIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from '../components/ui/icons'
import { Badge } from '../components/ui/primitives'
import { formatTime, getPlaylist, getSong } from '../data/songs'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'
import { learnPathFor } from '../lib/paths'

export function NowPlaying() {
  const { songId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const player = useApp((s) => s.player)
  const liked = useApp((s) => s.liked)
  const toggleLike = useApp((s) => s.toggleLike)
  const togglePlay = useApp((s) => s.togglePlay)
  const playSong = useApp((s) => s.playSong)
  const setProgress = useApp((s) => s.setProgress)
  const onboardingDone = useApp((s) => s.onboarding.done)

  const song = getSong(songId)
  if (!song) return <Navigate to="/home" replace />

  const isCurrent = player.songId === song.id
  const progress = isCurrent ? player.progress : 0
  const playlist = getPlaylist(player.fromPlaylistId ?? undefined)
  const isLiked = liked.includes(song.id)

  const onScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    if (!isCurrent) playSong(song.id, player.fromPlaylistId)
    setProgress(fraction * song.durationSec)
  }

  return (
    <div
      className="flex min-h-full flex-col px-6 pb-8"
      style={{ backgroundImage: `linear-gradient(180deg, ${song.art[0]} 0%, #121212 58%)` }}
    >
      <header className="-mx-2 flex h-14 shrink-0 items-center justify-between">
        <button onClick={() => navigate(-1)} aria-label={t('common.close')} className="p-2">
          <ChevronDownIcon className="size-6" />
        </button>
        <div className="min-w-0 text-center">
          <p className="text-[10px] uppercase tracking-wider text-white/70">
            {t('player.playingFrom')}
          </p>
          <p className="truncate text-[12px] font-semibold">{playlist?.title ?? song.artist}</p>
        </div>
        <button aria-label="More" className="p-2 text-white/80">
          <MoreIcon className="size-5" />
        </button>
      </header>

      <ArtTile
        art={song.art}
        title={song.title}
        showTitle={false}
        className="mt-4 aspect-square w-full shadow-2xl"
      />

      <div className="mt-7 flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[22px] font-bold tracking-[-0.02em]">{song.title}</h1>
          <p className="mt-0.5 truncate text-[14px] text-muted">{song.artist}</p>
        </div>
        <button
          onClick={() => toggleLike(song.id)}
          aria-label={isLiked ? t('player.unlike') : t('player.like')}
          className={isLiked ? 'p-1 text-green' : 'p-1 text-muted'}
        >
          <HeartIcon className="size-6" filled={isLiked} />
        </button>
      </div>

      <div className="mt-5">
        <div
          onClick={onScrub}
          role="slider"
          aria-label={song.title}
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={song.durationSec}
          tabIndex={0}
          className="group -my-2 cursor-pointer py-2"
        >
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${(progress / song.durationSec) * 100}%` }}
            />
          </div>
        </div>
        <div className="mt-1.5 flex justify-between text-[11px] text-muted">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(song.durationSec)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button aria-label={t('player.shuffle')} className="text-muted">
          <ShuffleIcon className="size-5" />
        </button>
        <button
          aria-label={t('player.previous')}
          onClick={() => setProgress(0)}
          className="text-white"
        >
          <SkipBackIcon className="size-8" />
        </button>
        <button
          aria-label={isCurrent && player.playing ? t('player.pause') : t('player.play')}
          onClick={() => (isCurrent ? togglePlay() : playSong(song.id, player.fromPlaylistId))}
          className="flex size-16 items-center justify-center rounded-full bg-white text-black"
        >
          {isCurrent && player.playing ? (
            <PauseIcon className="size-7" />
          ) : (
            <PlayIcon className="size-7 translate-x-0.5" />
          )}
        </button>
        <button
          aria-label={t('player.next')}
          onClick={() => setProgress(song.durationSec)}
          className="text-white"
        >
          <SkipForwardIcon className="size-8" />
        </button>
        <button aria-label={t('player.repeat')} className="text-muted">
          <RepeatIcon className="size-5" />
        </button>
      </div>

      {song.learn && (
        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            onClick={() => navigate(learnPathFor(song.id, onboardingDone))}
            className="h-12 w-full rounded-full bg-green text-[15px] font-semibold text-black transition active:scale-[0.98]"
          >
            {t('player.learnThisSong')}
          </button>
          <Badge>{t('player.publicDomain')}</Badge>
        </div>
      )}
    </div>
  )
}
