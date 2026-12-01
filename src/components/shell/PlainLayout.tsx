import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useApp } from '../../store/useApp'
import { CAPTION_H, CaptionBar } from '../demo/CaptionBar'
import { Toasts } from '../ui/Toasts'

/** Full-screen screens: no bottom nav, each one carries its own back button. */
export function PlainLayout() {
  const { pathname } = useLocation()
  const scroller = useRef<HTMLDivElement>(null)
  const captionsOn = useApp((s) => s.captionsOn)

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <>
      <CaptionBar />
      <div
        ref={scroller}
        className="app-scroll absolute inset-0 overflow-x-hidden overflow-y-auto"
        style={{ paddingTop: captionsOn ? CAPTION_H : 0 }}
      >
        <Outlet />
      </div>
      <Toasts bottomOffset={24} />
    </>
  )
}
