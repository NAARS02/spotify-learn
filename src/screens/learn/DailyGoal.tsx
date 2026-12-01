import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { OptionCard, StepScreen } from '../../components/learn/StepScreen'
import { Button } from '../../components/ui/primitives'
import { useT } from '../../i18n'
import { withSong } from '../../lib/onboarding'
import { useApp, type DailyGoal as Goal } from '../../store/useApp'

const options: Goal[] = [5, 10, 15]

export function DailyGoal() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const song = params.get('song')
  const stored = useApp((s) => s.onboarding.dailyGoal)
  const setOnboarding = useApp((s) => s.setOnboarding)
  const [picked, setPicked] = useState<Goal>(stored)

  return (
    <StepScreen
      step={t('onb.goal.step')}
      title={t('onb.goal.title')}
      sub={t('onb.goal.sub')}
      onBack={() => navigate(withSong('/learn/start/level', song))}
      primary={
        <Button
          full
          onClick={() => {
            setOnboarding({ dailyGoal: picked })
            navigate(withSong('/learn/start/privacy', song))
          }}
        >
          {t('common.continue')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        {options.map((minutes) => (
          <OptionCard
            key={minutes}
            label={t('onb.goal.minutes', { n: minutes })}
            selected={picked === minutes}
            onClick={() => setPicked(minutes)}
          />
        ))}
      </div>
    </StepScreen>
  )
}
