import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { OptionCard, StepScreen } from '../../components/learn/StepScreen'
import { Button } from '../../components/ui/primitives'
import { useT } from '../../i18n'
import { withSong } from '../../lib/onboarding'
import { useApp } from '../../store/useApp'
import type { Instrument } from '../../types'

const options: Instrument[] = ['piano', 'guitar', 'ukulele']

export function ChooseInstrument() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const song = params.get('song')
  const stored = useApp((s) => s.onboarding.instrument)
  const setOnboarding = useApp((s) => s.setOnboarding)
  const [picked, setPicked] = useState<Instrument | null>(stored)

  return (
    <StepScreen
      title={t('onb.instrument.title')}
      sub={t('onb.instrument.sub')}
      onBack={() => navigate('/home')}
      primary={
        <Button
          full
          disabled={!picked}
          onClick={() => {
            if (!picked) return
            setOnboarding({ instrument: picked })
            navigate(withSong('/learn/start/level', song))
          }}
        >
          {t('common.continue')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        {options.map((instrument) => (
          <OptionCard
            key={instrument}
            label={t(`instrument.${instrument}`)}
            note={t(`onb.instrument.${instrument}.note`)}
            selected={picked === instrument}
            onClick={() => setPicked(instrument)}
          />
        ))}
      </div>

      <button
        onClick={() => navigate(withSong('/learn/start/helper', song))}
        className="mt-5 text-[14px] font-semibold text-green underline"
      >
        {t('onb.instrument.help')}
      </button>
    </StepScreen>
  )
}
