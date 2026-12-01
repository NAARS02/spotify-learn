import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { PlaylistRow, SongRow } from '../components/media/Cards'
import { SearchIcon } from '../components/ui/icons'
import { Badge, Chip, SectionTitle } from '../components/ui/primitives'
import { playlists, songs } from '../data/songs'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'
import { learnPathFor } from '../lib/paths'

type Filter = 'all' | 'songs' | 'playlists' | 'learn'

const categories = [
  { term: 'Piano', art: ['#4a3a6a', '#17122a'] },
  { term: 'Guitar', art: ['#2f6b4f', '#0f241b'] },
  { term: 'Choir', art: ['#2a5f7a', '#0e2230'] },
  { term: 'Ukulele', art: ['#7a3a2a', '#2a120e'] },
  { term: 'Late night', art: ['#3b2f6b', '#141027'] },
  { term: 'Traditional', art: ['#4a5f2f', '#1a2210'] },
] as const

export function Search() {
  const t = useT()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const playSong = useApp((s) => s.playSong)
  const recent = useApp((s) => s.recentSearches)
  const addRecentSearch = useApp((s) => s.addRecentSearch)
  const onboardingDone = useApp((s) => s.onboarding.done)

  const q = query.trim().toLowerCase()

  const songResults = useMemo(() => {
    if (!q) return []
    const pool = filter === 'learn' ? songs.filter((s) => s.learn) : songs
    if (filter === 'playlists') return []
    return pool.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        (s.learn ? s.learn.instrument.includes(q) : false)
    )
  }, [q, filter])

  const playlistResults = useMemo(() => {
    if (!q || filter === 'songs' || filter === 'learn') return []
    return playlists.filter(
      (p) => p.title.toLowerCase().includes(q) || (p.subtitle ?? '').toLowerCase().includes(q)
    )
  }, [q, filter])

  const empty = q.length > 0 && songResults.length === 0 && playlistResults.length === 0

  function openSong(songId: string) {
    addRecentSearch(query.trim())
    playSong(songId)
    navigate(`/player/${songId}`)
  }

  return (
    <div>
      <header className="sticky top-0 z-20 bg-base/95 px-4 pb-3 pt-4 backdrop-blur">
        <h1 className="mb-3 text-[26px] font-bold tracking-[-0.02em]">{t('search.title')}</h1>
        <div className="flex h-11 items-center gap-2 rounded bg-white px-3 text-black">
          <SearchIcon className="size-5 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="h-full w-full bg-transparent text-[14px] font-medium outline-none placeholder:text-black/60"
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
            {t('search.filter.all')}
          </Chip>
          <Chip active={filter === 'songs'} onClick={() => setFilter('songs')}>
            {t('search.filter.songs')}
          </Chip>
          <Chip active={filter === 'playlists'} onClick={() => setFilter('playlists')}>
            {t('search.filter.playlists')}
          </Chip>
          <Chip active={filter === 'learn'} onClick={() => setFilter('learn')}>
            {t('search.filter.learn')}
          </Chip>
        </div>
      </header>

      {!q && (
        <>
          {recent.length > 0 && (
            <section className="mt-4">
              <SectionTitle>{t('search.recent')}</SectionTitle>
              <div className="flex flex-col">
                {recent.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-4 py-2.5 text-left text-[14px] font-medium"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="mt-5">
            <SectionTitle>{t('search.browseAll')}</SectionTitle>
            <div className="grid grid-cols-2 gap-3 px-4">
              {categories.map((c) => (
                <button
                  key={c.term}
                  onClick={() => setQuery(c.term)}
                  className="relative h-[96px] overflow-hidden rounded-lg p-3 text-left"
                  style={{
                    backgroundImage: `linear-gradient(145deg, ${c.art[0]}, ${c.art[1]})`,
                  }}
                >
                  <span className="text-[15px] font-bold">{c.term}</span>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {q && (
        <div className="mt-3">
          {songResults.map((song) =>
            filter === 'learn' && song.learn ? (
              <SongRow
                key={song.id}
                song={song}
                onClick={() => navigate(learnPathFor(song.id, onboardingDone))}
                subtitle={`${song.artist} · ${t(`instrument.${song.learn.instrument}`)}`}
                right={<Badge tone="green">{t('nav.learn')}</Badge>}
              />
            ) : (
              <SongRow
                key={song.id}
                song={song}
                onClick={() => openSong(song.id)}
                right={song.learn ? <Badge tone="green">{t('nav.learn')}</Badge> : undefined}
              />
            )
          )}
          {playlistResults.map((p) => (
            <PlaylistRow
              key={p.id}
              playlist={p}
              onClick={() => navigate(`/playlist/${p.id}`)}
              subtitle={t('library.playlist')}
            />
          ))}
          {empty && <p className="px-4 py-6 text-[14px] text-muted">{t('search.noResults')}</p>}
        </div>
      )}

      <div className="h-6" />
    </div>
  )
}
