import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { Button, Chip, cx } from '../../components/ui/primitives'
import { SESSION_MINUTES } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { getTutor } from '../../data/tutors'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

function clock(totalSeconds: number) {
  const s = Math.max(0, totalSeconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function LiveSession() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const booking = useApp((s) => s.bookings.find((b) => b.id === bookingId))
  const finishSession = useApp((s) => s.finishSession)

  const [left, setLeft] = useState(SESSION_MINUTES * 60)
  const [slower, setSlower] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setLeft((prev) => Math.max(0, prev - 1)), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (left === 0 && bookingId) navigate(`/learn/session/${bookingId}/rate`, { replace: true })
  }, [left, bookingId, navigate])

  if (!booking) return <Navigate to="/learn" replace />

  const tutor = getTutor(booking.tutorId)
  const song = getSong(booking.songId)

  return (
    <div className="flex min-h-full flex-col pb-4">
      <TopBar
        title={t('session.title')}
        right={
          <span className="pr-3 text-[13px] font-semibold tabular-nums text-green">
            {t('session.timeLeft', { time: clock(left) })}
          </span>
        }
        onBack={() => navigate(`/learn/booking/${booking.id}`)}
      />

      {/* video placeholders: nothing is recorded in this prototype */}
      <div className="px-4">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#2f2f2f] to-[#121212]">
          <div className="flex flex-col items-center gap-2">
            <Avatar name={tutor?.firstName ?? '?'} size={64} />
            <span className="text-[14px] font-semibold">{tutor?.firstName}</span>
          </div>
          <div className="absolute bottom-3 right-3 flex h-24 w-[72px] flex-col items-center justify-center gap-1 rounded-lg bg-[#282828] ring-1 ring-white/10">
            <Avatar name={t('session.you')} size={28} />
            <span className="text-[10px] text-muted">{t('session.you')}</span>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-muted">{t('session.placeholder')}</p>
      </div>

      {song?.learn && (
        <div className="mt-6 px-4">
          <h2 className="mb-2.5 text-[15px] font-bold">
            {t('session.chords', { song: song.title })}
          </h2>
          <div className="flex flex-wrap gap-2">
            {song.learn.chords.map((chord) => (
              <span
                key={chord}
                className="flex h-14 min-w-14 items-center justify-center rounded-lg bg-surface2 px-3 text-[22px] font-bold"
              >
                {chord}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 px-4">
        <Chip active={slower} onClick={() => setSlower(!slower)}>
          {slower ? t('session.slowerOn') : t('session.slower')}
        </Chip>
      </div>

      <div className={cx('mt-auto px-4 pb-7 pt-8')}>
        <Button
          full
          onClick={() => {
            finishSession(booking.id)
            navigate(`/learn/session/${booking.id}/rate`, { replace: true })
          }}
        >
          {t('session.end')}
        </Button>
      </div>
    </div>
  )
}
