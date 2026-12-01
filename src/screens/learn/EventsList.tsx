import { useNavigate } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { ChevronRightIcon, PinIcon } from '../../components/ui/icons'
import { Badge, Meta } from '../../components/ui/primitives'
import { events } from '../../data/events'
import { personaFor } from '../../data/personas'
import { money } from '../../data/pricing'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

export function EventsList() {
  const t = useT()
  const navigate = useNavigate()
  const persona = useApp((s) => s.persona)
  const booked = useApp((s) => s.bookedEventIds)
  const city = personaFor(persona).city

  const near = events.filter((e) => e.city === city)
  const rest = events.filter((e) => e.city !== city)

  return (
    <div className="pb-8">
      <TopBar title={t('events.title')} onBack={() => navigate('/learn/groups')} />

      <p className="flex items-center gap-1.5 px-4 pb-3 text-[13px] text-muted">
        <PinIcon className="size-4" />
        {t('events.near', { city })}
      </p>

      <div className="flex flex-col gap-3 px-4">
        {[...near, ...rest].map((event) => (
          <button
            key={event.id}
            onClick={() => navigate(`/learn/events/${event.id}`)}
            className="rounded-lg bg-surface p-4 text-left transition hover:bg-surface2"
          >
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold leading-snug">{event.title}</p>
                <p className="mt-1 text-[12px] text-muted">
                  {event.date} · {event.time}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {event.venue}, {event.city}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge>{t('events.allLevels')}</Badge>
                  <Badge>{t('events.spots', { n: event.spotsLeft })}</Badge>
                  {booked.includes(event.id) && (
                    <Badge tone="green">{t('events.booked')}</Badge>
                  )}
                </div>
                <Meta className="mt-2">
                  {event.friendsGoing.length > 0
                    ? t('events.friends', { names: event.friendsGoing.join(' and ') })
                    : t('events.noFriends')}
                </Meta>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-[13px] font-semibold">{money(event.priceEur)}</span>
                <span className="text-[11px] text-muted">{event.pointsCost} pts</span>
                <ChevronRightIcon className="mt-1 size-4 text-muted" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
