import { Navigate, useNavigate, useParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { CheckIcon } from '../../components/ui/icons'
import { Button } from '../../components/ui/primitives'
import { SESSION_MINUTES, money, monthlyPlan } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { getTutor } from '../../data/tutors'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

export function BookingConfirmed() {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const booking = useApp((s) => s.bookings.find((b) => b.id === bookingId))
  const billing = useApp((s) => s.billing)

  if (!booking) return <Navigate to="/learn" replace />

  const tutor = getTutor(booking.tutorId)
  const song = getSong(booking.songId)

  const paidLine =
    booking.paidWith === 'plan'
      ? t('booked.paidPlan', { n: billing.planSessionsLeft })
      : booking.paidWith === 'pack'
        ? t('booked.paidPack', { n: billing.packSessionsLeft })
        : t('booked.paidSingle', { price: money(booking.paidEur) })

  return (
    <div className="flex min-h-full flex-col">
      <TopBar title={t('booked.title')} onBack={() => navigate('/learn')} />

      <div className="px-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-green text-black">
          <CheckIcon className="size-6" />
        </div>
        <h1 className="mt-4 text-[24px] font-bold leading-tight tracking-[-0.02em]">
          {t('booked.when', { slot: booking.slotLabel, tutor: tutor?.firstName ?? '' })}
        </h1>
        <p className="mt-2 text-[13px] text-muted">
          {t('book.summary', { minutes: SESSION_MINUTES, tutor: tutor?.firstName ?? '' })}
          {song ? ` · ${song.title}` : ''}
        </p>

        <div className="mt-6 flex items-center gap-3 rounded-lg bg-surface p-4">
          <Avatar name={tutor?.firstName ?? '?'} size={44} />
          <div className="min-w-0">
            <p className="text-[14px] font-semibold">{tutor?.firstName}</p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{paidLine}</p>
          </div>
        </div>

        {booking.paidWith === 'plan' && billing.plan === 'monthly' && (
          <p className="mt-3 text-[12px] text-muted">
            {t('pricing.monthly')} · {t('pricing.perMonth', { price: money(monthlyPlan.priceEur) })}
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-3 px-4 pb-7 pt-10">
        <Button full onClick={() => navigate(`/learn/session/${booking.id}`)}>
          {t('booked.join')}
        </Button>
        <button
          onClick={() => navigate('/learn')}
          className="h-11 text-[14px] font-semibold text-muted"
        >
          {t('booked.back')}
        </button>
      </div>
    </div>
  )
}
