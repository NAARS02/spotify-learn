import { ChevronLeftIcon, ChevronRightIcon } from '../ui/icons'
import { personaFor } from '../../data/personas'
import { useApp } from '../../store/useApp'

export const CAPTION_H = 44

/**
 * Optional caption strip for the demo video. Off by default, switched on in
 * Settings, and stepped through by hand so the narration can follow it.
 */
export function CaptionBar() {
  const on = useApp((s) => s.captionsOn)
  const persona = useApp((s) => s.persona)
  const step = useApp((s) => s.captionStep)
  const setCaptionStep = useApp((s) => s.setCaptionStep)
  const lang = useApp((s) => s.lang)

  if (!on) return null

  const { journey } = personaFor(persona)
  const index = Math.min(journey.length - 1, Math.max(0, step))
  const total = journey.length
  const text = lang === 'fr' ? journey[index].fr : journey[index].en
  const prefix = lang === 'fr' ? `Étape ${index + 1} sur ${total}` : `Step ${index + 1} of ${total}`

  return (
    <div
      className="absolute inset-x-0 top-0 z-40 flex items-center gap-2 border-b border-white/10 bg-black px-2"
      style={{ height: CAPTION_H }}
    >
      <button
        onClick={() => setCaptionStep(index - 1)}
        disabled={index === 0}
        aria-label="Previous step"
        className="p-1.5 text-muted disabled:opacity-30"
      >
        <ChevronLeftIcon className="size-4" />
      </button>
      <p className="min-w-0 flex-1 truncate text-[11px] leading-tight">
        <span className="font-bold text-green">{prefix}: </span>
        <span className="text-white/90">{text}</span>
      </p>
      <button
        onClick={() => setCaptionStep(index + 1)}
        disabled={index === total - 1}
        aria-label="Next step"
        className="p-1.5 text-muted disabled:opacity-30"
      >
        <ChevronRightIcon className="size-4" />
      </button>
    </div>
  )
}
