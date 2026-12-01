import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useFrameEl } from '../shell/FrameContext'
import { CloseIcon } from './icons'
import { useT } from '../../i18n'

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const frame = useFrameEl()
  const t = useT()
  if (!open || !frame) return null

  return createPortal(
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-label={t('common.close')}
      />
      <div className="sheet-up relative max-h-[86%] overflow-y-auto app-scroll rounded-t-2xl bg-[#1f1f1f] pb-6">
        <div className="sticky top-0 flex items-center justify-between bg-[#1f1f1f] px-4 pb-2 pt-4">
          <h2 className="text-[17px] font-bold">{title}</h2>
          <button onClick={onClose} aria-label={t('common.close')} className="text-muted">
            <CloseIcon className="size-5" />
          </button>
        </div>
        <div className="px-4">{children}</div>
      </div>
    </div>,
    frame
  )
}
