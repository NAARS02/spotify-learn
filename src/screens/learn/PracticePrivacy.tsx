import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { OptionCard, StepScreen } from '../../components/learn/StepScreen'
import { Button, Toggle } from '../../components/ui/primitives'
import { useT } from '../../i18n'
import { firstSongFor, withSong } from '../../lib/onboarding'
import { useApp, type LearnMode } from '../../store/useApp'

export function PracticePrivacy() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const song = params.get('song')
  const onboarding = useApp((s) => s.onboarding)
  const setOnboarding = useApp((s) => s.setOnboarding)
  const setCurrentSong = useApp((s) => s.setCurrentSong)
  const [mode, setMode] = useState<LearnMode>(onboarding.learnMode)
  const [reminders, setReminders] = useState(onboarding.reminders)

  function finish() {
    const songId = firstSongFor(onboarding.instrument, song)
    setOnboarding({ learnMode: mode, reminders, done: true })
    setCurrentSong(songId)
    navigate(`/learn/play/${songId}`, { replace: true })
  }

  return (
    <StepScreen
      step={t('onb.privacy.step')}
      title={t('onb.privacy.title')}
      onBack={() => navigate(withSong('/learn/start/goal', song))}
      primary={
        <Button full onClick={finish}>
          {t('onb.finish')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        <OptionCard
          label={t('onb.privacy.private')}
          note={t('onb.privacy.privateNote')}
          selected={mode === 'private'}
          onClick={() => setMode('private')}
        />
        <OptionCard
          label={t('onb.privacy.friends')}
          note={t('onb.privacy.friendsNote')}
          selected={mode === 'friends'}
          onClick={() => setMode('friends')}
        />
      </div>

      <div className="mt-5 flex items-start gap-4 rounded-lg bg-surface p-4">
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold">{t('onb.privacy.reminders')}</p>
          <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
            {t('onb.privacy.remindersNote')}
          </p>
        </div>
        <Toggle checked={reminders} onChange={setReminders} label={t('onb.privacy.reminders')} />
      </div>
    </StepScreen>
  )
}
