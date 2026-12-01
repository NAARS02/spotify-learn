import { Navigate, useParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { CheckIcon } from '../../components/ui/icons'
import { Badge, Button, Meta } from '../../components/ui/primitives'
import { getEvent } from '../../data/events'
import { money } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/5 py-3 last:border-0">
      <span className="text-[13px] text-muted">{label}</span>
      <span className="text-right text-[13px] font-medium">{value}</span>
    </div>
  )
}

export function EventDetail() {
  const { eventId } = useParams()
  const t = useT()
  const event = getEvent(eventId)
  const points = useApp((s) => s.points.total)
  const plan = useApp((s) => s.billing.plan)
  const booked = useApp((s) => s.bookedEventIds)
  const bookEvent = useApp((s) => s.bookEvent)
  const pushToast = useToast((s) => s.push)

  if (!event) return <Navigate to="/learn/events" replace />

  const isBooked = booked.includes(event.id)
  const enoughPoints = points >= event.pointsCost
  const price = plan === 'monthly' ? event.memberPriceEur : event.priceEur

  function book(payWith: 'points' | 'cash') {
    if (!bookEvent(event!.id, payWith, event!.pointsCost)) return
    pushToast(t('events.bookedToast'))
  }

  return (
    <div className="flex min-h-full flex-col pb-4">
      <TopBar title={event.title} />

      <div className="px-4">
        <h1 className="text-[22px] font-bold leading-tight tracking-[-0.02em]">{event.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge>{t('events.allLevels')}</Badge>
          <Badge>{t('events.spots', { n: event.spotsLeft })}</Badge>
          {isBooked && <Badge tone="green">{t('events.booked')}</Badge>}
        </div>

        <div className="mt-5">
          <Line label={t('events.when')} value={`${event.date}, ${event.time}`} />
          <Line label={t('events.venue')} value={`${event.venue}, ${event.city}`} />
          <Line
            label={t('events.instruments')}
            value={event.instruments.map((i) => t(`instrument.${i}`)).join(', ')}
          />
        </div>

        {event.friendsGoing.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-[13px] font-semibold">
              {t('events.friends', { names: event.friendsGoing.join(' and ') })}
            </p>
            <div className="flex -space-x-2">
              {event.friendsGoing.map((f) => (
                <span key={f} className="ring-2 ring-base">
                  <Avatar name={f} size={32} />
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <p className="mb-2 text-[13px] font-semibold">{t('events.songs')}</p>
          <div className="flex flex-col gap-2">
            {event.songIds.map((id) => {
              const song = getSong(id)
              if (!song) return null
              return (
                <div key={id} className="rounded-lg bg-surface px-4 py-3">
                  <p className="text-[14px] font-semibold">{song.title}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{song.artist}</p>
                </div>
              )
            })}
          </div>
        </div>

        {plan === 'monthly' && (
          <Meta className="mt-5">
            {t('events.memberPrice', { price: money(event.memberPriceEur) })}
          </Meta>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-3 px-4 pb-7 pt-8">
        {isBooked ? (
          <div className="flex items-center justify-center gap-2 rounded-full bg-green/15 py-3 text-[14px] font-semibold text-green">
            <CheckIcon className="size-4" />
            {t('events.booked')}
          </div>
        ) : (
          <>
            <Button full disabled={!enoughPoints} onClick={() => book('points')}>
              {t('events.bookPoints', { n: event.pointsCost })}
            </Button>
            {!enoughPoints && (
              <Meta className="text-center">
                {t('events.notEnough', { n: event.pointsCost - points })}
              </Meta>
            )}
            <Button full variant="secondary" onClick={() => book('cash')}>
              {t('events.bookCash', { price: money(price) })}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
