import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { LogoSlot } from '../components/shell/LogoSlot'
import { useApp } from '../store/useApp'

export function Splash() {
  const navigate = useNavigate()
  const signedIn = useApp((s) => s.signedIn)

  useEffect(() => {
    const id = window.setTimeout(() => navigate(signedIn ? '/home' : '/auth', { replace: true }), 1500)
    return () => window.clearTimeout(id)
  }, [navigate, signedIn])

  return (
    <div className="flex h-full items-center justify-center bg-black">
      <div className="fade-in">
        <LogoSlot size={96} />
      </div>
    </div>
  )
}
