import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { StarPicker } from '../../components/learn/Stars'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/primitives'
import { getTutor } from '../../data/tutors'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

export function RateSession() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const booking = useApp((s) => s.bookings.find((b) => b.id === bookingId))
  const rateSession = useApp((s) => s.rateSession)
  const pushToast = useToast((s) => s.push)

  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')

  if (!booking) return <Navigate to="/learn" replace />

  const tutor = getTutor(booking.tutorId)
  const name = tutor?.firstName ?? ''

  return (
    <div className="flex min-h-full flex-col">
      <TopBar onBack={() => navigate('/learn')} />

      <div className="px-4">
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">
          {t('rate.title', { tutor: name })}
        </h1>

        {/* the tutor's note is kept with the song */}
        <div className="mt-6 rounded-lg bg-surface p-4">
          <div className="flex items-center gap-2">
            <Avatar name={name} size={28} />
            <span className="text-[13px] font-semibold">{t('rate.note', { tutor: name })}</span>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-white/90">{booking.tutorNote}</p>
          <p className="mt-2 text-[11px] text-muted">{t('rate.noteSaved')}</p>
        </div>

        <div className="mt-8">
          <StarPicker
            value={stars}
            onChange={setStars}
            label={(n) => t('rate.stars', { n })}
          />
        </div>

        <label className="mt-7 block">
          <span className="mb-1.5 block text-[13px] font-semibold">{t('rate.comment')}</span>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="w-full resize-none rounded bg-surface2 p-3 text-[14px] outline-none focus:ring-2 focus:ring-white/60"
          />
        </label>
      </div>

      <div className="mt-auto flex flex-col gap-3 px-4 pb-7 pt-8">
        <Button
          full
          disabled={stars === 0}
          onClick={() => {
            rateSession(booking.id, stars, comment)
            pushToast(t('rate.thanks'))
            navigate('/learn', { replace: true })
          }}
        >
          {t('rate.send')}
        </Button>
        <button
          onClick={() => navigate('/learn', { replace: true })}
          className="h-11 text-[14px] font-semibold text-muted"
        >
          {t('rate.later')}
        </button>
      </div>
    </div>
  )
}
