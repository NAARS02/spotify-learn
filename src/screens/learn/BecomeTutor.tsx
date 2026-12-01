import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { CheckIcon } from '../../components/ui/icons'
import { Badge, Button, cx } from '../../components/ui/primitives'
import { TUTOR_SHARE } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

function Stepper({ stage }: { stage: number }) {
  const labels = [1, 2, 3]
  return (
    <div className="flex items-center gap-2 px-4 pb-6">
      {labels.map((n) => (
        <div key={n} className="flex flex-1 items-center gap-2">
          <span
            className={cx(
              'flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-bold',
              n < stage
                ? 'bg-green text-black'
                : n === stage
                  ? 'bg-white text-black'
                  : 'bg-surface2 text-muted'
            )}
          >
            {n < stage ? <CheckIcon className="size-4" /> : n}
          </span>
          {n < 3 && (
            <span className={cx('h-[2px] flex-1 rounded', n < stage ? 'bg-green' : 'bg-white/15')} />
          )}
        </div>
      ))}
    </div>
  )
}

export function BecomeTutor() {
  const { songId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const song = getSong(songId)
  const account = useApp((s) => s.tutorAccount)
  const setTutorStage = useApp((s) => s.setTutorStage)

  const [stage, setStage] = useState(Math.max(1, Math.min(3, account.stage || 1)))
  const [checking, setChecking] = useState(false)
  const [passed, setPassed] = useState(account.stage >= 1)

  if (!song) return <Navigate to="/learn" replace />

  const title =
    stage === 1 ? t('teach.s1.title') : stage === 2 ? t('teach.s2.title') : t('teach.s3.title')

  function runLevelCheck() {
    setChecking(true)
    // Stands in for listening to the learner play the song.
    window.setTimeout(() => {
      setChecking(false)
      setPassed(true)
      setTutorStage(1)
    }, 1600)
  }

  return (
    <div className="flex min-h-full flex-col">
      <TopBar title={t('teach.title')} />
      <Stepper stage={stage} />

      <div className="px-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
          {t('teach.stage', { n: stage })}
        </p>
        <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-[-0.02em]">{title}</h1>

        {stage === 1 && (
          <>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {t('teach.s1.body', { song: song.title })}
            </p>
            {passed && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-green/10 p-4">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-green" />
                <p className="text-[14px] leading-relaxed">
                  {t('teach.s1.passed', { song: song.title })}
                </p>
              </div>
            )}
          </>
        )}

        {stage === 2 && (
          <>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{t('teach.s2.body')}</p>
            <div className="mt-5 flex flex-col gap-2">
              {[t('teach.s2.r1'), t('teach.s2.r2'), t('teach.s2.r3')].map((rule, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg bg-surface p-4">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface2 text-[12px] font-bold">
                    {i + 1}
                  </span>
                  <p className="text-[14px] leading-relaxed">{rule}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {stage === 3 && (
          <>
            <div className="mt-4">
              <Badge tone="green">{t('tutors.certified')}</Badge>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed">
              {t('teach.s3.body', { song: song.title, share: Math.round(TUTOR_SHARE * 100) })}
            </p>
          </>
        )}
      </div>

      <div className="mt-auto px-4 pb-7 pt-10">
        {stage === 1 && (
          <Button
            full
            disabled={checking}
            onClick={() => {
              if (!passed) return runLevelCheck()
              setStage(2)
            }}
          >
            {checking
              ? `${t('teach.s1.checking')}…`
              : passed
                ? t('common.continue')
                : t('teach.s1.action')}
          </Button>
        )}
        {stage === 2 && (
          <Button
            full
            onClick={() => {
              setTutorStage(3, song.id)
              setStage(3)
            }}
          >
            {t('teach.s2.action')}
          </Button>
        )}
        {stage === 3 && (
          <Button full onClick={() => navigate('/learn/teach/dashboard')}>
            {t('teach.s3.action')}
          </Button>
        )}
      </div>
    </div>
  )
}
