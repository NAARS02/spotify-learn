import { useNavigate } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { BoltIcon, CheckIcon, LockIcon } from '../../components/ui/icons'
import { Button, Meta, ProgressBar, cx } from '../../components/ui/primitives'
import {
  POINTS,
  earnRules,
  fairnessRules,
  nextRankFor,
  rankFor,
  ranks,
  spendOptions,
} from '../../data/points'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

export function PointsAndLevels() {
  const t = useT()
  const navigate = useNavigate()
  const points = useApp((s) => s.points)

  const rank = rankFor(points.total)
  const next = nextRankFor(points.total)
  const span = next ? next.min - rank.min : 1
  const progress = next ? (points.total - rank.min) / span : 1

  return (
    <div className="pb-10">
      <TopBar title={t('points.title')} />

      {/* where you are */}
      <section className="px-4">
        <div className="rounded-xl bg-surface p-4">
          <p className="text-[32px] font-bold leading-none tracking-[-0.02em]">
            {t('points.total', { n: points.total })}
          </p>
          <p className="mt-2 text-[13px] font-semibold text-green">
            {t('points.level', { rank: t(rank.labelKey) })}
          </p>
          <ProgressBar value={progress} className="mt-3" />
          <p className="mt-2 text-[12px] text-muted">
            {next
              ? t('points.toNext', { n: next.min - points.total, rank: t(next.labelKey) })
              : t('points.topLevel')}
          </p>
          <p className="mt-1 text-[12px] text-muted">
            {t('points.todayLine', { n: points.today, cap: POINTS.dailyCap })}
          </p>
        </div>
      </section>

      {/* how you earn */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('points.earnTitle')}</h2>
        <div className="overflow-hidden rounded-lg bg-surface">
          {earnRules.map((rule) => (
            <div
              key={rule.id}
              className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-green/15 text-green">
                <BoltIcon className="size-4" />
              </span>
              <span className="min-w-0 flex-1 text-[14px]">{t(rule.labelKey)}</span>
              <span className="shrink-0 text-[14px] font-bold text-green">+{rule.points}</span>
            </div>
          ))}
        </div>
      </section>

      {/* what you can spend them on */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('points.spendTitle')}</h2>
        <div className="overflow-hidden rounded-lg bg-surface">
          {spendOptions.map((option) => (
            <div
              key={option.id}
              className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
            >
              <span className="min-w-0 flex-1 text-[14px]">{t(option.labelKey)}</span>
              <span
                className={cx(
                  'shrink-0 text-[13px] font-semibold',
                  option.cost && points.total >= option.cost ? 'text-green' : 'text-muted'
                )}
              >
                {t('points.spendCost', { n: option.cost ?? 0 })}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* levels */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('points.levelsTitle')}</h2>
        <div className="overflow-hidden rounded-lg bg-surface">
          {ranks.map((r) => {
            const reached = points.total >= r.min
            return (
              <div
                key={r.id}
                className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
              >
                <span
                  className={cx(
                    'flex size-6 shrink-0 items-center justify-center rounded-full',
                    reached ? 'bg-green text-black' : 'bg-surface2 text-muted'
                  )}
                >
                  {reached ? <CheckIcon className="size-4" /> : <LockIcon className="size-3.5" />}
                </span>
                <span
                  className={cx(
                    'min-w-0 flex-1 text-[14px]',
                    r.id === rank.id ? 'font-bold' : 'font-medium'
                  )}
                >
                  {t(r.labelKey)}
                </span>
                <span className="shrink-0 text-[12px] text-muted">{r.min}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* the fair rules */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('points.fairTitle')}</h2>
        <div className="flex flex-col gap-2">
          {fairnessRules.map((key) => (
            <p key={key} className="rounded-lg bg-surface2 p-4 text-[13px] leading-relaxed">
              {t(key, { cap: POINTS.dailyCap })}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-7 px-4">
        <Button full onClick={() => navigate('/learn/game')}>
          {t('points.playGame')}
        </Button>
        <Meta className="mt-2 text-center">
          {t('game.sub')}
        </Meta>
      </section>
    </div>
  )
}
