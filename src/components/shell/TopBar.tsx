import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { ChevronLeftIcon } from '../ui/icons'
import { useT } from '../../i18n'

export function TopBar({
  title,
  right,
  onBack,
}: {
  title?: string
  right?: ReactNode
  onBack?: () => void
}) {
  const navigate = useNavigate()
  const t = useT()
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 bg-base/95 px-2 backdrop-blur">
      <button
        onClick={() => (onBack ? onBack() : navigate(-1))}
        aria-label={t('common.back')}
        className="p-2"
      >
        <ChevronLeftIcon className="size-6" />
      </button>
      <h1 className="min-w-0 flex-1 truncate text-[16px] font-bold">{title}</h1>
      {right}
    </header>
  )
}
