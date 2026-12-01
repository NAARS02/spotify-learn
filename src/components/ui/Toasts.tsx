import { useToast } from '../../store/useToast'

export function Toasts({ bottomOffset }: { bottomOffset: number }) {
  const toasts = useToast((s) => s.toasts)
  if (toasts.length === 0) return null
  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-40 flex flex-col items-center gap-2 px-4"
      style={{ bottom: bottomOffset }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="rise rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black shadow-lg"
        >
          {t.text}
        </div>
      ))}
    </div>
  )
}
