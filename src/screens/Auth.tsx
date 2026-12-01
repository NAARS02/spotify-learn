import { useState } from 'react'
import { useNavigate } from 'react-router'
import { LogoSlot } from '../components/shell/LogoSlot'
import { Button } from '../components/ui/primitives'
import { useT } from '../i18n'
import { useApp } from '../store/useApp'

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded bg-surface2 px-3 text-[15px] outline-none ring-white/0 transition focus:ring-2 focus:ring-white/60"
      />
    </label>
  )
}

/**
 * Login and sign-up. No backend and no account is created: this screen exists so
 * the demo can show how someone gets into Spotify for the first time.
 */
export function Auth() {
  const navigate = useNavigate()
  const t = useT()
  const signIn = useApp((s) => s.signIn)
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const canSubmit = mode === 'login' ? email.trim().length > 0 : name.trim().length > 0

  function submit() {
    const fallback = email.split('@')[0] || 'You'
    const display = mode === 'signup' ? name : fallback
    signIn(display.charAt(0).toUpperCase() + display.slice(1))
    navigate('/home', { replace: true })
  }

  return (
    <div className="flex min-h-full flex-col px-6 pb-8 pt-10">
      <LogoSlot size={56} className="mb-8" />

      <h1 className="mb-6 text-center text-[24px] font-bold tracking-[-0.02em]">
        {mode === 'login' ? t('auth.loginTitle') : t('auth.signupTitle')}
      </h1>

      <div className="space-y-4">
        {mode === 'signup' && <Field label={t('auth.name')} value={name} onChange={setName} />}
        <Field label={t('auth.email')} value={email} onChange={setEmail} />
        <Field label={t('auth.password')} value={password} onChange={setPassword} type="password" />
      </div>

      <div className="mt-7">
        <Button full onClick={submit} disabled={!canSubmit}>
          {mode === 'login' ? t('auth.login') : t('auth.signup')}
        </Button>
      </div>

      <button
        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
        className="mt-5 text-center text-[13px] font-semibold text-muted underline"
      >
        {mode === 'login' ? t('auth.toSignup') : t('auth.toLogin')}
      </button>

      <div className="mt-auto pt-10">
        <div className="rounded-lg bg-surface p-4">
          <p className="mb-1.5 text-[13px] font-bold">{t('auth.howItWorks')}</p>
          <p className="text-[13px] leading-relaxed text-muted">{t('auth.note')}</p>
        </div>
      </div>
    </div>
  )
}
