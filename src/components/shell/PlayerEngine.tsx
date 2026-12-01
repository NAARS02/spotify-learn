import { useEffect } from 'react'
import { getSong } from '../../data/songs'
import { useApp } from '../../store/useApp'

/**
 * Playback is simulated with a timer. There is no real Spotify audio and no
 * Spotify API anywhere in this prototype.
 */
export function PlayerEngine() {
  const playing = useApp((s) => s.player.playing)
  const songId = useApp((s) => s.player.songId)

  useEffect(() => {
    if (!playing || !songId) return
    const song = getSong(songId)
    if (!song) return

    const id = window.setInterval(() => {
      const { player, setProgress, setPlaying } = useApp.getState()
      const next = player.progress + 0.25
      if (next >= song.durationSec) {
        setProgress(song.durationSec)
        setPlaying(false)
      } else {
        setProgress(next)
      }
    }, 250)

    return () => window.clearInterval(id)
  }, [playing, songId])

  return null
}
