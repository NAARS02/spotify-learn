import { useState } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { LockIcon, MicIcon } from '../../components/ui/icons'
import { Button } from '../../components/ui/primitives'
import { CLIP_SECONDS } from '../../data/pricing'
import { getTutor } from '../../data/tutors'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

/**
 * Sending a clip is mocked: nothing is recorded and nothing leaves the device.
 * Picking a file stands in for choosing a practice clip.
 */
export function SendClip() {
  const { tutorId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const t = useT()
  const tutor = getTutor(tutorId)
  const songId = params.get('song')
  const currentSongId = useApp((s) => s.learn.currentSongId)
  const sendClip = useApp((s) => s.sendClip)
  const pushToast = useToast((s) => s.push)

  const [chosen, setChosen] = useState(false)
  const [note, setNote] = useState('')

  if (!tutor) return <Navigate to="/learn" replace />

  function send() {
    sendClip({
      tutorId: tutor!.id,
      songId: songId ?? currentSongId ?? 'scarborough-fair',
      note,
    })
    pushToast(t('clip.sent', { tutor: tutor!.firstName }))
    navigate('/learn', { replace: true })
  }

  return (
    <div className="flex min-h-full flex-col">
      <TopBar title={t('clip.title')} />

      <div className="px-4">
        <p className="text-[14px] leading-relaxed text-muted">
          {t('clip.sub', { n: CLIP_SECONDS, tutor: tutor.firstName })}
        </p>

        <button
          onClick={() => setChosen(true)}
          className="mt-5 flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-white/25 bg-surface py-10"
        >
          <MicIcon className="size-7 text-muted" />
          <span className="text-[14px] font-semibold">
            {chosen ? t('clip.chosen') : t('clip.choose')}
          </span>
        </button>

        <label className="mt-6 block">
          <span className="mb-1.5 block text-[13px] font-semibold">{t('clip.note')}</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full resize-none rounded bg-surface2 p-3 text-[14px] outline-none focus:ring-2 focus:ring-white/60"
          />
        </label>

        <p className="mt-4 flex items-center gap-2 text-[12px] text-muted">
          <LockIcon className="size-4" />
          {t('clip.private', { tutor: tutor.firstName })}
        </p>
      </div>

      <div className="mt-auto px-4 pb-7 pt-8">
        <Button full disabled={!chosen} onClick={send}>
          {t('clip.send', { tutor: tutor.firstName })}
        </Button>
      </div>
    </div>
  )
}
