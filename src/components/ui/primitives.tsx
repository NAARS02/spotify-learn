import type { ButtonHTMLAttributes, ReactNode } from 'react'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  full?: boolean
}

/** One clear primary button per screen: `variant="primary"`. */
export function Button({
  variant = 'primary',
  size = 'lg',
  full,
  className,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[0.98] disabled:opacity-40 disabled:active:scale-100'
  const sizes = size === 'lg' ? 'h-12 px-6 text-[15px]' : 'h-9 px-4 text-[13px]'
  const variants = {
    primary: 'bg-green text-black hover:bg-[#1ed760]',
    secondary: 'border border-white/40 text-white hover:border-white',
    ghost: 'text-muted hover:text-white',
  }[variant]
  return (
    <button
      className={cx(base, sizes, variants, full && 'w-full', className)}
      {...rest}
    />
  )
}

type ChipProps = {
  active?: boolean
  onClick?: () => void
  children: ReactNode
  className?: string
}

export function Chip({ active, onClick, children, className }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium transition',
        active ? 'bg-green text-black' : 'bg-surface2 text-white hover:bg-[#333]',
        className
      )}
    >
      {children}
    </button>
  )
}

export function Card({
  children,
  className,
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  const base = 'rounded-lg bg-surface p-4'
  if (!onClick) return <div className={cx(base, className)}>{children}</div>
  return (
    <button
      onClick={onClick}
      className={cx(base, 'w-full text-left transition hover:bg-surface2 active:scale-[0.99]', className)}
    >
      {children}
    </button>
  )
}

export function ProgressBar({
  value,
  className,
  tone = 'green',
}: {
  /** 0 to 1 */
  value: number
  className?: string
  tone?: 'green' | 'white'
}) {
  const pct = Math.min(100, Math.max(0, value * 100))
  return (
    <div className={cx('h-1 w-full overflow-hidden rounded-full bg-white/25', className)}>
      <div
        className={cx('h-full rounded-full', tone === 'green' ? 'bg-green' : 'bg-white')}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="mb-3 flex items-end justify-between px-4">
      <h2 className="text-[19px] font-bold tracking-[-0.01em]">{children}</h2>
      {action}
    </div>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        'relative h-6 w-11 shrink-0 rounded-full transition',
        checked ? 'bg-green' : 'bg-[#4d4d4d]'
      )}
    >
      <span
        className={cx(
          'absolute top-0.5 size-5 rounded-full bg-white transition-all',
          checked ? 'left-[22px]' : 'left-0.5'
        )}
      />
    </button>
  )
}

/** Small grey caption used under titles and next to prices. */
export function Meta({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('text-[13px] text-muted', className)}>{children}</p>
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'green'
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold',
        tone === 'green' ? 'bg-green/15 text-green' : 'bg-white/10 text-muted'
      )}
    >
      {children}
    </span>
  )
}
