import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { OptionCard, StepScreen } from '../../components/learn/StepScreen'
import { Button } from '../../components/ui/primitives'
import { useT, type DictKey } from '../../i18n'
import { withSong } from '../../lib/onboarding'
import { useApp } from '../../store/useApp'
import type { Instrument } from '../../types'

type Taste = 'choir' | 'pop' | 'classical' | 'folk'
type Social = 'alone' | 'friends'
type Budget = 'low' | 'mid' | 'high'

const tastes: Taste[] = ['choir', 'pop', 'classical', 'folk']
const socials: Social[] = ['alone', 'friends']
const budgets: Budget[] = ['low', 'mid', 'high']

/** All three answers matter: taste leads, and folk splits on budget or playing together. */
function recommend(taste: Taste, social: Social, budget: Budget): Instrument {
  if (taste === 'choir' || taste === 'classical') return 'piano'
  if (taste === 'folk' && (budget === 'low' || social === 'friends')) return 'ukulele'
  return 'guitar'
}

export function InstrumentHelper() {
  const t = useT()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const song = params.get('song')
  const setOnboarding = useApp((s) => s.setOnboarding)

  const [taste, setTaste] = useState<Taste | null>(null)
  const [social, setSocial] = useState<Social | null>(null)
  const [budget, setBudget] = useState<Budget | null>(null)
  const [step, setStep] = useState(1)

  const result = taste && social && budget ? recommend(taste, social, budget) : null

  if (step === 4 && result && budget) {
    return (
      <StepScreen
        title={t('onb.helper.result', { instrument: t(`instrument.${result}`) })}
        onBack={() => setStep(3)}
        primary={
          <div className="flex flex-col gap-3">
            <Button
              full
              onClick={() => {
                setOnboarding({
                  instrument: result,
                  learnMode: social === 'friends' ? 'friends' : 'private',
                })
                navigate(withSong('/learn/start/level', song))
              }}
            >
              {t('onb.helper.continueWith', { instrument: t(`instrument.${result}`) })}
            </Button>
            <button
              onClick={() => {
                setTaste(null)
                setSocial(null)
                setBudget(null)
                setStep(1)
              }}
              className="h-10 text-[13px] font-semibold text-muted"
            >
              {t('onb.helper.again')}
            </button>
          </div>
        }
      >
        <div className="rounded-lg bg-surface p-4">
          <p className="text-[14px] leading-relaxed">
            {t(`onb.helper.why.${result}` as DictKey, { budget: t(`onb.helper.q3.${budget}`) })}
          </p>
        </div>
      </StepScreen>
    )
  }

  const question: { key: DictKey; options: string[]; value: string | null; set: (v: string) => void } =
    step === 1
      ? { key: 'onb.helper.q1', options: tastes, value: taste, set: (v) => setTaste(v as Taste) }
      : step === 2
        ? { key: 'onb.helper.q2', options: socials, value: social, set: (v) => setSocial(v as Social) }
        : { key: 'onb.helper.q3', options: budgets, value: budget, set: (v) => setBudget(v as Budget) }

  const prefix = step === 1 ? 'onb.helper.q1' : step === 2 ? 'onb.helper.q2' : 'onb.helper.q3'

  return (
    <StepScreen
      step={t('onb.helper.step', { n: step })}
      title={t(question.key)}
      onBack={() =>
        step === 1 ? navigate(withSong('/learn/start/instrument', song)) : setStep(step - 1)
      }
      primary={
        <Button full disabled={!question.value} onClick={() => setStep(step + 1)}>
          {step === 3 ? t('common.done') : t('common.next')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        {question.options.map((option) => (
          <OptionCard
            key={option}
            label={t(`${prefix}.${option}` as DictKey)}
            selected={question.value === option}
            onClick={() => question.set(option)}
          />
        ))}
      </div>
    </StepScreen>
  )
}
