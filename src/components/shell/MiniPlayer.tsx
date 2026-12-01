import { useNavigate } from 'react-router'
import { getSong } from '../../data/songs'
import { useApp } from '../../store/useApp'
import { useT } from '../../i18n'
import { ArtTile } from '../ui/ArtTile'
import { PauseIcon, PlayIcon } from '../ui/icons'
import { MINI_H, NAV_H } from './PhoneFrame'

export function MiniPlayer() {
  const navigate = useNavigate()
  const t = useT()
  const player = useApp((s) => s.player)
  const togglePlay = useApp((s) => s.togglePlay)
  const song = getSong(player.songId ?? undefined)
  if (!song) return null

  const pct = Math.min(100, (player.progress / song.durationSec) * 100)

  return (
    <div
      className="absolute inset-x-2 z-30 overflow-hidden rounded-md bg-surface2"
      style={{ bottom: NAV_H + 6, height: MINI_H }}
    >
      <div className="flex h-full items-center gap-3 px-2">
        <button
          onClick={() => navigate(`/player/${song.id}`)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <ArtTile art={song.art} title={song.title} showTitle={false} className="size-10" />
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold">{song.title}</span>
            <span className="block truncate text-[12px] text-muted">{song.artist}</span>
          </span>
        </button>
        <button
          onClick={togglePlay}
          aria-label={player.playing ? t('player.pause') : t('player.play')}
          className="p-2"
        >
          {player.playing ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6" />}
        </button>
      </div>
      <div className="absolute inset-x-2 bottom-0 h-[2px] bg-white/20">
        <div className="h-full bg-white" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
