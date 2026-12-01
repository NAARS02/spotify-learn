import { useNavigate } from 'react-router'
import { PlaylistRow } from '../components/media/Cards'
import { Avatar } from '../components/ui/Avatar'
import { PlusIcon } from '../components/ui/icons'
import { playlists } from '../data/songs'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'

export function Library() {
  const t = useT()
  const navigate = useNavigate()
  const displayName = useApp((s) => s.displayName)
  const liked = useApp((s) => s.liked)

  return (
    <div>
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-base/95 px-4 pb-3 pt-4 backdrop-blur">
        <button onClick={() => navigate('/settings')} aria-label={t('home.openSettings')}>
          <Avatar name={displayName || 'You'} size={32} />
        </button>
        <h1 className="flex-1 text-[22px] font-bold tracking-[-0.02em]">{t('library.title')}</h1>
        <button aria-label={t('common.next')} className="p-1 text-muted">
          <PlusIcon className="size-6" />
        </button>
      </header>

      <p className="px-4 pb-1 text-[12px] text-muted">{t('library.recents')}</p>

      <div className="pt-1">
        {playlists.map((p) => (
          <PlaylistRow
            key={p.id}
            playlist={p}
            onClick={() => navigate(`/playlist/${p.id}`)}
            subtitle={
              p.id === 'liked-songs'
                ? t('library.songCount', { count: liked.length })
                : `${t('library.playlist')} · ${t('library.songCount', { count: p.songIds.length })}`
            }
          />
        ))}
      </div>

      <div className="h-6" />
    </div>
  )
}
