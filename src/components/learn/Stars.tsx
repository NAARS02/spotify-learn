import { StarIcon } from '../ui/icons'
import { cx } from '../ui/primitives'

export function Stars({ value, className }: { value: number; className?: string }) {
  const filled = Math.round(value)
  return (
    <span className={cx('inline-flex items-center gap-0.5 text-green', className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className="size-3.5" filled={i < filled} />
      ))}
    </span>
  )
}

export function StarPicker({
  value,
  onChange,
  label,
}: {
  value: number
  onChange: (next: number) => void
  label: (n: number) => string
}) {
  return (
    <div className="flex justify-center gap-2">
      {Array.from({ length: 5 }, (_, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          aria-label={label(i + 1)}
          className={cx('p-1', i < value ? 'text-green' : 'text-white/30')}
        >
          <StarIcon className="size-9" filled={i < value} />
        </button>
      ))}
    </div>
  )
}
