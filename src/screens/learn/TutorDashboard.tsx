import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { Badge, Meta, Toggle } from '../../components/ui/primitives'
import { TUTOR_SHARE, money } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { incomingRequests, weekDays } from '../../data/tutors'
import { useT, type DictKey } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

/** The example session price a peer tutor charges in this prototype. */
const EXAMPLE_SESSION_EUR = 6

export function TutorDashboard() {
  const t = useT()
  const account = useApp((s) => s.tutorAccount)
  const acceptRequest = useApp((s) => s.acceptRequest)
  const toggleAvailability = useApp((s) => s.toggleAvailability)
  const pushToast = useToast((s) => s.push)

  const acceptedSessions = incomingRequests.filter(
    (r) => r.kind === 'session' && account.acceptedRequestIds.includes(r.id)
  ).length
  const earnings = acceptedSessions * EXAMPLE_SESSION_EUR * TUTOR_SHARE

  return (
    <div className="pb-10">
      <TopBar title={t('dash.title')} />

      {/* earnings */}
      <section className="px-4">
        <div className="rounded-xl bg-surface p-4">
          <Meta>{t('dash.earnings')}</Meta>
          <p className="mt-1 text-[32px] font-bold tracking-[-0.02em]">{money(earnings)}</p>
          <p className="mt-2 text-[12px] leading-relaxed text-muted">
            {t('dash.earningsNote', {
              share: Math.round(TUTOR_SHARE * 100),
              price: money(EXAMPLE_SESSION_EUR),
              kept: money(EXAMPLE_SESSION_EUR * TUTOR_SHARE),
            })}
          </p>
        </div>
      </section>

      {/* requests and clips */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('dash.requests')}</h2>
        <div className="flex flex-col gap-2">
          {incomingRequests.map((r) => {
            const song = getSong(r.songId)
            const accepted = account.acceptedRequestIds.includes(r.id)
            return (
              <div key={r.id} className="flex items-center gap-3 rounded-lg bg-surface p-4">
                <Avatar name={r.from} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold">{r.from}</p>
                  <p className="mt-0.5 truncate text-[12px] text-muted">
                    {r.kind === 'session'
                      ? t('dash.sessionRequest', { song: song?.title ?? '' })
                      : t('dash.clipRequest', { song: song?.title ?? '' })}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-muted">{r.when}</p>
                </div>
                {accepted ? (
                  <Badge tone="green">{t('dash.accepted')}</Badge>
                ) : (
                  <button
                    onClick={() => {
                      acceptRequest(r.id)
                      pushToast(t('dash.accepted'))
                    }}
                    className="shrink-0 rounded-full bg-green px-4 py-2 text-[13px] font-bold text-black"
                  >
                    {t('dash.accept')}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* weekly availability */}
      <section className="mt-7 px-4">
        <h2 className="text-[15px] font-bold">{t('dash.availability')}</h2>
        <Meta className="mt-1">{t('dash.availabilityNote')}</Meta>
        <div className="mt-3 overflow-hidden rounded-lg bg-surface">
          {weekDays.map((day) => (
            <div
              key={day}
              className="flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-0"
            >
              <span className="text-[14px] font-medium">{t(`day.${day}` as DictKey)}</span>
              <Toggle
                checked={account.availability[day] ?? false}
                onChange={() => toggleAvailability(day)}
                label={t(`day.${day}` as DictKey)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* rating */}
      <section className="mt-7 px-4">
        <h2 className="text-[15px] font-bold">{t('dash.rating')}</h2>
        <p className="mt-1.5 text-[13px] text-muted">{t('dash.newTutor')}</p>
      </section>
    </div>
  )
}
