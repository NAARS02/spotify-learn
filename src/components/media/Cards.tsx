import type { ReactNode } from 'react'
import type { Playlist, Song } from '../../types'
import { ArtTile } from '../ui/ArtTile'
import { Badge, SectionTitle, cx } from '../ui/primitives'
import { useT } from '../../i18n'

export function Shelf({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-7">
      <SectionTitle>{title}</SectionTitle>
      <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-1">{children}</div>
    </section>
  )
}

/** Two-column tile grid at the top of Home. */
export function QuickTile({
  playlist,
  onClick,
}: {
  playlist: Playlist
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-14 items-center gap-3 overflow-hidden rounded bg-white/10 pr-2 text-left transition hover:bg-white/15"
    >
      <ArtTile art={playlist.art} title={playlist.title} showTitle={false} rounded="rounded-none" className="size-14 shrink-0" />
      <span className="line-clamp-2 min-w-0 text-[13px] font-semibold leading-tight">
        {playlist.title}
      </span>
    </button>
  )
}

export function PlaylistCard({
  playlist,
  onClick,
  round,
}: {
  playlist: Playlist
  onClick: () => void
  round?: boolean
}) {
  return (
    <button onClick={onClick} className="w-[132px] shrink-0 text-left">
      <ArtTile
        art={playlist.art}
        title={playlist.title}
        showTitle={false}
        rounded={round ? 'rounded-full' : 'rounded'}
        className="mb-2 size-[132px]"
      />
      <p className="line-clamp-2 text-[13px] font-semibold leading-tight">{playlist.title}</p>
      {playlist.subtitle && (
        <p className="mt-0.5 line-clamp-2 text-[12px] leading-tight text-muted">{playlist.subtitle}</p>
      )}
    </button>
  )
}

export function SongCard({ song, onClick }: { song: Song; onClick: () => void }) {
  const t = useT()
  return (
    <button onClick={onClick} className="w-[132px] shrink-0 text-left">
      <ArtTile art={song.art} title={song.title} showTitle={false} className="mb-2 size-[132px]" />
      <p className="line-clamp-2 text-[13px] font-semibold leading-tight">{song.title}</p>
      <p className="mt-0.5 line-clamp-1 text-[12px] text-muted">
        {song.kind === 'episode' ? `${t('common.episode')} · ${song.artist}` : song.artist}
      </p>
    </button>
  )
}

/** Card used on the "Learn the songs you play most" shelf. */
export function LearnSongCard({ song, onClick }: { song: Song; onClick: () => void }) {
  const t = useT()
  const learn = song.learn!
  return (
    <button onClick={onClick} className="w-[132px] shrink-0 text-left">
      <div className="relative mb-2">
        <ArtTile art={song.art} title={song.title} showTitle={false} className="size-[132px]" />
        <span className="absolute left-1.5 top-1.5">
          <Badge tone="green">{t('nav.learn')}</Badge>
        </span>
      </div>
      <p className="line-clamp-2 text-[13px] font-semibold leading-tight">{song.title}</p>
      <p className="mt-0.5 text-[12px] text-muted">
        {t(`instrument.${learn.instrument}`)} · {t(`level.${learn.level}`)}
      </p>
    </button>
  )
}

export function SongRow({
  song,
  onClick,
  right,
  subtitle,
}: {
  song: Song
  onClick: () => void
  right?: ReactNode
  subtitle?: ReactNode
}) {
  const t = useT()
  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <button onClick={onClick} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <ArtTile art={song.art} title={song.title} showTitle={false} className="size-12 shrink-0" />
        <span className="min-w-0">
          <span className="block truncate text-[14px] font-medium">{song.title}</span>
          <span className="block truncate text-[12px] text-muted">
            {subtitle ?? (song.kind === 'episode' ? `${t('common.episode')} · ${song.artist}` : song.artist)}
          </span>
        </span>
      </button>
      {right}
    </div>
  )
}

export function PlaylistRow({
  playlist,
  onClick,
  subtitle,
  round,
}: {
  playlist: Playlist
  onClick: () => void
  subtitle?: string
  round?: boolean
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 px-4 py-2 text-left">
      <ArtTile
        art={playlist.art}
        title={playlist.title}
        showTitle={false}
        rounded={round ? 'rounded-full' : 'rounded'}
        className={cx('size-12 shrink-0')}
      />
      <span className="min-w-0">
        <span className="block truncate text-[14px] font-medium">{playlist.title}</span>
        {subtitle && <span className="block truncate text-[12px] text-muted">{subtitle}</span>}
      </span>
    </button>
  )
}
