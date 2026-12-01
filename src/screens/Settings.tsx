import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { TopBar } from '../components/shell/TopBar'
import { Avatar } from '../components/ui/Avatar'
import { Chip, Toggle } from '../components/ui/primitives'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'

function Row({
  label,
  note,
  control,
}: {
  label: string
  note?: string
  control: ReactNode
}) {
  return (
    <div className="flex items-start gap-4 border-b border-white/5 px-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold">{label}</p>
        {note && <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{note}</p>}
      </div>
      <div className="pt-0.5">{control}</div>
    </div>
  )
}

function GroupTitle({ children }: { children: string }) {
  return (
    <h2 className="px-4 pb-2 pt-6 text-[12px] font-bold uppercase tracking-wider text-muted">
      {children}
    </h2>
  )
}

export function Settings() {
  const t = useT()
  const navigate = useNavigate()
  const {
    displayName,
    lang,
    setLang,
    persona,
    applyPersona,
    captionsOn,
    setCaptionsOn,
    onboarding,
    setOnboarding,
    resetDemo,
    signOut,
  } = useApp()

  function switchTo(id: 'camille' | 'lucas') {
    applyPersona(id)
    // Start that persona's journey from the top: splash, then Home or sign-up.
    navigate('/', { replace: true })
  }

  return (
    <div className="pb-8">
      <TopBar title={t('settings.title')} />

      <div className="flex items-center gap-3 px-4 pb-2 pt-1">
        <Avatar name={displayName || 'You'} size={56} />
        <div>
          <p className="text-[17px] font-bold">{displayName || 'You'}</p>
          <p className="text-[13px] text-muted">{t('settings.plan')}</p>
        </div>
      </div>

      <GroupTitle>{t('settings.language')}</GroupTitle>
      <div className="flex gap-2 px-4">
        <Chip active={lang === 'en'} onClick={() => setLang('en')}>
          {t('settings.language.en')}
        </Chip>
        <Chip active={lang === 'fr'} onClick={() => setLang('fr')}>
          {t('settings.language.fr')}
        </Chip>
      </div>

      <GroupTitle>{t('settings.privacy')}</GroupTitle>
      <Row
        label={t('settings.privateByDefault')}
        note={t('settings.privateByDefaultNote')}
        control={
          <Toggle
            checked={onboarding.learnMode === 'private'}
            label={t('settings.privateByDefault')}
            onChange={(next) => setOnboarding({ learnMode: next ? 'private' : 'friends' })}
          />
        }
      />
      <Row
        label={t('settings.reminders')}
        note={t('settings.remindersNote')}
        control={
          <Toggle
            checked={onboarding.reminders}
            label={t('settings.reminders')}
            onChange={(reminders) => setOnboarding({ reminders })}
          />
        }
      />

      <GroupTitle>{t('settings.demo')}</GroupTitle>
      <div className="px-4">
        <p className="mb-2 text-[13px] text-muted">{t('settings.demoAs')}</p>
        <div className="flex gap-2">
          <Chip active={persona === 'camille'} onClick={() => switchTo('camille')}>
            {t('settings.demoCamille')}
          </Chip>
          <Chip active={persona === 'lucas'} onClick={() => switchTo('lucas')}>
            {t('settings.demoLucas')}
          </Chip>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-muted">{t('settings.demoNote')}</p>
      </div>
      <div className="mt-2">
        <Row
          label={t('settings.captions')}
          note={t('settings.captionsNote')}
          control={
            <Toggle checked={captionsOn} label={t('settings.captions')} onChange={setCaptionsOn} />
          }
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 px-4">
        <button
          onClick={() => {
            resetDemo()
            navigate('/', { replace: true })
          }}
          className="h-11 rounded-full border border-white/40 text-[14px] font-semibold"
        >
          {t('settings.resetDemo')}
        </button>
        <button
          onClick={() => {
            signOut()
            navigate('/auth', { replace: true })
          }}
          className="h-11 text-[14px] font-semibold text-muted"
        >
          {t('settings.logout')}
        </button>
      </div>

      <p className="px-4 pt-8 text-[11px] leading-relaxed text-muted">{t('settings.disclaimer')}</p>
    </div>
  )
}
