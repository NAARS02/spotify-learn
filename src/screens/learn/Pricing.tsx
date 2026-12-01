import { TopBar } from '../../components/shell/TopBar'
import { CheckIcon } from '../../components/ui/icons'
import { Badge, Button, Meta } from '../../components/ui/primitives'
import {
  SESSION_MINUTES,
  money,
  monthlyPlan,
  perSession,
  sessionPacks,
  teacherComparison,
} from '../../data/pricing'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

export function Pricing() {
  const t = useT()
  const billing = useApp((s) => s.billing)
  const subscribeMonthly = useApp((s) => s.subscribeMonthly)
  const buyPack = useApp((s) => s.buyPack)
  const pushToast = useToast((s) => s.push)

  const hasPlan = billing.plan === 'monthly'
  const available = billing.packSessionsLeft + (hasPlan ? billing.planSessionsLeft : 0)

  return (
    <div className="pb-10">
      <TopBar title={t('pricing.title')} />

      {available > 0 && (
        <p className="px-4 pb-4 text-[13px] text-green">
          {t('pricing.available', { n: available })}
        </p>
      )}

      {/* the monthly plan */}
      <section className="px-4">
        <div className="rounded-xl border border-green/40 bg-surface p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-[17px] font-bold">{t('pricing.monthly')}</h2>
            <span className="text-[15px] font-bold">
              {t('pricing.perMonth', { price: money(monthlyPlan.priceEur) })}
            </span>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {monthlyPlan.perkKeys.map((key) => (
              <li key={key} className="flex items-start gap-2 text-[13px]">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-green" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            {hasPlan ? (
              <Badge tone="green">{t('pricing.subscribed')}</Badge>
            ) : (
              <Button
                full
                onClick={() => {
                  subscribeMonthly()
                  pushToast(t('pricing.planAdded'))
                }}
              >
                {t('pricing.subscribe')}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* session packs */}
      <section className="mt-7 px-4">
        <h2 className="text-[17px] font-bold">{t('pricing.packs')}</h2>
        <Meta className="mt-1">{t('pricing.packsNote', { n: SESSION_MINUTES })}</Meta>
        <div className="mt-3 flex flex-col gap-2">
          {sessionPacks.map((pack) => (
            <div key={pack.id} className="flex items-center gap-3 rounded-lg bg-surface p-4">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold">
                  {pack.sessions === 1
                    ? t('pricing.packOne')
                    : t('pricing.pack', { n: pack.sessions })}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {money(pack.priceEur)} · {t('pricing.perSession', { price: money(perSession(pack)) })}
                </p>
              </div>
              <button
                onClick={() => {
                  buyPack(pack.id)
                  pushToast(t('pricing.added', { n: pack.sessions }))
                }}
                className="shrink-0 rounded-full border border-white/40 px-4 py-2 text-[13px] font-semibold"
              >
                {t('pricing.buy')}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* the comparison and the two promises */}
      <section className="mt-7 px-4">
        <div className="rounded-lg bg-surface2 p-4">
          <p className="text-[13px] leading-relaxed">
            {t('pricing.compare', {
              low: money(teacherComparison.lowEur),
              high: money(teacherComparison.highEur),
              city: teacherComparison.city,
            })}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            {t('pricing.source', { source: teacherComparison.source })}
          </p>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-muted">{t('pricing.noAds')}</p>
      </section>
    </div>
  )
}
