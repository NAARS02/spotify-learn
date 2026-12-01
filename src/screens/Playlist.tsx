import { Navigate, useNavigate, useParams } from 'react-router'
import { SongRow } from '../components/media/Cards'
import { TopBar } from '../components/shell/TopBar'
import { ArtTile } from '../components/ui/ArtTile'
import { HeartIcon, PlayIcon } from '../components/ui/icons'
import { getPlaylist, getSong } from '../data/songs'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'

export function PlaylistScreen() {
  const { playlistId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const playSong = useApp((s) => s.playSong)
  const liked = useApp((s) => s.liked)
  const toggleLike = useApp((s) => s.toggleLike)
  const playlist = getPlaylist(playlistId)

  if (!playlist) return <Navigate to="/home" replace />

  const songs = playlist.songIds.map(getSong).filter(Boolean)

  function play(songId: string) {
    playSong(songId, playlist!.id)
    navigate(`/player/${songId}`)
  }

  return (
    <div>
      <TopBar />
      <div className="flex flex-col items-center px-4 pb-4">
        <ArtTile art={playlist.art} title={playlist.title} showTitle={false} className="size-40 shadow-xl" />
        <h1 className="mt-4 text-center text-[22px] font-bold tracking-[-0.02em]">{playlist.title}</h1>
        <p className="mt-1 text-[13px] text-muted">
          {t('library.playlist')} · {t('library.songCount', { count: songs.length })}
        </p>
      </div>

      <div className="flex items-center justify-between px-4 pb-2">
        <button
          onClick={() => songs[0] && toggleLike(songs[0]!.id)}
          aria-label={t('player.like')}
          className="text-muted"
        >
          <HeartIcon className="size-6" filled={songs[0] ? liked.includes(songs[0]!.id) : false} />
        </button>
        <button
          onClick={() => songs[0] && play(songs[0]!.id)}
          aria-label={t('player.play')}
          className="flex size-14 items-center justify-center rounded-full bg-green text-black"
        >
          <PlayIcon className="size-7" />
        </button>
      </div>

      <div className="pb-4">
        {songs.map((song) => (
          <SongRow key={song!.id} song={song!} onClick={() => play(song!.id)} />
        ))}
      </div>
    </div>
  )
}
