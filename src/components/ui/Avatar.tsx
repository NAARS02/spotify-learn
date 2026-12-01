import { cx } from './primitives'

const palette = ['#1f6f5c', '#4a3a8c', '#8c4a3a', '#2a5f7a', '#6b2f4a', '#4a5f2f', '#7a5a2a']

function colourFor(seed: string) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) % 9973
  return palette[hash % palette.length]
}

/** Initials on a coloured circle. Never a photo of a real person. */
export function Avatar({
  name,
  size = 40,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
  return (
    <div
      className={cx(
        'flex shrink-0 items-center justify-center rounded-full font-semibold text-white',
        className
      )}
      style={{
        width: size,
        height: size,
        background: colourFor(name || '?'),
        fontSize: Math.round(size * 0.38),
      }}
      aria-hidden="true"
    >
      {initials || '?'}
    </div>
  )
}
