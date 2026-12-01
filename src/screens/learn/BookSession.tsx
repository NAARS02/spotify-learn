import { useState } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Button, cx } from '../../components/ui/primitives'
import { CheckIcon } from '../../components/ui/icons'
import { SESSION_MINUTES, money, monthlyPlan, packById } from '../../data/pricing'
import { getTutor } from '../../data/tutors'
import { useT } from '../../i18n'
import { useApp, type PaidWith } from '../../store/useApp'

type Option = {
  id: string
  title: string
  note?: string
  price: number
  paidWith: PaidWith
  /** Bought as part of confirming, before the session is deducted. */
  buys?: 'plan' | 'pack-5'
}

function Row({
  title,
  note,
  right,
  selected,
  onClick,
}: {
  title: string
  note?: string
  right: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'flex w-full items-center gap-3 rounded-lg border p-4 text-left transition',
        selected ? 'border-green bg-green/10' : 'border-white/10 bg-surface hover:bg-surface2'
      )}
    >
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-semibold">{title}</span>
        {note && <span className="mt-0.5 block text-[12px] text-muted">{note}</span>}
      </span>
      <span className="shrink-0 text-[13px] font-semibold">{right}</span>
      <span
        className={cx(
          'flex size-5 shrink-0 items-center justify-center rounded-full border',
          selected ? 'border-green bg-green text-black' : 'border-white/30'
        )}
      >
        {selected && <CheckIcon className="size-3.5" />}
      </span>
    </button>
  )
}

export function BookSession() {
  const { tutorId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const t = useT()
  const tutor = getTutor(tutorId)
  const songId = params.get('song')

  const billing = useApp((s) => s.billing)
  const bookSession = useApp((s) => s.bookSession)
  const subscribeMonthly = useApp((s) => s.subscribeMonthly)
  const buyPack = useApp((s) => s.buyPack)
  const currentSongId = useApp((s) => s.learn.currentSongId)

  const [slotId, setSlotId] = useState<string | null>(params.get('slot'))
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const [paying, setPaying] = useState(false)

  if (!tutor) return <Navigate to="/learn" replace />

  const pack5 = packById('pack-5')!
  const options: Option[] = []

  if (billing.plan === 'monthly' && billing.planSessionsLeft > 0) {
    options.push({
      id: 'plan',
      title: t('book.plan.covered'),
      note: t('book.plan.left', {
        n: billing.planSessionsLeft,
        total: monthlyPlan.sessionsPerMonth,
      }),
      price: 0,
      paidWith: 'plan',
    })
  }
  if (billing.packSessionsLeft > 0) {
    options.push({
      id: 'pack',
      title: t('book.pack.use'),
      note: t('book.pack.left', { n: billing.packSessionsLeft }),
      price: 0,
      paidWith: 'pack',
    })
  }
  options.push({
    id: 'single',
    title: t('book.single'),
    price: tutor.priceEur,
    paidWith: 'single',
  })
  options.push({
    id: 'buy-pack',
    title: t('book.buyPack', { n: pack5.sessions }),
    note: t('pricing.perSession', { price: money(pack5.priceEur / pack5.sessions) }),
    price: pack5.priceEur,
    paidWith: 'pack',
    buys: 'pack-5',
  })
  if (billing.plan !== 'monthly') {
    options.push({
      id: 'buy-plan',
      title: t('book.buyPlan'),
      note: t('book.buyPlanNote', {
        price: money(monthlyPlan.priceEur),
        n: monthlyPlan.sessionsPerMonth,
      }),
      price: monthlyPlan.priceEur,
      paidWith: 'plan',
      buys: 'plan',
    })
  }

  const choice = options.find((o) => o.id === choiceId) ?? options[0]
  const slot = tutor.slots.find((s) => s.id === slotId)

  function confirm() {
    if (!slot || paying) return
    setPaying(true)
    // Mock checkout: a short pause so the demo shows a payment happening.
    window.setTimeout(() => {
      if (choice.buys === 'plan') subscribeMonthly()
      if (choice.buys === 'pack-5') buyPack('pack-5')
      const id = bookSession({
        tutorId: tutor!.id,
        songId: songId ?? currentSongId ?? 'amazing-grace',
        slotId: slot.id,
        slotLabel: slot.label,
        paidWith: choice.paidWith,
        paidEur: choice.price,
        tutorNote: tutor!.sessionNote,
      })
      navigate(`/learn/booking/${id}`, { replace: true })
    }, 900)
  }

  return (
    <div className="flex min-h-full flex-col pb-4">
      <TopBar title={t('book.title')} />

      <p className="px-4 pb-5 text-[13px] text-muted">
        {t('book.summary', { minutes: SESSION_MINUTES, tutor: tutor.firstName })}
      </p>

      <h2 className="px-4 pb-2.5 text-[15px] font-bold">{t('book.pickSlot')}</h2>
      <div className="flex flex-col gap-2 px-4">
        {tutor.slots.map((s) => (
          <Row
            key={s.id}
            title={s.label}
            right={s.tonight ? t('tutors.tonight') : ''}
            selected={slotId === s.id}
            onClick={() => setSlotId(s.id)}
          />
        ))}
      </div>

      <h2 className="px-4 pb-2.5 pt-7 text-[15px] font-bold">{t('book.payTitle')}</h2>
      <div className="flex flex-col gap-2 px-4">
        {options.map((o) => (
          <Row
            key={o.id}
            title={o.title}
            note={o.note}
            right={o.price === 0 ? t('book.included') : money(o.price)}
            selected={choice.id === o.id}
            onClick={() => setChoiceId(o.id)}
          />
        ))}
      </div>

      <button
        onClick={() => navigate('/learn/pricing')}
        className="mt-4 px-4 text-left text-[13px] font-semibold text-green underline"
      >
        {t('book.seePricing')}
      </button>

      <div className="sticky bottom-0 mt-7 bg-base px-4 pb-7 pt-4">
        <Button full disabled={!slot || paying} onClick={confirm}>
          {paying
            ? `${t('book.paying')}…`
            : choice.price === 0
              ? t('book.confirmFree')
              : t('book.confirm', { price: money(choice.price) })}
        </Button>
      </div>
    </div>
  )
}
