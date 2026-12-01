import { useState } from 'react'
import { cx } from '../ui/primitives'
import { useT } from '../../i18n'

/**
 * Logo slot. Drops in /public/brand/logo.svg when that file exists.
 * Until then it shows a plain green circle with the word "Spotify" underneath.
 * The real Spotify logo is deliberately not drawn in code.
 */
export function LogoSlot({
  size = 72,
  showWordmark = true,
  className,
}: {
  size?: number
  showWordmark?: boolean
  className?: string
}) {
  const [missing, setMissing] = useState(false)
  const t = useT()

  return (
    <div className={cx('flex flex-col items-center gap-3', className)}>
      {missing ? (
        <div
          className="rounded-full bg-green"
          style={{ width: size, height: size }}
          aria-label={t('brand.logoSlot')}
        />
      ) : (
        <img
          src="/brand/logo.svg"
          alt={t('brand.wordmark')}
          width={size}
          height={size}
          onError={() => setMissing(true)}
          className="object-contain"
          style={{ width: size, height: size }}
        />
      )}
      {showWordmark && (
        <span
          className="font-bold tracking-[-0.02em]"
          style={{ fontSize: Math.max(14, Math.round(size * 0.26)) }}
        >
          {t('brand.wordmark')}
        </span>
      )}
    </div>
  )
}
