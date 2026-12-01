import { cx } from './primitives'

/**
 * Generated artwork: a two-colour gradient with the title set on top.
 * No stock photos, no real artist images.
 */
export function ArtTile({
  art,
  title,
  className,
  rounded = 'rounded',
  showTitle = true,
}: {
  art: [string, string]
  title: string
  className?: string
  rounded?: string
  showTitle?: boolean
}) {
  return (
    <div
      className={cx('relative overflow-hidden', rounded, className)}
      style={{ backgroundImage: `linear-gradient(145deg, ${art[0]}, ${art[1]})` }}
    >
      {showTitle && (
        <span className="absolute inset-0 flex items-end p-2 text-[11px] font-bold leading-tight text-white/90">
          <span className="line-clamp-2">{title}</span>
        </span>
      )}
    </div>
  )
}
