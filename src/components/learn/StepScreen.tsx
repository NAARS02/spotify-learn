import type { ReactNode } from 'react'
import { TopBar } from '../shell/TopBar'
import { CheckIcon } from '../ui/icons'
import { cx } from '../ui/primitives'

/** Shared frame for the short getting-started steps: one job, one primary button. */
export function StepScreen({
  step,
  title,
  sub,
  children,
  primary,
  onBack,
}: {
  step?: string
  title: string
  sub?: string
  children: ReactNode
  primary: ReactNode
  onBack?: () => void
}) {
  return (
    <div className="flex min-h-full flex-col">
      <TopBar onBack={onBack} />
      <div className="px-4 pb-5">
        {step && (
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{step}</p>
        )}
        <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-[-0.02em]">{title}</h1>
        {sub && <p className="mt-2 text-[13px] leading-relaxed text-muted">{sub}</p>}
      </div>
      <div className="flex-1 px-4">{children}</div>
      <div className="sticky bottom-0 bg-base px-4 pb-7 pt-4">{primary}</div>
    </div>
  )
}

export function OptionCard({
  label,
  note,
  selected,
  onClick,
}: {
  label: string
  note?: string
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
        <span className="block text-[15px] font-semibold">{label}</span>
        {note && <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">{note}</span>}
      </span>
      <span
        className={cx(
          'flex size-6 shrink-0 items-center justify-center rounded-full border',
          selected ? 'border-green bg-green text-black' : 'border-white/30'
        )}
      >
        {selected && <CheckIcon className="size-4" />}
      </span>
    </button>
  )
}
