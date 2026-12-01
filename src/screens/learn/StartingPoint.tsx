import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { OptionCard, StepScreen } from '../../components/learn/StepScreen'
import { Button } from '../../components/ui/primitives'
import { useT } from '../../i18n'
import { withSong } from '../../lib/onboarding'
import { useApp, type StartingPoint as Point } from '../../store/useApp'

const options: Array<[Point, 'onb.level.never' | 'onb.level.kid' | 'onb.level.little']> = [
  ['never', 'onb.level.never'],
  ['as-a-kid', 'onb.level.kid'],
  ['a-little', 'onb.level.little'],
]

export function StartingPoint() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const song = params.get('song')
  const stored = useApp((s) => s.onboarding.startingPoint)
  const setOnboarding = useApp((s) => s.setOnboarding)
  const [picked, setPicked] = useState<Point | null>(stored)

  return (
    <StepScreen
      step={t('onb.level.step')}
      title={t('onb.level.title')}
      onBack={() => navigate(withSong('/learn/start/instrument', song))}
      primary={
        <Button
          full
          disabled={!picked}
          onClick={() => {
            if (!picked) return
            setOnboarding({ startingPoint: picked })
            navigate(withSong('/learn/start/goal', song))
          }}
        >
          {t('common.continue')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        {options.map(([value, key]) => (
          <OptionCard
            key={value}
            label={t(key)}
            selected={picked === value}
            onClick={() => setPicked(value)}
          />
        ))}
      </div>
    </StepScreen>
  )
}
